"use client";

import { useMemo } from "react";
import SceneSvg from "@/components/visuals/SceneSvg";
import { figureShapes, parseFigure } from "@/lib/visuals/figure";

/**
 * A figure V drew from numbers, under its reply (owner, 2026-12-28). Parsed
 * again here, since a chat kept on the device can be edited there; one that
 * does not parse shows nothing. The caption says who drew it, so it is never
 * taken for the question's printed figure.
 */
export default function VDrawnFigure({ figure }: { figure: unknown }) {
  const drawn = useMemo(() => {
    const f = parseFigure(figure);
    return "error" in f ? null : { title: f.title, ...figureShapes(f) };
  }, [figure]);
  if (!drawn) return null;
  return (
    <figure className="viz mt-2 w-full max-w-sm rounded-lg border bg-card p-2">
      <SceneSvg shapes={drawn.shapes} w={drawn.w} h={drawn.h} label={drawn.title} />
      <figcaption className="mt-1.5 text-xs text-muted-foreground">
        {drawn.title} <span className="whitespace-nowrap">(Drawn by V)</span>
      </figcaption>
    </figure>
  );
}
