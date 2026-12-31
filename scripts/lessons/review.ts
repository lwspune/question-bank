/**
 * Every slide of a chapter as plain text, for somebody who did not write it to
 * check line by line (CLASS_SLIDES.md section 7). `*` marks the bank's answer.
 * Read-only, PUBLIC rows only (anon key).
 *   npx tsx scripts/lessons/review.ts <chapter name, or the start of its slugs> <out.txt>
 */
import { writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import type { LessonQuestion } from "../../src/components/lessons/LessonSlide";
import { pictureAlt } from "../../src/lib/lessons/pictures";
import { loadLessonQuestions } from "../../src/lib/lessons/questions";
import { LESSON_OPENERS, LESSON_SESSIONS } from "../../src/lib/lessons/registry";

const [name, out] = process.argv.slice(2);
if (!name || !out) throw new Error("usage: review.ts <chapter name, or the start of its slugs> <out.txt>");
const sessions = [...LESSON_OPENERS, ...LESSON_SESSIONS].filter((s) => s.chapter === name || s.slug.startsWith(name));
if (!sessions.length) throw new Error(`no session for "${name}"`);

function said(id: string, q: LessonQuestion | undefined): string {
  if (!q) return `${id.slice(0, 8)}: NOT PUBLIC`;
  const options = q.options.map((o) => `${o.label === q.answer?.correctLabel ? "*" : ""}${o.label}) ${o.text}`).join(" | ");
  return `${id.slice(0, 8)}: ${q.context ? `[passage] ${q.context}\n` : ""}${q.text}${q.imageUrl ? " [FIGURE]" : ""}\n   ${options}`;
}

(async () => {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const lines: string[] = [];
  for (const s of sessions) {
    const bank = new Map((await loadLessonQuestions(db, s)).map((q) => [q.questionId, q]));
    lines.push(`\n##### ${s.slug}: ${s.title}`);
    let n = 0;
    for (const stage of s.stages) {
      for (const slide of stage.slides) {
        lines.push(`\n[${++n} ${stage.id}] ${slide.kind.toUpperCase()}`);
        if (slide.kind === "question") {
          lines.push(said(slide.questionId, bank.get(slide.questionId)));
          if (slide.trap) lines.push(`   TRAP: ${slide.trap}`);
          if (slide.faster) lines.push(`   FASTER: ${slide.faster}`);
        } else if (slide.kind === "homework") {
          lines.push(...slide.questionIds.map((id) => said(id, bank.get(id))));
        } else {
          lines.push(JSON.stringify({ ...slide, picture: undefined, kind: undefined }).replaceAll("\\\\", "\\"));
        }
        if ("picture" in slide && slide.picture) lines.push(`   PICTURE: ${pictureAlt(slide.picture)}`);
      }
    }
  }
  writeFileSync(out, lines.join("\n"));
})();
