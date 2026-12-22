import { viewerRoute, viewerHandler } from "./helpers/viewerRequest";
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { NOINDEX_CODE, VIEWER_REQUEST_CODE, buildProdTemplate } from "../scripts/aws/prod-template.mjs";
import { FIREWALL_BLOCKS } from "../scripts/aws/firewallRules.mjs";

/**
 * The Vercel Firewall's rules, carried to AWS (owner 2026-12-15). Since the move on 2026-12-04 no
 * firewall ran: these live in the viewer-request CloudFront function as BLOCKS only. A function
 * cannot show a real challenge (a homemade one stops only scrapers that run no script, which a
 * block stops too), so Vercel's challenges became blocks, or were dropped (the homework pages,
 * which robots.txt has kept crawlers off since 2026-11-29). Counted before deciding: the five
 * countries sent 308 counted visitors in 11 days, nearly all one page and gone, 1 signed in.
 */
type Opts = { host?: string; uri?: string; country?: string; asn?: string; ja4?: string; ua?: string; extra?: Record<string, string> };

const run = (o: Opts = {}) => {
  const handler = viewerRoute();
  const headers: Record<string, { value: string }> = { host: { value: o.host ?? "www.pyqvault.com" } };
  if (o.country) headers["cloudfront-viewer-country"] = { value: o.country };
  if (o.asn) headers["cloudfront-viewer-asn"] = { value: o.asn };
  if (o.ja4) headers["cloudfront-viewer-ja4-fingerprint"] = { value: o.ja4 };
  if (o.ua) headers["user-agent"] = { value: o.ua };
  for (const [k, v] of Object.entries(o.extra ?? {})) headers[k] = { value: v };
  return handler({ request: { uri: o.uri ?? "/notes", headers, cookies: {}, querystring: {} } });
};
const blocked = (o: Opts) => run(o).statusCode === 403;

const CHROME = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
const CHROME_JA4 = "t13d1516h2_8daaf6152771_02713d6af862";

describe("firewall blocks (from Vercel, 2026-12-15)", () => {
  it("carries every Vercel block and challenge that was kept", () => {
    expect(FIREWALL_BLOCKS.ja4).toEqual(["t13d131000_f57a46bbacb6_e7c285222651", "t13d131100_f57a46bbacb6_ab7e3b40a677"]);
    expect(FIREWALL_BLOCKS.asn).toEqual(["132203", "45090", "136907", "45102"]);
    expect(FIREWALL_BLOCKS.countries).toEqual(["CN", "BR", "BD", "PK", "AR"]);
    expect(FIREWALL_BLOCKS.userAgents).toEqual(["Lightpanda", "Reflectionbot", "SERankingBacklinksBot"]);
  });

  it("blocks the October scraper's two TLS fingerprints", () => {
    for (const ja4 of FIREWALL_BLOCKS.ja4) expect(blocked({ country: "US", ja4, ua: CHROME }), ja4).toBe(true);
  });

  it("blocks the Chinese cloud networks", () => {
    for (const asn of FIREWALL_BLOCKS.asn) expect(blocked({ country: "SG", asn, ua: CHROME }), asn).toBe(true);
  });

  it("blocks the five countries Vercel challenged or denied", () => {
    for (const country of FIREWALL_BLOCKS.countries) expect(blocked({ country, ua: CHROME }), country).toBe(true);
  });

  it("blocks the three scraper user agents anywhere in the string, any case", () => {
    expect(blocked({ country: "IN", ua: "Mozilla/5.0 (compatible; Lightpanda/1.0)" })).toBe(true);
    expect(blocked({ country: "US", ua: "Mozilla/5.0 (compatible; Reflectionbot/2.1; +https://x)" })).toBe(true);
    expect(blocked({ country: "DE", ua: "Mozilla/5.0 (compatible; SERankingBacklinksBot/1.0)" })).toBe(true);
    expect(blocked({ country: "IN", ua: "lightpanda" })).toBe(true);
  });

  it("answers 403 and nothing else", () => {
    const r = run({ country: "CN", ua: CHROME });
    expect(r.statusCode).toBe(403);
    expect(r.statusDescription).toBe("Forbidden");
    expect(r.headers?.location).toBeUndefined();
  });

  it("blocks before the apex redirect, so a blocked visitor gets no 308 to follow", () => {
    expect(run({ host: "pyqvault.com", country: "CN" }).statusCode).toBe(403);
    expect(run({ host: "pyqvault.com", country: "IN" }).statusCode).toBe(308);
  });

  it("lets students and the search and AI crawlers through", () => {
    expect(blocked({ country: "IN", asn: "55836", ja4: CHROME_JA4, ua: CHROME })).toBe(false);
    expect(blocked({ country: "AE", asn: "5384", ja4: CHROME_JA4, ua: CHROME })).toBe(false);
    // Google, Microsoft (Bing, OpenAI search) were deliberately NOT blocked on Vercel; ChatGPT is
    // the biggest sign-up source, so its crawlers must never meet a rule.
    expect(blocked({ country: "US", asn: "15169", ua: "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" })).toBe(false);
    expect(blocked({ country: "US", asn: "8075", ua: "Mozilla/5.0; compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot" })).toBe(false);
    expect(blocked({ country: "US", asn: "8075", ua: "Mozilla/5.0 (compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm)" })).toBe(false);
  });

  it("lets a request through when CloudFront gave none of the headers (fails open)", () => {
    expect(blocked({})).toBe(false);
  });

  it("no longer challenges the homework pages (robots.txt keeps crawlers off them)", () => {
    expect(blocked({ country: "IN", uri: "/homework/abc/day/3", ua: CHROME })).toBe(false);
  });

  it("does not match a country, network or fingerprint by prefix", () => {
    expect(blocked({ country: "CNX" })).toBe(false);
    expect(blocked({ asn: "1322030" })).toBe(false);
    expect(blocked({ ja4: "t13d131000_f57a46bbacb6_e7c285222651x" })).toBe(false);
  });
});

