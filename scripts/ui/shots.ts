/**
 * Before/after screenshot sheet for a UI change (CLAUDE.md Conventions:
 * "UI changes ship with a before/after sheet").
 *
 *   npm run ui:shots -- --pages=/,/mock,/browse            # live site vs localhost:3000
 *   npm run ui:shots -- --pages=/pricing --dark --phone     # add dark mode, phone only
 *   npm run ui:shots -- --pages=/board --tablet --laptop    # add 820 and 1024 px (the header's tight widths)
 *   npm run ui:shots -- --pages=/ --before=http://localhost:3001 --full --title="Hero"
 *
 *   A change that exists only on localhost has no live "before":
 *   npm run ui:shots -- --pages=/about --before=http://localhost:3000 --phase=before --out=generated-papers/ui-shots/about
 *   ...make the change...
 *   npm run ui:shots -- --pages=/about --phase=after --out=generated-papers/ui-shots/about
 *
 * Writes every capture plus sheet.html and sheet.png to
 * generated-papers/ui-shots/<timestamp>/ (or --out=). Start `npm run dev`
 * first when the after side is local.
 *
 * Drives the installed Edge over the DevTools protocol with Node's built-in
 * WebSocket, so there is no npm dependency (set EDGE to its path if it is not
 * the default). Two traps it exists to avoid: headless Edge will not size a
 * window below 500 px, so the phone is EMULATED (Emulation.setDeviceMetricsOverride),
 * never --window-size; and every run gets a fresh profile, because /browse's
 * anonymous reveal budget lives in browser storage and would carry over.
 *
 * What it cannot show: a REAL student's data. A screen behind ONE tap (a dialog,
 * a sheet) can be shown with `--click="<button text>"`, and a few taps deep with
 * `--click="A >> B"` (each matched by its text or its aria-label).
 * `--settle=<ms>` waits that long after the last tap (default 1500).
 * `--bottom` captures the page's last screen (a `--full` capture stops at 6,000 px).
 * `--scroll-to=#id` or `--scroll-to=<heading text>` scrolls there first; add
 * `@end` to line up the element's bottom with the screen's (a concept's last part).
 * It cannot show V there: on a phone V tucks away on a scroll down
 * (lib/chat/launcherScroll) and returns on a scroll up. The Exam circles
 * button needs a real sign-in, so no capture shows it. Every page ends in the
 * Footer, so the last screen is the Footer, not the page's own last line.
 * `--scroll-x[=n]` scrolls the n-th sideways table into view and to its right end.
 * `--no-fullscreen` makes the page read full screen as unavailable, as on an
 * iPhone, so a full-screen fallback can be captured (with --click).
 * `--with-pass` (with --as-student) makes that student a Premium Pass holder.
 * `--as-student=<exam,...>` renders the signed-in view of a cached page (the
 * header and any island that reads /api/me/header) for a stand-in student;
 * pages that read the student's own rows still render anonymously. Say so
 * when handing the sheet over. `--cookie=qb_exam=cbse-12` sets cookies on both
 * sites first (the nav reads the chosen exam from that one). `--storage=<file.json>` seeds localStorage
 * before every load (e.g. a V conversation under "v-chat", so the chat panel
 * shows bubbles without sending a question to production).
 *
 * A PROPOSAL before any code (2026-12-23, the /ui-audit skill): live vs live
 * plus a stylesheet, so the after side is the real page with the change on it.
 *   npm run ui:shots -- --pages=/,/browse --phone --after=https://www.pyqvault.com \
 *     --inject=generated-papers/ui-shots/audit-w1/proposal.css [--inject-js=proposal.js] \
 *     --notes=generated-papers/ui-shots/audit-w1/notes.json --out=generated-papers/ui-shots/audit-w1
 * --inject and --inject-js apply to the AFTER side only; --notes prints
 * `{ "/path": "what changes and why" }` under each page's heading.
 */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { BEFORE_YOU_SEND, SHEET_MAX_HEIGHT, sheetPartName, clickScript, injectCssScript, scrollXScript, scrollToScript, NO_FULLSCREEN_SCRIPT, parseShotArgs, planCaptures, sheetHtml, storageScript, stubHeaderSession, VIEWPORTS, type Capture, type ScrollTo } from "./lib";
import { evaluate, launch, PHONE_UA, sleep, type Cdp } from "./edge";

