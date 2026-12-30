import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import GuideShell from "@/app/guide/_components/GuideShell";
import { CA_EXAMS } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { monthLabel } from "@/lib/currentAffairs/month";
import { listMonths } from "@/lib/currentAffairs/monthQuery";
import MonthRows from "./_components/MonthRows";
import { CA_ROOT, CaTop, MainAction, caSideNav, examPath, monthPath } from "./_components/shared";

export const revalidate = 86400;

const DESCRIPTION = "Current affairs month by month for MPSC and other government exams, in English and Marathi: short facts by topic, a test for every month, and past questions. Free.";

export const metadata: Metadata = {
  title: { absolute: "Current Affairs 2026-27 for MPSC and Government Exams, Monthly + Tests | PYQ Vault" },
  description: DESCRIPTION,
  alternates: { canonical: CA_ROOT },
};

export default async function CurrentAffairsIndex() {
  const rows = await listMonths();
  const t = caText("en");
  return (
    <GuideShell guideTitle={t.ca} sideNavLabel={t.months} sideNav={caSideNav(rows, "en")} breadcrumbs={[{ href: "/notes", label: "Notes" }, { label: t.ca }]}>
      <GuideJsonLd type="CollectionPage" path={CA_ROOT} headline={t.ca} description={DESCRIPTION} />
      <CaTop title={t.ca} line="Month by month, with a test for each. New facts every week.">
        {rows[0] && <MainAction href={monthPath(rows[0].month)}>{t.read(monthLabel(rows[0].month))}</MainAction>}
      </CaTop>
      <h2 className="mb-3 text-section font-semibold">By exam</h2>
      <ul className="mb-8 divide-y rounded-card border bg-card">
        {CA_EXAMS.map((e) => (
          <li key={e.key}>
            <Link href={examPath(e.key)} prefetch={false} className="flex min-h-14 items-center justify-between gap-3 px-4 py-3 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
              <span><span className="block text-body font-semibold">{t.forExam(e.name)}</span><span className="block text-caption text-muted-foreground">{e.weight.en}</span></span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mb-3 text-section font-semibold">{t.allMonths}</h2>
      {rows.length ? <MonthRows rows={rows} lang="en" /> : <p className="text-body text-muted-foreground">{t.soon}</p>}
    </GuideShell>
  );
}
