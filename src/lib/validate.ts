// One job: clean and check what people type into forms.
import { MAX_MESSAGE_CHARS, MAX_NAME_CHARS } from "@/config";

export function cleanName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const name = value.trim().replace(/\s+/g, " ");
  return name.length >= 1 && name.length <= MAX_NAME_CHARS ? name : null;
}

export function cleanMessage(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const message = value.trim();
  return message.length >= 1 && message.length <= MAX_MESSAGE_CHARS ? message : null;
}

export function oneOf<T extends readonly string[]>(value: unknown, allowed: T): T[number] | null {
  return typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T[number])
    : null;
}

// Honeypot: real people never fill the hidden "website" field. Bots do.
export function isBot(body: Record<string, unknown>): boolean {
  return typeof body.website === "string" && body.website.length > 0;
}
