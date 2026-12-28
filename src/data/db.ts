// One job: connect to Postgres (Neon) and create tables automatically.
// Tables are prefixed farolita_ and live in Farolita's own Neon project —
// never Santa Secreto's or Mi Arbolito's database.
// If DATABASE_URL is missing, fall back to an in-memory store so the
// app still runs for a local preview. In-memory data is lost on restart
// and is NOT shared between serverless instances — production needs Neon.
import { Pool } from "pg";

export type PageRow = {
  id: string;
  slug: string;
  occasion: string;
  ownerName: string;
  wish: string;
  shoeColor: string;
  accent: string;
  unlockAt: string;
  ownerCodeHash: string;
  createdAt: string;
};

export type CardRow = {
  id: string;
  pageId: string;
  giverName: string;
  message: string;
  cardColor: string;
  cardStyle: string;
  createdAt: string;
};

type MemoryStore = { pages: PageRow[]; cards: CardRow[] };

const globalStore = globalThis as typeof globalThis & {
  __farolitaMemory?: MemoryStore;
  __farolitaPool?: Pool;
  __farolitaReady?: Promise<void>;
};

export function usingMemory(): boolean {
  return !process.env.DATABASE_URL;
}

export function memory(): MemoryStore {
  if (!globalStore.__farolitaMemory) {
    globalStore.__farolitaMemory = { pages: [], cards: [] };
  }
  return globalStore.__farolitaMemory;
}

function pool(): Pool {
  if (!globalStore.__farolitaPool) {
    globalStore.__farolitaPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 3,
    });
  }
  return globalStore.__farolitaPool;
}

// Create tables on first use — no manual SQL step for Balta.
export async function ensureTables(): Promise<void> {
  if (usingMemory()) return;
  if (!globalStore.__farolitaReady) {
    globalStore.__farolitaReady = (async () => {
      await pool().query(`
        CREATE TABLE IF NOT EXISTS farolita_pages (
          id TEXT PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          occasion TEXT NOT NULL,
          owner_name TEXT NOT NULL,
          wish TEXT NOT NULL DEFAULT '',
          shoe_color TEXT NOT NULL,
          accent TEXT NOT NULL,
          unlock_at TIMESTAMPTZ NOT NULL,
          owner_code_hash TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        CREATE TABLE IF NOT EXISTS farolita_cards (
          id TEXT PRIMARY KEY,
          page_id TEXT NOT NULL REFERENCES farolita_pages(id) ON DELETE CASCADE,
          giver_name TEXT NOT NULL,
          message TEXT NOT NULL,
          card_color TEXT NOT NULL,
          card_style TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT now()
        );
        ALTER TABLE farolita_pages ADD COLUMN IF NOT EXISTS wish TEXT NOT NULL DEFAULT '';
        CREATE INDEX IF NOT EXISTS farolita_cards_page_id_idx
          ON farolita_cards(page_id);
      `);
    })();
  }
  await globalStore.__farolitaReady;
}

export async function query<T>(text: string, params: unknown[]): Promise<T[]> {
  await ensureTables();
  const result = await pool().query(text, params as never[]);
  return result.rows as T[];
}