/**
 * The AWS docs do not say for certain that the managed origin request policy hands the ASN and JA4
 * headers to the function (country it does: the cache variant reads it). So the function records
 * which of the three it saw in x-pv-fw, the test address shows it, and the deploy's Page check
 * warns when one is missing: those two rules would be silently doing nothing.
 */
describe("firewall inputs check", () => {
  it("records which of country, network and fingerprint CloudFront gave", () => {
    expect(run({ country: "IN", asn: "55836", ja4: CHROME_JA4 }).headers["x-pv-fw"].value).toBe("c1;a1;j1");
    expect(run({ country: "IN" }).headers["x-pv-fw"].value).toBe("c1;a0;j0");
    expect(run({}).headers["x-pv-fw"].value).toBe("c0;a0;j0");
  });

  it("never trusts an x-pv-fw the visitor sent", () => {
    expect(run({ extra: { "x-pv-fw": "c1;a1;j1" } }).headers["x-pv-fw"].value).toBe("c0;a0;j0");
  });

  it("shows it on the test address only", () => {
    const handler = new Function(`${NOINDEX_CODE}; return handler;`)();
    const show = (host: string) =>
      handler({ request: { headers: { host: { value: host }, "x-pv-fw": { value: "c1;a1;j0" } } }, response: { headers: {} } }).headers;
    expect(show("d123.cloudfront.net")["x-pv-fw"]?.value).toBe("c1;a1;j0");
    expect(show("www.pyqvault.com")["x-pv-fw"]).toBeUndefined();
  });

  it("is read by the deploy's Page check", () => {
    const wf = readFileSync(".github/workflows/aws-prod.yml", "utf8");
    expect(wf).toMatch(/x-pv-fw/);
    expect(wf).toMatch(/::warning::[^\n]*firewall/i);
  });

  it("runs on every server path and fits CloudFront's 10 KB function limit", () => {
    const output = {
      origins: { s3: {}, default: { streaming: true } },
      behaviors: [{ pattern: "api/*", origin: "default" }, { pattern: "_next/*", origin: "s3" }, { pattern: "*", origin: "default" }],
    };
    const d = (buildProdTemplate({ output, codeMode: "zip", settingNames: [] }) as any).Resources.Distribution.Properties.DistributionConfig;
    const server = [d.DefaultCacheBehavior, ...d.CacheBehaviors.filter((b: any) => b.TargetOriginId !== "s3")];
    expect(server.length).toBeGreaterThan(1);
    for (const b of server) expect(b.FunctionAssociations.map((f: any) => f.EventType), b.PathPattern).toContain("viewer-request");
    expect(Buffer.byteLength(VIEWER_REQUEST_CODE)).toBeLessThan(10 * 1024);
  });
});

