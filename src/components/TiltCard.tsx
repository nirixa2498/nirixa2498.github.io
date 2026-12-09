import { useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 7,
  glowColor = 'rgba(164, 129, 17, 0.22)',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transformStyle, setTransformStyle] = useState<string>(
    'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransformStyle(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.014, 1.014, 1.014)`
    );
    setSheen({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transformStyle,
        transformStyle: 'preserve-3d',
        transition: sheen.active
          ? 'transform 90ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 240ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Dynamic inner radial spotlight */}
      <div
        aria-hidden="true"
        style={{
          opacity: sheen.active ? 1 : 0,
          background: `radial-gradient(460px circle at ${sheen.x}% ${sheen.y}%, ${glowColor}, transparent 62%)`,
        }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
      />
      {/* Subtle 8D prismatic edge rim */}
      <div
        aria-hidden="true"
        style={{
          opacity: sheen.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${sheen.x}% ${sheen.y}%, rgba(212, 175, 55, 0.35), rgba(34, 211, 238, 0.18) 45%, transparent 72%)`,
          WebkitMask:
            'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-200"
      />
      {children}
    </div>
  );
}
