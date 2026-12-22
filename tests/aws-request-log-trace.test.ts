import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  parseTraceText,
  parseTarget,
  parseHours,
  matchesTarget,
  networkOf,
  traceTarget,
  followIps,
  formatTrace,
  MIN_UA_LOADS,
  MIN_REFERRER_LOADS,
  MIN_NETWORK_LOADS,
} from "../scripts/aws/request-log-trace.mjs";

/**
 * Request-log trace (owner 2026-12-22): one page's visitors, from CloudFront's own request log.
 * Made for a bot that our counter (site_events) records as US desktop "direct" visitors, one page
 * each, ~160 a week on /questions/jee-mains/maths/relations-and-functions: it runs the page's script
 * and sends an ordinary browser name, so the daily summary counts it as people.
 *
 * The repo is PUBLIC and the trace prints to the run page, so: never an IP address, cookie or query
 * string; a browser name only with 5+ loads, a referrer site only with 5+, a network (first two parts
 * of the IP) only with 20+ loads. Those floors keep any one person out of the report.
 */

const FIELDS =
  "date time x-edge-location sc-bytes c-ip cs-method cs(Host) cs-uri-stem sc-status cs(Referer) cs(User-Agent) cs-uri-query cs(Cookie) x-edge-result-type x-edge-request-id x-host-header cs-protocol cs-bytes time-taken x-forwarded-for ssl-protocol ssl-cipher x-edge-response-result-type cs-protocol-version";

const PAGE = "/questions/jee-mains/maths/relations-and-functions";
const BOT_UA = "Mozilla/5.0%20(Windows%20NT%2010.0;%20Win64;%20x64)%20AppleWebKit/537.36%20Chrome/131.0.0.0%20Safari/537.36";
const PHONE_UA = "Mozilla/5.0%20(Linux;%20Android%2014)%20Chrome/131.0";

type Line = {
  time?: string;
  edge?: string;
  ip?: string;
  method?: string;
  path?: string;
  status?: number;
  referer?: string;
  ua?: string;
  query?: string;
  cookie?: string;
  tls?: string;
  cipher?: string;
  http?: string;
};

const line = (l: Line) =>
  [
    "2026-12-21",
    l.time ?? "10:00:00",
    l.edge ?? "IAD89-P1",
    "1234",
    l.ip ?? "3.231.10.20",
    l.method ?? "GET",
    "d111.cloudfront.net",
    l.path ?? PAGE,
    String(l.status ?? 200),
    l.referer ?? "-",
    l.ua ?? BOT_UA,
    l.query ?? "-",
    l.cookie ?? "-",
    "Miss",
    "reqid",
    "www.pyqvault.com",
    "https",
    "300",
    "0.120",
    "-",
    l.tls ?? "TLSv1.3",
    l.cipher ?? "TLS_AES_128_GCM_SHA256",
    "Miss",
    l.http ?? "HTTP/2.0",
  ].join("\t");

const file = (...lines: string[]) => ["#Version: 1.0", `#Fields: ${FIELDS}`, ...lines].join("\n");
const parse = (...lines: string[]) => parseTraceText(file(...lines));

/** n page loads from n different IPs in one /16, like the bot. */
const botLoads = (n: number, net = "3.231") =>
  Array.from({ length: n }, (_, i) => line({ ip: `${net}.${Math.floor(i / 250)}.${(i % 250) + 1}`, time: `${String(i % 24).padStart(2, "0")}:15:00` }));

describe("parseTraceText", () => {
  it("keeps the fields a trace needs, by the #Fields header, and decodes the browser name", () => {
    const [r] = parse(line({ ip: "3.231.10.20", referer: "https://chatgpt.com/c/abc", tls: "TLSv1.2", http: "HTTP/1.1" }));
    expect(r).toMatchObject({
      ip: "3.231.10.20",
      edge: "IAD",
      method: "GET",
      path: PAGE,
      status: 200,
      referer: "https://chatgpt.com/c/abc",
      tls: "TLSv1.2",
      cipher: "TLS_AES_128_GCM_SHA256",
      http: "HTTP/1.1",
    });
    expect(r.ua).toContain("Windows NT 10.0");
  });

  it("never keeps the cookie", () => {
    const [r] = parse(line({ cookie: "sb-access-token=secret" }));
    expect(JSON.stringify(r)).not.toContain("secret");
  });

  it("an older log without the TLS fields reads them as '-'", () => {
    const short = "date time x-edge-location sc-bytes c-ip cs-method cs(Host) cs-uri-stem sc-status cs(Referer) cs(User-Agent) cs-uri-query";
    const [r] = parseTraceText(["#Fields: " + short, "2026-12-21\t10:00:00\tIAD89-P1\t1\t1.2.3.4\tGET\th\t/x\t200\t-\tua\t-"].join("\n"));
    expect(r).toMatchObject({ path: "/x", tls: "-", http: "-" });
  });
});

