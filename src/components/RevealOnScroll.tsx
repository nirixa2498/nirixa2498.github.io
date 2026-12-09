import type { ReactNode } from 'react';
import { useFadeInUp } from '../hooks/useFadeInUp';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
}: RevealOnScrollProps) {
  const { ref, isVisible, fadeInUpClass } = useFadeInUp<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: isVisible ? `${delayMs}ms` : '0ms',
      }}
      className={`${fadeInUpClass} ${className}`}
    >
      {children}
    </div>
  );
}
