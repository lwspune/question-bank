import type { Metadata } from "next";
import Link from "next/link";
import type { SideNavItem } from "@/app/guide/_components/GuideSideNav";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CA_EXAMS } from "@/lib/currentAffairs/caExams";
import { caText } from "@/lib/currentAffairs/caText";
import { monthLabel, monthSlug, type CaLang } from "@/lib/currentAffairs/month";
import type { CaMonthRow } from "@/lib/currentAffairs/monthQuery";

export const CA_ROOT = "/current-affairs";
export const inLang = (path: string, lang: CaLang) => (lang === "mr" ? `${path}/mr` : path);
export const monthPath = (month: string) => `${CA_ROOT}/${monthSlug(month)}`;
export const examPath = (key: string) => `${CA_ROOT}/${key}`;
/** A month's own test, one week's quiz, or an exam's mixed test. */
export const testPath = (path: string, lang: CaLang, week?: number) => `${inLang(`${path}/test`, lang)}${week ? `?week=${week}` : ""}`;

/** The side menu: the exam pages, then every month. */
export function caSideNav(rows: readonly CaMonthRow[], lang: CaLang): SideNavItem[] {
  const t = caText(lang);
  return [
    { href: CA_ROOT, label: t.allMonths },
    ...CA_EXAMS.map((e) => ({ href: inLang(examPath(e.key), lang), label: t.forExam(e.name) })),
    ...rows.map((r) => ({ href: inLang(monthPath(r.month), lang), label: monthLabel(r.month, lang) })),
  ];
}

/** Head tags of a page written in both languages: each address is its own canonical and names the other. */
export function caMetadata(path: string, lang: CaLang, title: string, description: string, robots?: Metadata["robots"]): Metadata {
  return {
    title: { absolute: title },
    description,
    robots,
    alternates: { canonical: inLang(path, lang), languages: { en: path, mr: `${path}/mr`, "x-default": path } },
  };
}

/** The page's one filled button. */
export function MainAction({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} prefetch={false} className={cn(buttonVariants({ variant: "brand" }), "h-12 w-full text-ui font-semibold sm:w-auto sm:min-w-64", className)}>
      {children}
    </Link>
  );
}

/** The top of every page: title, one line of facts, then its tools and its one action. */
export function CaTop({ title, line, children }: { title: string; line: string; children?: React.ReactNode }) {
  return (
    <header className="mb-6">
      <h1 className="text-title font-semibold leading-tight sm:text-title-lg">{title}</h1>
      <p className="mt-1.5 text-ui text-muted-foreground">{line}</p>
      {children && <div className="mt-4 flex flex-col items-start gap-4">{children}</div>}
    </header>
  );
}

export const tertiary = "inline-flex min-h-11 items-center text-ui font-semibold text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
