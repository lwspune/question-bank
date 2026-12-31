import { describe, it, expect } from "vitest";
import {
  parseLogText,
  classifyRequest,
  visitorFamily,
  normalisePath,
  summarise,
  formatSummary,
  hourIncludePatterns,
  scriptName,
  MIN_SCRIPT_REQUESTS,
} from "../scripts/aws/request-log-summary.mjs";

/**
 * Request-log summary (owner 2026-12-14): ~330k server calls a day on a no-deploy day, about 44% of
 * CloudFront's requests. The hourly CloudWatch numbers cannot say WHAT reaches the server, so this
 * reads CloudFront's own request log (14 days kept) and splits the server-bound requests by kind,
 * visitor and path. The repo is PUBLIC and the summary goes to the run page, so it prints totals only:
 * no IP, no query string, no referrer, and ids inside paths are collapsed to :id.
 */

const FIELDS =
  "date time x-edge-location sc-bytes c-ip cs-method cs(Host) cs-uri-stem sc-status cs(Referer) cs(User-Agent) cs-uri-query cs(Cookie) x-edge-result-type x-edge-request-id x-host-header cs-protocol cs-bytes time-taken";

type Line = {
  time?: string;
  method?: string;
  path: string;
  status?: number;
  ua?: string;
  query?: string;
  result?: string;
  host?: string;
  taken?: number;
};

const line = (l: Line) =>
  [
    "2026-12-13",
    l.time ?? "10:00:00",
    "BOM78-P1",
    "1234",
    "203.0.113.9",
    l.method ?? "GET",
    "d111.cloudfront.net",
    l.path,
    String(l.status ?? 200),
    "-",
    l.ua ?? "Mozilla/5.0%20(Linux;%20Android%2014)%20Chrome/131.0",
    l.query ?? "-",
    "-",
    l.result ?? "Miss",
    "reqid",
    l.host ?? "www.pyqvault.com",
    "https",
    "300",
    String(l.taken ?? 0.12),
  ].join("\t");

const file = (...lines: string[]) => ["#Version: 1.0", `#Fields: ${FIELDS}`, ...lines].join("\n");

describe("parseLogText", () => {
  it("maps each line by the #Fields header and decodes the user agent", () => {
    const [r] = parseLogText(file(line({ path: "/notes", query: "_rsc=abc", taken: 0.25 })));
    expect(r).toMatchObject({
      date: "2026-12-13",
      time: "10:00:00",
      method: "GET",
      path: "/notes",
      status: 200,
      query: "_rsc=abc",
      result: "Miss",
      host: "www.pyqvault.com",
      takenMs: 250,
      ua: "Mozilla/5.0 (Linux; Android 14) Chrome/131.0",
    });
  });

  it("skips comment and blank lines, and keeps a bad escape in the user agent as it came", () => {
    const rows = parseLogText(file("", line({ path: "/", ua: "odd%ZZagent" }), ""));
    expect(rows).toHaveLength(1);
    expect(rows[0].ua).toBe("odd%ZZagent");
  });

  it("never carries the IP, cookie or referrer onward", () => {
    const [r] = parseLogText(file(line({ path: "/" })));
    expect(JSON.stringify(r)).not.toContain("203.0.113.9");
    expect(r).not.toHaveProperty("ip");
    expect(r).not.toHaveProperty("referer");
  });
});

describe("classifyRequest", () => {
  const base = parseLogText(file(line({ path: "/" })))[0];
  const c = (o: Partial<typeof base>) => classifyRequest({ ...base, ...o });

  it("a cache hit never reached the server", () => {
    expect(c({ result: "Hit" }).reached).toBe(false);
  });

  it("a miss, a refresh-hit and an origin error reached the server", () => {
    expect(c({ result: "Miss" }).reached).toBe(true);
    expect(c({ result: "RefreshHit" }).reached).toBe(true);
    expect(c({ result: "Error", status: 404 }).reached).toBe(true);
  });

  it("answers made at the edge (apex redirect, http->https, limits) did not reach the server", () => {
    expect(c({ result: "FunctionGeneratedResponse", status: 308 }).reached).toBe(false);
    expect(c({ result: "Redirect", status: 301 }).reached).toBe(false);
    expect(c({ result: "LimitExceeded" }).reached).toBe(false);
  });

  it("static files go to S3, not the server, even on a miss", () => {
    expect(c({ path: "/_next/static/chunks/app.js" })).toEqual({ kind: "static", reached: false });
    expect(c({ path: "/logo.png" })).toEqual({ kind: "static", reached: false });
  });

  it("splits server requests into page, link data (_rsc), api, post and redirect", () => {
    expect(c({ path: "/notes" }).kind).toBe("page");
    expect(c({ path: "/notes", query: "_rsc=x1" }).kind).toBe("rsc");
    expect(c({ path: "/notes", query: "a=1&_rsc=x1" }).kind).toBe("rsc");
    expect(c({ path: "/api/me/header" }).kind).toBe("api");
    expect(c({ path: "/mock/abc", method: "POST" }).kind).toBe("post");
    expect(c({ path: "/notes", query: "_rsc=old", status: 307 }).kind).toBe("redirect");
  });

  it("sitemaps, robots and feeds are server pages, not static files", () => {
    expect(c({ path: "/sitemap.xml" }).kind).toBe("page");
    expect(c({ path: "/robots.txt" }).kind).toBe("page");
  });
});

