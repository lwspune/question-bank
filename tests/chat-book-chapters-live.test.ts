/**
 * PROD-CONTRACT: every chapter in V's book list (lib/chat/bookChapters.ts) is a
 * live chapter of that exam's subject. A renamed chapter would silently drop
 * out of "chapter 4" answers, so this runs daily (prod-contract.yml).
 * Read-only, anon client.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { createClient } from "@supabase/supabase-js";
import { BOOKS } from "@/lib/chat/bookChapters";
import { EXAM_REGISTRY } from "@/lib/exam/examContext";

const HAS_ENV = !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

type Row = { name: string; subject: { name: string; exam: { name: string } | null } | null };

describe.skipIf(!HAS_ENV)("V's book chapter numbers vs the live taxonomy", () => {
  const live = new Set<string>();

  beforeAll(async () => {
    const anon = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
    const names = [...new Set(BOOKS.map((b) => EXAM_REGISTRY.find((e) => e.slug === b.exam)?.examName))].filter(Boolean) as string[];
    for (const examName of names) {
      const { data, error } = await anon
        .from("chapters")
        .select("name, subject:subjects!inner(name, exam:exams!inner(name))")
        .eq("subject.exam.name", examName)
        .limit(1000);
      if (error) throw new Error(error.message);
      for (const r of (data ?? []) as unknown as Row[]) live.add(`${r.subject?.exam?.name}|${r.subject?.name}|${r.name}`);
    }
  });

  it.each(BOOKS.map((b) => [`${b.exam} ${b.subject}`, b] as const))("%s: every chapter is live", (_label, book) => {
    const examName = EXAM_REGISTRY.find((e) => e.slug === book.exam)?.examName;
    expect(examName, `${book.exam} is not in EXAM_REGISTRY`).toBeTruthy();
    const missing = book.bookParts.flatMap((p) => p.chapters).filter((c) => !live.has(`${examName}|${book.subject}|${c}`));
    expect(missing).toEqual([]);
  });
});
