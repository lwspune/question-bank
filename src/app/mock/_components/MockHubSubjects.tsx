import SubjectFilter from "./SubjectFilter";
import MockRowList, { type HubMockRow } from "./MockRowList";
import { subjectFilterOptions } from "@/lib/mocks/catalogue";
import { chapterNames, chapterSubjects } from "@/lib/mocks/chapterTestHub";
import { displayMockTitle, HUB_MOCK_ROWS } from "@/lib/mocks/hub";
import { subjectHash } from "@/lib/nav/subjectPick";
import type { MockListItem } from "@/lib/mocks/query";

/**
 * The tests of an exam that has chapter tests alone, one subject at a time: the
 * first few of each, "Show all" to the same subject on the full list. Every
 * subject is in the server HTML, and the choice is the one the full list
 * remembers, so the two pages always agree.
 */
export default function MockHubSubjects({ examSlug, mocks, href }: { examSlug: string; mocks: MockListItem[]; href: string }) {
  const groups = chapterSubjects(mocks);
  const names = chapterNames(mocks);
  const toRow = (m: MockListItem): HubMockRow => ({
    id: m.id,
    slug: m.slug,
    title: displayMockTitle(m.title),
    name: names.get(m.id),
    meta: `${m.totalQuestions} questions · ${Math.round(m.durationSecs / 60)} min`,
    free: m.examFreesMarkedOnly === true && m.isFree === true,
  });
  const short = (label: string) => (label === "Mathematics" ? "Maths" : label);
  return (
    <section className="mt-6" aria-label="Mock tests">
      <SubjectFilter
        examSlug={examSlug}
        compact
        options={subjectFilterOptions(groups).map((o) => ({ ...o, label: short(o.label) }))}
        panels={groups.map((g) => ({
          key: g.key,
          node: (
            <MockRowList
              rows={g.items.slice(0, HUB_MOCK_ROWS).map(toRow)}
              more={
                g.items.length > HUB_MOCK_ROWS
                  ? { href: `${href}${subjectHash(g.key)}`, label: `Show all ${g.items.length} ${short(g.label)} tests` }
                  : null
              }
            />
          ),
        }))}
      />
    </section>
  );
}
