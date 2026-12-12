import { readFileSync } from "node:fs";

// 2026-11-30 (CLOUDFLARE_MOVE_SPEC.md Phase 2, step 2): in production a notes chapter is read
// from its data file in generated/notes-content/ (src/lib/notes/chapterSource.ts), which the build
// script writes before `next build`. Next cannot trace a file read by a path built at run time,
// so the routes that read them get the folder in `outputFileTracingIncludes` below. The routes are
// listed in src/lib/notes/contentFileRoutes.json, which tests/notes-content-files-routes.test.ts
// keeps complete; scripts/notes/check-build.ts checks a real build's traces before a deploy.
// The Visuals gallery's data files (generated/gallery-content/, step 4) go to `galleryGlobs`.
const CONTENT_ROUTES = JSON.parse(readFileSync(new URL("./src/lib/notes/contentFileRoutes.json", import.meta.url), "utf8"));
/** route glob -> the content folders it reads, merged so a glob in both lists gets both. */
const CONTENT_INCLUDES = {};
for (const [globs, folder] of [
  [CONTENT_ROUTES.globs, "./generated/notes-content/**"],
  [CONTENT_ROUTES.galleryGlobs, "./generated/gallery-content/**"],
]) {
  for (const route of globs) (CONTENT_INCLUDES[route] ??= []).push(folder);
}

/** @type {import('next').NextConfig} */
/** What a route printing a PDF reads from disk at run time: Chrome, the PDF fonts, KaTeX's CSS + fonts. */
const PDF_PRINT_FILES = [
  "./node_modules/@sparticuz/chromium/bin/**",
  "./src/lib/export/pdf/fonts/*.woff2",
  "./src/lib/export/pdf/fonts/*.ttf",
  "./node_modules/katex/dist/katex.min.css",
  "./node_modules/katex/dist/fonts/*.woff2",
];

