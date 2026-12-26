/**
 * /features: every feature that has a moving preview, on one public page
 * (owner, 2026-12-26: "create features page with all features ... and keep
 * updating the page regularly").
 *
 * ONE LIST. It reads lib/featurePreview/catalog, the same entries the once-ever
 * popup reads, and renders each feature's clip from the same map
 * (components/featurePreview/clips), so the page and the popup can never
 * describe a feature differently. Shipping a feature with a preview adds it
 * here by itself; nothing on this page is per feature.
 *
 * STATIC AND INDEXABLE. It reads nothing per visitor, so it prerenders and is
 * served from cache to everyone. The New pill is worked out at render time and
 * the page revalidates daily, so a pill drops off within a day of its 30 days.
 * The clips are markup and CSS only, with every animation under
 * prefers-reduced-motion: no-preference.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import ViewBeacon from "@/components/ViewBeacon";
import { Button } from "@/components/ui/button";
import { FEATURE_CLIPS } from "@/components/featurePreview/clips";
import { featuresNewestFirst, isNewFeature } from "@/lib/featurePreview/catalog";

export const revalidate = 86400;

const PAGE_TITLE = "Features";
const PAGE_DESCRIPTION =
  "Everything PYQ Vault does to help you learn from past year questions, each with a short " +
  "moving preview: hints, step by step solutions, fixing the questions you got wrong, " +
  "photo questions for V and short lessons.";

export const metadata: Metadata = {
  title: `${PAGE_TITLE}: what PYQ Vault can do`,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/features" },
  openGraph: { title: `${PAGE_TITLE}: what PYQ Vault can do`, description: PAGE_DESCRIPTION, type: "website" },
};

const linkClass =
  "inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-brand-accent underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function FeaturesPage() {
  const features = featuresNewestFirst();
  const now = new Date();

  return (
    <>
      <AppHeader />
      <ViewBeacon surface="features" />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight sm:text-[32px]">{PAGE_TITLE}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {features.length} features, each with a short preview of how to use it. Newest first.
        </p>
        <p className="mt-3 max-w-2xl font-serif text-base leading-relaxed text-muted-foreground">
          When you are signed in, you may see a preview like these once, the first time you
          meet a feature. They all stay here.
        </p>
        <div className="mt-4">
          <Button asChild variant="brand" size="lg" className="rounded-lg font-semibold">
            <Link href="/browse">Try a question</Link>
          </Button>
        </div>

        <ul className="mt-8 divide-y rounded-xl border bg-card">
          {features.map((f) => {
            const Clip = FEATURE_CLIPS[f.id];
            const headingId = `feature-${f.id}`;
            return (
              <li key={f.id} className="p-4 sm:p-6">
                <section aria-labelledby={headingId} className="sm:flex sm:gap-6">
                  <div className="flex shrink-0 justify-center rounded-lg bg-accent p-3">
                    <Clip />
                  </div>
                  <div className="mt-4 min-w-0 sm:mt-0">
                    <h2 id={headingId} className="flex flex-wrap items-center gap-2 text-xl font-semibold leading-tight">
                      {f.name}
                      {isNewFeature(f.addedOn, now) && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">
                          New
                        </span>
                      )}
                    </h2>
                    <p className="mt-2 font-serif text-base leading-relaxed">{f.text}</p>
                    <p className="mt-2 text-sm text-muted-foreground">{f.where}</p>
                    {f.href && (
                      <p className="mt-3">
                        <Link href={f.href} className={linkClass}>
                          Try it
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                          <span className="sr-only">: {f.name}</span>
                        </Link>
                      </p>
                    )}
                  </div>
                </section>
              </li>
            );
          })}
        </ul>

        <section className="mt-10" aria-labelledby="next">
          <h2 id="next" className="text-xl font-semibold leading-tight">
            Next step
          </h2>
          <p className="mt-2 font-serif text-base leading-relaxed text-muted-foreground">
            How these fit together: sit a past paper, fix what you missed, and watch your chapters fill.
          </p>
          <p className="mt-3">
            <Link href="/start" className={linkClass}>
              How PYQ Vault works
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
