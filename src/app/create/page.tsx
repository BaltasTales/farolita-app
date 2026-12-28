"use client";
// One job: create-zapato screen (name, shoe color, emblem) + the
// one-time reveal of the share link and private owner code.
import { useState } from "react";
import Link from "next/link";
import { ACCENTS, MAX_NAME_CHARS, MAX_WISH_CHARS, SHOE_COLORS } from "@/config";
import CopyButton from "@/components/CopyButton";
import ShoeScene from "@/components/ShoeScene";
import { useLanguage } from "@/components/Language";

type Created = { slug: string; ownerCode: string };

export default function CreatePage() {
  const { s } = useLanguage();
  const [name, setName] = useState("");
  const [wish, setWish] = useState("");
  const [shoeColor, setShoeColor] = useState<string>("red");
  const [accent, setAccent] = useState<string>("star");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [created, setCreated] = useState<Created | null>(null);

  async function submit() {
    if (!name.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ownerName: name, wish, shoeColor, accent, website: "" }),
      });
      if (!res.ok) throw new Error("failed");
      setCreated(await res.json());
    } catch {
      setError(s.errorGeneric);
    } finally {
      setBusy(false);
    }
  }

  if (created) {
    const shareLink = `${window.location.origin}/z/${created.slug}`;
    return (
      <section className="pt-6 text-center">
        <h1 className="font-display text-4xl text-noche-900">{s.zapatoReady}</h1>
        <ShoeScene shoeColor={shoeColor} accent={accent} cards={[]} />
        <div className="mt-2 space-y-4 text-left">
          <div>
            <p className="mb-1 text-sm font-semibold text-noche-900">{s.shareLinkLabel}</p>
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-xl bg-white/80 px-3 py-3 text-sm">{shareLink}</code>
              <CopyButton text={shareLink} />
            </div>
          </div>
          <div className="rounded-2xl border-2 border-terra/50 bg-white/80 p-4">
            <p className="mb-1 text-sm font-semibold text-noche-900">{s.ownerCodeLabel}</p>
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-xl bg-cream px-3 py-3 text-base font-bold">{created.ownerCode}</code>
              <CopyButton text={created.ownerCode} />
            </div>
            <p className="mt-2 text-sm font-medium text-terra">{s.saveCodeWarning}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3">
          <Link href={`/z/${created.slug}`} className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-noche-800 px-8 font-semibold text-cream">
            {s.viewMyZapato}
          </Link>
          <Link href="/owner" className="font-semibold text-noche-900 underline">{s.goToOwner}</Link>
        </div>
      </section>
    );
  }

  const colorLabel: Record<string, string> = { red: s.red, gold: s.gold, navy: s.navy, pink: s.pink };
  const accentLabel: Record<string, string> = { star: s.star, crown: s.crown, heart: s.heart };

  return (
    <section className="pt-6">
      <h1 className="text-center font-display text-4xl text-noche-900">{s.createTitle}</h1>
      <ShoeScene shoeColor={shoeColor} accent={accent} cards={[]} />
      <label className="mt-2 block text-sm font-semibold text-noche-900">{s.yourName}</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={MAX_NAME_CHARS}
        placeholder={s.namePlaceholder}
        className="mt-1 min-h-[52px] w-full rounded-xl border border-noche-800/25 bg-white/90 px-4 text-lg outline-none focus:border-noche-800"
      />
      <label className="mt-5 block text-sm font-semibold text-noche-900">{s.wishLabel}</label>
      <input
        value={wish}
        onChange={(e) => setWish(e.target.value)}
        maxLength={MAX_WISH_CHARS}
        placeholder={s.wishPlaceholder}
        className="mt-1 min-h-[52px] w-full rounded-xl border border-noche-800/25 bg-white/90 px-4 text-lg outline-none focus:border-noche-800"
      />
      <p className="mt-5 text-sm font-semibold text-noche-900">{s.pickShoeColor}</p>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {SHOE_COLORS.map((c) => (
          <button key={c} onClick={() => setShoeColor(c)} aria-pressed={shoeColor === c}
            className={`min-h-[52px] rounded-xl border-2 font-semibold ${shoeColor === c ? "border-noche-800 bg-noche-800 text-cream" : "border-noche-800/25 bg-white/80 text-noche-900"}`}>
            {colorLabel[c]}
          </button>
        ))}
      </div>
      <p className="mt-5 text-sm font-semibold text-noche-900">{s.pickAccent}</p>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {ACCENTS.map((a) => (
          <button key={a} onClick={() => setAccent(a)} aria-pressed={accent === a}
            className={`min-h-[52px] rounded-xl border-2 font-semibold ${accent === a ? "border-noche-800 bg-noche-800 text-cream" : "border-noche-800/25 bg-white/80 text-noche-900"}`}>
            {accentLabel[a]}
          </button>
        ))}
      </div>
      {error && <p className="mt-4 font-medium text-terra">{error}</p>}
      <button
        onClick={submit}
        disabled={!name.trim() || busy}
        className="mt-6 min-h-[56px] w-full rounded-full bg-noche-800 text-lg font-semibold text-cream shadow-lg active:scale-95 disabled:opacity-40"
      >
        {busy ? s.creating : s.createButton}
      </button>
    </section>
  );
}