/**
 * Bot link preloads answered at the edge (owner 2026-12-16). ChatGPT's browser preloads the link
 * data behind every link on a page it reads: 138k server calls a day (12-16 request log), most of
 * them cache misses, for data no robot uses. A preload carries `next-router-prefetch` (Next 16;
 * a real link click never does), so a bot's preload gets an empty 204 here and never reaches the
 * server. Next treats a reply that is not link data as "load the page normally on click", so a
 * bot that does click still gets the page. Google is left out on purpose (search risk, 2.4k a day).
 */
describe("bot preloads answered at the edge", () => {
  const CHATGPT = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot";
  const SEARCHBOT = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot";
  const GPTBOT = "Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot";
  const GOOGLEBOT = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)";
  const CUBOT_PHONE = "Mozilla/5.0 (Linux; Android 10; CUBOT X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36";
  const preload = (ua: string, value = "1") => run({ country: "US", ua, uri: "/questions", extra: { rsc: "1", "next-router-prefetch": value } });

  it("answers a ChatGPT, OpenAI or other crawler preload with an empty 204", () => {
    for (const ua of [CHATGPT, SEARCHBOT, GPTBOT, "Mozilla/5.0 (compatible; Bytespider; spider-feedback@bytedance.com)",
      "meta-externalagent/1.1 (+https://developers.facebook.com/docs/sharing/webmasters/crawler)", "Mozilla/5.0 (compatible; SomeBot/2.0)"]) {
      const r = preload(ua);
      expect(r.statusCode, ua).toBe(204);
      expect(r.headers["cache-control"].value, ua).toBe("no-store");
    }
  });

  it("covers every preload kind Next sends (1, 2 and 3)", () => {
    for (const v of ["1", "2", "3"]) expect(preload(CHATGPT, v).statusCode, v).toBe(204);
  });

  it("lets a bot's real link click and page load through", () => {
    expect(run({ country: "US", ua: CHATGPT, uri: "/questions", extra: { rsc: "1" } }).statusCode).toBeUndefined();
    expect(run({ country: "US", ua: CHATGPT, uri: "/questions" }).statusCode).toBeUndefined();
  });

  it("never touches a person's preload, even on a phone whose name contains 'bot'", () => {
    expect(preload(CHROME).statusCode).toBeUndefined();
    expect(preload(CUBOT_PHONE).statusCode).toBeUndefined();
  });

  it("leaves every Google crawler alone", () => {
    expect(preload(GOOGLEBOT).statusCode).toBeUndefined();
    expect(preload("Mozilla/5.0 (compatible; Google-InspectionTool/1.0;)").statusCode).toBeUndefined();
  });

  it("still blocks a firewall match first", () => {
    expect(run({ country: "CN", ua: CHATGPT, extra: { "next-router-prefetch": "1" } }).statusCode).toBe(403);
  });
});

/**
 * Blocks made on /dashboard/bots (migration 0366): the function reads the edge key-value store
 * for the request's network (a:<asn>) and TLS fingerprint (j:<ja4>); a value is the block's
 * expiry in epoch seconds. A missing key throws in CloudFront's store, and any store error must
 * block nothing: the store going wrong may never take the site down.
 */
