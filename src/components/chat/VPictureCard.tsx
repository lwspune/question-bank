"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ShownPicture } from "@/lib/chat/showDiagram";
import { tileMarkupOf } from "@/lib/gallery/gallery";

const HAS_CONTROLS = /<(?:input|button|select)\b/;

/**
 * A notes picture under V's reply (show_diagram, 2026-12-28): the picture, its
 * name, and a link to the Visuals gallery, where one with controls runs. It
 * fetches that picture alone (/visuals/<subject>/picture/<slug>, cached); a
 * failed fetch leaves the name and the link, which still reach it.
 */
export default function VPictureCard({ picture }: { picture: ShownPicture }) {
  const { subjectRoute, slug, name } = picture;
  const [markup, setMarkup] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/visuals/${subjectRoute}/picture/${slug}`)
      .then((r) => (r.ok ? (r.json() as Promise<{ markup?: unknown }>) : Promise.reject(new Error(String(r.status)))))
      .then((b) => {
        if (cancelled) return;
        if (typeof b.markup === "string") setMarkup(b.markup);
        else setFailed(true);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, [subjectRoute, slug]);

  return (
    <figure className="mt-2 max-w-full overflow-hidden rounded-lg border bg-card p-2">
      {markup !== null ? (
        // Our own diagrams, drawn to static markup by `npm run gallery:index`. One with a slider or buttons
        // shows its picture alone: drawn still, they would do nothing here.
        <div
          className={HAS_CONTROLS.test(markup) ? "[&_svg]:h-auto [&_svg]:w-full" : "notes-figure overflow-x-auto"}
          dangerouslySetInnerHTML={{ __html: HAS_CONTROLS.test(markup) ? tileMarkupOf(markup) : markup }}
        />
      ) : (
        !failed && <div className="h-40 rounded bg-muted motion-safe:animate-pulse" aria-hidden="true" />
      )}
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        <a
          href={`/visuals/${subjectRoute}?v=${encodeURIComponent(slug)}`}
          className="inline-flex min-h-6 items-center gap-1 rounded font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {name}: open full size
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}
