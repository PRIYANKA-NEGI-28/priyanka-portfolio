import { useEffect, useRef, useState } from 'react';

export default function MagneticCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [isFinePointer, setIsFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mq.matches);
    const onChange = (e) => setIsFinePointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isFinePointer) return undefined;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return undefined;

    const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const ringPos = { x: mouse.x, y: mouse.y };
    let ringScale = 1;

    let hoveredInteractive = null;
    let hoveredCenter = null; // Cached center avoids getBoundingClientRect() on every pointermove
    const magCurrent = { x: 0, y: 0 };
    const magTarget = { x: 0, y: 0 };

    let isVisible = false;
    let isPressed = false;
    let lastTime = 0;
    let rafId = 0;

    const setCursorVisible = (visible) => {
      if (isVisible === visible) return;
      isVisible = visible;
      const opacity = visible ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const clearMagneticTarget = () => {
      if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
        hoveredInteractive.classList.remove('is-magnetized');
        hoveredInteractive.style.transform = '';
      }
      hoveredInteractive = null;
      hoveredCenter = null;
      magCurrent.x = 0;
      magCurrent.y = 0;
      magTarget.x = 0;
      magTarget.y = 0;
    };

    const animate = (now) => {
      rafId = 0;
      const dt = lastTime === 0 ? 16.667 : Math.min(40, Math.max(4, now - lastTime));
      lastTime = now;

      const ringLerp = 1 - Math.pow(1 - 0.22, dt / 16.667);
      const scaleLerp = 1 - Math.pow(1 - 0.26, dt / 16.667);

      const dx = mouse.x - ringPos.x;
      const dy = mouse.y - ringPos.y;
      ringPos.x += dx * ringLerp;
      ringPos.y += dy * ringLerp;

      const targetScale = isPressed ? 0.86 : hoveredInteractive ? 1.65 : 1;
      const dScale = targetScale - ringScale;
      ringScale += dScale * scaleLerp;

      // GPU-composited translate3d transforms
      dot.style.transform = `translate3d(${mouse.x.toFixed(2)}px, ${mouse.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringPos.x.toFixed(2)}px, ${ringPos.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;

      let magSettled = true;
      if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
        const mdx = magTarget.x - magCurrent.x;
        const mdy = magTarget.y - magCurrent.y;
        magCurrent.x += mdx * scaleLerp;
        magCurrent.y += mdy * scaleLerp;
        hoveredInteractive.style.transform = `translate3d(${magCurrent.x.toFixed(2)}px, ${magCurrent.y.toFixed(2)}px, 0)`;
        magSettled = Math.abs(mdx) < 0.08 && Math.abs(mdy) < 0.08;
      }

      const ringSettled =
        Math.abs(mouse.x - ringPos.x) < 0.12 &&
        Math.abs(mouse.y - ringPos.y) < 0.12 &&
        Math.abs(targetScale - ringScale) < 0.004;

      if (!ringSettled || !magSettled) {
        rafId = requestAnimationFrame(animate);
      } else {
        lastTime = 0;
      }
    };

    const wakeCursorLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    };

    const handlePointerMove = (e) => {
      if (!isVisible) {
        ringPos.x = e.clientX;
        ringPos.y = e.clientY;
        setCursorVisible(true);
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      if (hoveredInteractive && hoveredCenter) {
        const relX = e.clientX - hoveredCenter.x;
        const relY = e.clientY - hoveredCenter.y;
        magTarget.x = relX * 0.18;
        magTarget.y = relY * 0.22;
      }

      wakeCursorLoop();
    };

    // Measure interactive element bounds ONLY when entering/changing interactive target
    const handlePointerOver = (e) => {
      const interactive = e.target.closest('a, button, [data-magnetic]');
      if (interactive === hoveredInteractive) return;

      clearMagneticTarget();
      hoveredInteractive = interactive;

      const hasTarget = Boolean(hoveredInteractive);
      ring.classList.toggle('is-hovered', hasTarget);
      dot.classList.toggle('is-hovered', hasTarget);

      if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
        const rect = hoveredInteractive.getBoundingClientRect();
        hoveredCenter = {
          x: rect.left + rect.width * 0.5,
          y: rect.top + rect.height * 0.5,
        };
        hoveredInteractive.classList.add('is-magnetized');
      }

      wakeCursorLoop();
    };

    const handleScroll = () => {
      if (hoveredInteractive) {
        clearMagneticTarget();
        ring.classList.remove('is-hovered');
        dot.classList.remove('is-hovered');
      }
    };

    const handleMouseDown = () => {
      isPressed = true;
      ring.classList.add('is-pressed');
      wakeCursorLoop();
    };

    const handleMouseUp = () => {
      isPressed = false;
      ring.classList.remove('is-pressed');
      wakeCursorLoop();
    };

    const handleMouseLeave = () => {
      setCursorVisible(false);
      clearMagneticTarget();
      ring.classList.remove('is-hovered');
      dot.classList.remove('is-hovered');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearMagneticTarget();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isFinePointer]);

  if (!isFinePointer) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-aura-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-glow-dot" aria-hidden="true" />
    </>
  );
}
