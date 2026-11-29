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
    let hoveredInteractive = null;
    let isVisible = false;
    let isPressed = false;
    let rafId = 0;

    const updateVisibility = (visible) => {
      isVisible = visible;
      const opacity = visible ? '1' : '0';
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!isVisible) updateVisibility(true);

      const interactive = e.target.closest('a, button, [data-magnetic]');
      if (interactive !== hoveredInteractive) {
        if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
          hoveredInteractive.style.transform = '';
        }
        hoveredInteractive = interactive;
        ring.classList.toggle('is-hovered', Boolean(hoveredInteractive));
        dot.classList.toggle('is-hovered', Boolean(hoveredInteractive));
      }

      if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
        const rect = hoveredInteractive.getBoundingClientRect();
        const relX = e.clientX - (rect.left + rect.width / 2);
        const relY = e.clientY - (rect.top + rect.height / 2);
        hoveredInteractive.style.transform = `translate(${(relX * 0.18).toFixed(2)}px, ${(relY * 0.22).toFixed(2)}px)`;
      }
    };

    const handleMouseDown = () => {
      isPressed = true;
      ring.classList.add('is-pressed');
    };

    const handleMouseUp = () => {
      isPressed = false;
      ring.classList.remove('is-pressed');
    };

    const handleMouseLeave = () => {
      updateVisibility(false);
      if (hoveredInteractive && hoveredInteractive.dataset.magnetic !== undefined) {
        hoveredInteractive.style.transform = '';
      }
      hoveredInteractive = null;
    };

    const animate = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.18;
      ringPos.y += (mouse.y - ringPos.y) * 0.18;

      dot.style.transform = `translate(${mouse.x.toFixed(2)}px, ${mouse.y.toFixed(2)}px) translate(-50%, -50%)`;

      const scale = isPressed ? 0.86 : hoveredInteractive ? 1.65 : 1;
      ring.style.transform = `translate(${ringPos.x.toFixed(2)}px, ${ringPos.y.toFixed(2)}px) translate(-50%, -50%) scale(${scale})`;

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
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
