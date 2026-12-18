import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;
const TWO_PI = Math.PI * 2;
const SOURCE_WIDTH = 1920;
const SOURCE_HEIGHT = 1080;
const BG_HEX = '#2a0509';
const CACHE_REV = 'wine3';

// Normalized face center in the 1920x1080 source frame
const FACE_CENTER_NORM_X = 0.495;
const FACE_CENTER_NORM_Y = 0.418;

// Radial hysteresis around the ~12% eye-contact deadzone prevents edge snapping
const ENTER_DEADZONE_RATIO = 0.112;
const EXIT_DEADZONE_RATIO = 0.128;

// Angular frame hysteresis (0.61 vs 0.50 half-step) eliminates boundary flicker
const FRAME_HYSTERESIS = 0.61;

// Duplicate ring indices that share identical extracted source frames (saves 7 fetches & ~58 MB RAM)
const CANONICAL_FRAME_INDEX = (() => {
  const map = Array.from({ length: TOTAL_FRAMES }, (_, i) => i);
  const duplicatePairs = [
    [16, 17],
    [18, 19],
    [20, 21],
    [22, 23],
    [40, 41],
    [43, 44],
    [46, 47],
  ];
  for (const [primary, dup] of duplicatePairs) {
    map[dup] = primary;
  }
  return map;
})();

// Staged priority decode order: 8 compass anchors first, then midpoints, then remaining fine steps
const PRIORITY_INDICES = (() => {
  const ordered = [];
  const seen = new Set();
  for (const step of [8, 4, 2, 1]) {
    for (let i = 0; i < TOTAL_FRAMES; i += step) {
      const canonical = CANONICAL_FRAME_INDEX[i];
      if (!seen.has(canonical)) {
        seen.add(canonical);
        ordered.push(canonical);
      }
    }
  }
  return ordered;
})();

function shortestAngleDelta(current, target) {
  return (((target - current + Math.PI) % TWO_PI) + TWO_PI) % TWO_PI - Math.PI;
}

function circularFrameDistance(continuousIdx, discreteIdx) {
  const diff = Math.abs(continuousIdx - discreteIdx) % TOTAL_FRAMES;
  return diff > TOTAL_FRAMES * 0.5 ? TOTAL_FRAMES - diff : diff;
}

/**
 * Decodes a WebP off the main thread into a GPU-ready ImageBitmap so ctx.drawImage
 * never stalls on synchronous main-thread decoding or Blink LRU cache eviction.
 */
async function decodeFrameBitmap(url, signal) {
  if (typeof window.createImageBitmap === 'function') {
    const res = await fetch(url, { signal, cache: 'force-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    return createImageBitmap(blob, {
      premultiplyAlpha: 'none',
      colorSpaceConversion: 'default',
    });
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(() => resolve(img)).catch(() => resolve(img));
      } else {
        resolve(img);
      }
    };
    img.onerror = reject;
  });
}

