// One job: the app's name, tagline, and shared constants.
// Balta picked the name Farolita and the tagline on Dec 25, 2026.
export const APP_NAME = "Farolita";
export const TAGLINE = "De mí, para ti.";

// Farolita is one locked-message engine with occasion packs.
// v1 ships one pack: Mi Zapato de Reyes. Future packs (Valentine,
// party wall, Ofrenda, Arbolito) add an entry here — the data model
// already stores occasion + unlock_at on every page.
export const OCCASIONS = {
  reyes: {
    // Cartitas unlock Jan 6, 2027 at midnight, Los Angeles time.
    // That is 2027-01-06T08:00:00Z (PST is UTC-8 in January).
    unlockAt: "2027-01-06T08:00:00Z",
  },
} as const;

export type Occasion = keyof typeof OCCASIONS;
export const DEFAULT_OCCASION: Occasion = "reyes";

// UNLOCK_AT overrides the unlock time for local testing only.
// NEVER set it in production — it would open everyone's cartitas early.
export const UNLOCK_OVERRIDE = process.env.UNLOCK_AT
  ? new Date(process.env.UNLOCK_AT)
  : null;

export const MAX_CARDS_PER_PAGE = 200;
export const MAX_MESSAGE_CHARS = 500;
export const MAX_NAME_CHARS = 40;
export const MAX_WISH_CHARS = 120;

export const SHOE_COLORS = ["red", "gold", "navy", "pink"] as const;
export const ACCENTS = ["star", "crown", "heart"] as const;
export const CARD_COLORS = ["red", "gold", "navy", "pink", "green", "purple"] as const;
export const CARD_STYLES = ["plain", "dots", "stripes"] as const;

export type ShoeColor = (typeof SHOE_COLORS)[number];
export type Accent = (typeof ACCENTS)[number];
export type CardColor = (typeof CARD_COLORS)[number];
export type CardStyle = (typeof CARD_STYLES)[number];
