/**
 * PUT /api/rooms/[slug]/react { messageId, reaction }: set the student's
 * reaction on a circle message, or take it away with reaction null (migration
 * 0298). One per student per message; the database's guard decides who may
 * react to what. Returns the message's counts after the change.
 */
import { NextResponse, type NextRequest } from "next/server";
import { reactToMessage } from "@/lib/rooms/server";
import { parseRoomReact } from "@/lib/rooms/validate";
import { dbErrorResponse, readJson, roomRoute } from "@/lib/rooms/route";

export async function PUT(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  return roomRoute(params, { limitKey: "room-react", perHour: 120 }, async ({ db, user, slug }) => {
    const parsed = parseRoomReact(await readJson(request));
    if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
    const r = await reactToMessage(db, user.id, slug, parsed.value.messageId, parsed.value.reaction);
    if ("dbError" in r) return dbErrorResponse("react", r.dbError);
    return NextResponse.json({ ok: true, reactions: r.reactions });
  });
}
