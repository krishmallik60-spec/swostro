import React from 'react';
import { motion } from 'framer-motion';

export function SwostroLogoIcon({ className = 'w-9 h-9' }) {
  return (
    <img
      src="/images/swostro-mark.png"
      alt="Swostro"
      className={`object-contain ${className}`}
    />
  );
}

export function SwostroWordmark({ dark = false, className = '' }) {
  return (
    <img
      src={dark ? '/images/swostro-logo-white.png' : '/images/swostro-logo.png'}
      alt="Swostro — Restaurant Management System"
      className={`w-auto select-none object-contain ${
        dark ? 'h-11 sm:h-12' : 'h-9 sm:h-10'
      } ${className}`}
    />
  );
}

export function ArrowRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={className}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10h11" />
      <path d="m11 5.5 4.5 4.5-4.5 4.5" />
    </svg>
  );
}

export function PlayIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.5 4.5v11l9-5.5-9-5.5Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m3.5 8.5 3 3 6-6.5" />
    </svg>
  );
}

export function CustomIcon({ name, className = 'w-6 h-6' }) {
  const props = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'qr':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <path d="M14 14h3v3h-3zM20 14v7M14 20h3" />
          <circle cx="6.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="6.5" cy="17.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tableQr':
      return (
        <svg {...props}>
          <path d="M5 19h14" />
          <path d="M7 19 8.5 5h7L17 19" />
          <rect x="9.5" y="8" width="5" height="5" rx="0.8" />
          <path d="M11 10.5h.01M13 10.5h.01M11 12h2" />
        </svg>
      );
    case 'pos':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="12" rx="2.5" />
          <path d="M8 20h8M12 16v4" />
          <path d="M7 8.5h4M7 12h2.5M14 8.5h3v3.5h-3z" />
        </svg>
      );
    case 'floor':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M3 10h8M14 10h7M11 3v18M11 15h4" />
          <circle cx="7" cy="6.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="17" cy="17.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'kds':
    case 'chef':
      return (
        <svg {...props}>
          <path d="M6 13.5V11a4 4 0 0 1 2.2-3.57 4.2 4.2 0 0 1 7.6 0A4 4 0 0 1 18 11v2.5" />
          <path d="M5.5 13.5h13v3a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-3Z" />
          <path d="M9.5 18.5v2M14.5 18.5v2" />
        </svg>
      );
    case 'inventory':
      return (
        <svg {...props}>
          <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
          <path d="m3 8 9 5 9-5M12 13v8" />
          <path d="M7.5 5.5 16.5 10.5" opacity="0.6" />
        </svg>
      );
    case 'reports':
    case 'analytics':
      return (
        <svg {...props}>
          <path d="M3 20h18" />
          <rect x="5" y="12" width="3" height="8" rx="1" />
          <rect x="10.5" y="7" width="3" height="13" rx="1" />
          <rect x="16" y="4" width="3" height="16" rx="1" />
        </svg>
      );
    case 'staff':
      return (
        <svg {...props}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
          <circle cx="17" cy="9" r="2.5" />
          <path d="M17 14c2.4 0 4.5 1.7 4.5 4.5" />
        </svg>
      );
    case 'loyalty':
      return (
        <svg {...props}>
          <path d="M20.5 12.2 12.2 20.5a2 2 0 0 1-2.8 0L3.5 14.6a2 2 0 0 1-.6-1.4V5.5a2 2 0 0 1 2-2h7.7a2 2 0 0 1 1.4.6l6.5 6.5a2 2 0 0 1 0 1.6Z" />
          <circle cx="8" cy="8" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'delivery':
      return (
        <svg {...props}>
          <circle cx="6.5" cy="17.5" r="2.8" />
          <circle cx="17.5" cy="17.5" r="2.8" />
          <path d="M6.5 17.5 10 9.5h4.5l3 8" />
          <path d="M8.5 9.5H6M13 6.5h4l1 3" />
          <rect x="4" y="5" width="4.5" height="3.5" rx="0.8" />
        </svg>
      );
    case 'restaurant':
      return (
        <svg {...props}>
          <path d="M4 10h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9Z" />
          <path d="M3 10 5.5 4h13L21 10" />
          <path d="M9.5 21v-5.5a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5V21" />
          <path d="M8 10v1.5M12 10v1.5M16 10v1.5" />
        </svg>
      );
    case 'scan':
      return (
        <svg {...props}>
          <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
          <path d="M4 12h16" strokeWidth="2.2" />
        </svg>
      );
    case 'order':
      return (
        <svg {...props}>
          <rect x="6" y="3" width="12" height="18" rx="2.5" />
          <path d="M9.5 8h5M9.5 12h5M9.5 16h3" />
          <circle cx="15" cy="16" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'enjoy':
      return (
        <svg {...props}>
          <path d="M4 14h16a8 8 0 0 1-16 0Z" />
          <path d="M2 14h20" />
          <path d="M9 9.5c0-1.5 1.2-1.5 1.2-3M14 9.5c0-1.5 1.2-1.5 1.2-3" />
          <path d="M7.5 19h9" />
        </svg>
      );
    case 'phone':
      return (
        <svg {...props}>
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      );
    case 'location':
      return (
        <svg {...props}>
          <path d="M12 21s7-5.6 7-11.2a7 7 0 1 0-14 0C5 15.4 12 21 12 21Z" />
          <circle cx="12" cy="9.8" r="2.5" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

export function HandDrawnUnderline({ className = 'w-full h-4' }) {
  return (
    <svg
      viewBox="0 0 260 18"
      fill="none"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M3 13.5C58 5.2 142 2.4 257 11.2"
        stroke="#087987"
        strokeWidth="4.2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.9 }}
        transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M28 16C92 10.5 168 9.2 232 14.2"
        stroke="#1A9AA9"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.55 }}
        transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

export function HandDrawnCurvedArrow({ className = 'w-16 h-12', flip = false }) {
  return (
    <svg
      viewBox="0 0 80 54"
      fill="none"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <motion.path
        d="M6 12C24 4 50 10 66 40"
        stroke="#087987"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="4 4"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M57 38.5L66.8 42L68.5 31.8"
        stroke="#087987"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.75 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4, delay: 0.7 }}
      />
    </svg>
  );
}

export function HandDrawnSparkles({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M11 27C10 21 8.5 15 6 10"
        stroke="#087987"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      />
      <motion.path
        d="M21 23C23 16 26 10 31 6"
        stroke="#087987"
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.12 }}
      />
      <motion.path
        d="M26 31C31 29 35 28 40 28"
        stroke="#1A9AA9"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.22 }}
      />
    </svg>
  );
}

