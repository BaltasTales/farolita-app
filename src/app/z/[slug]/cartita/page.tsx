"use client";
// One job: leave-a-cartita screen — pick an envelope, write the sealed message.
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { CARD_COLORS, CARD_STYLES, MAX_MESSAGE_CHARS, MAX_NAME_CHARS } from "@/config";
import Envelope from "@/components/Envelope";
import { useLanguage } from "@/components/Language";

export default function LeaveCardPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { s } = useLanguage();
  const [ownerName, setOwnerName] = useState("");
  const [wish, setWish] = useState("");
  const [missing, setMissing] = useState(false);
  const [cardColor, setCardColor] = useState<string>("red");
  const [cardStyle, setCardStyle] = useState<string>("plain");
  const [giverName, setGiverName] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    fetch(`/api/pages/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!res.ok) { setMissing(true); return; }
        const page = await res.json();
        setOwnerName(page.ownerName);
        setWish(page.wish ?? "");
      })
      .catch(() => setMissing(true));
  }, [slug]);

  async function submit() {
    if (!giverName.trim() || !message.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/pages/${encodeURIComponent(slug)}/cards`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ giverName, message, cardColor, cardStyle, website: honeypot }),
      });
      if (res.status === 409) { setError(s.full); return; }
      if (!res.ok) throw new Error("failed");
      setSent(true);
    } catch {
      setError(s.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  if (missing) return <p className="pt-16 text-center text-lg text-noche-900">{s.notFound}</p>;

  if (sent) {
    return (
      <section className="pt-10 text-center">
        <div className="flex justify-center">
          <Envelope color={cardColor} style={cardStyle} size={150} />
        </div>
        <h1 className="mt-4 font-display text-4xl text-noche-900">{s.cardSent}</h1>
        <p className="mx-auto mt-2 max-w-md text-noche-900/70">{s.cardSentSub(ownerName)}</p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <Link href="/create" className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-noche-800 px-8 font-semibold text-cream">
            {s.makeMyZapato}
          </Link>
          <Link href={`/z/${slug}`} className="font-semibold text-noche-900 underline">{s.backToZapato}</Link>
        </div>
      </section>
    );
  }

  const colorLabel: Record<string, string> = {
    red: s.red, gold: s.gold, navy: s.navy, pink: s.pink, green: s.green, purple: s.purple,
  };
  const styleLabel: Record<string, string> = { plain: s.plain, dots: s.dots, stripes: s.stripes };

  return (
    <section className="pt-6">
      <h1 className="text-center font-display text-3xl text-noche-900 sm:text-4xl">
        {ownerName ? s.cardTitle(ownerName) : "…"}
      </h1>
      {wish && (
        <div className="mx-auto mt-4 max-w-md rounded-2xl border border-noche-800/15 bg-white/70 px-4 py-3 text-center">
          <p className="text-sm font-semibold text-noche-900">👑 {s.wishHeading}</p>
          <p className="mt-1 text-lg italic text-noche-900/80">“{wish}”</p>
        </div>
      )}
      <div className="mt-4 flex justify-center">
        <Envelope color={cardColor} style={cardStyle} size={130} />
      </div>
      <p className="mt-2 text-sm font-semibold text-noche-900">{s.pickCard}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {CARD_COLORS.map((c) => (
          <button key={c} onClick={() => setCardColor(c)} aria-pressed={cardColor === c}
            className={`flex min-h-[72px] flex-col items-center justify-center rounded-xl border-2 bg-white/80 text-sm font-semibold text-noche-900 ${cardColor === c ? "border-noche-800" : "border-noche-800/20"}`}>
            <Envelope color={c} style={cardStyle} size={48} />
            {colorLabel[c]}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold text-noche-900">{s.pickStyle}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {CARD_STYLES.map((style) => (
          <button key={style} onClick={() => setCardStyle(style)} aria-pressed={cardStyle === style}
            className={`min-h-[52px] rounded-xl border-2 font-semibold ${cardStyle === style ? "border-noche-800 bg-noche-800 text-cream" : "border-noche-800/25 bg-white/80 text-noche-900"}`}>
            {styleLabel[style]}
          </button>
        ))}
      </div>
      <label className="mt-5 block text-sm font-semibold text-noche-900">{s.giverName}</label>
      <input
        value={giverName} onChange={(e) => setGiverName(e.target.value)}
        maxLength={MAX_NAME_CHARS} placeholder={s.namePlaceholder}
        className="mt-1 min-h-[52px] w-full rounded-xl border border-noche-800/25 bg-white/90 px-4 text-lg outline-none focus:border-noche-800"
      />
      <label className="mt-5 block text-sm font-semibold text-noche-900">{s.messageLabel}</label>
      <textarea
        value={message} onChange={(e) => setMessage(e.target.value)}
        maxLength={MAX_MESSAGE_CHARS} rows={4} placeholder={s.messagePlaceholder}
        className="mt-1 w-full rounded-xl border border-noche-800/25 bg-white/90 px-4 py-3 text-lg outline-none focus:border-noche-800"
      />
      <p className="mt-1 text-right text-xs text-noche-900/50">{message.length}/{MAX_MESSAGE_CHARS}</p>
      {/* honeypot: hidden from people, bots fill it and get rejected */}
      <input
        value={honeypot} onChange={(e) => setHoneypot(e.target.value)}
        name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      {error && <p className="mt-3 font-medium text-terra">{error}</p>}
      <button
        onClick={submit} disabled={!giverName.trim() || !message.trim() || busy}
        className="mt-4 min-h-[56px] w-full rounded-full bg-noche-800 text-lg font-semibold text-cream shadow-lg active:scale-95 disabled:opacity-40"
      >
        {busy ? s.sending : `💌 ${s.sendCard}`}
      </button>
    </section>
  );
}
