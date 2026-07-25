import { useEffect, useState, useRef } from 'react';

/**
 * Animated counter that counts up from 0 to target numeric value
 * when it scrolls into the viewport. Supports percentages and suffixes/prefixes.
 */
export default function AnimatedCounter({ value, duration = 1500, className = '' }) {
  const [display, setDisplay] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  // Parse numeric part and prefix/suffix (e.g. "94%" -> number: 94, suffix: "%")
  const numericMatch = String(value).match(/(\D*)(\d+(?:\.\d+)?)(\D*)/);
  const prefix = numericMatch ? numericMatch[1] : '';
  const targetNum = numericMatch ? parseFloat(numericMatch[2]) : 0;
  const suffix = numericMatch ? numericMatch[3] : '';
  const isFloat = String(targetNum).includes('.');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated || targetNum === 0) {
      if (!hasAnimated && numericMatch) {
        setDisplay(`${prefix}0${suffix}`);
      }
      return;
    }

    let startTime = null;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Cubic ease out for smooth deceleration at the end
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = targetNum * easeOut;

      const formatted = isFloat ? current.toFixed(1) : Math.round(current).toString();
      setDisplay(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setDisplay(`${prefix}${targetNum}${suffix}`);
      }
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hasAnimated, targetNum, duration, prefix, suffix, isFloat, numericMatch]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
