/**
 * The Visuals gallery's pages stay CACHED and light (2026-11-23).
 *
 * - /visuals, /visuals/<subject> and its pictures file read nothing about the
 *   visitor (a student's own chapter order comes from the browser, through
 *   /api/gallery/weak), so one copy serves everyone, like /classes.
 * - Kept out of search for now: the pages repeat the notes' visuals.
 * - No page imports the notes corpus or the builder; the header imports only
 *   the small exam -> subject map, never a subject's visuals.
 * - No useSearchParams (it would bail the cached page out to the browser):
 *   the shared-link ?v= is read from window.location instead.
 * Source pins, because no build fails on any of these.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");

const REQUEST_READS = ["cookies(", "headers(", "searchParams", "getSessionUser", "createSupabaseServerClient", "auth.getUser(", "force-dynamic"];
const PAGES = [
  ["src", "app", "visuals", "page.tsx"],
  ["src", "app", "visuals", "[subjectRoute]", "page.tsx"],
  ["src", "app", "visuals", "[subjectRoute]", "thumbs", "route.ts"],
  ["src", "app", "visuals", "[subjectRoute]", "picture", "[slug]", "route.ts"],
];

describe("the gallery pages", () => {
  for (const f of PAGES) {
    it(`${f.join("/")} reads nothing about the visitor and is cached`, () => {
      const src = read(...f);
      for (const r of REQUEST_READS) expect(src, `${f.join("/")} contains ${r}`).not.toContain(r);
      expect(src).toMatch(/export const revalidate = \d+/);
      expect(src).not.toMatch(/lib\/gallery\/buildInputs|lib\/notes\/chapters"/);
    });
  }

  it("keeps both pages out of search", () => {
    for (const f of PAGES.slice(0, 2)) expect(read(...f)).toMatch(/robots:\s*\{\s*index:\s*false/);
  });

  it("the client gallery never reads search params", () => {
    expect(read("src", "app", "visuals", "[subjectRoute]", "GalleryView.tsx")).not.toMatch(/useSearchParams/);
  });
});

/**
 * Where the gallery is reached from. The header button (2026-11-23) went to
 * Learn on 2026-12-22 (owner: "swap learn and gallery"; the gallery's own
 * experiment, notes-visuals, read 177 openers and 10% tapping Practise, under
 * its 20% bar). Visuals took Learn's place in the avatar menu, and a footer
 * link keeps a way in for signed-out visitors (349 of 738 in 28 days), as
 * Guides did on 2026-11-18. tests/learn-entry-points.test.ts pins Learn's side.
 */
describe("the Visuals links", () => {
  const header = read("src", "components", "header", "HeaderBar.tsx");
  const menu = read("src", "components", "UserMenu.tsx");

  it("has no header button any more", () => {
    expect(header).not.toMatch(/VisualsLink/);
  });

  it("the header passes the menu its address, built from the exam -> subject map alone", () => {
    expect(header).toMatch(/visualsHref=\{galleryHrefFor\(examSlug, GALLERY_NAV\)\}/);
    expect(header).toMatch(/from "@\/lib\/gallery\/galleryNav\.generated"/);
    expect(header).not.toMatch(/galleryIndex\.generated|gallery\/subjects\//);
  });

  it("is in the avatar menu at every width, and the tap is counted", () => {
    const link = menu.match(/<Link\s+href=\{visualsHref\}[\s\S]*?<\/Link>/);
    expect(link, "a Link to visualsHref").not.toBeNull();
    expect(link![0]).not.toMatch(/sm:hidden/);
    expect(link![0]).toMatch(/trackFunnel\("visuals_link_click", \{ from: "menu" \}\)/);
    expect(link![0]).toMatch(/Visuals/);
  });

  it("is in the footer for signed-out visitors", async () => {
    const { footerLinks } = await import("@/lib/nav/footerLinks");
    const explore = footerLinks().find((g) => g.title === "Explore")!;
    expect(explore.links.map((l) => l.href)).toContain("/visuals");
  });
});
