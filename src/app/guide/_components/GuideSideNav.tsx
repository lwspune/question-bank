"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  familyRuns,
  headingRuns,
  sideNavSegments,
  type SideNavFamily,
  type SideNavGroup,
  type SideNavHeading,
} from "@/lib/nav/sideNavGroups";
import { mineFirstItems, MY_EXAMS_GROUP } from "@/lib/pyqs/examMenu";
import type { MenuSubject } from "@/lib/nav/menuSubjects";
import { announceSubjectPick } from "@/lib/nav/subjectPick";
import { revealScrollTop } from "@/lib/nav/revealActive";
import { GOAL_ICON } from "@/components/exam/goalIcon";
import { useMyExams } from "@/lib/viewer/useMyExams";

export type SideNavItem = {
  href: string;
  label: string;
  /** Other routes that light this item up — a collapsed exam family's link
   *  stays active on each member exam's own page (/mock). */
  alsoActive?: string[];
  /** A heading to list this item under (2026-11-04, /homework's exams). Items
   *  without one render as before; see lib/nav/sideNavGroups. */
  group?: SideNavGroup;
  /** The exam this item opens, for a menu that lists the viewer's exams first (`mineFirst`). */
  slug?: string;
  /** A collapsed family's member exams (/mock's MPSC): it is the viewer's when one of these is. */
  members?: string[];
  /** The exam family this item belongs to (the PYQs menu, 2026-12-06): inside
   *  a folding section, 2+ items of one family fold into one row. */
  family?: SideNavFamily;
  /** The heading this item sits under inside a folding section (the PYQs
   *  menu's goals, 2026-12-06): a plain label, not a fold. */
  heading?: SideNavHeading;
  /** The page's own exam (lib/nav/examMenuBuild), and what this tab has under it. */
  current?: boolean;
  subjects?: MenuSubject[];
  subjectsClosed?: boolean;
  /** Never marked as the page you are on. */
  quiet?: boolean;
};

type Props = {
  guideTitle: string;
  items: SideNavItem[];
  /** The "landing" route — uses exact-match for active state so it doesn't
   *  light up on every sub-route. Defaults to the first item's href, which
   *  matches the convention that Overview is always the first nav entry. */
  landingHref?: string;
  /** The phone button's label; "Sections" unless the list is something else
   *  (the mock pages list exams). */
  sheetLabel?: string;
  /** An exams menu: after load, the viewer's own exams first under "Your
   *  exams" (2026-12-04, the PYQs pages). The first render is the plain list,
   *  so the cached page is the same for everyone. */
  mineFirst?: boolean;
  /** Listed after the menu as it is. */
  after?: SideNavItem[];
  /** The button shows at every width, not only below `lg` (a page whose left column holds something else). */
  everyWidth?: boolean;
};

/**
 * The guide's section links in two places, one list: a "Sections" button that
 * opens a Sheet below `lg` (GuideSideNavSheet, placed in the breadcrumb row by
 * GuideShell since 2026-11-10, so it no longer takes a full-width row above
 * the page), and a sticky left rail from `lg` up (GuideSideNavRail).
 */