describe("visitorFamily", () => {
  it("names the search and AI bots the owner decides on one by one", () => {
    expect(visitorFamily("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe("Googlebot");
    expect(visitorFamily("Mozilla/5.0 (compatible; bingbot/2.0)")).toBe("Bing");
    expect(visitorFamily("Mozilla/5.0; compatible; OAI-SearchBot/1.0")).toBe("ChatGPT search (keep)");
    expect(visitorFamily("Mozilla/5.0; compatible; ChatGPT-User/1.0")).toBe("ChatGPT search (keep)");
    expect(visitorFamily("Mozilla/5.0; compatible; GPTBot/1.2")).toBe("GPTBot (training)");
    expect(visitorFamily("Mozilla/5.0 (compatible; Bytespider; spider-feedback@bytedance.com)")).toBe("Bytespider (training)");
    expect(visitorFamily("Mozilla/5.0 compatible; ClaudeBot/1.0")).toBe("Claude");
    expect(visitorFamily("meta-externalagent/1.1")).toBe("Meta");
    expect(visitorFamily("Mozilla/5.0 (compatible; AhrefsBot/7.0)")).toBe("SEO crawlers");
  });

  it("other bots and scripts are one group; HeadlessChrome and curl are tools, not people", () => {
    expect(visitorFamily("Mozilla/5.0 (compatible; SomeNewBot/0.1)")).toBe("Other bots");
    expect(visitorFamily("curl/8.5.0")).toBe("Scripts and tools");
    expect(visitorFamily("Mozilla/5.0 HeadlessChrome/131.0")).toBe("Scripts and tools");
    expect(visitorFamily("-")).toBe("Scripts and tools");
  });

  it("an ordinary phone or desktop browser is a person", () => {
    expect(visitorFamily("Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36")).toBe("Browsers (people)");
  });
});

describe("normalisePath", () => {
  it("collapses uuids and long numbers so no student's id reaches the public run page", () => {
    expect(normalisePath("/dashboard/students/3f2c1a9e-1b2c-4d5e-8f90-123456789abc/performance")).toBe("/dashboard/students/:id/performance");
    expect(normalisePath("/q/1234567")).toBe("/q/:id");
  });

  it("keeps readable slugs and short numbers", () => {
    expect(normalisePath("/notes/nda-maths/matrices-determinants")).toBe("/notes/nda-maths/matrices-determinants");
    expect(normalisePath("/mock/nda-2024-1")).toBe("/mock/nda-2024-1");
  });

  it("collapses long random tokens (24+ letters and digits mixed)", () => {
    expect(normalisePath("/share/aZ9kQ2mN7pL4xR8sT1vW6yB3")).toBe("/share/:id");
  });
});

describe("summarise + formatSummary", () => {
  const rows = parseLogText(
    file(
      line({ path: "/notes", result: "Hit" }),
      line({ path: "/notes", query: "_rsc=a", taken: 0.1 }),
      line({ path: "/notes", query: "_rsc=b", taken: 0.3 }),
      line({ path: "/api/me/pulse", taken: 0.2 }),
      line({ path: "/notes/nda", ua: "Mozilla/5.0; compatible; GPTBot/1.2", time: "21:30:00", taken: 0.5 }),
      line({ path: "/_next/static/a.js" }),
      line({ path: "/", result: "FunctionGeneratedResponse", status: 308 }),
    ),
  );
  const s = summarise(rows);

  it("counts every request, and server requests by kind", () => {
    expect(s.total).toBe(7);
    expect(s.reached).toBe(4);
    expect(s.byKind.rsc).toMatchObject({ requests: 2, reached: 2 });
    expect(s.byKind.page).toMatchObject({ requests: 2, reached: 1 });
    expect(s.byKind.redirect).toMatchObject({ requests: 1, reached: 0 });
    expect(s.byKind.api).toMatchObject({ requests: 1, reached: 1 });
    expect(s.byKind.static).toMatchObject({ requests: 1, reached: 0 });
  });

  it("counts server requests by visitor, and those in the 1-6 am IST night", () => {
    expect(s.byVisitor["GPTBot (training)"]).toMatchObject({ requests: 1, reached: 1, night: 1 });
    expect(s.byVisitor["Browsers (people)"]).toMatchObject({ reached: 3, night: 0 });
  });

  it("ranks server paths, link data and page together under one path", () => {
    expect(s.topPaths[0]).toMatchObject({ path: "/notes", reached: 2, rsc: 2 });
  });

  it("the markdown names kinds and visitors in plain words and never prints an IP", () => {
    const md = formatSummary(s, { files: 3, mb: 1.5, firstHour: "2026-12-13 10 UTC", lastHour: "2026-12-13 21 UTC", hours: 24 });
    expect(md).toContain("Link data (_rsc");
    expect(md).toContain("GPTBot (training)");
    expect(md).toContain("/notes");
    expect(md).not.toContain("203.0.113.9");
  });

  it("says plainly when no log files were found", () => {
    const md = formatSummary(summarise([]), { files: 0, mb: 0, firstHour: "-", lastHour: "-", hours: 24 });
    expect(md).toMatch(/No log files/);
  });
});

// Owner 2026-12-31: "Scripts and tools" went from 2.3k to 37k server page loads a day in nine days. The
// group's name says nothing about who sends them, and one could be an AI service that brings students.
describe("scripts and tools, by name", () => {
  const meta = { files: 1, mb: 1, firstHour: "a", lastHour: "b", hours: 24 };
  const many = (n: number, l: Line) => Array.from({ length: n }, () => line(l));

  it("counts each script's server requests, server time and the part of the site it opens most", () => {
    const s = summarise(
      parseLogText(
        file(
          ...many(3, { path: "/questions/jee-mains/maths/sets", ua: "python-requests/2.32", taken: 0.5 }),
          line({ path: "/notes/nda", ua: "python-requests/2.32", taken: 0.5 }),
          line({ path: "/notes/nda", ua: "python-requests/2.32", result: "Hit" }),
          line({ path: "/", ua: "curl/8.5.0" }),
          line({ path: "/notes" }),
          line({ path: "/notes", ua: "Mozilla/5.0; compatible; GPTBot/1.2" }),
        ),
      ),
    );
    expect(s.scripts).toEqual([
      { name: "python-requests/2.32", reached: 4, seconds: 2, topSection: "/questions/jee-mains", topSectionReached: 3 },
      { name: "curl/8.5.0", reached: 1, seconds: 0.12, topSection: "/", topSectionReached: 1 },
    ]);
  });

  it("prints names at the floor and only counts the rest, so no one-off name is published", () => {
    const md = formatSummary(
      summarise(
        parseLogText(
          file(
            ...many(MIN_SCRIPT_REQUESTS, { path: "/browse", ua: "node-fetch/3" }),
            ...many(MIN_SCRIPT_REQUESTS - 1, { path: "/browse", ua: "curl/private-tool" }),
          ),
        ),
      ),
      meta,
    );
    expect(md).toContain("node-fetch/3");
    expect(md).not.toContain("private-tool");
    expect(md).toContain(`${MIN_SCRIPT_REQUESTS - 1} requests under other names, not shown.`);
  });

  it("says when a script sent no name", () => {
    expect(scriptName("-")).toBe("(no name sent)");
    expect(scriptName("")).toBe("(no name sent)");
  });

  it("masks an email, an IP and a link's query, and cannot break the table", () => {
    const n = scriptName("curl/8 (me@school.in; 203.0.113.9; 2001:db8:85a3::8a2e:370:7334; https://a.in/x?key=abc) | `b`\n<img>");
    for (const bad of ["me@school.in", "203.0.113.9", "2001:db8", "key=abc", "|", "`", "\n", "<"]) expect(n).not.toContain(bad);
    expect(n).toContain("curl/8");
  });

  it("keeps a browser version, which has the shape of an IP address", () => {
    expect(scriptName("Mozilla/5.0 HeadlessChrome/131.0.0.0 Safari/537.36")).toContain("HeadlessChrome/131.0.0.0");
  });

  it("cuts a very long name", () => {
    expect(scriptName("curl/" + "x".repeat(500)).length).toBeLessThanOrEqual(160);
  });

  it("prints no script table when none reached the server", () => {
    expect(formatSummary(summarise(parseLogText(file(line({ path: "/notes" })))), meta)).not.toContain("Scripts and tools, by name");
  });
});

describe("hourIncludePatterns", () => {
  it("one pattern per UTC hour from start to end, in CloudFront's file name form", () => {
    const p = hourIncludePatterns("E2ABC", new Date("2026-12-13T22:15:00Z"), new Date("2026-12-14T00:59:00Z"));
    expect(p).toEqual(["E2ABC.2026-12-13-22.*", "E2ABC.2026-12-13-23.*", "E2ABC.2026-12-14-00.*"]);
  });
});
