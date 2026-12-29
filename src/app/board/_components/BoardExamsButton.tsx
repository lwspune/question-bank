import { GuideSideNavSheet } from "@/app/guide/_components/GuideSideNav";
import type { ExamMenuItem } from "@/lib/nav/examMenuBuild";

/** Board's Exams button (2026-12-29): the same menu the other four tabs open, below `lg` only. */
export default function BoardExamsButton({ items }: { items: ExamMenuItem[] }) {
  return <GuideSideNavSheet guideTitle="Board" sheetLabel="Exams" items={items} mineFirst />;
}
