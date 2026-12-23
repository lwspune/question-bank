import { describe, it, expect } from "vitest";
import { BEFORE_YOU_SEND, SHEET_MAX_HEIGHT, sheetPartName, clickScript, injectCssScript, scrollXScript, scrollToScript, NO_FULLSCREEN_SCRIPT, pageSlug, planCaptures, parseShotArgs, sheetHtml, storageScript, stubHeaderSession, VIEWPORTS } from "../scripts/ui/lib";

/**
 * `npm run ui:shots` (2026-10-04): the before/after screenshot sheet every
 * user-visible change ships with (CLAUDE.md Conventions). These pin the pure
 * half: what gets captured, where it is written, and how the sheet is laid
 * out. The browser half (scripts/ui/shots.ts) drives the installed Edge.
 */
describe("pageSlug", () => {
  it("names the homepage and flattens nested paths", () => {
    expect(pageSlug("/")).toBe("home");
    expect(pageSlug("/guide/nda")).toBe("guide-nda");
    expect(pageSlug("/notes/nda-maths/")).toBe("notes-nda-maths");
  });

  it("keeps the name file-safe", () => {
    expect(pageSlug("/board/[x]")).toBe("board-x");
  });

  it("gives URLs that differ only in their query different names", () => {
    // Dropping the query made /browse and /browse?examId=... both "browse", so
    // the second capture overwrote the first (2026-10-05). A short hash keeps
    // the file name readable when the query is a row of uuids.
    const bare = pageSlug("/browse");
    const a = pageSlug("/browse?examId=e4e753d1-c84a-45a8-93ad-6f0bf9733c95");
    const b = pageSlug("/browse?examId=70e70f9d-c20c-45c6-a346-0c914d65035d");
    expect(bare).toBe("browse");
    expect(a).toMatch(/^browse-q[0-9a-z]{6}$/);
    expect(b).toMatch(/^browse-q[0-9a-z]{6}$/);
    expect(a).not.toBe(b);
    expect(pageSlug("/browse?examId=e4e753d1-c84a-45a8-93ad-6f0bf9733c95")).toBe(a);
  });
});

describe("planCaptures", () => {
  const plan = planCaptures({
    pages: ["/", "/mock"],
    viewports: ["phone", "desktop"],
    themes: ["light", "dark"],
    targets: { before: "https://www.pyqvault.com", after: "http://localhost:3000/" },
  });

  it("captures every page x viewport x theme, before AND after", () => {
    expect(plan).toHaveLength(2 * 2 * 2 * 2);
  });

  it("joins each base URL to the page path without a double slash", () => {
    expect(plan.map((c) => c.url)).toContain("http://localhost:3000/mock");
    expect(plan.map((c) => c.url)).toContain("https://www.pyqvault.com/");
  });

  it("gives every capture a unique, readable file name", () => {
    const files = plan.map((c) => c.file);
    expect(new Set(files).size).toBe(files.length);
    expect(files).toContain("after-phone-dark-mock.png");
  });
});

describe("NO_FULLSCREEN_SCRIPT", () => {
  it("makes the page read full screen as unavailable", () => {
    const Doc = function () {} as unknown as { prototype: object };
    new Function("Document", NO_FULLSCREEN_SCRIPT)(Doc);
    expect((Object.create(Doc.prototype) as { fullscreenEnabled: boolean }).fullscreenEnabled).toBe(false);
  });
});

