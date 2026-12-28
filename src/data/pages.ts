// One job: all saving/loading of zapato pages and cartitas.
// UI and API routes call these functions; they never touch the DB directly.
//
// LOCK RULE: cartita message text leaves this file only through
// getOwnerView(), and only after the page's unlock time. Public views
// return envelope colors/styles and counts — never names or messages.
import { DEFAULT_OCCASION, MAX_CARDS_PER_PAGE, OCCASIONS } from "@/config";
import { hashOwnerCode, makeId, makeOwnerCode, makeSlug } from "@/lib/codes";
import { effectiveUnlock, isUnlocked } from "@/lib/unlock";
import { memory, query, usingMemory, type CardRow, type PageRow } from "./db";

export type PublicPage = {
  slug: string;
  occasion: string;
  ownerName: string;
  wish: string;
  shoeColor: string;
  accent: string;
  unlockAt: string;
  createdAt: string;
  cardCount: number;
  cards: { cardColor: string; cardStyle: string }[];
  unlocked: boolean;
};

export type OwnerView = PublicPage & {
  openedCards: { id: string; giverName: string; message: string; cardColor: string; cardStyle: string }[] | null;
};

type DbPage = {
  id: string; slug: string; occasion: string; owner_name: string;
  wish: string | null;
  shoe_color: string; accent: string; unlock_at: string;
  owner_code_hash: string; created_at: string;
};
type DbCard = {
  id: string; page_id: string; giver_name: string; message: string;
  card_color: string; card_style: string; created_at: string;
};

function toPage(r: DbPage): PageRow {
  return {
    id: r.id, slug: r.slug, occasion: r.occasion, ownerName: r.owner_name,
    wish: r.wish ?? "",
    shoeColor: r.shoe_color, accent: r.accent,
    unlockAt: new Date(r.unlock_at).toISOString(),
    ownerCodeHash: r.owner_code_hash,
    createdAt: new Date(r.created_at).toISOString(),
  };
}
function toCard(r: DbCard): CardRow {
  return {
    id: r.id, pageId: r.page_id, giverName: r.giver_name, message: r.message,
    cardColor: r.card_color, cardStyle: r.card_style,
    createdAt: new Date(r.created_at).toISOString(),
  };
}

async function findPageBySlug(slug: string): Promise<PageRow | null> {
  if (usingMemory()) return memory().pages.find((p) => p.slug === slug) ?? null;
  const rows = await query<DbPage>("SELECT * FROM farolita_pages WHERE slug = $1", [slug]);
  return rows[0] ? toPage(rows[0]) : null;
}

async function findPageByCodeHash(hash: string): Promise<PageRow | null> {
  if (usingMemory()) return memory().pages.find((p) => p.ownerCodeHash === hash) ?? null;
  const rows = await query<DbPage>(
    "SELECT * FROM farolita_pages WHERE owner_code_hash = $1", [hash]);
  return rows[0] ? toPage(rows[0]) : null;
}

async function cardsForPage(pageId: string): Promise<CardRow[]> {
  if (usingMemory()) return memory().cards.filter((c) => c.pageId === pageId);
  const rows = await query<DbCard>(
    "SELECT * FROM farolita_cards WHERE page_id = $1 ORDER BY created_at ASC", [pageId]);
  return rows.map(toCard);
}

export async function createPage(input: {
  ownerName: string; wish: string; shoeColor: string; accent: string;
}): Promise<{ slug: string; ownerCode: string }> {
  const ownerCode = makeOwnerCode();
  // Retry a couple of times in the rare case a slug collides.
  for (let attempt = 0; attempt < 5; attempt++) {
    const page: PageRow = {
      id: makeId(), slug: makeSlug(input.ownerName),
      occasion: DEFAULT_OCCASION, ownerName: input.ownerName, wish: input.wish,
      shoeColor: input.shoeColor, accent: input.accent,
      unlockAt: OCCASIONS[DEFAULT_OCCASION].unlockAt,
      ownerCodeHash: hashOwnerCode(ownerCode),
      createdAt: new Date().toISOString(),
    };
    try {
      if (usingMemory()) {
        if (memory().pages.some((p) => p.slug === page.slug)) continue;
        memory().pages.push(page);
      } else {
        await query(
          `INSERT INTO farolita_pages
             (id, slug, occasion, owner_name, wish, shoe_color, accent, unlock_at, owner_code_hash)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
          [page.id, page.slug, page.occasion, page.ownerName, page.wish, page.shoeColor,
           page.accent, page.unlockAt, page.ownerCodeHash]);
      }
      return { slug: page.slug, ownerCode };
    } catch (err) {
      if (attempt === 4) throw err;
    }
  }
  throw new Error("Could not create page");
}

function toPublic(page: PageRow, cards: CardRow[]): PublicPage {
  return {
    slug: page.slug, occasion: page.occasion, ownerName: page.ownerName, wish: page.wish ?? "",
    shoeColor: page.shoeColor, accent: page.accent,
    unlockAt: effectiveUnlock(page.unlockAt).toISOString(),
    createdAt: page.createdAt, cardCount: cards.length,
    cards: cards.map((c) => ({ cardColor: c.cardColor, cardStyle: c.cardStyle })),
    unlocked: isUnlocked(page.unlockAt),
  };
}

export async function getPublicPage(slug: string): Promise<PublicPage | null> {
  const page = await findPageBySlug(slug);
  if (!page) return null;
  return toPublic(page, await cardsForPage(page.id));
}

export async function addCard(slug: string, input: {
  giverName: string; message: string; cardColor: string; cardStyle: string;
}): Promise<"ok" | "not-found" | "full"> {
  const page = await findPageBySlug(slug);
  if (!page) return "not-found";
  const existing = await cardsForPage(page.id);
  if (existing.length >= MAX_CARDS_PER_PAGE) return "full";
  const card: CardRow = {
    id: makeId(), pageId: page.id, giverName: input.giverName,
    message: input.message, cardColor: input.cardColor,
    cardStyle: input.cardStyle, createdAt: new Date().toISOString(),
  };
  if (usingMemory()) {
    memory().cards.push(card);
  } else {
    await query(
      `INSERT INTO farolita_cards
         (id, page_id, giver_name, message, card_color, card_style)
       VALUES ($1,$2,$3,$4,$5,$6)`,
      [card.id, card.pageId, card.giverName, card.message,
       card.cardColor, card.cardStyle]);
  }
  return "ok";
}

// The ONLY path that returns message text — owner code + after unlock.
export async function getOwnerView(ownerCode: string): Promise<OwnerView | null> {
  const page = await findPageByCodeHash(hashOwnerCode(ownerCode));
  if (!page) return null;
  const cards = await cardsForPage(page.id);
  const unlocked = isUnlocked(page.unlockAt);
  return {
    ...toPublic(page, cards),
    openedCards: unlocked
      ? cards.map((c) => ({
          id: c.id, giverName: c.giverName, message: c.message,
          cardColor: c.cardColor, cardStyle: c.cardStyle,
        }))
      : null,
  };
}
