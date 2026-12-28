# Farolita 🏮

*De mí, para ti. Mensajitos guardados para tu día.*

Balta's bilingual celebration app: one locked-message engine, many
occasion packs. **v1 pack: Mi Zapato de Reyes.** Friends leave a sealed
cartita in your zapato; the messages stay sealed — for everyone,
including the owner — until **January 6, 2027 at midnight, Los Angeles
time** (Día de Reyes). Then the owner enters their private code and
opens cartitas one by one.

Original code, original SVG art (lantern, zapato scene, envelopes),
original branding. English/Spanish toggle on every screen, mobile-first
for Instagram traffic. Santa Secreto and Mi Arbolito are separate apps —
Farolita never touches their databases.

## How it works

- `/` landing · `/create` make a zapato · `/z/[slug]` public zapato page
- `/z/[slug]/cartita` leave a cartita · `/owner` open your zapato with your code
- Creating a zapato gives a public share link (`/z/balta-xxxxxx`) and a
  private owner code (`farolita-xxxx-xxxx-xxxx`), shown once. Only a
  SHA-256 hash of the code is stored. There is no code recovery.
- **Lock rule:** message text is only ever returned by `POST /api/owner`
  with a valid code **and** after the page's unlock time. That check
  lives in `src/data/pages.ts` (`getOwnerView`), server-side — messages
  are never sent to any browser early, not even hidden.
- Anti-spam: honeypot field, name/message length limits (40 / 500 chars),
  max 200 cartitas per zapato. No accounts, no public messages.

## Occasion packs

The data model anticipates future packs: every page stores `occasion`
and its own `unlock_at`. v1 ships `reyes` only (see `OCCASIONS` in
`src/config.ts`). Planned: Valentine mailbox (Feb 14), party wall,
Mi Ofrenda (Nov 1–2), Mi Arbolito (Dec 25), Año Nuevo jar (Jan 1).

## Stack

Next.js 15 + React 19 + TypeScript + Tailwind + Postgres (`pg`) on Neon,
deployed on Vercel — same as Mi Arbolito. Screens in `src/app/**/page.tsx`,
shared pieces in `src/components/` (one per file), all DB access in
`src/data/`, no file over 300 lines. The app name and tagline live in
`src/config.ts`. Light color scheme is forced (`color-scheme: light only`)
so phone browsers can't auto-darken it into low contrast.

## Database

Set `DATABASE_URL` to a Neon Postgres connection string from Farolita's
**own** Neon project. Tables are prefixed `farolita_` and auto-create on
first use (`CREATE TABLE IF NOT EXISTS`) — no manual SQL. Without
`DATABASE_URL` the app falls back to an in-memory preview store; data
resets on restart, so never rely on it in production.

`UNLOCK_AT` overrides the unlock time for **local testing only**.
Never set it in production — it would open everyone's cartitas early.

## Run locally

```sh
npm install
npm run dev     # preview (in-memory unless DATABASE_URL is set)
npm run build   # production build
npm start       # production server
```

Deploy steps for Balta: see `DEPLOY-INSTRUCTIONS.txt`.
