import { useEffect } from 'react';

/**
 * Adds the `is-visible` class to every `.reveal` element when it
 * enters the viewport. Re-scans whenever `deps` change so dynamically
 * rendered content (e.g. project cards) is picked up.
 */
export function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