describe("parseShotArgs", () => {
  it("defaults to live vs local, phone and desktop, light only", () => {
    const a = parseShotArgs(["--pages=/,/mock"]);
    expect(a.pages).toEqual(["/", "/mock"]);
    expect(a.targets).toEqual({ before: "https://www.pyqvault.com", after: "http://localhost:3000" });
    expect(a.viewports).toEqual(["phone", "desktop"]);
    expect(a.themes).toEqual(["light"]);
  });

  it("adds dark mode, narrows the viewport, and takes overrides", () => {
    const a = parseShotArgs(["--pages=/pricing", "--dark", "--phone", "--wait=3000", "--before=http://localhost:3001", "--full"]);
    expect(a.themes).toEqual(["light", "dark"]);
    expect(a.viewports).toEqual(["phone"]);
    expect(a.waitMs).toBe(3000);
    expect(a.targets.before).toBe("http://localhost:3001");
    expect(a.fullPage).toBe(true);
  });

  it("--settle sets the wait after the last tap, 1500 ms by default (2026-11-26)", () => {
    expect(parseShotArgs(["--pages=/"]).settleMs).toBe(1500);
    expect(parseShotArgs(["--pages=/", "--settle=6000"]).settleMs).toBe(6000);
  });

  it("--narrow adds a 360 px phone, the smallest common Android width (2026-11-16)", () => {
    expect(parseShotArgs(["--pages=/", "--narrow"]).viewports).toEqual(["narrow", "phone", "desktop"]);
    expect(parseShotArgs(["--pages=/", "--narrow", "--phone"]).viewports).toEqual(["narrow", "phone"]);
    expect(VIEWPORTS.narrow).toEqual({ width: 360, height: 780, scale: 2, mobile: true });
  });

  it("--tablet and --laptop add 820 and 1024 px, the widths between phone and desktop (2026-11-18)", () => {
    // The header overlapped only between these: a ~1000 px smart board showed
    // it, while every sheet captured 390 and 1440 px and looked fine.
    expect(parseShotArgs(["--pages=/", "--tablet", "--laptop"]).viewports).toEqual(["phone", "tablet", "laptop", "desktop"]);
    expect(parseShotArgs(["--pages=/", "--narrow", "--laptop", "--desktop"]).viewports).toEqual(["narrow", "laptop", "desktop"]);
    expect(VIEWPORTS.tablet).toEqual({ width: 820, height: 1180, scale: 1, mobile: false });
    expect(VIEWPORTS.laptop).toEqual({ width: 1024, height: 768, scale: 1, mobile: false });
  });

  it("undoes Git Bash's path conversion and accepts paths without a slash", () => {
    // Git Bash rewrites an argument that starts with "/" into a Windows path,
    // so "--pages=/" arrives as "--pages=C:/Program Files/Git/". Found on the
    // first real run: the homepage rows captured a URL that does not exist.
    expect(parseShotArgs(["--pages=C:/Program Files/Git/,/pricing"]).pages).toEqual(["/", "/pricing"]);
    expect(parseShotArgs(["--pages=C:/Program Files/Git/mock"]).pages).toEqual(["/mock"]);
    expect(parseShotArgs(["--pages=guide/nda"]).pages).toEqual(["/guide/nda"]);
  });

  it("splits a local change into a before run and an after run", () => {
    // A change that exists only on localhost has no live "before": capture the
    // local page first (--phase=before), edit, then --phase=after into the
    // same --out folder, which builds the sheet.
    expect(parseShotArgs(["--pages=/about"]).phase).toBe("both");
    expect(parseShotArgs(["--pages=/about", "--phase=before"]).phase).toBe("before");
    expect(() => parseShotArgs(["--pages=/about", "--phase=later"])).toThrow(/--phase/);
  });

  it("refuses to run with no pages, since an empty sheet proves nothing", () => {
    expect(() => parseShotArgs([])).toThrow(/--pages/);
  });
});

describe("sheetHtml", () => {
  const plan = planCaptures({
    pages: ["/mock"],
    viewports: ["phone"],
    themes: ["light"],
    targets: { before: "https://a", after: "http://b" },
  });

  it("puts BEFORE and AFTER side by side for each page, labelled", () => {
    const html = sheetHtml(plan, { title: "Theme change" });
    expect(html).toContain("BEFORE");
    expect(html).toContain("AFTER");
    expect(html).toContain('src="before-phone-light-mock.png"');
    expect(html).toContain('src="after-phone-light-mock.png"');
    expect(html.indexOf("before-phone")).toBeLessThan(html.indexOf("after-phone"));
  });

  it("sizes phone shots at the phone width", () => {
    expect(sheetHtml(plan, { title: "t" })).toContain(`width="${VIEWPORTS.phone.width}"`);
  });

  it("escapes the title and labels", () => {
    expect(sheetHtml(plan, { title: "<b>x</b>" })).not.toContain("<b>x</b>");
  });
});