describe("edge blocks (key-value store)", () => {
  const future = String(Math.floor(Date.now() / 1000) + 86_400);
  const past = String(Math.floor(Date.now() / 1000) - 60);
  const store = (keys: Record<string, string>, opts: { broken?: boolean } = {}) => {
    const asked: string[] = [];
    const ids: string[] = [];
    const cf = {
      kvs: (id: string) => {
        ids.push(id);
        if (opts.broken) throw new Error("no store");
        return {
          get: async (key: string) => {
            asked.push(key);
            if (!(key in keys)) throw new Error("KeyNotFound");
            return keys[key];
          },
        };
      },
    };
    return { cf, asked, ids };
  };
  const event = (h: Record<string, string>) => {
    const headers: Record<string, { value: string }> = { host: { value: "www.pyqvault.com" }, "user-agent": { value: CHROME } };
    for (const [k, v] of Object.entries(h)) headers[k] = { value: v };
    return { request: { uri: "/notes", headers, cookies: {}, querystring: {} } };
  };

  it("blocks a network or fingerprint the store holds until its expiry", async () => {
    const s = store({ "a:14061": future, [`j:${CHROME_JA4}`]: future });
    const h = viewerHandler(s.cf, "kvs-123");
    expect((await h(event({ "cloudfront-viewer-asn": "14061", "cloudfront-viewer-country": "US" }))).statusCode).toBe(403);
    expect((await h(event({ "cloudfront-viewer-ja4-fingerprint": CHROME_JA4 }))).statusCode).toBe(403);
    expect(s.ids.every((id) => id === "kvs-123")).toBe(true);
  });

  it("lets everything else through untouched", async () => {
    const s = store({ "a:14061": future, "a:9999": past });
    const h = viewerHandler(s.cf);
    const r = await h(event({ "cloudfront-viewer-asn": "55836", "cloudfront-viewer-ja4-fingerprint": CHROME_JA4, "cloudfront-viewer-country": "IN" }));
    expect(r.statusCode).toBeUndefined();
    expect(r.headers["x-forwarded-host"].value).toBe("www.pyqvault.com");
    expect(s.asked).toEqual(["a:55836", `j:${CHROME_JA4}`]);
    // An expired block blocks nothing, even before the sync deletes it.
    expect((await h(event({ "cloudfront-viewer-asn": "9999" }))).statusCode).toBeUndefined();
  });

  it("asks the store nothing when CloudFront gave neither header", async () => {
    const s = store({});
    expect((await viewerHandler(s.cf)(event({}))).statusCode).toBeUndefined();
    expect(s.asked).toEqual([]);
    expect(s.ids).toEqual([]);
  });

  it("fails open when the store is missing or broken", async () => {
    const s = store({}, { broken: true });
    expect((await viewerHandler(s.cf)(event({ "cloudfront-viewer-asn": "14061" }))).statusCode).toBeUndefined();
    const odd = store({ "a:14061": "not a number" });
    expect((await viewerHandler(odd.cf)(event({ "cloudfront-viewer-asn": "14061" }))).statusCode).toBeUndefined();
  });

  it("still applies the fixed firewall rules", async () => {
    const s = store({});
    expect((await viewerHandler(s.cf)(event({ "cloudfront-viewer-country": "CN" }))).statusCode).toBe(403);
  });

  it("is wired to the store in the template: associated, and its id put into the code", () => {
    const output = { origins: { s3: {}, default: { streaming: true } }, behaviors: [{ pattern: "*", origin: "default" }] };
    const r = (buildProdTemplate({ output, codeMode: "zip", settingNames: [] }) as any).Resources;
    expect(r.EdgeBlocksStore.Type).toBe("AWS::CloudFront::KeyValueStore");
    const fn = r.ForwardHost.Properties;
    expect(fn.FunctionConfig.Runtime).toBe("cloudfront-js-2.0");
    expect(fn.FunctionConfig.KeyValueStoreAssociations).toEqual([{ KeyValueStoreARN: { "Fn::GetAtt": ["EdgeBlocksStore", "Arn"] } }]);
    const parts = fn.FunctionCode["Fn::Join"][1];
    expect(parts.filter((p: unknown) => typeof p !== "string")).toEqual([{ "Fn::GetAtt": ["EdgeBlocksStore", "Id"] }]);
    const code = parts.map((p: unknown) => (typeof p === "string" ? p : "ID")).join("");
    expect(code.startsWith("import cf from 'cloudfront';\n")).toBe(true);
    expect(code).toContain('cf.kvs("ID")');
    expect(code).not.toContain("__EDGE_BLOCKS_KVS_ID__");
  });
});