export function WaveSeparator({ fill = '#FFFFFF', bg = 'transparent', flip = false, variant = 1 }) {
  const waves = [
    'M0 64 C 180 120 360 0 600 40 C 840 80 1020 120 1200 60 C 1320 24 1400 40 1440 56 V120 H0z',
    'M0 40 C 200 0 340 100 620 70 C 900 40 1000 -10 1240 30 C 1340 46 1400 70 1440 60 V120 H0z',
    'M0 90 C 120 40 240 40 360 80 C 480 120 600 120 720 70 C 840 20 960 20 1080 70 C 1200 120 1320 100 1440 50 V120 H0z',
    'M0 50 C 160 100 300 90 480 50 C 660 8 780 10 960 56 C 1140 100 1300 90 1440 40 V120 H0z',
  ];
  const idx = (variant - 1 + waves.length) % waves.length;
  const backPath = waves[(idx + 1) % waves.length];
  const frontPath = waves[idx];

  return (
    <div
      className="relative w-full overflow-hidden leading-none pointer-events-none select-none -mb-px"
      style={{ backgroundColor: bg }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className={`block w-full h-12 sm:h-20 lg:h-24 ${flip ? 'rotate-180' : ''}`}
      >
        <path d={backPath} fill={fill} opacity="0.45" transform="translate(0,-10)" />
        <path d={frontPath} fill={fill} />
      </svg>
    </div>
  );
}

export function QrCodeSvg({ className = 'w-32 h-32' }) {
  const cells = [];
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < 21; y++) {
    for (let x = 0; x < 21; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (finder) {
        const a = x % 14;
        const b = y % 14;
        const outer = a === 0 || a === 6 || b === 0 || b === 6;
        const inner = a >= 2 && a <= 4 && b >= 2 && b <= 4;
        if (outer || inner) {
          cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" rx="0.18" fill="#087987" />);
        }
      } else if (rand() > 0.5) {
        cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" rx="0.15" fill="#071820" />);
      }
    }
  }
  return (
    <svg viewBox="0 0 21 21" className={className} shapeRendering="crispEdges" aria-label="Table QR code">
      <rect width="21" height="21" fill="#FFFFFF" />
      {cells}
    </svg>
  );
}
