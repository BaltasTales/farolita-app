// One job: POST /api/pages — create a zapato page, return slug + owner code once.
import { NextResponse } from "next/server";
import { ACCENTS, SHOE_COLORS } from "@/config";
import { createPage } from "@/data/pages";
import { cleanName, cleanWish, isBot, oneOf } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ error: "bad-request" }, { status: 400 });
  const ownerName = cleanName(body.ownerName);
  const wish = cleanWish(body.wish);
  const shoeColor = oneOf(body.shoeColor, SHOE_COLORS);
  const accent = oneOf(body.accent, ACCENTS);
  if (!ownerName || wish === null || !shoeColor || !accent) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  try {
    const created = await createPage({ ownerName, wish, shoeColor, accent });
    return NextResponse.json(created, { status: 201 });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