describe("--as-student: a signed-in view without signing in", () => {
  it("is off unless asked for", () => {
    expect(parseShotArgs(["--pages=/notes"]).asStudent).toBeNull();
  });
  it("reads the student's chosen exams", () => {
    expect(parseShotArgs(["--pages=/notes", "--as-student=mpsc-group-b-c,cds"]).asStudent).toEqual(["mpsc-group-b-c", "cds"]);
  });
  it("refuses an empty list rather than shooting an anonymous page labelled as a student's", () => {
    expect(() => parseShotArgs(["--pages=/notes", "--as-student="])).toThrow(/as-student/);
  });
  it("answers /api/me/header as a plain student, never staff", () => {
    expect(stubHeaderSession(["mpsc-group-b-c"])).toEqual({
      session: {
        email: "student@example.invalid",
        role: null,
        orgName: null,
        isStaff: false,
        isSuperadmin: false,
        hasPass: false,
        stage: null,
        targetExams: ["mpsc-group-b-c"],
      },
    });
  });
  it("--no-fullscreen hides the browser's full screen, as iPhone Safari does; off by default", () => {
    expect(parseShotArgs(["--pages=/learn"]).noFullscreen).toBe(false);
    expect(parseShotArgs(["--pages=/learn", "--no-fullscreen"]).noFullscreen).toBe(true);
  });

  it("--with-pass makes that student a Premium Pass holder", () => {
    expect(parseShotArgs(["--pages=/", "--as-student=nda", "--with-pass"]).withPass).toBe(true);
    expect(parseShotArgs(["--pages=/", "--as-student=nda"]).withPass).toBe(false);
    expect(stubHeaderSession(["nda"], { hasPass: true }).session.hasPass).toBe(true);
  });
  it("refuses --with-pass without --as-student, which has no one to give the pass to", () => {
    expect(() => parseShotArgs(["--pages=/", "--with-pass"])).toThrow(/with-pass/);
  });
});

/**
 * `--click="<text>"`: dialogs, sheets and popovers exist only after a tap, so
 * a before/after sheet could never show them (2026-10-12: the download box).
 * The capture taps the first visible button or link whose text starts with
 * this, then waits for it to open.
 */
describe("--click", () => {
  it("is off unless asked for", () => {
    expect(parseShotArgs(["--pages=/browse"]).click).toBeNull();
  });

  it("carries the button text", () => {
    expect(parseShotArgs(["--pages=/browse", "--click=Download"]).click).toEqual(["Download"]);
  });

  it("refuses an empty value", () => {
    expect(() => parseShotArgs(["--pages=/browse", "--click="])).toThrow(/--click/);
  });

  // V's builder (2026-10-15) sits two taps deep, behind an icon-only launcher.
  it("takes a chain of taps separated by >>", () => {
    expect(parseShotArgs(["--pages=/", "--click=Chat with V >> Build a practice test"]).click).toEqual([
      "Chat with V",
      "Build a practice test",
    ]);
  });

  it("refuses a chain with an empty tap", () => {
    expect(() => parseShotArgs(["--pages=/", "--click=Chat with V>>"])).toThrow(/--click/);
  });

  it("builds a page script that embeds the text safely", () => {
    const js = clickScript('Say "hi"');
    expect(js).toContain(JSON.stringify('Say "hi"'));
    expect(js).toMatch(/startsWith/);
  });

  it("looks inside an open dialog first, so a tap there cannot hit the page behind it", () => {
    expect(clickScript("MHT-CET")).toContain('[role="dialog"]');
  });

  it("also finds an icon-only button by its aria-label", () => {
    expect(clickScript("Chat with V")).toContain("aria-label");
  });

  // 2026-12-04: the site-wide cart pill could not be tapped. A position:fixed
  // element has offsetParent null, so an offsetParent test called every
  // floating button (the cart pill, V's launcher) invisible.
  it("can tap a floating (position: fixed) button: visibility is read from its boxes, not offsetParent", () => {
    const js = clickScript("Open paper");
    expect(js).not.toContain("offsetParent");
    expect(js).toContain("getClientRects");
  });

  // 2026-10-20: a button far down a long page (a notes practice rep) was clicked off screen, so the
  // shot showed the page top. It is scrolled to the middle of the screen first.
  it("can open a collapsed <details> section by its summary (notes 'Practice this concept')", () => {
    expect(clickScript("Practice this concept")).toContain("summary");
  });

  it("scrolls the button into view before tapping it", () => {
    const js = clickScript("Reveal answer");
    expect(js.indexOf("scrollIntoView")).toBeGreaterThan(-1);
    expect(js.indexOf("scrollIntoView")).toBeLessThan(js.indexOf("el.click()"));
  });
});