async function capture(cdp: Cdp, c: Capture, waitMs: number, fullPage: boolean, dir: string, click: string[] | null, scrollX: number | null, bottom = false, settleMs = 1500, scrollTo: ScrollTo | null = null, inject: { css: string | null; js: string | null } = { css: null, js: null }) {
  const vp = VIEWPORTS[c.viewport];
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: vp.scale, mobile: vp.mobile });
  await cdp.send("Emulation.setUserAgentOverride", { userAgent: vp.mobile ? PHONE_UA : "" });
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: c.theme }] });
  await cdp.send("Page.navigate", { url: c.url });
  for (let i = 0; i < 240 && (await evaluate(cdp, "document.readyState")) !== "complete"; i++) await sleep(250);
  await sleep(waitMs);
  // The theme is a class on <html> (next-themes); set it outright so a stored
  // preference cannot override the run.
  await evaluate(cdp, `(() => { const h = document.documentElement; h.classList.toggle('dark', ${c.theme === "dark"}); h.style.colorScheme = '${c.theme}'; })()`);
  // `next dev` opens its error overlay over the page for any console error,
  // including dev-only warnings that never reach production. It lives in
  // <nextjs-portal>, which a production page never has, so removing it changes
  // nothing on the live side.
  await evaluate(cdp, "document.querySelectorAll('nextjs-portal').forEach((n) => n.remove())");
  await sleep(400);
  // --inject / --inject-js: the proposal, on the AFTER side only. Applied
  // before any tap, so a dialog opened by --click shows it too.
  if (c.target === "after" && (inject.css || inject.js)) {
    if (inject.css) await evaluate(cdp, injectCssScript(inject.css));
    if (inject.js) await evaluate(cdp, inject.js);
    await sleep(600);
  }
  const taps = click ?? [];
  for (const [i, tap] of taps.entries()) {
    if (!(await evaluate(cdp, clickScript(tap)))) throw new Error(`--click: no visible button or link starting "${tap}" on ${c.url}`);
    await sleep(i === taps.length - 1 ? Math.max(1500, settleMs) : 1500);
  }
  if (scrollX !== null) {
    if (!(await evaluate(cdp, scrollXScript(scrollX)))) throw new Error(`--scroll-x: no sideways table number ${scrollX} on ${c.url}`);
    await sleep(600);
  }
  if (scrollTo) {
    if (!(await evaluate(cdp, scrollToScript(scrollTo)))) throw new Error(`--scroll-to: nothing matches "${scrollTo.target}" on ${c.url}`);
    await sleep(800);
  }
  if (bottom) {
    await evaluate(cdp, "window.scrollTo(0, document.documentElement.scrollHeight)");
    await sleep(800);
  }
  let params: object = { format: "png" };
  if (fullPage) {
    const height = Math.min(6000, Number(await evaluate(cdp, "document.documentElement.scrollHeight")) || vp.height);
    params = { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: vp.width, height, scale: 1 } };
  }
  const shot = (await cdp.send("Page.captureScreenshot", params)) as { result?: { data?: string } };
  if (!shot.result?.data) throw new Error(`no screenshot for ${c.url}`);
  writeFileSync(join(dir, c.file), Buffer.from(shot.result.data, "base64"));
}

/**
 * `--as-student`: give each site a stand-in Supabase auth cookie (the client's
 * cheap "might be signed in" check) and answer /api/me/header in the browser
 * with a plain student who chose `exams`. Nothing reaches a server as that
 * student: the one identity request never leaves the browser, and the stand-in
 * cookie fails any server-side check, which then treats the page as anonymous.
 */
async function actAsStudent(cdp: Cdp, exams: string[], origins: string[], hasPass: boolean) {
  for (const url of origins) {
    await cdp.send("Network.setCookie", { name: "sb-stub-auth-token", value: "stub", url, path: "/" });
  }
  const body = Buffer.from(JSON.stringify(stubHeaderSession(exams, { hasPass }))).toString("base64");
  cdp.on("Fetch.requestPaused", (p) => {
    void cdp.send("Fetch.fulfillRequest", {
      requestId: p.requestId,
      responseCode: 200,
      responseHeaders: [{ name: "content-type", value: "application/json" }],
      body,
    });
  });
  await cdp.send("Fetch.enable", { patterns: [{ urlPattern: "*/api/me/header*" }] });
}

