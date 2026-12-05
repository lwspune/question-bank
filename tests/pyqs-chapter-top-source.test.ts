/**
 * The PYQs chapter page's top (owner, 2026-12-06): on a phone the first screen
 * held five chips, a tip and the year row, and not one question. Now:
 *   [Top 10 most asked] [Download]
 *   [All years] [Last 5 years] [Last 3 years] [More]   (More opens every year)
 *   N topics, in teaching order
 *   the topics
 * Notes, Strategy, the chapter test, Practice and More filters moved to a row
 * at the foot of the page: they stay links on every chapter page, which
 * search engines and ChatGPT read.
 *
 * A source scan, because this repo renders no components in tests.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
const PAGE = read("src", "app", "questions", "[examSlug]", "[subjectSlug]", "[chapterSlug]", "page.tsx");
const QUESTIONS = read("src", "app", "questions", "_components", "ChapterQuestions.tsx");

describe("the chapter page's top", () => {
  it("the top row is Top 10 and Download, in the questions component (Download follows the picked years)", () => {
    const top = QUESTIONS.indexOf("Top 10 most asked");
    const download = QUESTIONS.indexOf("<ChapterDownload");
    const years = QUESTIONS.indexOf('aria-label="Years"');
    expect(top).toBeGreaterThan(-1);
    expect(download).toBeGreaterThan(top);
    expect(years).toBeGreaterThan(download);
    expect(PAGE).not.toContain("Top 10 most asked");
  });

  it("the topics heading sits under the year row, on the topics", () => {
    const years = QUESTIONS.indexOf('aria-label="Years"');
    const heading = QUESTIONS.indexOf("{heading && <h2");
    const topics = QUESTIONS.indexOf("<ChapterTopics");
    expect(heading).toBeGreaterThan(years);
    expect(topics).toBeGreaterThan(heading);
  });

  it("More opens one button per year, then goes away", () => {
    expect(QUESTIONS).toContain("moreOpen");
    expect(QUESTIONS).toMatch(/!moreOpen && more\.length > 0/);
  });

  it("the other links sit at the foot of the page, after the questions", () => {
    const questions = PAGE.indexOf("<ChapterQuestions");
    const foot = PAGE.indexOf('aria-label="More for this chapter"');
    expect(foot).toBeGreaterThan(questions);
    for (const link of ["resources.notes.href", "resources.guide.href", "mock.href", "practice.href", "browseHrefFor(landing)"]) {
      expect(PAGE.indexOf(link)).toBeGreaterThan(foot);
    }
  });
});
