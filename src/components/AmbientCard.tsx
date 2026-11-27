import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface AmbientCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
  interactive?: boolean;
}

export function AmbientCard({
  children,
  className = '',
  onClick,
  delay = 0,
  interactive = true,
}: AmbientCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    node.style.setProperty('--mx', `${x}px`);
    node.style.setProperty('--my', `${y}px`);

    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    rawRotateX.set(-ny * 1.8);
    rawRotateY.set(nx * 1.8);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={interactive ? handleMouseLeave : undefined}
      onClick={onClick}
      style={interactive ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={interactive ? { y: -5 } : undefined}
      transition={{
        type: 'spring',
        stiffness: 120,
        damping: 20,
        delay,
      }}
      className={`group relative overflow-hidden rounded-[22px] glass-surface transition-colors duration-300 ${className}`}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(520px circle at var(--mx, 50%) var(--my, 50%), var(--glow-spotlight), transparent 60%)',
          }}
        />
      )}
      {interactive && (
        <div
          aria-hidden="true"
          className="ambient-border-glow pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