const nextConfig = {
  reactStrictMode: true,
  // Raises Next's 60s per-page static-generation limit, whose SIGTERM used to
  // kill a /questions page MID-RETRY and turn a slow-but-recovering page into a
  // hard build failure.
  //
  // KEPT even though the cause is gone (2026-08-05): this is a CEILING, not a
  // delay. Pages now generate in milliseconds, so it costs nothing when nothing
  // is slow, and reverting to the 60s default would only re-expose the SIGTERM
  // edge.
  staticPageGenerationTimeout: 180,

  // Caps how many pages prerender at once. Added 2026-08-03 alongside the
  // timeout above to contain the /questions statement timeouts.
  //
  // KEPT. Once the real cause was fixed (the queryQuestions sort spill,
  // 2026-08-05) this looked like leftover scaffolding costing build speed, so
  // it was A/B'd on clean-.next builds — and the experiment was INCONCLUSIVE,
  // which is the useful part to record:
  //
  //     cpus: 4  -> 177s        (baseline)
  //     no cap   -> 527s        (looks 3x slower...)
  //     cpus: 4  -> 484s        (...but the CONTROL did not reproduce)
  //
  // The control condition itself drifted 177s -> 484s, so the 527s says nothing
  // about the cap. Cause: a concurrent ingestion session was loading both this
  // machine and the shared Postgres throughout. All three runs produced 623
  // prerendered pages with zero timeout/SIGTERM/ECONNRESET, so removing the cap
  // is not DANGEROUS — there is simply no evidence it is faster.
  //
  // Keeping it is the conservative default: it is the shipped state, and it
  // demonstrably holds up under exactly the concurrent load that makes builds
  // fragile. To settle it, re-run the A/B on an IDLE machine with no ingestion
  // or MCP traffic, alternating configs at least twice each (A-B-A-B), and
  // treat a result as real only if the two A runs agree.
  //
  // 2026-10-04: 2 off Vercel, 4 on it. Two back-to-back LOCAL builds took the
  // production database down that day; what topples it is the request RATE,
  // and this cap sets it. Off Vercel the build is the pre-push gate, so halve
  // the rate there. Vercel keeps 4: its builds run one at a time (project
  // setting), no longer alongside a CI build, and a slower build there would
  // delay every deploy. `VERCEL=1` is set by Vercel in every build.
  experimental: {
    // HOSTED_BUILD: the Cloudflare build on GitHub (CLOUDFLARE_MOVE_SPEC.md), same rate as Vercel's.
    cpus: process.env.VERCEL || process.env.HOSTED_BUILD ? 4 : 2,
    // 2026-10-05: /api/export prints PDFs with a headless Chromium. The
    // package ships its browser as compressed files it finds by its own path,
    // so it must stay out of the webpack bundle...
    // ...and the function only receives files its code visibly imports. The
    // browser, the PDF fonts and KaTeX's stylesheet + fonts are all read from
    // disk at run time, so they are listed here; a file missing from this list
    // simply does not exist on Vercel, and the PDF prints in a fallback font
    // or not at all. Paths are relative to the project root.
  },
  // Next 15 moved both out of `experimental` (TECH_DEBT_SPEC.md 4.1).
  serverExternalPackages: ["@sparticuz/chromium"],
  // Next matches these keys with picomatch `contains: true`: "/api/export" also catches
  // /api/export/formula-sheet and /revision-sheet (which print) and /api/export/access (which does
  // not, and stays in the AWS main server: the exclude below keeps Chrome's 67 MB out of it,
  // 2026-12-12). tests/pdf-trace-includes.test.ts applies Next's rule to every route.
  outputFileTracingIncludes: {
    "/api/export": PDF_PRINT_FILES,
    "/api/score/rimc/report": PDF_PRINT_FILES,
    // The notes and gallery content files, for the routes that read them (see the top of this file).
    ...CONTENT_INCLUDES,
  },
  outputFileTracingExcludes: {
    "/api/export/access": ["./node_modules/@sparticuz/chromium/**", ...PDF_PRINT_FILES],
  },
  // 2026-11-24: browsers may keep the icons, the manifest and V's pictures
  // (VERCEL_COST_SPEC.md item 1). They were served `max-age=0`, so every page
  // view asked for each one again, and every ask is a billed CDN request: the
  // cycle must stay under 10M or the CDN tier goes from $20 to $100 a month.
  // A replaced file can take up to 7 days to reach a returning visitor: to
  // change one sooner, give it a new name. `/sw.js` is deliberately absent: a
  // kept service worker never updates. tests/static-cache-headers.test.ts.
  async headers() {
    const week = [{ key: "Cache-Control", value: "public, max-age=604800" }];
    const day = [{ key: "Cache-Control", value: "public, max-age=86400" }];
    return [
      // /katex (2026-11-27): KaTeX's stylesheet + fonts that V adds for its maths (lib/chat/katexStylesheet).
      ...["/icons/:path*", "/chat/:path*", "/marketing/:path*", "/katex/:path*", "/favicon.ico", "/icon.png", "/apple-icon.png"].map(
        (source) => ({ source, headers: week }),
      ),
      { source: "/manifest.webmanifest", headers: day },
      // 2026-11-29: the Cloudflare test address must never be indexed as a copy of the site
      // (CLOUDFLARE_MOVE_SPEC.md Phase 7). Keyed on host, so the real domains never get it.
      // tests/test-host-noindex.test.ts.
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.workers\\.dev" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // 2026-11-29: no other site may show our pages inside a frame (clickjacking on sign-in,
      // pricing, checkout). Nothing legitimate frames us; Razorpay and Paddle are framed INSIDE
      // our pages, which this does not touch. The CSP carries frame-ancestors only.
      // tests/frame-ancestors.test.ts.
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        // 2026-11-28: the cached /browse landing moved to
        // /browse-start/<country>/<exam> (one copy per country). The old
        // one-segment address was only ever a rewrite target, so a stray
        // request for it goes to the page it stood in for.
        source: "/browse-start/:exam",
        destination: "/browse",
        permanent: true,
      },
      {
        // 2026-11-24: a plan opens on its Top 10 PYQs, so the list's old
        // address lands on the plan. /top/<chapter> is untouched.
        source: "/homework/:planSlug/top",
        destination: "/homework/:planSlug",
        permanent: true,
      },
      {
        // 2026-11-18: Word Builder left /play (owner: it is flashcards, not a
        // game), so old links land on the games hub.
        source: "/play/word-builder",
        destination: "/play",
        permanent: true,
      },
      {
        // 2026-12-03: Daily Word and Timeline, the two least played games
        // (7 and 8 players in two weeks), left /play; old links land on the hub.
        source: "/play/daily-word",
        destination: "/play",
        permanent: true,
      },
      {
        source: "/play/timeline",
        destination: "/play",
        permanent: true,
      },
      {
        // 2026-11-07: every exam has /exams/<slug>, but /exams itself was a
        // 404. The list of exams is the homepage's "Choose your exam".
        source: "/exams",
        destination: "/#exams",
        permanent: false,
      },
      {
        // 2026-11-16: the 1:1 tutoring check at /tutor (migration 0190) was
        // replaced by the offline-classes form (migration 0265). /tutor was the
        // header's Tutor button, so old links and crawlers land on the new form.
        source: "/tutor",
        destination: "/classes",
        permanent: true,
      },
      {
        // 2026-11-13: SSC CHSL joined SSC CGL's picker family, renamed "SSC", so the
        // family's mock page moved from /mock/exam/ssc-cgl-tiers to /mock/exam/ssc.
        source: "/mock/exam/ssc-cgl-tiers",
        destination: "/mock/exam/ssc",
        permanent: true,
      },
      {
        // 2026-09-27: teacher access is bought, not requested. The lead form is
        // gone; the old URL (linked from emails, the sitemap and past gates)
        // lands on the pass card, which handles sign-in → payment. Since
        // 2026-10-01 that is the one PYQ Vault Pass (the Teacher Pass is retired).
        source: "/request-access",
        destination: "/pricing?plan=mocks",
        permanent: true,
      },
      {
        // The admin question editor moved to /dashboard/questions/[id]/edit so the
        // public per-chapter landing pages could take /questions/<exam>/<subject>/<chapter>.
        // Next.js forbids two differently-named dynamic segments at the same
        // position, so `[id]` and `[examSlug]` cannot both sit directly under
        // /questions. Keeping this as a CONFIG redirect rather than a route file
        // preserves old bookmarks without recreating that conflict — and it can't
        // shadow the landing pages, which are three segments deep, not two.
        source: "/questions/:id/edit",
        destination: "/dashboard/questions/:id/edit",
        permanent: true,
      },
      {
        // 2026-08-19: `differentiability-conditions` was folded away when the
        // old "modulus" umbrella was split three ways. 23 of its 24 tagged
        // questions were already tagged modulus, so it was a near-duplicate
        // principle rather than its own lever; its questions were redistributed
        // across modulus / greatest-integer / piecewise by content, and its
        // LHD = RHD teaching content was merged into those pages. The URL was
        // live, so it redirects rather than 404s.
        source: "/guide/nda-maths/principles/differentiability-conditions",
        destination: "/guide/nda-maths/principles/modulus-absolute-value",
        permanent: true,
      },
      {
        // 2026-09-17: MHT-CET Maths trigonometry was reclassified onto the
        // board's own carve. The bank had filed one Std XII chapter under the
        // name of a single one of its sections, so solution-of-triangle and
        // inverse-trig questions leaked back into the two Std XI chapters:
        // `Inverse Trigonometric Functions` (73 q) became `Trigonometric
        // Functions` (168 q) and absorbed both. Its playbook URL was live and
        // indexed, so it redirects to the chapter that now holds its content.
        source: "/guide/mht-cet-maths/playbooks/inverse-trigonometric-functions",
        destination: "/guide/mht-cet-maths/playbooks/trigonometric-functions",
        permanent: true,
      },
      {
        // Same reclassification, other side: Trigonometry - II kept its name
        // but gave up 73 of its 90 questions, dropping to 17 q / 0.35 per
        // paper — below the 0.9 line, so it no longer ships a playbook. The
        // triangle and inverse material its page was mostly ABOUT now lives in
        // Trigonometric Functions, which is where a reader of the old URL was
        // trying to get. The CHAPTER still exists and is still browsable; it is
        // only the playbook page that is gone.
        source: "/guide/mht-cet-maths/playbooks/trigonometry-ii",
        destination: "/guide/mht-cet-maths/playbooks/trigonometric-functions",
        permanent: true,
      },
      {
        // The same rename seen from the indexable per-chapter landing pages,
        // whose slug is slugifyName(chapter.name). Not prerendered (only the
        // top 40 are) but live via ISR, hence a real URL that would now 404.
        source: "/questions/mht-cet/maths/inverse-trigonometric-functions",
        destination: "/questions/mht-cet/maths/trigonometric-functions",
        permanent: true,
      },
      // 2026-10-13: with the 2026 papers in, the guides' recent window moved to
      // 2025-2026 and three Chemistry chapters fell below the 0.9 q/paper line,
      // so their playbook pages are gone (the chapters stay browsable). No other
      // page holds their content, so the old URLs land on the playbooks index,
      // which lists every chapter including the tail.
      ...["aromatic-compounds", "alkanes", "elements-of-group-1-and-2"].map((slug) => ({
        source: `/guide/mht-cet-chemistry/playbooks/${slug}`,
        destination: "/guide/mht-cet-chemistry/playbooks",
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
