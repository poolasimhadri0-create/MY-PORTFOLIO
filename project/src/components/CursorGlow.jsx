import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [target, setTarget] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse/trackpad), not mobile touch
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      return;
    }
    setEnabled(true);

    const onMouseMove = (e) => {
      setTarget({ x: e.clientX, y: e.clientY });
    };

    const onMouseOver = (e) => {
      const el = e.target;
      const isInteractive =
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.closest('a') ||
        el.closest('button') ||
        el.classList.contains('interactive-glow');
      setIsHovering(Boolean(isInteractive));
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  // Smooth linear interpolation (lerp) loop using requestAnimationFrame
  useEffect(() => {
    if (!enabled) return;
    let animationFrameId;

    const render = () => {
      setPos((prev) => {
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        // 0.15 lerp factor for silky smooth trailing
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [enabled, target]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 transition-all duration-300 ease-out"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Outer soft ambient halo */}
      <div
        className={`rounded-full bg-gradient-to-r from-brand-cyan/25 to-brand-blue/25 blur-2xl transition-all duration-300 ${
          isHovering ? 'h-36 w-36 opacity-90 scale-125' : 'h-24 w-24 opacity-60 scale-100'
        }`}
      />
      {/* Inner sharp core */}
      <div
        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-cyan blur-[2px] transition-all duration-300 ${
          isHovering ? 'h-3 w-3 opacity-90 shadow-[0_0_15px_#00f2fe]' : 'h-1.5 w-1.5 opacity-50'
        }`}
      />
    </div>
  );
}
