// One job: draw the Farolita lantern mark (original SVG art).
// LanternGroup is the raw shapes (64x96) so scenes can place it;
// the default export wraps it as a standalone icon.

export function LanternGroup() {
  return (
    <g>
      {/* hanging ring */}
      <circle cx="32" cy="8" r="5" fill="none" stroke="#b84a2f" strokeWidth="3" />
      {/* cap */}
      <path d="M24 14 L40 14 L47 24 L17 24 Z" fill="#b84a2f" />
      {/* glowing body */}
      <path d="M20 24 L44 24 L49 64 L15 64 Z" fill="#f2b04e" />
      <ellipse cx="32" cy="45" rx="11" ry="16" fill="#ffe3ae" />
      {/* flame */}
      <path d="M32 34 C 37 41, 37 48, 32 53 C 27 48, 27 41, 32 34 Z" fill="#d98a2b" />
      {/* ribs */}
      <path d="M25 24 L22 64 M32 24 L32 64 M39 24 L42 64"
        stroke="#c97a24" strokeWidth="2" fill="none" opacity="0.7" />
      {/* base + tassel */}
      <rect x="17" y="64" width="30" height="6" rx="2" fill="#b84a2f" />
      <path d="M27 70 L25 84 M32 70 L32 88 M37 70 L39 84"
        stroke="#b84a2f" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="73" r="3" fill="#d98a2b" />
    </g>
  );
}

export default function Lantern({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.5} viewBox="0 0 64 96" role="img" aria-label="Farolita lantern">
      <LanternGroup />
    </svg>
  );
}
