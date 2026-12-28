"use client";
// One job: landing screen — brand, Reyes hero, make a zapato, or open yours.
import Link from "next/link";
import ShoeScene from "@/components/ShoeScene";
import { useLanguage } from "@/components/Language";

const DEMO_CARDS = [
  { cardColor: "red", cardStyle: "plain" },
  { cardColor: "gold", cardStyle: "stripes" },
  { cardColor: "navy", cardStyle: "dots" },
  { cardColor: "pink", cardStyle: "plain" },
  { cardColor: "purple", cardStyle: "dots" },
];

export default function LandingPage() {
  const { s } = useLanguage();
  return (
    <section className="pt-4 text-center">
      <p className="font-display text-xl italic text-terra">{s.tagline}</p>
      <p className="text-sm text-noche-900/60">{s.taglineSub}</p>
      <h1 className="mt-3 font-display text-4xl leading-tight text-noche-900 sm:text-5xl">
        {s.headline}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base text-noche-900/70">{s.subhead}</p>
      <div className="mt-2">
        <ShoeScene shoeColor="red" accent="star" cards={DEMO_CARDS} />
      </div>
      <Link
        href="/create"
        className="mt-4 inline-flex min-h-[56px] items-center justify-center rounded-full bg-noche-800 px-10 text-lg font-semibold text-cream shadow-lg active:scale-95"
      >
        {s.makeMyZapato}
      </Link>
      <p className="mt-5 text-noche-900/70">
        {s.alreadyHave}{" "}
        <Link href="/owner" className="font-semibold text-noche-900 underline">
          {s.openWithCode}
        </Link>
      </p>
    </section>
  );
}
