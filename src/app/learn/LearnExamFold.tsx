"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { examFromHash } from "@/lib/learn/hub";

/**
 * One exam on the /learn hub as a closed fold (2026-12-27: 38 courses over 10 exams had made the
 * open list about 4,000 px on a phone, and the For you block above already shows a student their
 * own exam's courses). The cards stay in the server HTML, so crawlers read every course link
 * (DESIGN_SPEC rule 13). A link to the exam's group (/learn#cbse-12) opens it, on load and on a
 * hash change. Uncontrolled: the browser keeps the open state, so a tap never fights React.
 */
export default function LearnExamFold({ exam, id, summary, children }: { exam: string; id: string; summary: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const openIfTargeted = () => {
      if (ref.current && examFromHash(window.location.hash, [exam])) ref.current.open = true;
    };
    openIfTargeted();
    window.addEventListener("hashchange", openIfTargeted);
    return () => window.removeEventListener("hashchange", openIfTargeted);
  }, [exam]);

  return (
    <details ref={ref} id={id} className="group/fold scroll-mt-20 rounded-2xl border bg-card">
      {summary}
      {children}
    </details>
  );
}
