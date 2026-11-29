import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;
const TWO_PI = Math.PI * 2;
const ANGULAR_LERP_FACTOR = 0.26; // ~35ms response time at 60fps
const DEADZONE_RADIUS_RATIO = 0.12; // 12% screen radius for direct eye contact
const BG_HEX = '#2a0509';
const CACHE_REV = 'wine3';

// Normalized face center in the 1920x1080 source frame
const FACE_CENTER_NORM_X = 0.495;
const FACE_CENTER_NORM_Y = 0.418;

/**
 * Shortest-path circular angular linear interpolation in radians.
 */
function lerpAngle(current, target, factor) {
  const delta = (((target - current + Math.PI) % TWO_PI) + TWO_PI) % TWO_PI - Math.PI;
  return current + delta * factor;
}

export default function CharacterCanvas({ onReadyChange }) {
  const canvasRef = useRef(null);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    let isCancelled = false;
    const directionalImages = new Array(TOTAL_FRAMES);
    let centerImage = null;
    let readyFrames = 0;

    const markLoaded = () => {
      if (isCancelled) return;
      readyFrames += 1;
      setLoadedCount(readyFrames);
      if (readyFrames === TOTAL_FRAMES + 1) {
        onReadyChange?.(true);
      }
    };

    // Preload center neutral frame first for instant initial eye-contact paint
    const centerImg = new Image();
    centerImg.decoding = 'async';
    centerImg.src = `/frames/center.webp?v=${CACHE_REV}`;
    centerImg.onload = () => {
      centerImage = centerImg;
      markLoaded();
    };
    centerImg.onerror = markLoaded;

    // Preload all 64 directional WebP frames (each ~5.625 deg apart)
    for (let i = 0; i < TOTAL_FRAMES; i += 1) {
      const img = new Image();
      img.decoding = 'async';
      const padded = String(i).padStart(2, '0');
      img.src = `/frames/frame_${padded}.webp?v=${CACHE_REV}`;
      img.onload = () => {
        directionalImages[i] = img;
        markLoaded();
      };
      img.onerror = markLoaded;
    }

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false });

    // Pointer state: start in center deadzone so character greets user with eye contact
    const pointer = {
      x: window.innerWidth * 0.5,
      y: window.innerHeight * 0.42,
      hasMoved: false,
    };

    let smoothedAngle = 0;
    let angleInitialized = false;
    let lastDrawnImage = null;
    let lastWidth = 0;
    let lastHeight = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.hasMoved = true;
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.hasMoved = true;
      }
    };

    // Return to direct eye contact when cursor leaves viewport
    const handleMouseLeave = () => {
      pointer.hasMoved = false;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = (now) => {
      if (isCancelled) return;

      const dt = Math.min(50, Math.max(4, now - lastTime));
      lastTime = now;

      const rect = canvas.getBoundingClientRect();
      // Idle cleanly while hero is scrolled completely off-screen
      if (rect.bottom <= 0 && lastDrawnImage) {
        rafId = requestAnimationFrame(render);
        return;
      }

      const vw = rect.width || window.innerWidth;
      const vh = rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetPixelW = Math.round(vw * dpr);
      const targetPixelH = Math.round(vh * dpr);

      const resized = canvas.width !== targetPixelW || canvas.height !== targetPixelH;
      if (resized) {
        canvas.width = targetPixelW;
        canvas.height = targetPixelH;
        lastWidth = targetPixelW;
        lastHeight = targetPixelH;
        lastDrawnImage = null;
      }

      const refImg = centerImage || directionalImages[0];
      if (refImg && refImg.naturalWidth > 0) {
        const imgW = refImg.naturalWidth;
        const imgH = refImg.naturalHeight;

        // Compute exact object-fit: cover geometry in CSS pixels
        const scale = Math.max(vw / imgW, vh / imgH);
        const drawW = imgW * scale;
        const drawH = imgH * scale;
        const drawX = (vw - drawW) * 0.5;
        const drawY = (vh - drawH) * 0.5;

        // Exact projected coordinates of the character's face center within canvas
        const faceCenterX = drawX + drawW * FACE_CENTER_NORM_X;
        const faceCenterY = drawY + drawH * FACE_CENTER_NORM_Y;

        const localPointerX = pointer.x - rect.left;
        const localPointerY = pointer.y - rect.top;

        const dx = localPointerX - faceCenterX;
        const dy = localPointerY - faceCenterY;
        const dist = Math.hypot(dx, dy);

        // ~12% screen radius deadzone around face center -> center.webp eye contact
        const deadzoneRadius = Math.max(vw, vh) * DEADZONE_RADIUS_RATIO;
        const inDeadzone = !pointer.hasMoved || dist <= deadzoneRadius;

        let nextImage = centerImage;

        if (!inDeadzone) {
          const targetAngle = Math.atan2(dy, dx);
          if (!angleInitialized) {
            smoothedAngle = targetAngle;
            angleInitialized = true;
          } else {
            // Frame-rate independent normalization of ~0.26 per 16.67ms frame
            const stepFactor = 1 - Math.pow(1 - ANGULAR_LERP_FACTOR, dt / 16.667);
            smoothedAngle = lerpAngle(smoothedAngle, targetAngle, stepFactor);
          }

          const normalizedAngle = ((smoothedAngle % TWO_PI) + TWO_PI) % TWO_PI;
          const frameIndex = Math.round((normalizedAngle / TWO_PI) * TOTAL_FRAMES) % TOTAL_FRAMES;
          nextImage = directionalImages[frameIndex] || centerImage;
        } else {
          // Keep smoothedAngle primed to cursor angle while inside deadzone so exiting has zero snap
          if (dist > 4) {
            smoothedAngle = Math.atan2(dy, dx);
            angleInitialized = true;
          }
        }

        // Draw EXACTLY ONE crisp frame at 100% opacity — zero alpha-blending, zero ghosting
        if (nextImage && (nextImage !== lastDrawnImage || resized)) {
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.globalAlpha = 1.0;
          ctx.globalCompositeOperation = 'source-over';
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.fillStyle = BG_HEX;
          ctx.fillRect(0, 0, vw, vh);
          ctx.drawImage(nextImage, drawX, drawY, drawW, drawH);
          lastDrawnImage = nextImage;
        }
      } else if (resized || lastWidth === 0) {
        ctx.fillStyle = BG_HEX;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      isCancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [onReadyChange]);

  const progress = Math.min(100, Math.round((loadedCount / (TOTAL_FRAMES + 1)) * 100));

  return (
    <div className="canvas-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="character-canvas" />
      {progress < 100 && (
        <div className="preload-pill" role="status">
          <span className="preload-dot" />
          <span>Calibrating Studio Frames · {progress}%</span>
        </div>
      )}
    </div>
  );
}