export default function CharacterCanvas({ onReadyChange }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressTextRef = useRef(null);
  const onReadyRef = useRef(onReadyChange);
  const [isFullyLoaded, setIsFullyLoaded] = useState(false);

  onReadyRef.current = onReadyChange;

  useEffect(() => {
    let isCancelled = false;
    const abortController = new AbortController();
    const { signal } = abortController;

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return undefined;

    const ctx = canvas.getContext('2d', { alpha: false });

    const directionalBitmaps = new Array(TOTAL_FRAMES).fill(null);
    const allocatedBitmaps = [];
    let centerBitmap = null;

    // Cached layout & cover projection metrics — zero getBoundingClientRect() inside rAF
    const layout = {
      vw: window.innerWidth,
      vh: window.innerHeight,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      scrollY: window.scrollY,
      stageTop: 0,
      stageLeft: 0,
      drawX: 0,
      drawY: 0,
      drawW: window.innerWidth,
      drawH: window.innerHeight,
      faceCenterX: window.innerWidth * 0.5,
      faceCenterY: window.innerHeight * 0.42,
      enterDeadzoneSq: 0,
      exitDeadzoneSq: 0,
      needsResize: true,
    };

    const recomputeProjection = (width, height) => {
      const vw = width || window.innerWidth;
      const vh = height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const scale = Math.max(vw / SOURCE_WIDTH, vh / SOURCE_HEIGHT);
      const drawW = SOURCE_WIDTH * scale;
      const drawH = SOURCE_HEIGHT * scale;
      const drawX = (vw - drawW) * 0.5;
      const drawY = (vh - drawH) * 0.5;

      const maxDim = Math.max(vw, vh);
      const enterR = maxDim * ENTER_DEADZONE_RATIO;
      const exitR = maxDim * EXIT_DEADZONE_RATIO;

      layout.vw = vw;
      layout.vh = vh;
      layout.dpr = dpr;
      layout.drawX = drawX;
      layout.drawY = drawY;
      layout.drawW = drawW;
      layout.drawH = drawH;
      layout.faceCenterX = drawX + drawW * FACE_CENTER_NORM_X;
      layout.faceCenterY = drawY + drawH * FACE_CENTER_NORM_Y;
      layout.enterDeadzoneSq = enterR * enterR;
      layout.exitDeadzoneSq = exitR * exitR;
      layout.needsResize = true;
    };

    const syncStagePosition = () => {
      const rect = stage.getBoundingClientRect();
      layout.scrollY = window.scrollY;
      layout.stageTop = rect.top + layout.scrollY;
      layout.stageLeft = rect.left + window.scrollX;
      recomputeProjection(rect.width, rect.height);
    };

    syncStagePosition();

    // Pointer state stored purely in mutable variables (zero React re-renders)
    const pointer = {
      x: layout.vw * 0.5,
      y: layout.vh * 0.42,
      hasMoved: false,
    };

    let isHeroVisible = true;
    let inDeadzone = true;
    let smoothedAngle = 0;
    let angleInitialized = false;
    let activeFrameIdx = -1;
    let lastDrawnBitmap = null;
    let lastTime = 0;
    let rafId = 0;

    // Nearest loaded frame fallback prevents blank frames or stalls while background frames finish
    const resolveDirectionalBitmap = (targetIdx) => {
      const direct = directionalBitmaps[targetIdx];
      if (direct) return direct;
      for (let offset = 1; offset <= 32; offset += 1) {
        const cw = directionalBitmaps[(targetIdx + offset) % TOTAL_FRAMES];
        if (cw) return cw;
        const ccw = directionalBitmaps[(targetIdx - offset + TOTAL_FRAMES) % TOTAL_FRAMES];
        if (ccw) return ccw;
      }
      return centerBitmap;
    };

    const render = (now) => {
      rafId = 0;
      if (isCancelled || !isHeroVisible) return;

      const dt = lastTime === 0 ? 16.667 : Math.min(40, Math.max(4, now - lastTime));
      lastTime = now;

      if (layout.needsResize) {
        const targetPixelW = Math.round(layout.vw * layout.dpr);
        const targetPixelH = Math.round(layout.vh * layout.dpr);
        if (canvas.width !== targetPixelW || canvas.height !== targetPixelH) {
          canvas.width = targetPixelW;
          canvas.height = targetPixelH;
          ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'medium';
          lastDrawnBitmap = null;
        }
        layout.needsResize = false;
      }

      const localX = pointer.x - layout.stageLeft;
      const localY = pointer.y + layout.scrollY - layout.stageTop;
      const dx = localX - layout.faceCenterX;
      const dy = localY - layout.faceCenterY;
      const distSq = dx * dx + dy * dy;

      if (!pointer.hasMoved) {
        inDeadzone = true;
      } else if (inDeadzone) {
        if (distSq > layout.exitDeadzoneSq) {
          inDeadzone = false;
        }
      } else if (distSq <= layout.enterDeadzoneSq) {
        inDeadzone = true;
      }

      let nextBitmap = centerBitmap;
      let needsAnotherFrame = false;

      if (!inDeadzone) {
        const targetAngle = Math.atan2(dy, dx);
        if (!angleInitialized) {
          smoothedAngle = targetAngle;
          angleInitialized = true;
        } else {
          const delta = shortestAngleDelta(smoothedAngle, targetAngle);
          const absDelta = Math.abs(delta);

          if (absDelta > 0.0025) {
            // Adaptive low-latency gain: ultra-responsive on sweeps, calm on micro-tremors
            const adaptiveBase =
              absDelta < 0.06 ? 0.25 : Math.min(0.56, 0.34 + absDelta * 0.16);
            const stepFactor = 1 - Math.pow(1 - adaptiveBase, dt / 16.667);
            smoothedAngle += delta * stepFactor;
            needsAnotherFrame = Math.abs(delta * (1 - stepFactor)) > 0.0025;
          } else {
            smoothedAngle = targetAngle;
          }
        }

        const normalizedAngle = ((smoothedAngle % TWO_PI) + TWO_PI) % TWO_PI;
        const continuousIdx = (normalizedAngle / TWO_PI) * TOTAL_FRAMES;
        const candidateIdx = Math.round(continuousIdx) % TOTAL_FRAMES;

        if (
          activeFrameIdx === -1 ||
          circularFrameDistance(continuousIdx, activeFrameIdx) >= FRAME_HYSTERESIS
        ) {
          activeFrameIdx = candidateIdx;
        }

        nextBitmap = resolveDirectionalBitmap(activeFrameIdx);
      } else {
        // Keep smoothedAngle aligned with cursor inside deadzone so exiting has zero delay or snap
        if (distSq > 16) {
          smoothedAngle = Math.atan2(dy, dx);
          angleInitialized = true;
          activeFrameIdx = -1;
        }
      }

      // Draw ONE crisp opaque frame — skip redundant fillRect & skip if bitmap unchanged
      if (nextBitmap && nextBitmap !== lastDrawnBitmap) {
        ctx.drawImage(
          nextBitmap,
          layout.drawX,
          layout.drawY,
          layout.drawW,
          layout.drawH
        );
        lastDrawnBitmap = nextBitmap;
      } else if (!nextBitmap && !lastDrawnBitmap) {
        ctx.fillStyle = BG_HEX;
        ctx.fillRect(0, 0, layout.vw, layout.vh);
      }

      // Demand-driven loop: sleep at 0% CPU once settled, wake immediately on next pointer input
      if (needsAnotherFrame && isHeroVisible) {
        rafId = requestAnimationFrame(render);
      } else {
        lastTime = 0;
      }
    };

    const wakeRenderLoop = () => {
      if (!rafId && !isCancelled && isHeroVisible) {
        rafId = requestAnimationFrame(render);
      }
    };

    // Staged asynchronous bitmap preloader (center -> 8 compass anchors -> full 64 ring)
    const totalUniqueToLoad = 1 + PRIORITY_INDICES.length;
    let loadedUnique = 0;

    const recordProgress = () => {
      if (isCancelled) return;
      loadedUnique += 1;
      if (progressTextRef.current) {
        const pct = Math.min(100, Math.round((loadedUnique / totalUniqueToLoad) * 100));
        progressTextRef.current.textContent = `Calibrating Studio Frames · ${pct}%`;
      }
      if (loadedUnique >= totalUniqueToLoad) {
        setIsFullyLoaded(true);
        onReadyRef.current?.(true);
      }
    };

    const assignFrameSlots = (canonicalIdx, bitmap) => {
      for (let slot = 0; slot < TOTAL_FRAMES; slot += 1) {
        if (CANONICAL_FRAME_INDEX[slot] === canonicalIdx) {
          directionalBitmaps[slot] = bitmap;
        }
      }
    };

    (async () => {
      try {
        // Stage 1: Decode center eye-contact frame immediately for instant first paint
        const centerBmp = await decodeFrameBitmap(
          `/frames/center.webp?v=${CACHE_REV}`,
          signal
        );
        if (isCancelled) {
          centerBmp?.close?.();
          return;
        }
        centerBitmap = centerBmp;
        allocatedBitmaps.push(centerBmp);
        recordProgress();
        wakeRenderLoop();

        // Stage 2: Decode directional frames in bounded worker batches of 8
        const BATCH_SIZE = 8;
        for (let start = 0; start < PRIORITY_INDICES.length; start += BATCH_SIZE) {
          if (isCancelled) return;
          const slice = PRIORITY_INDICES.slice(start, start + BATCH_SIZE);
          await Promise.all(
            slice.map(async (canonicalIdx) => {
              const padded = String(canonicalIdx).padStart(2, '0');
              try {
                const bmp = await decodeFrameBitmap(
                  `/frames/frame_${padded}.webp?v=${CACHE_REV}`,
                  signal
                );
                if (isCancelled) {
                  bmp?.close?.();
                  return;
                }
                allocatedBitmaps.push(bmp);
                assignFrameSlots(canonicalIdx, bmp);
              } catch {
                // Ignore individual aborted/failed fetch
              } finally {
                recordProgress();
              }
            })
          );
          wakeRenderLoop();
        }
      } catch {
        // Aborted on unmount
      }
    })();

    const handlePointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.hasMoved = true;
      wakeRenderLoop();
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.hasMoved = true;
        wakeRenderLoop();
      }
    };

    const handleMouseLeave = () => {
      pointer.hasMoved = false;
      wakeRenderLoop();
    };

    const handleScroll = () => {
      layout.scrollY = window.scrollY;
      if (isHeroVisible && pointer.hasMoved) {
        wakeRenderLoop();
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[0];
            if (entry) {
              recomputeProjection(entry.contentRect.width, entry.contentRect.height);
              wakeRenderLoop();
            }
          })
        : null;

    resizeObserver?.observe(stage);

    const handleWindowResize = () => {
      syncStagePosition();
      wakeRenderLoop();
    };

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isHeroVisible = entry.isIntersecting;
              if (isHeroVisible) {
                wakeRenderLoop();
              } else if (rafId) {
                cancelAnimationFrame(rafId);
                rafId = 0;
                lastTime = 0;
              }
            },
            { threshold: 0.01 }
          )
        : null;

    intersectionObserver?.observe(stage);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleWindowResize, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    wakeRenderLoop();

    return () => {
      isCancelled = true;
      abortController.abort();
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleWindowResize);
      document.removeEventListener('mouseleave', handleMouseLeave);

      // Explicitly release GPU ImageBitmap memory
      for (const bmp of allocatedBitmaps) {
        bmp?.close?.();
      }
    };
  }, []);

  return (
    <div ref={stageRef} className="canvas-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="character-canvas" />
      {!isFullyLoaded && (
        <div className="preload-pill" role="status">
          <span className="preload-dot" />
          <span ref={progressTextRef}>Calibrating Studio Frames · 0%</span>
        </div>
      )}
    </div>
  );
}
