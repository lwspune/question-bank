"use client";

/** A figure in a lesson: a teaching step's own, or one V+ put under its words (lib/plus/picture.ts). */
import { useMemo } from "react";
import SceneSvg from "@/components/visuals/SceneSvg";
import { cn } from "@/lib/utils";
import { figureShapes, parseFigure } from "@/lib/visuals/figure";

/** The server and a browser differ in the last digit of a cosine, and React then complains that the page changed. */
const even = (_: string, v: unknown) => (typeof v === "number" ? Math.round(v * 100) / 100 : v);

export default function Drawn({ figure, wide = false }: { figure: unknown; /** As wide as a phone's bubble: small labels on axes must be read. */ wide?: boolean }) {
  const drawn = useMemo(() => {
    const f = parseFigure(figure);
    return "error" in f ? null : { title: f.title, ...(JSON.parse(JSON.stringify(figureShapes(f), even)) as ReturnType<typeof figureShapes>) };
  }, [figure]);
  if (!drawn) return null;
  return (
    <div className={cn("viz rounded-lg border bg-card p-2", wide ? "max-w-[22rem]" : "max-w-[15rem]")}>
      <SceneSvg shapes={drawn.shapes} w={drawn.w} h={drawn.h} label={drawn.title} />
    </div>
  );
}
