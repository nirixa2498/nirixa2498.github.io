import { useEffect, useRef, useState } from 'react';

interface UseFadeInUpOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useFadeInUp<T extends HTMLElement = HTMLDivElement>(
  options: UseFadeInUpOptions = {}
) {
  const { threshold = 0.12, rootMargin = '0px 0px -36px 0px' } = options;
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  const fadeInUpClass = `fade-in-up ${isVisible ? 'fade-in-up-visible' : ''}`;

  return { ref, isVisible, fadeInUpClass };
}
