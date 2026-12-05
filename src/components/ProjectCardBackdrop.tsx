import { motion } from 'framer-motion';

interface ProjectCardBackdropProps {
  projectId: string;
}

export function ProjectCardBackdrop({ projectId }: ProjectCardBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.26] transition-opacity duration-500 group-hover:opacity-[0.42]"
    >
      {renderBackdropArt(projectId)}
      <div
        className="absolute inset-0"
        style={{
          background: 'var(--card-backdrop-scrim)',
        }}
      />
    </div>
  );
}

function renderBackdropArt(projectId: string) {
  switch (projectId) {
    case 'neural-flow-connectome':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="nf-glow" cx="72%" cy="28%" r="55%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#818CF8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#nf-glow)" />
          <motion.path
            d="M -20 190 C 110 80, 230 260, 360 130 C 460 35, 530 195, 630 105"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeDasharray="10 6"
            animate={{ strokeDashoffset: [0, -64] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -20 240 C 140 130, 260 310, 410 175 C 500 95, 560 220, 630 155"
            fill="none"
            stroke="#818CF8"
            strokeWidth="1.3"
            strokeDasharray="8 8"
            animate={{ strokeDashoffset: [0, 64] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 40 90 Q 220 160 380 70 T 580 120"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="1.1"
            opacity="0.7"
            animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.3, 0.85, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          {[
            { cx: 145, cy: 135, r: 4, c: '#38BDF8' },
            { cx: 285, cy: 185, r: 5, c: '#818CF8' },
            { cx: 365, cy: 130, r: 4.5, c: '#2DD4BF' },
            { cx: 485, cy: 115, r: 5, c: '#38BDF8' },
          ].map((node, i) => (
            <motion.circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r={node.r}
              fill={node.c}
              animate={{ cy: [node.cy - 8, node.cy + 8, node.cy - 8], opacity: [0.45, 0.95, 0.45] }}
              transition={{ duration: 3.8 + i * 0.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </svg>
      );

    case 'aegis-05m':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="aegis-rad" cx="78%" cy="32%" r="55%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.1" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#aegis-rad)" />
          <motion.g
            style={{ originX: '440px', originY: '130px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          >
            <circle cx="440" cy="130" r="110" fill="none" stroke="rgba(56,189,248,0.28)" strokeDasharray="4 6" />
            <circle cx="440" cy="130" r="68" fill="none" stroke="rgba(45,212,191,0.34)" strokeDasharray="10 6" />
            <line x1="440" y1="130" x2="548" y2="112" stroke="#2DD4BF" strokeWidth="1.5" opacity="0.7" />
          </motion.g>
          <motion.path
            d="M -30 95 Q 210 65 440 130 Q 520 155 630 140"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeDasharray="12 6"
            animate={{ strokeDashoffset: [0, -72] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M -30 175 Q 210 190 440 130 Q 520 105 630 115"
            fill="none"
            stroke="#818CF8"
            strokeWidth="1.2"
            strokeDasharray="8 6"
            animate={{ strokeDashoffset: [0, -56] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'networked-performative-dynamics':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="npd-glow" cx="72%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#npd-glow)" />
          <motion.g
            animate={{ scale: [0.96, 1.04, 0.96], opacity: [0.55, 0.9, 0.55] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '430px', originY: '130px' }}
          >
            <circle cx="360" cy="110" r="46" fill="none" stroke="#818CF8" strokeWidth="1.2" />
            <circle cx="480" cy="145" r="54" fill="none" stroke="#38BDF8" strokeWidth="1.2" />
            <circle cx="410" cy="210" r="38" fill="none" stroke="#10B981" strokeWidth="1.2" />
            <line x1="360" y1="110" x2="480" y2="145" stroke="#38BDF8" strokeWidth="1" opacity="0.7" />
            <line x1="480" y1="145" x2="410" y2="210" stroke="#10B981" strokeWidth="1" opacity="0.7" />
            <line x1="360" y1="110" x2="410" y2="210" stroke="#818CF8" strokeWidth="1" opacity="0.7" />
          </motion.g>
          <motion.path
            d="M 20 250 C 150 245, 250 180, 360 155 C 450 135, 520 128, 590 122"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, -48] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'pragatigati-lakehouse':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="pg-glow" cx="75%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.1" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#pg-glow)" />
          <motion.path
            d="M 80 280 Q 220 90 380 150 T 560 80"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.5"
            strokeDasharray="10 6"
            animate={{ strokeDashoffset: [0, -64] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
          <motion.path
            d="M 120 140 Q 290 250 470 115"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.3"
            strokeDasharray="6 6"
            animate={{ strokeDashoffset: [0, 48] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          {[
            { x: 240, y: 120 },
            { x: 380, y: 150 },
            { x: 470, y: 115 },
          ].map((pt, idx) => (
            <motion.circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r="18"
              fill="none"
              stroke="#10B981"
              strokeWidth="1.2"
              animate={{ r: [8, 28], opacity: [0.85, 0] }}
              transition={{ duration: 2.8, delay: idx * 0.7, repeat: Infinity, ease: 'easeOut' }}
            />
          ))}
        </svg>
      );

    case 'materials-discovery-oqmd':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="md-glow" cx="76%" cy="32%" r="55%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#2DD4BF" stopOpacity="0.12" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#md-glow)" />
          <motion.g
            style={{ originX: '445px', originY: '130px' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          >
            <polygon
              points="445,55 510,92 510,168 445,205 380,168 380,92"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.3"
            />
            <polygon
              points="445,82 486,106 486,154 445,178 404,154 404,106"
              fill="none"
              stroke="#2DD4BF"
              strokeWidth="1.1"
            />
            <line x1="445" y1="55" x2="445" y2="205" stroke="#818CF8" strokeWidth="0.9" opacity="0.65" />
            <line x1="380" y1="92" x2="510" y2="168" stroke="#818CF8" strokeWidth="0.9" opacity="0.65" />
            <line x1="510" y1="92" x2="380" y2="168" stroke="#818CF8" strokeWidth="0.9" opacity="0.65" />
          </motion.g>
          <motion.path
            d="M 20 220 C 120 140, 210 260, 320 180 C 420 110, 500 220, 590 155"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="1.2"
            opacity="0.7"
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      );

    case 'vigil-ai':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="va-glow" cx="72%" cy="32%" r="55%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.1" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#va-glow)" />
          <motion.path
            d="M -20 175 L 110 175 L 135 120 L 160 220 L 185 155 L 220 175 L 340 175 L 365 85 L 392 245 L 420 148 L 448 175 L 620 175"
            fill="none"
            stroke="#10B981"
            strokeWidth="1.7"
            strokeDasharray="16 8"
            animate={{ strokeDashoffset: [0, -96] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
          />
          <motion.rect
            x="0"
            y="0"
            width="90"
            height="360"
            fill="url(#va-glow)"
            animate={{ x: [-90, 620] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'career-mind':
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="cm-glow" cx="75%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#818CF8" stopOpacity="0.32" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#cm-glow)" />
          {[52, 88, 124].map((radius, idx) => (
            <motion.circle
              key={radius}
              cx="450"
              cy="140"
              r={radius}
              fill="none"
              stroke={idx === 1 ? '#38BDF8' : '#818CF8'}
              strokeWidth="1.2"
              strokeDasharray="12 10"
              animate={{ rotate: idx % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 16 + idx * 5, repeat: Infinity, ease: 'linear' }}
              style={{ originX: '450px', originY: '140px' }}
            />
          ))}
          <motion.path
            d="M 40 240 C 170 210, 290 120, 450 140"
            fill="none"
            stroke="#2DD4BF"
            strokeWidth="1.4"
            strokeDasharray="8 6"
            animate={{ strokeDashoffset: [0, -56] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );

    case 'opti-cache':
    default:
      return (
        <svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="oc-glow" cx="74%" cy="34%" r="58%">
              <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.28" />
              <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.12" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="600" height="360" fill="url(#oc-glow)" />
          {[0, 1, 2, 3, 4].map((row) => (
            <motion.rect
              key={row}
              x={310 + (row % 2) * 32}
              y={58 + row * 38}
              width="195"
              height="22"
              rx="6"
              fill="none"
              stroke={row < 3 ? '#2DD4BF' : '#38BDF8'}
              strokeWidth="1.2"
              animate={{ opacity: [0.25, 0.9, 0.25], x: [310 + (row % 2) * 24, 326 + (row % 2) * 24, 310 + (row % 2) * 24] }}
              transition={{ duration: 2.8, delay: row * 0.35, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
          <motion.path
            d="M 20 135 L 310 135"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeDasharray="8 6"
            animate={{ strokeDashoffset: [0, -56] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      );
  }
}
