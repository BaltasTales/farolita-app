// One job: draw one sealed cartita envelope as SVG, in the giver's colors.
import type { CardColor } from "@/config";

export const CARD_PALETTE: Record<CardColor, { body: string; flap: string; seal: string }> = {
  red: { body: "#c23b42", flap: "#a52f36", seal: "#e8c877" },
  gold: { body: "#d9a83c", flap: "#bd8c2c", seal: "#b84a2f" },
  navy: { body: "#2c3e63", flap: "#22304e", seal: "#e8c877" },
  pink: { body: "#e79fb4", flap: "#d4839e", seal: "#fff6ec" },
  green: { body: "#4a7a52", flap: "#3a6342", seal: "#e8c877" },
  purple: { body: "#6d4a8f", flap: "#583b74", seal: "#f2d7e8" },
};

export default function Envelope({
  color, style, size = 64,
}: { color: string; style: string; size?: number }) {
  const palette = CARD_PALETTE[color as CardColor] ?? CARD_PALETTE.red;
  const patternId = `e-${color}-${style}-${size}`;
  return (
    <svg width={size} height={size * 0.7} viewBox="0 0 80 56" role="img" aria-label="sealed cartita">
      <defs>
        {style === "dots" && (
          <pattern id={patternId} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="4" cy="4" r="2.2" fill="#ffffff" opacity="0.5" />
            <circle cx="11" cy="11" r="2.2" fill="#ffffff" opacity="0.5" />
          </pattern>
        )}
        {style === "stripes" && (
          <pattern id={patternId} width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="4.5" height="11" fill="#ffffff" opacity="0.32" />
          </pattern>
        )}
        <clipPath id={`${patternId}-clip`}>
          <rect x="2" y="3" width="76" height="50" rx="5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${patternId}-clip)`}>
        <rect x="2" y="3" width="76" height="50" fill={palette.body} />
        {style !== "plain" && (
          <rect x="2" y="3" width="76" height="50" fill={`url(#${patternId})`} />
        )}
        {/* side folds */}
        <path d="M2 53 L32 28 L2 10 Z" fill="#000000" opacity="0.08" />
        <path d="M78 53 L48 28 L78 10 Z" fill="#000000" opacity="0.08" />
        {/* sealed flap */}
        <path d="M2 3 L40 32 L78 3 L78 8 L40 36 L2 8 Z" fill={palette.flap} />
        <path d="M2 3 L40 32 L78 3" fill="none" stroke="#000000" strokeOpacity="0.15" strokeWidth="1.5" />
      </g>
      <rect x="2" y="3" width="76" height="50" rx="5" fill="none" stroke="#000000" strokeOpacity="0.12" />
      {/* wax seal with a tiny star */}
      <circle cx="40" cy="33" r="8.5" fill={palette.seal} />
      <path
        d="M40 28.5 L41.4 32 L45 32.2 L42.2 34.4 L43.1 37.8 L40 35.8 L36.9 37.8 L37.8 34.4 L35 32.2 L38.6 32 Z"
        fill={palette.flap}
      />
    </svg>
  );
}
