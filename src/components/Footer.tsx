"use client";
// One job: footer with privacy + terms links on every screen.
import Link from "next/link";
import { useLanguage } from "@/components/Language";

export default function Footer() {
  const { lang } = useLanguage();
  return (
    <footer className="mx-auto w-full max-w-xl px-5 pb-10 pt-2 text-center text-sm text-noche-900/60">
      <nav aria-label={lang === "es" ? "Enlaces legales" : "Legal links"}>
        <Link href="/privacy" className="underline underline-offset-2">
          {lang === "es" ? "Privacidad" : "Privacy"}
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/terms" className="underline underline-offset-2">
          {lang === "es" ? "Términos" : "Terms"}
        </Link>
      </nav>
      <p className="mt-2">Farolita 🏮 De mí, para ti.</p>
    </footer>
  );
}
