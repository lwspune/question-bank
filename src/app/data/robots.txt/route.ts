// data.pyqvault.com/robots.txt (the middleware rewrites it here). The data host
// is for partner companies, not search: /docs is open to anyone with the link
// but kept out of search for now (owner, 2026-12-11), and the rest is signed in.
export const dynamic = "force-static";

export function GET() {
  return new Response("User-agent: *\nDisallow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
