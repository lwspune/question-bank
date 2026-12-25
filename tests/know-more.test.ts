/**
 * Page intros folded behind "Know more" (owner, 2026-12-05) must stay in the
 * server HTML: search engines index collapsed <details> content and ChatGPT's
 * crawlers read the raw page, but text loaded on a click or rendered only on
 * the client is gone from both. A SOURCE scan (no jsdom here): KnowMore is a
 * server component built on <details>, and the pages that fold an intro use it.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (p: string) => readFileSync(join(__dirname, "..", p), "utf8");

describe("KnowMore keeps the intro in the HTML", () => {
  const src = read("src/components/KnowMore.tsx");

  it("is a server component on a plain <details>", () => {
    expect(src).not.toMatch(/^\s*["']use client["']/m);
    expect(src).toMatch(/<details\b/);
    expect(src).toMatch(/<summary\b/);
    expect(src).not.toMatch(/useState|useEffect|dynamic\(/);
  });

  for (const page of [
    "src/app/questions/page.tsx",
    "src/app/questions/[examSlug]/page.tsx",
    "src/app/questions/[examSlug]/[subjectSlug]/[chapterSlug]/page.tsx",
  ]) {
    it(`${page} folds its intro with KnowMore`, () => {
      expect(read(page)).toMatch(/<KnowMore\b/);
    });
  }
});

// Owner, 2026-12-05 (second ask): the same fold on /guide, /notes and /board.
// The shared header (GuideHero) folds its subtitle when asked (`foldSubtitle`);
// every /guide page and the /notes index, exam and subject pages ask. A /notes
// CHAPTER keeps its "Read more" clamp (collapsibleSubtitle), which shows the
// intro's first lines; a subtopic's one-line definition is not an intro.
import { readdirSync } from "node:fs";

function tsxUnder(dir: string): string[] {
  return readdirSync(join(__dirname, "..", dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? tsxUnder(`${dir}/${e.name}`) : e.name.endsWith(".tsx") ? [`${dir}/${e.name}`] : []
  );
}

describe("intros fold on /guide, /notes and /board", () => {
  it("GuideHero folds its subtitle into KnowMore when asked", () => {
    const hero = read("src/app/guide/_components/GuideHero.tsx");
    expect(hero).toMatch(/foldSubtitle\?: boolean/);
    expect(hero).toMatch(/<KnowMore\b/);
  });

  const heroPages = [
    // Pages, plus the shared playbook routes that draw a playbook page's header.
    ...tsxUnder("src/app/guide").filter((p) => !p.includes("/_components/") || /\/playbookRoute\w+\.tsx$/.test(p)),
    "src/app/notes/page.tsx",
    "src/app/notes/_components/NotesExamHub.tsx",
    "src/app/notes/_components/NotesSubjectLanding.tsx",
  ].filter((p) => read(p).includes("<GuideHero"));

  it("covers every /guide page that has a header", () => {
    expect(heroPages.length).toBeGreaterThan(90);
  });

  for (const page of heroPages) {
    it(`${page} folds its header's intro`, () => {
      const uses = read(page).match(/<GuideHero\b(\s+\w+)?/g) ?? [];
      expect(uses.every((u) => /\sfoldSubtitle$/.test(u))).toBe(true);
    });
  }

  for (const page of ["src/app/board/page.tsx", "src/app/board/[examSlug]/page.tsx"]) {
    it(`${page} folds its intro with KnowMore`, () => {
      expect(read(page)).toMatch(/<KnowMore\b/);
    });
  }
});
