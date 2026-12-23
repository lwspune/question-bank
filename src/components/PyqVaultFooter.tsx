import QuietLink from "@/components/QuietLink";
import FooterGroup from "@/components/footer/FooterGroup";
import { footerLinks, legalLinks } from "@/lib/nav/footerLinks";

/**
 * Site-wide footer: a tagline, then four short link columns (on a phone, four
 * closed rows that open on a tap: FooterGroup).
 *
 * Rendered from `footerLinks()` (pure) rather than hand-typed JSX — the
 * previous version was 23 links in one flat wrap and had fallen two /notes
 * hubs behind the registry. The Guides and Notes columns derive from the
 * registries, so a new exam's hub appears here without a footer edit.
 *
 * Sits in the cached shell: no cookies, no session — one `cookies()` read
 * here would de-cache every page on the site (see CLAUDE.md).
 */
export default function PyqVaultFooter() {
  const groups = footerLinks();
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-8 text-xs text-muted-foreground">
        {/*
          "free for teachers" until 2026-08-22 — and this renders on EVERY page,
          including the anon browse and landing surfaces that are the whole SEO
          funnel. It excluded the 95% of accounts that are students, and it was
          backwards on its own terms: browsing is what is free to everyone,
          while the paper download (PDF; Word for institute staff) is the PASS-gated capability (teacher-gated until 2026-10-01).

          Names a person on every page. This line read "From the team at PYQ
          Vault" until 2026-09-16, which is what a site with no team says — and
          nothing else on the public site named a human at all. See /about.
        */}
        <p>
          <span className="font-medium">PYQ Vault</span>, built in Pune by{" "}
          <QuietLink href="/about" className="underline hover:text-foreground">
            Vilas Shinde
          </QuietLink>
          . Free to browse, forever.
        </p>

        <nav
          aria-label="Site links"
          className="mt-6 max-sm:border-b sm:grid sm:grid-cols-4 sm:gap-x-6 sm:gap-y-6"
        >
          {groups.map((group) => (
            <FooterGroup key={group.title} title={group.title}>
              <ul className="space-y-1.5 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-4 max-sm:space-y-0">
                {group.links.map((link) =>
                  link.external ? (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-foreground max-sm:block max-sm:py-2 max-sm:text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.href}>
                      <QuietLink
                        href={link.href}
                        className="transition-colors hover:text-foreground max-sm:block max-sm:py-2 max-sm:text-sm"
                      >
                        {link.label}
                      </QuietLink>
                    </li>
                  )
                )}
              </ul>
            </FooterGroup>
          ))}
        </nav>

        <nav
          aria-label="Legal"
          className="mt-8 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4"
        >
          {legalLinks().map((link) => (
            <QuietLink
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </QuietLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
