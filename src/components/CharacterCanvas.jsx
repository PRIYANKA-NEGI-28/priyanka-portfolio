import { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 64;
const TWO_PI = Math.PI * 2;
const DEG_TO_RAD = Math.PI / 180;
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

// Short idle detection delay before smoothly returning gaze to neutral center.webp
const POINTER_PAUSE_MS = 85; // Switch from fast active gain to soft follow-through deceleration
const IDLE_DELAY_MS = 1100; // Delay after last pointer movement before returning to neutral
const WAKE_MOVE_THRESHOLD_SQ = 6.25; // 2.5px movement threshold ignores stationary sensor noise
const NEUTRAL_HANDOFF_RAD = 13 * DEG_TO_RAD; // Angle distance from frontal anchor to step onto center.webp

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
 * Selects the nearest frontal-facing anchor angle in the same quadrant as `angle`
 * so transitioning into or out of `center.webp` steps smoothly through aligned frames
 * without crossing octant seams or jumping 90 degrees in one frame.
 */
function getQuadrantFrontalAnchor(angle) {
  const deg = (((angle * 180) / Math.PI) % 360 + 360) % 360; // [0, 360)
  if (deg > 15 && deg <= 108) {
    // Lower-right / bottom quadrant -> near-frontal downward gaze (frame ~15, F72)
    return 84 * DEG_TO_RAD;
  }
  if (deg > 108 && deg <= 168) {
    // Lower-left quadrant -> near-frontal lower-left gaze (frame ~21, F22)
    return 120 * DEG_TO_RAD;
  }
  if (deg > 168 && deg <= 270) {
    // Left / upper-left quadrant -> near-frontal upper-left gaze (frame ~46, F30)
    return -102 * DEG_TO_RAD;
  }
  // Right / upper-right quadrant -> near-frontal upper-right gaze (frame ~50, F34)
  return -78 * DEG_TO_RAD;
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

    // Pointer & state machine ('neutral' | 'tracking' | 'returning')
    const pointer = {
      x: layout.vw * 0.5,
      y: layout.vh * 0.42,
      lastActiveX: layout.vw * 0.5,
      lastActiveY: layout.vh * 0.42,
      lastMoveTime: 0,
      hasMoved: false,
    };

    let mode = 'neutral';
    let isHeroVisible = true;
    let inDeadzone = true;
    let smoothedAngle = 0;
    let angleInitialized = false;
    let activeFrameIdx = -1;
    let lastDrawnBitmap = null;
    let lastTime = 0;
    let rafId = 0;
    let idleTimerId = 0;

    const clearIdleTimer = () => {
      if (idleTimerId) {
        window.clearTimeout(idleTimerId);
        idleTimerId = 0;
      }
    };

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

    const angleToRingIndex = (angleRad, hysteresis) => {
      const normalized = ((angleRad % TWO_PI) + TWO_PI) % TWO_PI;
      const continuousIdx = (normalized / TWO_PI) * TOTAL_FRAMES;
      const candidateIdx = Math.round(continuousIdx) % TOTAL_FRAMES;
      if (
        activeFrameIdx === -1 ||
        circularFrameDistance(continuousIdx, activeFrameIdx) >= hysteresis
      ) {
        activeFrameIdx = candidateIdx;
      }
      return activeFrameIdx;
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
        mode = 'neutral';
      } else if (inDeadzone) {
        if (distSq > layout.exitDeadzoneSq) {
          inDeadzone = false;
        }
      } else if (distSq <= layout.enterDeadzoneSq) {
        inDeadzone = true;
        mode = 'neutral';
        clearIdleTimer();
      }

      let nextBitmap = centerBitmap;
      let needsAnotherFrame = false;

      if (mode === 'tracking' && !inDeadzone) {
        const targetAngle = Math.atan2(dy, dx);

        if (!angleInitialized) {
          // Smoothly emerge from nearest frontal pose rather than jumping 90 deg on first frame
          const anchor = getQuadrantFrontalAnchor(targetAngle);
          smoothedAngle =
            Math.abs(shortestAngleDelta(anchor, targetAngle)) > NEUTRAL_HANDOFF_RAD
              ? anchor
              : targetAngle;
          angleInitialized = true;
          needsAnotherFrame = true;
        } else {
          const delta = shortestAngleDelta(smoothedAngle, targetAngle);
          const absDelta = Math.abs(delta);
          const sinceMoveMs = now - pointer.lastMoveTime;

          if (absDelta > 0.012) {
            // Responsive tracking while pointer moves; gentle follow-through deceleration when pointer stops
            let baseGain;
            if (sinceMoveMs > POINTER_PAUSE_MS) {
              baseGain = 0.14;
            } else if (absDelta < 0.06) {
              baseGain = 0.25;
            } else {
              baseGain = Math.min(0.54, 0.34 + absDelta * 0.16);
            }

            const stepFactor = 1 - Math.pow(1 - baseGain, dt / 16.667);
            smoothedAngle += delta * stepFactor;
            needsAnotherFrame = Math.abs(delta * (1 - stepFactor)) > 0.012;
          } else {
            smoothedAngle = targetAngle;
          }
        }

        const idx = angleToRingIndex(smoothedAngle, FRAME_HYSTERESIS);
        nextBitmap = resolveDirectionalBitmap(idx);
      } else if (mode === 'returning' && !inDeadzone) {
        // Smoothly rotate head back along quadrant-safe arc toward frontal alignment before center.webp
        const frontalAnchor = getQuadrantFrontalAnchor(smoothedAngle);
        const delta = shortestAngleDelta(smoothedAngle, frontalAnchor);
        const absDelta = Math.abs(delta);

        if (absDelta > NEUTRAL_HANDOFF_RAD) {
          const returnStep = 1 - Math.pow(1 - 0.13, dt / 16.667);
          smoothedAngle += delta * returnStep;
          const idx = angleToRingIndex(smoothedAngle, 0.52);
          nextBitmap = resolveDirectionalBitmap(idx);
          needsAnotherFrame = true;
        } else {
          // Head is now frontally aligned — settle cleanly onto neutral eye-contact frame
          mode = 'neutral';
          angleInitialized = false;
          activeFrameIdx = -1;
          nextBitmap = centerBitmap;
          needsAnotherFrame = false;
        }
      } else {
        // Neutral eye-contact state (center.webp)
        mode = 'neutral';
        activeFrameIdx = -1;
        angleInitialized = false;
        nextBitmap = centerBitmap;
        needsAnotherFrame = false;
      }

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

      // Continue rAF loop ONLY when actively converging or transitioning to neutral; 0% CPU when idle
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

    const scheduleIdleReturn = () => {
      clearIdleTimer();
      idleTimerId = window.setTimeout(() => {
        idleTimerId = 0;
        if (isCancelled) return;
        if (mode === 'tracking' && !inDeadzone) {
          mode = 'returning';
          wakeRenderLoop();
        }
      }, IDLE_DELAY_MS);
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
                // Ignore aborted fetch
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

    const onPointerInput = (clientX, clientY) => {
      if (pointer.hasMoved && mode === 'neutral' && !inDeadzone) {
        const moveDx = clientX - pointer.lastActiveX;
        const moveDy = clientY - pointer.lastActiveY;
        if (moveDx * moveDx + moveDy * moveDy < WAKE_MOVE_THRESHOLD_SQ) {
          return;
        }
      }

      pointer.x = clientX;
      pointer.y = clientY;
      pointer.lastActiveX = clientX;
      pointer.lastActiveY = clientY;
      pointer.lastMoveTime = performance.now();
      pointer.hasMoved = true;

      if (mode === 'returning') {
        // Seamlessly reverse from current mid-return angle back toward new cursor target
        mode = 'tracking';
        angleInitialized = true;
      } else if (mode === 'neutral') {
        mode = 'tracking';
        angleInitialized = false;
      }

      scheduleIdleReturn();
      wakeRenderLoop();
    };

    const handlePointerMove = (e) => {
      onPointerInput(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        onPointerInput(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleMouseLeave = () => {
      clearIdleTimer();
      if (mode === 'tracking' && !inDeadzone) {
        // Smoothly glide back to neutral instead of snapping when cursor exits window
        mode = 'returning';
      } else {
        pointer.hasMoved = false;
        mode = 'neutral';
      }
      wakeRenderLoop();
    };

    const handleScroll = () => {
      layout.scrollY = window.scrollY;
      if (isHeroVisible && mode === 'tracking') {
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
              } else {
                if (rafId) {
                  cancelAnimationFrame(rafId);
                  rafId = 0;
                  lastTime = 0;
                }
                clearIdleTimer();
                mode = 'neutral';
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
      clearIdleTimer();
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleWindowResize);
      document.removeEventListener('mouseleave', handleMouseLeave);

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
