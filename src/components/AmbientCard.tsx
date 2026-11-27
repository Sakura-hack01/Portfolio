import type { ReactNode } from 'react';
import { useRef } from 'react';
import { motion } from 'framer-motion';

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

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    node.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onClick={onClick}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={interactive ? { y: -4 } : undefined}
      transition={{
        type: 'spring',
        stiffness: 120,
        damping: 20,
        delay,
      }}
      className={`group relative overflow-hidden rounded-2xl glass-surface transition-colors duration-300 ${className}`}
    >
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), var(--glow-spotlight), transparent 62%)',
          }}
        />
      )}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            boxShadow: 'inset 0 0 0 1px rgba(56, 189, 248, 0.24)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