describe("parseTarget / matchesTarget", () => {
  it("an exact path matches only itself", () => {
    const t = parseTarget(PAGE);
    expect(matchesTarget(t, PAGE)).toBe(true);
    expect(matchesTarget(t, PAGE + "/consider-two-sets-d0124732")).toBe(false);
  });

  it("a trailing * matches every path under it", () => {
    const t = parseTarget("/questions/jee-mains/*");
    expect(matchesTarget(t, PAGE)).toBe(true);
    expect(matchesTarget(t, "/questions/jee-mains")).toBe(false);
    expect(matchesTarget(t, "/questions/cbse-12/x")).toBe(false);
  });

  it.each([[""], ["questions/x"], ["/a b"], ["/x;rm -rf"], ["/$(id)"], ["/" + "a".repeat(201)]])(
    "refuses %j (the input reaches a shell step)",
    (p) => {
      expect(() => parseTarget(p)).toThrow();
    },
  );

  it("hours: default 48, a whole number from 1 to 336 (the log keeps 14 days)", () => {
    expect(parseHours(undefined)).toBe(48);
    expect(parseHours("")).toBe(48);
    expect(parseHours("168")).toBe(168);
    for (const bad of ["0", "337", "1.5", "abc", "-4"]) expect(() => parseHours(bad)).toThrow();
  });
});

describe("networkOf", () => {
  it("IPv4 keeps the first two parts; IPv6 the first two groups", () => {
    expect(networkOf("3.231.10.20")).toBe("3.231.x.x");
    expect(networkOf("2600:1f18:abcd::1")).toBe("2600:1f18::/32");
  });
});

describe("traceTarget", () => {
  const t = parseTarget(PAGE);

  it("counts page loads only: not link data (_rsc), not posts, not other paths", () => {
    const tr = traceTarget(
      parse(
        line({}),
        line({ query: "_rsc=abc" }),
        line({ method: "POST" }),
        line({ path: "/browse" }),
        line({ method: "HEAD", ip: "9.9.9.9" }),
      ),
      t,
    );
    expect(tr.loads).toBe(2);
    expect(tr.ips.size).toBe(2);
  });

  it("splits IPs by how often each loaded the page: once, 2-5, 6+", () => {
    const lines = [line({ ip: "1.1.1.1" }), ...Array(3).fill(line({ ip: "2.2.2.2" })), ...Array(7).fill(line({ ip: "3.3.3.3" }))];
    expect(traceTarget(parse(...lines), t).perIp).toEqual({ once: 1, few: 1, many: 1 });
  });

  it("referrer: none vs a site, by host only", () => {
    const tr = traceTarget(parse(line({}), line({ referer: "https://www.google.com/search?q=x" }), line({ referer: "https://www.google.com/" })), t);
    expect(tr.noReferrer).toBe(1);
    expect(tr.referrers.get("www.google.com")).toBe(2);
  });

  it("IST hours: 18:45 UTC is 00:15 IST, hour 0", () => {
    const tr = traceTarget(parse(line({ time: "18:45:00" })), t);
    expect(tr.hours[0]).toBe(1);
  });
});

describe("followIps", () => {
  it("lists what the same IPs asked for elsewhere, ids collapsed, and who went on to another page", () => {
    const records = parse(
      line({ ip: "1.1.1.1" }),
      line({ ip: "1.1.1.1", path: "/api/v", method: "POST" }),
      line({ ip: "1.1.1.1", path: "/_next/static/chunks/a.js" }),
      line({ ip: "2.2.2.2" }),
      line({ ip: "2.2.2.2", path: "/mock/123e4567-e89b-12d3-a456-426614174000" }),
      line({ ip: "8.8.8.8", path: "/browse" }),
    );
    const tr = traceTarget(records, parseTarget(PAGE));
    const f = followIps(records, tr.ips, parseTarget(PAGE));
    expect(f.paths.get("POST /api/v")?.requests).toBe(1);
    expect(f.paths.get("Static files")?.requests).toBe(1);
    expect(f.paths.get("GET /mock/:id")?.ips).toBe(1);
    expect(f.paths.has("GET /browse")).toBe(false);
    expect(f.wentOn).toBe(1);
  });
});

