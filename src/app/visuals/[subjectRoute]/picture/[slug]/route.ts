import { NextResponse } from "next/server";
import { loadGallerySubject } from "@/lib/gallery/gallerySource";

/**
 * GET /visuals/<subject>/picture/<slug> (2026-12-28): one notes picture as
 * static markup, for the card V shows under a reply (show_diagram). The
 * subject's whole pictures file (../../thumbs) is up to half a megabyte.
 * Cached, reads nothing about the visitor.
 */
export const revalidate = 86400;
export const dynamic = "force-static";

export function generateStaticParams() {
  return [];
}

export async function GET(_request: Request, { params }: { params: Promise<{ subjectRoute: string; slug: string }> }) {
  const { subjectRoute, slug } = await params;
  const data = await loadGallerySubject(subjectRoute);
  const markup = data && Object.hasOwn(data.THUMBS, slug) ? data.THUMBS[slug] : null;
  if (!markup) return NextResponse.json({ error: "Unknown picture." }, { status: 404 });
  return NextResponse.json(
    { markup },
    { headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" } }
  );
}
