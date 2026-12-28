"use client";
// One job: owner screen — enter code, share link + story text,
// and after Jan 6 tap cartitas open one by one.
import { useState } from "react";
import CopyButton from "@/components/CopyButton";
import Envelope from "@/components/Envelope";
import ShoeScene from "@/components/ShoeScene";
import { useLanguage } from "@/components/Language";
import { daysUntilUnlock } from "@/lib/unlock";

type OpenedCard = { id: string; giverName: string; message: string; cardColor: string; cardStyle: string };
type OwnerView = {
  slug: string; ownerName: string; shoeColor: string; accent: string;
  unlockAt: string; cardCount: number;
  cards: { cardColor: string; cardStyle: string }[];
  unlocked: boolean; openedCards: OpenedCard[] | null;
};

export default function OwnerPage() {
  const { s } = useLanguage();
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [view, setView] = useState<OwnerView | null>(null);
  const [opened, setOpened] = useState<Set<string>>(new Set());

  async function submit() {
    if (!code.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/owner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim() }),
      });
      if (res.status === 404) { setError(s.badCode); return; }
      if (!res.ok) throw new Error("failed");
      setView(await res.json());
    } catch {
      setError(s.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  if (!view) {
    return (
      <section className="pt-10 text-center">
        <h1 className="font-display text-4xl text-noche-900">{s.ownerTitle}</h1>
        <p className="mt-2 text-noche-900/70">{s.ownerSub}</p>
        <input
          value={code} onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder={s.codePlaceholder} autoCapitalize="none" autoCorrect="off"
          className="mt-6 min-h-[56px] w-full rounded-xl border border-noche-800/25 bg-white/90 px-4 text-center text-lg outline-none focus:border-noche-800"
        />
        {error && <p className="mt-3 font-medium text-terra">{error}</p>}
        <button
          onClick={submit} disabled={!code.trim() || busy}
          className="mt-4 min-h-[56px] w-full rounded-full bg-noche-800 text-lg font-semibold text-cream shadow-lg active:scale-95 disabled:opacity-40"
        >
          {busy ? s.opening : s.openButton}
        </button>
      </section>
    );
  }

  const shareLink = `${window.location.origin}/z/${view.slug}`;
  const days = daysUntilUnlock(view.unlockAt);

  return (
    <section className="pt-2">
      <ShoeScene shoeColor={view.shoeColor} accent={view.accent} cards={view.cards} />
      <h1 className="mt-4 font-display text-4xl italic text-noche-900">{s.zapatoOf(view.ownerName)}</h1>
      <p className="mt-1 font-semibold text-noche-900">{s.cardsIn(view.cardCount)}</p>
      <p className="text-noche-900/60">
        {view.unlocked ? s.opensToday : s.opensIn(days)}
      </p>

      <div className="mt-6 space-y-4">
        <div>
          <p className="mb-1 text-sm font-semibold text-noche-900">{s.yourShareLink}</p>
          <div className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate rounded-xl bg-white/80 px-3 py-3 text-sm">{shareLink}</code>
            <CopyButton text={shareLink} />
          </div>
        </div>
        <div>
          <p className="mb-1 text-sm font-semibold text-noche-900">{s.storyText}</p>
          {[s.storyEN(shareLink), s.storyES(shareLink)].map((text, i) => (
            <div key={i} className="mb-2 flex items-start gap-2">
              <p className="min-w-0 flex-1 rounded-xl bg-white/80 px-3 py-3 text-sm">{text}</p>
              <CopyButton text={text} />
            </div>
          ))}
        </div>
      </div>

      <hr className="my-6 border-noche-800/15" />
      {!view.unlocked || !view.openedCards ? (
        <p className="rounded-2xl bg-white/70 p-4 text-center font-medium text-noche-900">
          🔒 {view.cardCount === 0 ? s.noCardsYet : s.lockedNote}
        </p>
      ) : view.openedCards.length === 0 ? (
        <p className="text-center font-medium text-noche-900">{s.noCardsYet}</p>
      ) : (
        <div>
          <p className="font-semibold text-noche-900">{s.tapCard}</p>
          <p className="text-sm text-noche-900/60">{s.openedCount(opened.size, view.openedCards.length)}</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {view.openedCards.map((card) =>
              opened.has(card.id) ? (
                <div key={card.id} className="col-span-3 rounded-2xl bg-white/90 p-4 shadow">
                  <p className="font-display text-lg italic text-noche-900">{s.from(card.giverName)}</p>
                  <p className="mt-1 whitespace-pre-wrap text-noche-900">{card.message}</p>
                </div>
              ) : (
                <button
                  key={card.id}
                  onClick={() => setOpened(new Set(opened).add(card.id))}
                  className="flex min-h-[88px] items-center justify-center rounded-2xl bg-white/60 active:scale-95"
                  aria-label={s.leaveCard}
                >
                  <Envelope color={card.cardColor} style={card.cardStyle} size={84} />
                </button>
              ),
            )}
          </div>
        </div>
      )}
    </section>
  );
}