describe("--storage: seed localStorage before every page load", () => {
  // The V chat panel restores its conversation from localStorage ("v-chat"),
  // so a sheet can show real message bubbles without sending a question to
  // production (which would write a fake row into the chat log).
  it("takes a JSON file path, null when absent", () => {
    expect(parseShotArgs(["--pages=/"]).storage).toBeNull();
    expect(parseShotArgs(["--pages=/", "--storage=tmp/seed.json"]).storage).toBe("tmp/seed.json");
  });

  it("writes each entry, serialising objects and keeping strings as they are", () => {
    const set: Record<string, string> = {};
    const localStorage = { setItem: (k: string, v: string) => void (set[k] = v) };
    new Function("localStorage", storageScript({ "v-chat": { v: 1, turns: [] }, theme: "dark" }))(localStorage);
    expect(set).toEqual({ "v-chat": '{"v":1,"turns":[]}', theme: "dark" });
  });

  it("reads --cookie as name=value pairs, so a view chosen by a cookie (the exam) can be captured", () => {
    expect(parseShotArgs(["--pages=/"]).cookies).toBeNull();
    expect(parseShotArgs(["--pages=/", "--cookie=qb_exam=cbse-12"]).cookies).toEqual([{ name: "qb_exam", value: "cbse-12" }]);
    expect(parseShotArgs(["--pages=/", "--cookie=a=1,b=x=y"]).cookies).toEqual([
      { name: "a", value: "1" },
      { name: "b", value: "x=y" },
    ]);
    expect(() => parseShotArgs(["--pages=/", "--cookie=novalue"])).toThrow(/name=value/);
  });

  it("never throws where storage is blocked", () => {
    const localStorage = { setItem: () => { throw new Error("blocked"); } };
    expect(() => new Function("localStorage", storageScript({ a: "b" }))(localStorage)).not.toThrow();
  });
});

describe("--scroll-x: a sideways table scrolled before the shot (2026-11-11)", () => {
  it("defaults off, and takes the table's number on the page (1 = the first)", () => {
    expect(parseShotArgs(["--pages=/guide/nda-maths"]).scrollX).toBeNull();
    expect(parseShotArgs(["--pages=/guide/nda-maths", "--scroll-x"]).scrollX).toBe(1);
    expect(parseShotArgs(["--pages=/guide/nda-maths", "--scroll-x=2"]).scrollX).toBe(2);
    expect(() => parseShotArgs(["--pages=/", "--scroll-x=0"])).toThrow(/--scroll-x/);
  });
  it("brings that table into view and scrolls it to its right end", () => {
    const js = scrollXScript(2);
    expect(js).toContain(".overflow-x-auto");
    expect(js).toContain("[1]");
    expect(js).toContain("scrollIntoView");
    expect(js).toContain("scrollLeft = ");
  });
});

describe("--scroll-to: a spot deep in a long page, on both sides (2026-12-21)", () => {
  // A phone-width notes page runs far past --full's 6,000 px, so a box near a
  // concept's end or the subtopic summary never reached the sheet.
  const run = (js: string, ids: Record<string, string[]>, headings: string[]) => {
    const calls: { name: string; block: string }[] = [];
    const el = (name: string) => ({
      textContent: name,
      scrollIntoView: (o: { block: string }) => calls.push({ name, block: o.block }),
    });
    const doc = {
      getElementById: (id: string) => (ids[id] ? el(`#${id}`) : null),
      querySelectorAll: () => headings.map(el),
    };
    const ok = Function("document", `return ${js}`)(doc) as boolean;
    return { ok, calls };
  };

  it("defaults off; takes #id or heading text, with @end to align the bottom", () => {
    expect(parseShotArgs(["--pages=/notes"]).scrollTo).toBeNull();
    expect(parseShotArgs(["--pages=/notes", "--scroll-to=#inverse-via-adjoint@end"]).scrollTo).toEqual({
      target: "#inverse-via-adjoint",
      block: "end",
    });
    expect(parseShotArgs(["--pages=/notes", "--scroll-to=Summary"]).scrollTo).toEqual({ target: "Summary", block: "start" });
    expect(() => parseShotArgs(["--pages=/notes", "--scroll-to="])).toThrow(/--scroll-to/);
    expect(() => parseShotArgs(["--pages=/notes", "--scroll-to=x", "--full"])).toThrow(/--scroll-to/);
  });

  it("scrolls an element found by its id", () => {
    const { ok, calls } = run(scrollToScript({ target: "#adj", block: "end" }), { adj: [] }, []);
    expect(ok).toBe(true);
    expect(calls).toEqual([{ name: "#adj", block: "end" }]);
  });

  it("scrolls the first heading whose text starts with the target, after trimming", () => {
    const { ok, calls } = run(scrollToScript({ target: "Summary", block: "start" }), {}, ["Concept 1", "  Summary: formulas", "Summary again"]);
    expect(ok).toBe(true);
    expect(calls).toEqual([{ name: "  Summary: formulas", block: "start" }]);
  });

  it("reports a miss instead of shooting the wrong place", () => {
    expect(run(scrollToScript({ target: "#nope", block: "start" }), {}, []).ok).toBe(false);
    expect(run(scrollToScript({ target: "Nope", block: "start" }), {}, ["Summary"]).ok).toBe(false);
  });
});

