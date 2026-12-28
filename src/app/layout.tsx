// One job: the frame every screen sits in (header + language).
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { APP_NAME, TAGLINE } from "@/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/Language";
import "./globals.css";

export const metadata: Metadata = {
  title: `${APP_NAME} — ${TAGLINE}`,
  description: "Mensajitos guardados para tu día. Leave a cartita in the zapato — it opens on January 6, Día de Reyes.",
  icons: { icon: "/icon-512.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Header />
          <main className="mx-auto w-full max-w-xl px-5 pb-8">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
