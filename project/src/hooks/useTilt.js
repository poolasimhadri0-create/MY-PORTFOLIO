import { useRef, useState, useCallback } from 'react';

/**
 * A hook that provides 3D card tilt physics and specular glare calculation on mouse hover.
 */
export function useTilt({
  maxDeg = 12,
  perspective = 1000,
  scale = 1.02,
  speed = 400,
  glareOpacity = 0.25,
} = {}) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
    transition: `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`,
  });
  const [glareStyle, setGlareStyle] = useState({
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    borderRadius: 'inherit',
    background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0), transparent 70%)',
    opacity: 0,
    transition: `opacity ${speed}ms ease-out`,
    zIndex: 10,
  });

  const onMouseMove = useCallback(
    (e) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Calculate tilt angles
      const rotateX = ((y - centerY) / centerY) * -maxDeg;
      const rotateY = ((x - centerX) / centerX) * maxDeg;

      // Calculate glare percentage position
      const percentX = (x / rect.width) * 100;
      const percentY = (y / rect.height) * 100;

      setStyle({
        transform: `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`,
        transition: 'transform 100ms ease-out', // Fast follow during move
      });

      setGlareStyle((prev) => ({
        ...prev,
        background: `radial-gradient(circle at ${percentX.toFixed(1)}% ${percentY.toFixed(1)}%, rgba(255, 255, 255, ${glareOpacity}), transparent 60%)`,
        opacity: 1,
        transition: 'opacity 150ms ease-out',
      }));
    },
    [maxDeg, perspective, scale, glareOpacity]
  );

  const onMouseLeave = useCallback(() => {
    setStyle({
      transform: `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`,
      transition: `transform ${speed}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`,
    });
    setGlareStyle((prev) => ({
      ...prev,
      opacity: 0,
      transition: `opacity ${speed}ms ease-out`,
    }));
  }, [perspective, speed]);

  const onMouseEnter = useCallback(() => {
    setStyle((prev) => ({
      ...prev,
      transition: 'transform 150ms ease-out',
    }));
  }, []);

  return {
    ref,
    tiltProps: {
      onMouseMove,
      onMouseLeave,
      onMouseEnter,
      style,
    },
    glareStyle,
  };
}
