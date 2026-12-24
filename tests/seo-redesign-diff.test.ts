import { describe, it, expect } from "vitest";
import { diffSeoRedesign, seoView } from "../scripts/lib/pageWeight";

/**
 * The redesign comparison (DESIGN_SPEC.md Rule 13): a redesign may move and
 * restyle, never drop what a search engine reads. Blocking = a difference in
 * title, meta, canonical, JSON-LD, a heading added or removed, or a URL the
 * page no longer links at all, that the owner has not allowed. Review = order
 * changes, link text changed, a URL linked more or fewer times, a new URL,
 * and text sentences added or removed, listed for the owner.
 */
const page = (body: string, head = "<title>Rotational Dynamics PYQs</title>") =>
  seoView(`<html><head>${head}</head><body>${body}</body></html>`);

const BASE = `
<h1>Rotational Dynamics</h1>
<details><summary>About this chapter</summary><p>56 previous year questions from 13 papers, 2016 to 2026.</p></details>
<h2>All 56 PYQs</h2>
<a href="/questions/x/y/z/define-centripetal-force-f444">Question page</a>
<p>Define centripetal force clearly in your own words.</p>
<h2>More for this chapter</h2>
<a href="/notes/x/z">Notes</a>
<a href="/mock/x-z">Chapter test</a>`;

describe("diffSeoRedesign", () => {
  it("passes an identical page with nothing to review", () => {
    expect(diffSeoRedesign(page(BASE), page(BASE))).toEqual({ blocking: [], review: [] });
  });

  it("allows links and sections to MOVE: same set, new order, review only", () => {
    const moved = BASE.replace('<h2>More for this chapter</h2>\n<a href="/notes/x/z">Notes</a>\n<a href="/mock/x-z">Chapter test</a>', "")
      .replace("<h2>All 56 PYQs</h2>", '<h2>More for this chapter</h2><a href="/notes/x/z">Notes</a><a href="/mock/x-z">Chapter test</a><h2>All 56 PYQs</h2>');
    const d = diffSeoRedesign(page(BASE), page(moved));
    expect(d.blocking).toEqual([]);
    expect(d.review.join("\n")).toMatch(/links: same set, new order/);
    expect(d.review.join("\n")).toMatch(/headings: same set, new order/);
  });

  it("blocks a dropped link (the question-page link a mockup once lost)", () => {
    const d = diffSeoRedesign(page(BASE), page(BASE.replace(/<a href="\/questions[^<]*<\/a>/, "")));
    expect(d.blocking.join("\n")).toMatch(/link removed: \/questions\/x\/y\/z\/define-centripetal-force-f444 \| Question page/);
  });

  it("blocks a renamed heading unless the owner allowed it", () => {
    const renamed = page(BASE.replace("All 56 PYQs", "All 56 questions"));
    expect(diffSeoRedesign(page(BASE), renamed).blocking.join("\n")).toMatch(/heading removed: h2: All 56 PYQs/);
    const allowed = diffSeoRedesign(page(BASE), renamed, { headings: [["h2: All 56 PYQs", "h2: All 56 questions"]] });
    expect(allowed.blocking).toEqual([]);
    expect(allowed.review.join("\n")).toMatch(/allowed heading change: h2: All 56 PYQs -> h2: All 56 questions/);
  });

  it("lists a URL linked a second time for review, without blocking: no crawl path is lost", () => {
    const d = diffSeoRedesign(page(BASE), page(BASE + '<a href="/notes/x/z">Read the notes for this chapter</a>'));
    expect(d.blocking).toEqual([]);
    expect(d.review.join("\n")).toMatch(/link count: \/notes\/x\/z 1 -> 2/);
  });

  it("lists changed link text for review: the URL is still linked", () => {
    const d = diffSeoRedesign(page(BASE), page(BASE.replace(">Notes<", ">Read the notes<")));
    expect(d.blocking).toEqual([]);
    expect(d.review.join("\n")).toMatch(/link text: \/notes\/x\/z: "Notes" -> "Read the notes"/);
  });

  it("lists a new URL for review", () => {
    const d = diffSeoRedesign(page(BASE), page(BASE + '<a href="#topic-1">Kinematics</a>'));
    expect(d.blocking).toEqual([]);
    expect(d.review.join("\n")).toMatch(/link added: #topic-1 \| Kinematics/);
  });

  it("a removed URL the owner allowed goes to review", () => {
    const gone = page(BASE.replace('<a href="/mock/x-z">Chapter test</a>', ""));
    expect(diffSeoRedesign(page(BASE), gone).blocking.join("\n")).toMatch(/link removed: \/mock\/x-z \| Chapter test/);
    const ok = diffSeoRedesign(page(BASE), gone, { links: ["/mock/x-z"] });
    expect(ok.blocking).toEqual([]);
    expect(ok.review.join("\n")).toMatch(/allowed link removal: \/mock\/x-z/);
  });

  it("blocks any title, meta, canonical or JSON-LD difference", () => {
    const head2 = '<title>Rotational Dynamics PYQs</title><meta name="description" content="new"><link rel="canonical" href="/b">';
    const d = diffSeoRedesign(page(BASE), page(BASE, head2));
    const all = d.blocking.join("\n");
    expect(all).toMatch(/meta description/);
    expect(all).toMatch(/canonical/);
    const ld = diffSeoRedesign(page(BASE), page(BASE, '<title>Rotational Dynamics PYQs</title><script type="application/ld+json">{"a":1}</script>'));
    expect(ld.blocking.join("\n")).toMatch(/jsonLd/);
  });

  it("lists text sentences removed and added for review, so a lost question stem shows", () => {
    const after = BASE.replace("<p>Define centripetal force clearly in your own words.</p>", "<p>Test yourself on this chapter now.</p>");
    const d = diffSeoRedesign(page(BASE), page(after));
    expect(d.blocking).toEqual([]);
    const r = d.review.join("\n");
    expect(r).toMatch(/text removed: .*Define centripetal force clearly in your own words/);
    expect(r).toMatch(/text added: .*Test yourself on this chapter now/);
  });

  it("does not report text that only moved", () => {
    const after = BASE.replace("<p>Define centripetal force clearly in your own words.</p>", "") + "<p>Define centripetal force clearly in your own words.</p>";
    expect(diffSeoRedesign(page(BASE), page(after)).review.join("\n")).not.toMatch(/text (removed|added)/);
  });
});
