"use client";
// One job: public zapato screen — see the shoe + sealed cartitas, leave one.
import { use, useEffect, useState } from "react";
import Link from "next/link";
import ShoeScene from "@/components/ShoeScene";
import { useLanguage } from "@/components/Language";
import { daysUntilUnlock } from "@/lib/unlock";

type PublicPage = {
  slug: string; ownerName: string; wish?: string; shoeColor: string; accent: string;
  unlockAt: string; createdAt: string; cardCount: number;
  cards: { cardColor: string; cardStyle: string }[]; unlocked: boolean;
};

export default function PublicZapatoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { s, lang } = useLanguage();
  const [page, setPage] = useState<PublicPage | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    fetch(`/api/pages/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!res.ok) { setMissing(true); return; }
        setPage(await res.json());
      })
      .catch(() => setMissing(true));
  }, [slug]);

  if (missing) {
    return (
      <section className="pt-16 text-center">
        <p className="text-lg text-noche-900">{s.notFound}</p>
        <Link href="/create" className="mt-4 inline-block font-semibold text-noche-900 underline">
          {s.makeMyZapato}
        </Link>
      </section>
    );
  }
  if (!page) return <p className="pt-16 text-center text-noche-900/60">…</p>;

  const madeDate = new Date(page.createdAt).toLocaleDateString(
    lang === "es" ? "es-MX" : "en-US",
    { month: "long", day: "numeric", year: "numeric" },
  );
  const days = daysUntilUnlock(page.unlockAt);

  return (
    <section className="pt-2">
      <ShoeScene shoeColor={page.shoeColor} accent={page.accent} cards={page.cards} />
      <h1 className="mt-4 font-display text-4xl italic text-noche-900">{s.zapatoOf(page.ownerName)}</h1>
      <p className="mt-1 text-noche-900/60">{s.madeOn(madeDate)}</p>
      {page.wish && (
        <div className="mt-4 rounded-2xl border border-noche-800/15 bg-white/70 px-4 py-3">
          <p className="text-sm font-semibold text-noche-900">👑 {s.wishHeading}</p>
          <p className="mt-1 text-lg italic text-noche-900/80">“{page.wish}”</p>
        </div>
      )}
      <hr className="my-4 border-noche-800/15" />
      <p className="font-semibold text-noche-900">{s.cardsIn(page.cardCount)}</p>
      <p className="text-noche-900/60">{page.unlocked || days === 0 ? s.opensToday : s.opensIn(days)}</p>
      <div className="mt-6 flex items-center gap-4">
        <Link
          href={`/z/${page.slug}/cartita`}
          className="inline-flex min-h-[56px] flex-1 items-center justify-center rounded-full bg-noche-800 px-6 text-lg font-semibold text-cream shadow-lg active:scale-95"
        >
          💌 {s.leaveCard}
        </Link>
        <Link href="/create" className="shrink-0 font-semibold text-noche-900 underline">
          {s.makeYours}
        </Link>
      </div>
    </section>
  );
}