function NavList({
  items,
  landingHref,
  onNavigate,
}: {
  items: SideNavItem[];
  landingHref?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  // The rail and the phone sheet each render this list: ids must differ.
  const uid = useId();
  const landing = landingHref ?? items[0]?.href;

  // Bring the page's own link into view inside the box that scrolls (the
  // rail, or the phone sheet), never the page itself (2026-12-14). Runs again
  // when the order changes (the student's own exams move up after load).
  const listRef = useRef<HTMLUListElement>(null);
  const orderKey = items.map((i) => i.href).join("|");
  useEffect(() => {
    const active = listRef.current?.querySelector<HTMLElement>('[aria-current="page"]');
    const box = active?.closest<HTMLElement>("[data-sidenav-scroll]");
    if (!active || !box) return;
    const top = active.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    const next = revealScrollTop({ scrollTop: box.scrollTop, height: box.clientHeight }, { top, height: active.offsetHeight });
    if (next !== null) box.scrollTop = next;
  }, [pathname, orderKey]);

  const isActive = (href: string) => {
    // Exact match for the landing page; prefix match for sub-pages.
    if (href === landing) return pathname === href;
    return pathname === href || pathname.startsWith(href + "/");
  };

  const subjectActive = (s: MenuSubject) => s.current === true || (!s.href.includes("#") && isActive(s.href));

  // One mark at most: on a subject's page the subject carries it, not its exam.
  const itemActive = (item: SideNavItem) =>
    !item.quiet &&
    !(item.subjects ?? []).some(subjectActive) &&
    (item.current === true || isActive(item.href) || (item.alsoActive ?? []).some(isActive));

  const link = (item: SideNavItem) => {
    const active = itemActive(item);
    if (item.subjects?.length) {
      return (
        <ExamRow
          key={item.href}
          item={item}
          active={active}
          subjectActive={(s) => !item.quiet && subjectActive(s)}
          onNavigate={onNavigate}
        />
      );
    }
    // Another of the reader's exams: the arrow says it opens a page.
    const opens = item.group?.label === MY_EXAMS_GROUP.label && !item.current;
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          // The page this menu is on is already here: fetching it again
          // cost a notes page 141 KB (PAGE_WEIGHT_SPEC.md item 1).
          prefetch={pathname === item.href ? false : undefined}
          onClick={onNavigate}
          className={cn(
            "rounded-md px-3 py-2 text-sm font-medium transition-colors",
            opens ? "flex items-center justify-between gap-2" : "block",
            active
              ? "bg-brand/10 text-brand-accent"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
          aria-current={active ? "page" : undefined}
        >
          {item.label}
          {opens && <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />}
        </Link>
      </li>
    );
  };

  // An exam family (MPSC's nine exams, SSC's four) folds into one row inside
  // its stage (owner, 2026-12-06); open when it holds the page's own link.
  const familyRows = (rows: SideNavItem[]) =>
    familyRuns(rows).map((run) =>
      run.family ? (
        <li key={`family-${run.family.key}`}>
          <details open={run.items.some(itemActive)} className="group/family">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
              <span>
                {run.family.label} <span className="font-normal">({run.items.length})</span>
              </span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 transition-transform group-open/family:rotate-180" aria-hidden />
            </summary>
            <ul className="mt-1 space-y-1 border-l pl-2 ml-3">{run.items.map(link)}</ul>
          </details>
        </li>
      ) : (
        run.items.map(link)
      )
    );

  const segments = sideNavSegments(items);
  // "Other exams" stands over the first folding stage, once.
  const eyebrowAt = segments.findIndex((s) => s.group?.eyebrow);

  return (
    <ul ref={listRef} className="space-y-1">
      {segments.map((seg, i) =>
        seg.group?.collapsible ? (
          // A folding section (the PYQs menu's stages, 2026-12-05): a plain
          // <details>, so every link stays in the HTML for crawlers; open when
          // it holds the page's own link.
          <li key={`group-${seg.group.label}`} className={i > 0 ? "pt-1" : undefined}>
            {i === eyebrowAt && (
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-foreground">{seg.group.eyebrow}</p>
            )}
            <details open={seg.items.some(itemActive)} className="group/section">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-3 py-2 text-xs font-semibold uppercase tracking-wider text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span>
                  {seg.group.label} <span className="font-normal text-muted-foreground">({seg.items.length})</span>
                </span>
                <ChevronDown className="h-3.5 w-3.5 shrink-0 transition-transform group-open/section:rotate-180" aria-hidden />
              </summary>
              <ul className="mt-1 space-y-1 border-l pl-2 ml-3">
                {/* Inside a stage, small headings by what the exam is for
                    (owner, 2026-12-06): labels, not folds, so no extra tap. */}
                {headingRuns(seg.items).map((hr) => {
                  // The goal's icon (owner, 2026-12-14): the same one /browse
                  // and the homepage cards show; decorative, the label is the name.
                  const HeadingIcon = hr.heading?.goal ? GOAL_ICON[hr.heading.goal] : null;
                  return hr.heading ? (
                    <li key={`heading-${hr.heading.key}`} className="pt-3 first:pt-1">
                      {/* Uppercase and small (owner, 2026-12-14): in the old
                          look a heading read like one more exam to tap. */}
                      <p
                        id={`${uid}-heading-${hr.heading.key}`}
                        className="flex items-center gap-1.5 px-3 pb-1 text-[0.6875rem] font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {HeadingIcon && <HeadingIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />}
                        {hr.heading.label}
                      </p>
                      <ul aria-labelledby={`${uid}-heading-${hr.heading.key}`} className="space-y-1">
                        {familyRows(hr.items)}
                      </ul>
                    </li>
                  ) : (
                    familyRows(hr.items)
                  );
                })}
              </ul>
            </details>
          </li>
        ) : seg.group ? (
          <li key={`group-${seg.group.label}`} className={i > 0 ? "pt-3" : undefined}>
            {seg.group.href ? (
              <Link
                href={seg.group.href}
                onClick={onNavigate}
                className="block rounded-md px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-brand-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {seg.group.label}
              </Link>
            ) : (
              <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground">{seg.group.label}</p>
            )}
            <ul className="mt-1 space-y-1 border-l pl-2 ml-3">{seg.items.map(link)}</ul>
          </li>
        ) : (
          seg.items.map(link)
        )
      )}
    </ul>
  );
}

/**
 * The page's own exam: its name opens its page in this tab, the arrow beside it
 * folds its subjects (owner, 2026-12-29). Folded subjects stay in the HTML.
 */
function ExamRow({
  item,
  active,
  subjectActive,
  onNavigate,
}: {
  item: SideNavItem;
  active: boolean;
  subjectActive: (s: MenuSubject) => boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(!item.subjectsClosed);
  const listId = useId();
  return (
    <li>
      <div className={cn("flex items-center rounded-md", active && "bg-brand/10")}>
        <Link
          href={item.href}
          prefetch={active ? false : undefined}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={cn(
            "min-w-0 flex-1 rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
            active ? "text-brand-accent" : "text-foreground hover:bg-accent"
          )}
        >
          {item.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={`${item.label} subjects`}
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        >
          <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      </div>
      <ul id={listId} hidden={!open} className="ml-3 mt-1 space-y-1 border-l pl-2">
        {(item.subjects ?? []).map((s) => {
          const on = subjectActive(s);
          return (
            <li key={s.key}>
              <Link
                href={s.href}
                // A subject of the page already open: nothing to fetch.
                prefetch={on || s.href.includes("#") ? false : undefined}
                onClick={() => {
                  announceSubjectPick(s.href);
                  onNavigate?.();
                }}
                aria-current={on ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  on ? "bg-brand/10 text-brand-accent" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                {s.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </li>
  );
}

/** The list with the viewer's exams first; plain until the session arrives. */
function MineFirstNavList({ after = [], ...props }: { items: SideNavItem[]; after?: SideNavItem[]; landingHref?: string; onNavigate?: () => void }) {
  const { slugs } = useMyExams();
  return <NavList {...props} items={[...mineFirstItems(props.items, slugs), ...after]} />;
}

function List({ mineFirst, after = [], ...props }: { items: SideNavItem[]; after?: SideNavItem[]; landingHref?: string; onNavigate?: () => void; mineFirst?: boolean }) {
  return mineFirst ? <MineFirstNavList {...props} after={after} /> : <NavList {...props} items={[...props.items, ...after]} />;
}

/** Below `lg` (or at every width, `everyWidth`): a small "Sections" button that opens the list in a Sheet. */
export function GuideSideNavSheet({ guideTitle, items, landingHref, sheetLabel = "Sections", mineFirst, after, everyWidth }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className={`h-8 shrink-0 rounded-full px-3 ${everyWidth ? "" : "lg:hidden"}`}>
          <Menu className="h-4 w-4" aria-hidden />
          {sheetLabel}
        </Button>
      </SheetTrigger>
      {/* The list scrolls under a fixed header: the PYQs Exams menu holds ~60
          exams, and before 2026-12-05 everything below the screen's edge
          could not be reached on a phone. */}
      <SheetContent side="left" glass className="flex w-72 flex-col gap-0 p-0">
        <SheetHeader className="shrink-0 border-b px-5 pb-4 pt-6">
          <SheetTitle>{guideTitle}</SheetTitle>
        </SheetHeader>
        <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 pb-[max(1rem,env(safe-area-inset-bottom))]" data-sidenav-scroll>
          <List items={items} landingHref={landingHref} onNavigate={() => setOpen(false)} mineFirst={mineFirst} after={after} />
        </nav>
      </SheetContent>
    </Sheet>
  );
}

/** From `lg` up: the sticky left rail. */
export function GuideSideNavRail({ guideTitle, items, landingHref, mineFirst, after }: Props) {
  return (
    <aside className="hidden lg:block">
      {/* A list taller than the screen scrolls inside the rail; sticky alone
          left its end out of reach. */}
      <div className="glass-panel sticky top-20 max-h-[calc(100vh-6rem)] space-y-3 overflow-y-auto overscroll-contain rounded-2xl px-2 py-4" data-sidenav-scroll>
        <p className="px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {guideTitle}
        </p>
        <nav>
          <List items={items} landingHref={landingHref} mineFirst={mineFirst} after={after} />
        </nav>
      </div>
    </aside>
  );
}
