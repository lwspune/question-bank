import { DATA_DOCS, DATA_DOCS_TITLE, type DocBlock } from "@/lib/dataApi/docs";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { loadPortalAccount } from "@/lib/dataApi/portalService";
import PortalShell from "../_components/PortalShell";
import DocsBody, { headingId } from "./DocsBody";

/**
 * data.pyqvault.com/docs: the partner guide, open to anyone with the link and
 * kept out of search for now (owner, 2026-12-11; the layout says noindex and
 * the host's robots.txt closes it).
 */
export const metadata = { title: "Docs" };

export default async function DataDocsPage() {
  const account = await loadPortalAccount(createSupabaseServerClient());
  const sections = DATA_DOCS.filter((b): b is Extract<DocBlock, { kind: "h2" | "h3" | "p" }> => b.kind === "h2");

  return (
    <PortalShell active="docs" signedIn={account.kind !== "signed-out"} member={account.kind === "member"}>
      <article className="max-w-3xl">
        <h1 className="text-2xl font-semibold tracking-tight">{DATA_DOCS_TITLE}</h1>
        <nav aria-label="On this page" className="mt-4 rounded-lg border bg-card p-4 text-sm">
          <div className="font-medium">On this page</div>
          <ul className="mt-2 grid gap-1 sm:grid-cols-2">
            {sections.map((s) => (
              <li key={s.text}>
                <a className="text-brand-accent hover:underline" href={`#${headingId(s.text)}`}>
                  {s.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <DocsBody blocks={DATA_DOCS} />
      </article>
    </PortalShell>
  );
}
