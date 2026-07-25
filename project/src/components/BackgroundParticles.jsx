import { useMemo } from 'react';

export default function BackgroundParticles({ count = 22 }) {
  // Generate deterministic random positions and animation parameters
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = Math.floor(Math.random() * 4) + 2; // 2px to 5px
      const left = Math.floor(Math.random() * 96) + 2; // 2% to 98%
      const top = Math.floor(Math.random() * 96) + 2; // 2% to 98%
      const duration = Math.floor(Math.random() * 8) + 6; // 6s to 14s
      const delay = (Math.random() * 5).toFixed(1);
      const isCyan = i % 2 === 0;

      return {
        id: i,
        size,
        left,
        top,
        duration,
        delay,
        color: isCyan ? '#00f2fe' : '#4facfe',
        shadow: isCyan ? '0 0 10px #00f2fe' : '0 0 10px #4facfe',
      };
    });
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-15 overflow-hidden opacity-45">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            backgroundColor: p.color,
            boxShadow: p.shadow,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
