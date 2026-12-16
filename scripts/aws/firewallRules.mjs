// The firewall on AWS (owner 2026-12-15): the Vercel Firewall's rules (project question-bank,
// config version 18, 2026-11-22), carried into the viewer-request CloudFront function
// (VIEWER_REQUEST_CODE in prod-template.mjs), which answers 403 to a match. Spec: tests/aws-firewall.test.ts.
//
// BLOCKS ONLY. A CloudFront function cannot run a real challenge (Vercel's and AWS WAF's test the
// browser with code they keep secret; a homemade one stops only scrapers that run no script, which a
// block stops too). So, from Vercel's list:
//   kept as blocks:  the two TLS fingerprints, the four cloud networks, Lightpanda (all DENY there)
//   challenge -> block: the five countries (Pakistan was also denied there) and the two crawlers
//                    (a bot fails a challenge anyway)
//   dropped:         the challenge on /homework/<id>/day|group, which got Googlebot blocked there;
//                    robots.txt has kept crawlers off those pages since 2026-11-29
//   not copied:      Vercel's OWASP rules (set to "log" only, they never blocked anything)
// Counted before the country block (site_events, 2026-12-05 to 12-15): the five countries sent 308
// counted visitors, nearly all one page and gone, none back another day, 1 signed in (Pakistan).
// Covers the server paths only: the static files (S3) run no function, on purpose (cost).
//
// Never add Google (15169), Microsoft (8075: Bing, OpenAI search) or Amazon here: ChatGPT and
// Google search are where students come from.
// If a real visitor reports a 403, look here first.

export const FIREWALL_BLOCKS = {
  /** TLS fingerprints of a script with no ALPN: the Tencent burst, ~7.8k requests in one night (2026-10). */
  ja4: ["t13d131000_f57a46bbacb6_e7c285222651", "t13d131100_f57a46bbacb6_ab7e3b40a677"],
  /** Tencent (132203, 45090), Huawei Cloud (136907), Alibaba US (45102): ~21% of a day's requests in 2026-10. */
  asn: ["132203", "45090", "136907", "45102"],
  /** China, Brazil, Bangladesh, Pakistan, Argentina. */
  countries: ["CN", "BR", "BD", "PK", "AR"],
  /** Matched anywhere in the user agent, any case. */
  userAgents: ["Lightpanda", "Reflectionbot", "SERankingBacklinksBot"],
};

// Bot link preloads (owner 2026-12-16): ChatGPT's browser preloads the link data behind every link
// on a page it reads, 138k server calls a day on 12-16, mostly cache misses, read by no one. A
// preload carries `next-router-prefetch` (a real link click never does), so a preload whose user
// agent holds one of these words gets an empty 204 at the edge. Next then loads the page normally if
// the bot clicks. Words only: a bare "bot" would also catch a real phone (CUBOT). Google is never
// touched (`except`): search is where students come from.
export const QUIET_PREFETCH = {
  /** Matched anywhere in the user agent, any case. */
  userAgents: ["ChatGPT-User", "OAI-SearchBot", "GPTBot", "bot/", "crawler", "spider"],
  /** A user agent holding any of these is always let through. */
  except: ["google"],
};