describe("formatTrace", () => {
  const meta = { target: PAGE, hours: 48, files: 10, mb: 12.5, firstHour: "2026-12-20-00 UTC", lastHour: "2026-12-21-23 UTC" };
  const build = (records: ReturnType<typeof parse>) => {
    const t = parseTarget(PAGE);
    const tr = traceTarget(records, t);
    return formatTrace(tr, followIps(records, tr.ips, t), meta);
  };

  it("names the bot's browser, edge and network once each passes its floor", () => {
    const md = build(parse(...botLoads(MIN_NETWORK_LOADS)));
    expect(md).toContain("Windows NT 10.0");
    expect(md).toContain("IAD");
    expect(md).toContain("3.231.x.x");
    expect(md).toContain("TLSv1.3");
  });

  it("never prints an IP address, a cookie or a query string, whatever the log holds", () => {
    const records = parse(
      ...botLoads(MIN_NETWORK_LOADS + 5),
      line({ ip: "49.36.77.88", ua: PHONE_UA, referer: "https://www.google.com/search?q=private+name", cookie: "sb=secret", query: "token=abc123" }),
      line({ ip: "3.231.0.1", path: "/me", query: "email=a@b.c", cookie: "sb=secret" }),
    );
    const md = build(records);
    for (const r of records) expect(md).not.toContain(r.ip);
    // An address-shaped run anywhere but a browser version ("Chrome/131.0.0.0").
    expect(md).not.toMatch(/(?<![/\d.])\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/);
    for (const s of ["secret", "abc123", "private", "a@b.c", "49.36"]) expect(md).not.toContain(s);
  });

  it("holds back a browser name, referrer site or network below its floor", () => {
    const records = parse(
      ...botLoads(MIN_NETWORK_LOADS),
      ...Array(MIN_UA_LOADS - 1).fill(line({ ip: "5.6.7.8", ua: "Rare%20Browser/9.9" })),
      ...Array(MIN_REFERRER_LOADS - 1).fill(line({ ip: "5.6.7.9", referer: "https://tiny-forum.example/t/1" })),
      ...Array(MIN_NETWORK_LOADS - 1).fill(line({ ip: "77.88.1.1" })),
    );
    const md = build(records);
    expect(md).not.toContain("Rare Browser");
    expect(md).not.toContain("tiny-forum");
    expect(md).not.toContain("77.88");
    expect(md).toMatch(/not shown/);
  });

  it("escapes a | in a browser name so it cannot break the table", () => {
    const md = build(parse(...Array(MIN_UA_LOADS).fill(line({ ua: "Odd|Agent/1" }))));
    expect(md).toContain("Odd\\|Agent/1");
  });

  it("says plainly when nothing loaded the page, or no log files came", () => {
    expect(build(parse(line({ path: "/browse" })))).toMatch(/No page loads/);
    const t = parseTarget(PAGE);
    expect(formatTrace(traceTarget([], t), followIps([], new Map(), t), { ...meta, files: 0 })).toMatch(/No log files/);
  });
});

describe("aws-prod.yml", () => {
  // A Windows checkout carries CRLF; the runner's carries LF.
  const yml = readFileSync(".github/workflows/aws-prod.yml", "utf8").replace(/\r\n/g, "\n");
  const job = yml.slice(yml.indexOf("\n  trace:"));
  // The trace job alone: up to the next top-level job, if any.
  const next = job.slice(1).search(/\n  [a-z_]+:\n/);
  const body = next >= 0 ? job.slice(0, next + 1) : job;

  it("has a trace_path input, and the deploy job is skipped when it is set", () => {
    expect(yml).toMatch(/\n      trace_path:\n/);
    expect(yml).toMatch(/\n      trace_hours:\n/);
    const prodIf = yml.slice(yml.indexOf("\n  prod:")).split("\n")[2];
    expect(prodIf).toContain("!inputs.trace_path");
  });

  it("the trace job runs only on trace_path, and hands the inputs to the script through env, never inline", () => {
    expect(job).toMatch(/^\n  trace:\n    if: \$\{\{ inputs\.trace_path \}\}/);
    expect(body).toContain("TRACE_PATH: ${{ inputs.trace_path }}");
    expect(body).toContain('node scripts/aws/request-log-trace.mjs "$TRACE_PATH" "$TRACE_HOURS"');
    const run = body.slice(body.indexOf("run: node scripts/aws/request-log-trace.mjs"));
    expect(run.split("\n")[0]).not.toContain("${{");
  });
});
