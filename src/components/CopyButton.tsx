"use client";
// One job: copy a piece of text, with a "Copied!" confirmation.
import { useState } from "react";
import { useLanguage } from "./Language";

export default function CopyButton({ text }: { text: string }) {
  const { s } = useLanguage();
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <button
      onClick={copy}
      className="min-h-[44px] shrink-0 rounded-full bg-noche-800 px-4 text-sm font-semibold text-cream active:scale-95"
    >
      {copied ? s.copied : s.copy}
    </button>
  );
}
