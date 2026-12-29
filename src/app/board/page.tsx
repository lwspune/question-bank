import type { Metadata } from "next";
import KnowMore from "@/components/KnowMore";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { boardIndexGroups, stateBoardIndexGroups } from "@/lib/board/examIndex";
import BoardFeedList from "./BoardFeedList";
import BoardExamsButton from "@/app/board/_components/BoardExamsButton";
import { boardSideNav } from "@/lib/board/boardNav";
import ExamGapNotice from "@/components/exam/ExamGapNotice";

export const metadata: Metadata = {
  title: "Board textbook solutions",
  description:
    "Read school-board textbooks chapter by chapter: solved examples, exercises, and miscellaneous questions with model answers, in book order. Free.",
  alternates: { canonical: "/board" },
};

export default function BoardIndex() {
  // Grouped by board, classes ascending. Derived from the registry's board/std
  // fields — NOT from the exam name, which does not sort into families
  // ("Maharashtra HSC Class 12" files under …H, away from its …State Board
  // siblings). See lib/exam/examFamily for the three rules.
  // Textbook boards first, then the state boards (2026-12-07), one heading each.
  const groups = [...boardIndexGroups(), ...stateBoardIndexGroups()];

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <header className="mb-8">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Textbook Solutions</h1>
            <BoardExamsButton items={boardSideNav()} />
          </div>
          <KnowMore className="mt-1.5">
            <p>
              Your board textbook, chapter by chapter, laid out the way the book teaches it. Every solved example,
              exercise and miscellaneous question has a model answer.
            </p>
          </KnowMore>
        </header>

        <ExamGapNotice
          what="textbook solutions"
          covered={groups.flatMap((g) => (g.kind === "family" ? g.classes.map((c) => c.slug) : [g.card.slug]))}
        />
        <BoardFeedList groups={groups} />
      </main>
      <Footer />
    </>
  );
}
