// One job: make slugs + owner codes, and hash owner codes.
// The raw owner code is shown to the owner once and never stored.
import { createHash, randomBytes } from "node:crypto";

const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789"; // no look-alike letters

function randomCode(length: number): string {
  const bytes = randomBytes(length);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}

// Public share slug, e.g. "balta-k7x2p9" — name makes it friendly on Instagram.
export function makeSlug(ownerName: string): string {
  const base = ownerName
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 20);
  return `${base || "zapato"}-${randomCode(6)}`;
}

// Private owner code, grouped for easy copying: "farolita-xxxx-xxxx-xxxx"
export function makeOwnerCode(): string {
  return `farolita-${randomCode(4)}-${randomCode(4)}-${randomCode(4)}`;
}

export function hashOwnerCode(code: string): string {
  return createHash("sha256").update(code.trim().toLowerCase()).digest("hex");
}

export function makeId(): string {
  return randomBytes(16).toString("hex");
}
