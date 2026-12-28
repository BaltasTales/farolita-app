// One job: draw the Reyes night scene (original SVG art) —
// a zapato left out under the arch, cartita peeking from inside,
// lanterns glowing, hay and water ready for the camels.
import Envelope from "./Envelope";
import { LanternGroup } from "./Lantern";

const SHOE_PALETTE: Record<string, { main: string; shade: string; sole: string; emblem: string }> = {
  red: { main: "#c0392f", shade: "#93302a", sole: "#f3e2c2", emblem: "#e8c877" },
  gold: { main: "#d9a83c", shade: "#b4832a", sole: "#fbf3e4", emblem: "#b84a2f" },
  navy: { main: "#2c3e63", shade: "#1f2c47", sole: "#f3e2c2", emblem: "#e8c877" },
  pink: { main: "#e79fb4", shade: "#cf7f9c", sole: "#fff6ec", emblem: "#b84a2f" },
};

// Little night stars inside the arch (x, y, radius), fixed so it composes.
const STARS: [number, number, number][] = [
  [96, 150, 2.4], [140, 108, 1.8], [196, 76, 2.2], [248, 104, 1.8],
  [318, 168, 2.2], [88, 210, 1.8], [322, 226, 1.8], [222, 140, 1.6],
];

function Emblem({ kind, fill }: { kind: string; fill: string }) {
  if (kind === "crown") {
    return (
      <path
        d="M150 272 L146 250 L160 260 L168 244 L176 260 L190 250 L186 272 Z"
        fill={fill} stroke="#00000022" strokeLinejoin="round"
      />
    );
  }
  if (kind === "heart") {
    return (
      <path
        d="M168 276 C 152 262, 146 252, 152 244 C 157 238, 166 240, 168 247 C 170 240, 179 238, 184 244 C 190 252, 184 262, 168 276 Z"
        fill={fill}
      />
    );
  }
  return (
    <path
      d="M168 240 L173.5 255 L189 255.6 L176.8 265 L181 280 L168 271.4 L155 280 L159.2 265 L147 255.6 L162.5 255 Z"
      fill={fill} stroke="#00000022" strokeLinejoin="round"
    />
  );
}

export type SceneCard = { cardColor: string; cardStyle: string };

export default function ShoeScene({
  shoeColor, accent, cards,
}: { shoeColor: string; accent: string; cards: SceneCard[] }) {
  const palette = SHOE_PALETTE[shoeColor] ?? SHOE_PALETTE.red;
  const shown = cards.slice(0, 12);
  const extra = cards.length - shown.length;
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <svg viewBox="0 0 400 360" className="w-full" role="img" aria-label="zapato left out for the Reyes Magos">
        {/* night arch */}
        <path d="M58 344 L58 152 A142 142 0 0 1 342 152 L342 344 Z" fill="#2e2a4f" />
        <path d="M58 344 L58 152 A142 142 0 0 1 342 152 L342 344"
          fill="none" stroke="#d98a2b" strokeWidth="3" strokeDasharray="0.1 10" strokeLinecap="round" />
        {STARS.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill="#f6d488" opacity="0.9" />
        ))}
        {/* crescent moon */}
        <circle cx="290" cy="94" r="19" fill="#f6d488" />
        <circle cx="300" cy="86" r="16" fill="#2e2a4f" />
        {/* the Reyes star, top left, with a soft glow */}
        <circle cx="112" cy="92" r="26" fill="#f6d488" opacity="0.18" />
        <path d="M112 66 L117 87 L138 92 L117 97 L112 118 L107 97 L86 92 L107 87 Z" fill="#f6d488" />
        {/* hanging lanterns */}
        <line x1="84" y1="120" x2="84" y2="146" stroke="#d98a2b" strokeWidth="2" />
        <g transform="translate(66,146) scale(0.56)"><LanternGroup /></g>
        <line x1="318" y1="128" x2="318" y2="152" stroke="#d98a2b" strokeWidth="2" />
        <g transform="translate(300,152) scale(0.56)"><LanternGroup /></g>
        {/* ground */}
        <ellipse cx="200" cy="330" rx="148" ry="20" fill="#f3e2c2" />
        {/* hay for the camels, left */}
        <g stroke="#d9a83c" strokeWidth="3" strokeLinecap="round">
          <path d="M84 330 L104 306 M94 332 L112 308 M104 332 L120 312 M88 332 L96 312" />
        </g>
        {/* water bowl for the camels, right */}
        <ellipse cx="316" cy="324" rx="20" ry="5" fill="#7fa8c9" />
        <path d="M296 324 L336 324 L328 338 L304 338 Z" fill="#b84a2f" />
        {/* cartita peeking out of the shoe (drawn first, shoe covers its bottom) */}
        <g transform="rotate(-10 162 196)">
          <rect x="140" y="144" width="46" height="64" rx="4" fill="#fff6ec" stroke="#e3d3ae" strokeWidth="2" />
          <path d="M140 148 L163 172 L186 148" fill="none" stroke="#d9c491" strokeWidth="2" />
          <circle cx="163" cy="174" r="7" fill="#b84a2f" />
          <path d="M163 170 L164.2 173 L167.4 173.2 L164.9 175.2 L165.7 178.2 L163 176.4 L160.3 178.2 L161.1 175.2 L158.6 173.2 L161.8 173 Z" fill="#e8c877" />
        </g>
        {/* the zapato */}
        <path
          d="M132 308 L132 222 Q132 206 150 206 L174 206 Q190 206 197 222 L211 250 Q217 262 234 266 L272 276 Q296 282 296 296 L296 308 Z"
          fill={palette.main}
        />
        <ellipse cx="163" cy="208" rx="29" ry="8" fill={palette.shade} />
        {/* toe cap + stitching */}
        <path d="M252 270 Q296 282 296 308 L262 308 Q258 286 252 270 Z" fill={palette.shade} opacity="0.55" />
        <path d="M138 298 L290 298" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="6 6" strokeLinecap="round" />
        {/* laces */}
        <g stroke="#fff6ec" strokeWidth="4" strokeLinecap="round">
          <path d="M202 232 L220 240" />
          <path d="M210 248 L228 256" />
          <path d="M218 262 L236 269" />
        </g>
        <Emblem kind={accent} fill={palette.emblem} />
        {/* sole + heel */}
        <path d="M124 308 L302 308 Q312 308 310 318 Q308 326 296 326 L138 326 Q124 326 124 316 Z" fill={palette.sole} />
        <rect x="128" y="308" width="28" height="18" rx="3" fill={palette.shade} />
      </svg>
      {/* sealed cartitas gathered by the zapato */}
      {shown.length > 0 && (
        <div className="relative z-10 -mt-10 flex flex-wrap items-end justify-center gap-1 px-2">
          {shown.map((card, i) => (
            <div key={i} style={{ transform: `rotate(${(i % 5 - 2) * 2}deg)` }}>
              <Envelope color={card.cardColor} style={card.cardStyle} size={i % 3 === 0 ? 72 : 58} />
            </div>
          ))}
          {extra > 0 && (
            <span className="mb-3 rounded-full bg-noche-800 px-3 py-1 text-sm font-bold text-cream">
              +{extra}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