describe("--bottom", () => {
  // A full-page capture stops at 6,000 px, so a long page's last section (where
  // a closing card sits) never makes it onto the sheet. --bottom captures the
  // last screen instead.
  it("is off by default and on when passed", () => {
    expect(parseShotArgs(["--pages=/notes"]).bottom).toBe(false);
    expect(parseShotArgs(["--pages=/notes", "--bottom"]).bottom).toBe(true);
  });

  it("cannot be combined with --full, which already starts at the top", () => {
    expect(() => parseShotArgs(["--pages=/notes", "--bottom", "--full"])).toThrow(/--bottom/);
  });
});

// 2026-11-21 (owner: "why dont you check first"): a V lesson sheet was sent after a glance, and a
// real look found six faults in it. Every run now ends with the check to do before sending.
describe("BEFORE_YOU_SEND", () => {
  it("asks for the four checks: the mockup, a student's read, every capture loaded, what is not shown", () => {
    const text = BEFORE_YOU_SEND.join(" ");
    expect(text).toMatch(/mockup/i);
    expect(text).toMatch(/student/i);
    expect(text).toMatch(/loaded/i);
    expect(text).toMatch(/not show/i);
  });
});

describe("--inject, --inject-js and --notes (a proposed change shown on the live page, 2026-12-23)", () => {
  it("are off by default", () => {
    const a = parseShotArgs(["--pages=/"]);
    expect(a.inject).toBeNull();
    expect(a.injectJs).toBeNull();
    expect(a.notes).toBeNull();
  });

  it("take a file path each", () => {
    const a = parseShotArgs(["--pages=/", "--inject=wave1.css", "--inject-js=wave1.js", "--notes=wave1.json"]);
    expect(a.inject).toBe("wave1.css");
    expect(a.injectJs).toBe("wave1.js");
    expect(a.notes).toBe("wave1.json");
  });

  it("refuse a non-.css file for --inject, so a JS file is never read as a stylesheet", () => {
    expect(() => parseShotArgs(["--pages=/", "--inject=wave1.js"])).toThrow(/\.css/);
  });

  it("injectCssScript adds the stylesheet once, last in <head>, with the CSS kept verbatim", () => {
    const css = 'a::after { content: "</style>`${x}`"; }';
    const appended: { id: string; textContent: string }[] = [];
    const doc = {
      getElementById: (id: string) => appended.find((n) => n.id === id) ?? null,
      createElement: () => ({ id: "", textContent: "" }),
      head: { appendChild: (n: { id: string; textContent: string }) => appended.push(n) },
    };
    const run = () => new Function("document", injectCssScript(css))(doc);
    run();
    run();
    expect(appended).toHaveLength(1);
    expect(appended[0].id).toBe("ui-shots-inject");
    expect(appended[0].textContent).toBe(css);
  });
});

describe("sheetHtml notes", () => {
  const plan = planCaptures({ pages: ["/mock", "/"], viewports: ["phone"], themes: ["light"], targets: { before: "https://a", after: "https://a" } });

  it("prints each page's note under its heading, escaped", () => {
    const html = sheetHtml(plan, { title: "t", notes: { "/mock": "1. Bigger <tap> targets" } });
    expect(html).toContain("1. Bigger &lt;tap&gt; targets");
    expect(html).not.toContain("<tap>");
  });

  it("prints no note block for a page without one", () => {
    const html = sheetHtml(plan, { title: "t", notes: { "/mock": "x" } });
    expect(html.match(/class="note"/g)).toHaveLength(1);
  });
});

describe("tall sheets split per page (a 6-page --full sheet hung the capture, 2026-12-23)", () => {
  it("splits only past the browser's safe screenshot height", () => {
    expect(SHEET_MAX_HEIGHT).toBeLessThanOrEqual(16000);
    expect(sheetPartName(0, { path: "/questions/a/b", viewport: "phone", theme: "light" })).toBe("sheet-01-questions-a-b-phone-light.png");
    expect(sheetPartName(11, { path: "/", viewport: "desktop", theme: "dark" })).toBe("sheet-12-home-desktop-dark.png");
  });

  it("marks each page's section so it can be captured alone", () => {
    const plan = planCaptures({ pages: ["/a", "/b"], viewports: ["phone"], themes: ["light"], targets: { before: "x", after: "y" } });
    expect(sheetHtml(plan, { title: "t" }).match(/<section data-part="\d+"/g)).toHaveLength(2);
  });
});
