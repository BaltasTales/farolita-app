"use client";
// One job: top bar with the lantern, app name, and the EN/ES toggle.
import Link from "next/link";
import { APP_NAME } from "@/config";
import Lantern from "./Lantern";
import { useLanguage } from "./Language";

export default function Header() {
  const { lang, setLang } = useLanguage();
  return (
    <header className="mx-auto flex w-full max-w-xl items-center justify-between px-5 pt-5">
      <Link href="/" className="flex items-center gap-2">
        <Lantern size={24} />
        <span className="font-display text-2xl italic text-noche-900">{APP_NAME}</span>
      </Link>
      <div className="flex overflow-hidden rounded-full border border-noche-800/25 text-sm font-semibold">
        {(["en", "es"] as const).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`min-h-[44px] px-4 uppercase ${lang === l ? "bg-noche-800 text-cream" : "text-noche-800"}`}
          >
            {l}
          </button>
        ))}
      </div>
    </header>
  );
}
