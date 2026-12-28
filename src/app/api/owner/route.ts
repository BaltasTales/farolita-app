// One job: POST /api/owner — owner code in, owner view out.
// Message text is included only after the page's unlock time (enforced
// in the data layer). The code travels in the POST body, never the URL.
import { NextResponse } from "next/server";
import { getOwnerView } from "@/data/pages";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }
  const code = typeof body.code === "string" ? body.code.trim() : "";
  if (!code || code.length > 64) {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  try {
    const view = await getOwnerView(code);
    if (!view) return NextResponse.json({ error: "bad-code" }, { status: 404 });
    return NextResponse.json(view);
  } catch {
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
