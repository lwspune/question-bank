"use client";

import { useEffect, useState } from "react";
import { caText } from "@/lib/currentAffairs/caText";
import type { CaLang } from "@/lib/currentAffairs/month";
import { loadScores, type CaScore } from "./scores";

/** " · test: 22/30" beside a month the student has been tested on; nothing before that. */
export default function ScoreNote({ testKey, lang }: { testKey: string; lang: CaLang }) {
  const [s, setS] = useState<CaScore | null>(null);
  useEffect(() => {
    let on = true;
    loadScores().then((all) => on && setS(all[testKey] ?? null)).catch(() => {});
    return () => {
      on = false;
    };
  }, [testKey]);
  return s ? <> · {caText(lang).score(s.score, s.total)}</> : null;
}
