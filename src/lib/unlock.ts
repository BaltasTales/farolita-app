// One job: is it time to open the cartitas? (server and client share this)
import { UNLOCK_OVERRIDE } from "@/config";

// Each page stores its own unlock_at (future occasion packs differ).
// The local-testing override, when set, wins over the stored time.
export function effectiveUnlock(storedUnlockAt: string): Date {
  return UNLOCK_OVERRIDE ?? new Date(storedUnlockAt);
}

export function isUnlocked(storedUnlockAt: string, now: Date = new Date()): boolean {
  return now.getTime() >= effectiveUnlock(storedUnlockAt).getTime();
}

// Whole days left until unlock, rounded up (Dec 26 -> 11 for Jan 6).
export function daysUntilUnlock(storedUnlockAt: string, now: Date = new Date()): number {
  const ms = effectiveUnlock(storedUnlockAt).getTime() - now.getTime();
  return ms <= 0 ? 0 : Math.ceil(ms / 86_400_000);
}
