import { motion } from "framer-motion";

/** Outlined laptop + tablet + phone group, mirroring the brand illustration. */
export function DeviceMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-5xl"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-10 -bottom-12 h-40 rounded-[50%] blur-3xl"
        style={{ background: "radial-gradient(closest-side, oklch(0.68 0.20 245 / 0.45), transparent 70%)" }}
      />
      <svg viewBox="0 0 900 540" className="relative w-full" role="img" aria-label="Devices">
        <defs>
          <linearGradient id="stroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.86 0.16 200)" />
            <stop offset="50%" stopColor="oklch(0.68 0.20 245)" />
            <stop offset="100%" stopColor="oklch(0.70 0.30 340)" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Laptop */}
        <g filter="url(#glow)" stroke="url(#stroke)" strokeWidth="2" fill="none">
          <rect x="60" y="110" width="540" height="320" rx="18" />
          <rect x="80" y="130" width="500" height="280" rx="6" stroke="oklch(1 0 0 / 0.08)" />
          <path d="M40 430 L620 430 L600 460 L60 460 Z" />
          <line x1="300" y1="445" x2="360" y2="445" />
        </g>

        {/* Tablet */}
        <g filter="url(#glow)" stroke="url(#stroke)" strokeWidth="2" fill="none">
          <rect x="600" y="200" width="190" height="260" rx="14" />
          <circle cx="695" cy="445" r="3" />
        </g>

        {/* Phone */}
        <g filter="url(#glow)" stroke="url(#stroke)" strokeWidth="2" fill="none">
          <rect x="780" y="260" width="100" height="200" rx="16" />
          <line x1="810" y1="270" x2="850" y2="270" strokeWidth="1.2" />
        </g>

        {/* faint UI lines inside laptop screen */}
        <g stroke="oklch(1 0 0 / 0.08)" strokeWidth="1" fill="none">
          <line x1="100" y1="160" x2="220" y2="160" />
          <line x1="100" y1="180" x2="300" y2="180" />
          <rect x="100" y="210" width="120" height="80" rx="4" />
          <rect x="240" y="210" width="120" height="80" rx="4" />
          <rect x="380" y="210" width="180" height="80" rx="4" />
          <line x1="100" y1="320" x2="560" y2="320" />
          <line x1="100" y1="340" x2="460" y2="340" />
          <line x1="100" y1="360" x2="520" y2="360" />
        </g>
      </svg>
    </motion.div>
  );
}