async function main() {
  const args = parseShotArgs(process.argv.slice(2));
  const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
  const dir = resolve(args.out ?? join("generated-papers", "ui-shots", stamp));
  mkdirSync(dir, { recursive: true });
  const plan = planCaptures(args);
  const profile = mkdtempSync(join(tmpdir(), "ui-shots-"));
  const { proc, cdp } = await launch(profile);
  try {
    if (args.asStudent) await actAsStudent(cdp, args.asStudent, Object.values(args.targets), args.withPass);
    for (const cookie of args.cookies ?? []) {
      for (const url of Object.values(args.targets)) await cdp.send("Network.setCookie", { ...cookie, url, path: "/" });
    }
    const inject = {
      css: args.inject ? readFileSync(args.inject, "utf8") : null,
      js: args.injectJs ? readFileSync(args.injectJs, "utf8") : null,
    };
    const notes = args.notes ? (JSON.parse(readFileSync(args.notes, "utf8")) as Record<string, string>) : undefined;
    if (args.storage) {
      const entries = JSON.parse(readFileSync(args.storage, "utf8")) as Record<string, unknown>;
      // Without Page.enable the script is accepted but never runs (found 2026-10-18).
      await cdp.send("Page.enable");
      await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: storageScript(entries) });
    }
    if (args.noFullscreen) {
      await cdp.send("Page.enable");
      await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: NO_FULLSCREEN_SCRIPT });
    }
    for (const c of plan) {
      if (args.phase !== "both" && c.target !== args.phase) continue;
      process.stdout.write(`${c.target.padEnd(6)} ${c.viewport.padEnd(7)} ${c.theme.padEnd(5)} ${c.url} ... `);
      await capture(cdp, c, args.waitMs, args.fullPage, dir, args.click, args.scrollX, args.bottom, args.settleMs, args.scrollTo, inject);
      console.log("ok");
    }
    // The sheet needs both sides; a before-only run stops here.
    const missing = plan.filter((c) => !existsSync(join(dir, c.file)));
    if (missing.length) {
      console.log(`
${missing.length} capture(s) still to take (${missing[0].file} ...): run --phase=after with --out=${dir}`);
      console.log(`\n${BEFORE_YOU_SEND.join("\n")}`);
      return;
    }
    // The sheet: rendered by the same browser, photographed whole.
    const html = join(dir, "sheet.html");
    writeFileSync(html, sheetHtml(plan, { title: args.title, notes }));
    const width = 48 + 2 * Math.max(...args.viewports.map((v) => VIEWPORTS[v].width)) + 24;
    await cdp.send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: false });
    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }] });
    await cdp.send("Page.navigate", { url: "file:///" + html.replace(/\\/g, "/") });
    await sleep(1500);
    const height = Number(await evaluate(cdp, "document.documentElement.scrollHeight")) || 1000;
    if (height <= SHEET_MAX_HEIGHT) {
      const shot = (await cdp.send("Page.captureScreenshot", {
        format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width, height, scale: 1 },
      })) as { result?: { data?: string } };
      writeFileSync(join(dir, "sheet.png"), Buffer.from(shot.result!.data!, "base64"));
      console.log(`\nsheet: ${join(dir, "sheet.png")}`);
    } else {
      // Too tall for one screenshot: one image per page section, title on the first.
      const rects = JSON.parse(String(await evaluate(cdp, `JSON.stringify([...document.querySelectorAll("section[data-part]")].map((s, i) => { const r = s.getBoundingClientRect(); return { y: i === 0 ? 0 : r.top + scrollY, h: r.height + (i === 0 ? r.top + scrollY : 0) }; }))`))) as { y: number; h: number }[];
      const firsts = [...new Map(plan.map((c) => [`${c.path}|${c.viewport}|${c.theme}`, c])).values()];
      for (const [i, r] of rects.entries()) {
        const shot = (await cdp.send("Page.captureScreenshot", {
          format: "png", captureBeyondViewport: true, clip: { x: 0, y: r.y, width, height: Math.ceil(r.h) + 16, scale: 1 },
        })) as { result?: { data?: string } };
        const name = sheetPartName(i, firsts[i]);
        writeFileSync(join(dir, name), Buffer.from(shot.result!.data!, "base64"));
        console.log(`sheet part: ${join(dir, name)}`);
      }
    }
    console.log(`\n${BEFORE_YOU_SEND.join("\n")}`);
  } finally {
    cdp.close();
    proc.kill();
    await sleep(500);
    // Edge can still hold the profile for a moment after kill. A failed cleanup
    // must not throw: from inside `finally` it would replace the real error.
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    } catch (e) {
      console.warn(`could not remove the temporary profile ${profile}: ${e instanceof Error ? e.message : e}`);
    }
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
