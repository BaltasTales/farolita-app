// One job: GET /api/pages/[slug] — public zapato view.
// Returns envelope colors + count only. Messages and giver names never
// leave the server through this route, before or after Día de Reyes.
import { NextResponse } from "next/server";
import { getPublicPage } from "@/data/pages";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  try {
    const page = await getPublicPage(slug);
    if (!page) return NextResponse.json({ error: "not-found" }, { status: 404 });
    return NextResponse.json(page);
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
