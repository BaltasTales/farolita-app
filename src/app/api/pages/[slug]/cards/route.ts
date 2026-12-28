// One job: POST /api/pages/[slug]/cards — leave a sealed cartita.
import { NextResponse } from "next/server";
import { CARD_COLORS, CARD_STYLES } from "@/config";
import { addCard } from "@/data/pages";
import { cleanMessage, cleanName, isBot, oneOf } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }
  if (isBot(body)) return NextResponse.json({ error: "bad-request" }, { status: 400 });
  const giverName = cleanName(body.giverName);
  const message = cleanMessage(body.message);
  const cardColor = oneOf(body.cardColor, CARD_COLORS);
  const cardStyle = oneOf(body.cardStyle, CARD_STYLES);
  if (!giverName || !message || !cardColor || !cardStyle) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  try {
    const result = await addCard(slug, { giverName, message, cardColor, cardStyle });
    if (result === "not-found") return NextResponse.json({ error: "not-found" }, { status: 404 });
    if (result === "full") return NextResponse.json({ error: "full" }, { status: 409 });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
