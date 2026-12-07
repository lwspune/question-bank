/**
 * /score-calculator/<exam>: a free answer-key score calculator (growth
 * registry "score-calculator", 2026-11-16).
 *
 * STATIC AND CACHED. On key day thousands arrive within hours, so the page
 * renders once and is served as a copy: no cookie or session read here (that
 * would make every visit a fresh render). It re-reads only which keys are
 * loaded, every 5 minutes, through a cached read. The checking happens in the
 * client card, which calls /api/score/<exam>.
 *
 * Homi Bhabha (2026-11-29) has no sheet to read: its branch renders the
 * answer grid (HomiBhabhaCalculator), marked on the bank's own key, and reads
 * nothing at render.
 *
 * One page per exam because students search by exam name. A calculator gets a
 * page only once it is `live` (lib/scoreCalc/score.ts): SSC waits for its
 * browser reader.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { LIVE_CALCULATORS, calculatorBySlug } from "@/lib/scoreCalc/score";
import { listJeeKeySittings } from "@/lib/scoreCalc/jeeKeys";
import { HB_SITTING, keyName } from "@/lib/scoreCalc/homiBhabha";
import JeeCalculator from "./JeeCalculator";
import HomiBhabhaCalculator from "./HomiBhabhaCalculator";
import RimcCalculator from "./RimcCalculator";
import ClatCalculator from "./ClatCalculator";
import { CLAT_SITTING, keyName as clatKeyName } from "@/lib/scoreCalc/clat";
import { RIMC_SITTING } from "@/lib/scoreCalc/rimc";
import { getBookletOrders } from "@/lib/scoreCalc/bookletUploadsServer";
import { readPaywallSettings } from "@/lib/billing/admin";

export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return LIVE_CALCULATORS.map((c) => ({ slug: c.slug }));
}

type Faq = { q: string; a: string };

const COPY: Record<string, { title: string; description: string; h1: string; lead: string }> = {
  "homi-bhabha": {
    title: "Homi Bhabha 2026 Answer Key and Score Calculator (Std IX)",
    description:
      "Check your Homi Bhabha Balvaidnyanik 2026 Std IX score: tap the answers you marked in your booklet and see your marks out of 100, section by section, with a worked solution for every question you got wrong.",
    h1: "Homi Bhabha 2026 score calculator",
    lead: "Exam of 28 November 2026, Std IX, English booklet. Tap the answers you marked in your question booklet and see your score in a couple of minutes. No sign-in needed.",
  },
  rimc: {
    title: "RIMC December 2026 Answer Key and Score Calculator",
    description:
      "Check your RIMC December 2026 written score: tap your GK answers (booklet code D), check your Maths and English against our answers, and see your estimated score out of 400 with a pass check for each paper.",
    h1: "RIMC December 2026 score calculator",
    lead: "Exam of 6 December 2026 (July 2027 term). GK is marked exactly on your booklet's answers; Maths and English you check against our final answers. No sign-in needed.",
  },
  clat: {
    title: "CLAT 2027 Answer Key and Score Calculator (All Sets)",
    description:
      "Check your CLAT 2027 score: pick your booklet set (O, *, ^ or #), tap the answers you marked and see your marks out of 120 with -0.25 marking, section by section, with the passage and a worked solution for every question you got wrong.",
    h1: "CLAT 2027 score calculator",
    lead: "Exam of 6 December 2026. Pick the set printed on your booklet, tap the 120 answers you marked and see your score in a few minutes. No sign-in needed.",
  },
  "jee-main": {
    title: "JEE Main 2027 Score Calculator (Answer Key)",
    description:
      "Paste your JEE Main response sheet link and get your score on NTA's answer key in seconds: Physics, Chemistry and Maths marks, right, wrong and blank, with +4 and -1 marking.",
    h1: "JEE Main score calculator",
    lead: "Paste your response sheet link. We mark it against NTA's answer key, subject by subject, with +4 for right and -1 for wrong.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const copy = COPY[slug];
  if (!copy) return {};
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/score-calculator/${slug}` },
    openGraph: { title: copy.title, description: copy.description, type: "website" },
  };
}

const JEE_QUESTIONS: Faq[] = [
  {
    q: "Is this my official score?",
    a: "It is what NTA's key gives your answers, using NTA's marking. Your official result also converts marks to a percentile across shifts, which no calculator can do until NTA publishes it.",
  },
  {
    q: "What if NTA changes the key?",
    a: "NTA puts out a provisional key, takes challenges, then publishes a final key. We load both. Check again after the final key; your sheet is marked against the newest one.",
  },
  {
    q: "What happens to my sheet?",
    a: "It is read once to count your marks and is not kept. We keep only your marks, without your name, so we can show how others scored. Signing in saves the score to your account.",
  },
  {
    q: "What about a question NTA dropped?",
    a: "NTA gives full marks for a dropped question to everyone in that shift, and we do the same. Where NTA accepts two answers, either one counts as right.",
  },
];

const HB_QUESTIONS: Faq[] = [
  {
    q: "Whose answer key is this?",
    a: "MSTA has not published its key yet, so this is PYQ Vault's answer key. When MSTA's key comes, this page switches to it, and your answers, still saved on your phone, can be checked again in one tap.",
  },
  {
    q: "Why do some questions give everyone a mark?",
    a: "Four questions have no right answer as printed (Q36, Q62, Q71 and Q89). We give everyone the mark for them. MSTA may treat them differently.",
  },
  {
    q: "Are marks cut for a wrong answer?",
    a: "No. Each right answer gets 1 mark, and a wrong or blank answer gets 0.",
  },
  {
    q: "What happens to my answers?",
    a: "They stay saved on your phone so you can check again later. We keep only your marks, without your name, so we can show how others scored.",
  },
];

const RIMC_QUESTIONS: Faq[] = [
  {
    q: "Whose answer key is this?",
    a: "Neither RIMC nor NTA had published a key, so GK is marked on PYQ Vault's answer key: every question solved twice, separately, and the 2026 current-affairs answers checked against news reports. If NTA publishes a key, this page switches to it.",
  },
  {
    q: "Why can't you mark my Maths and English exactly?",
    a: "They are written papers, so we cannot see what you wrote. You check each answer against ours: Right gets full marks, Partly half, Wrong none, and each letter, story or paragraph gets a band. It gives an estimate, not your official marks.",
  },
  {
    q: "My GK booklet code is not D. What now?",
    a: "Each code can print the questions in a different order, and we started with code D. Pick your code: if we do not have it yet, sign in and send us photos of your GK question pages (never the cover), and we will email you when your code can be marked, usually within a day. The photos are deleted once the code is added.",
  },
  {
    q: "What are the pass marks?",
    a: "In RIMC's written result for the June 2025 exam they were 38 out of 75 in GK, 100 out of 200 in Mathematics and 62.5 out of 125 in English. You must pass all three papers to be called for the viva-voce.",
  },
  {
    q: "What happens to my answers?",
    a: "They stay saved on your phone so you can check again later. We keep only your marks, without your name, so we can show how others scored.",
  },
];

const CLAT_QUESTIONS: Faq[] = [
  {
    q: "Whose answer key is this?",
    a: "The Consortium of NLUs has not published its key yet, so this is PYQ Vault's answer key: every question solved twice, separately, and the two agreed on all 120. The Consortium's provisional key is due on 9 December 2026. When it comes, this page switches to it, and your answers, still saved on your phone, can be checked again in one tap.",
  },
  {
    q: "My booklet is Set *, ^ or #. Does that work?",
    a: "Yes. All four sets have the same 120 questions with the options in the same order; only the order of the passages changes. Pick your set and tap your answers as numbered in your booklet, and we match each one to its question.",
  },
  {
    q: "How is CLAT marked?",
    a: "1 mark for each right answer, 0.25 taken away for each wrong answer, and 0 for a blank. The total is out of 120.",
  },
  {
    q: "Why does it say my score could rise?",
    a: "A few questions can be read two ways. Where your answer is the other reading, we show how many marks you would gain if the Consortium's key accepts it.",
  },
  {
    q: "What happens to my answers?",
    a: "They stay saved on your phone so you can check again later. We keep only your marks, without your name, so we can show how others scored.",
  },
];

export default async function ScoreCalculatorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const calc = calculatorBySlug(slug);
  const copy = COPY[slug];
  if (!calc || !calc.live || !copy) notFound();

  if (slug === "rimc") {
    // Codes we can mark: code D, plus any whose order a student's photos gave us (0324).
    let markedCodes: string[] = [...RIMC_SITTING.liveCodes];
    try {
      markedCodes = [...markedCodes, ...Object.keys(await getBookletOrders("rimc"))];
    } catch (e) {
      console.error("[score-calculator] booklet orders read failed", e);
    }
    // The full report's price (0325): edited at /dashboard/pricing, which refreshes this page.
    const settings = await readPaywallSettings();
    const reportPricePaise = settings.kind === "ok" ? settings.settings.scoreReportPricePaise : 9900;
    return (
      <>
        <AppHeader />
        <main className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:px-6">
          <header>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">Free score calculator</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{copy.h1}</h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy.lead}</p>
            <p className="mt-3 rounded-lg border bg-card p-3 text-sm leading-relaxed">
              GK is marked on <strong>PYQ Vault&rsquo;s answer key</strong>: 1 mark each, no marks cut for a wrong answer.
              RIMC and NTA have not published a key.
            </p>
          </header>

          <div className="mt-6">
            <RimcCalculator practiceHref={calc.practiceHref} markedCodes={markedCodes} reportPricePaise={reportPricePaise} />
          </div>

          <FaqList items={RIMC_QUESTIONS} />
        </main>
        <Footer />
      </>
    );
  }

  if (slug === "clat") {
    return (
      <>
        <AppHeader />
        <main className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:px-6">
          <header>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">Free score calculator</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{copy.h1}</h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy.lead}</p>
            <p className="mt-3 rounded-lg border bg-card p-3 text-sm leading-relaxed">
              Marked on <strong>{clatKeyName(CLAT_SITTING.keyBy)}</strong>.
              {CLAT_SITTING.keyBy === "pyqvault" &&
                " The Consortium's provisional key is due on 9 December; when it comes, this page switches to it."}{" "}
              1 mark for each right answer, 0.25 taken away for each wrong one.
            </p>
          </header>

          <div className="mt-6">
            <ClatCalculator practiceHref={calc.practiceHref} />
          </div>

          <FaqList items={CLAT_QUESTIONS} />
        </main>
        <Footer />
      </>
    );
  }

  if (calc.source === "self-entry") {
    return (
      <>
        <AppHeader />
        <main className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:px-6">
          <header>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">Free score calculator</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">{copy.h1}</h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy.lead}</p>
            <p className="mt-3 rounded-lg border bg-card p-3 text-sm leading-relaxed">
              Marked on <strong>{keyName(HB_SITTING.keyBy)}</strong>.
              {HB_SITTING.keyBy === "pyqvault" && " MSTA has not put out its key yet; when it comes, this page switches to it."}{" "}
              1 mark for each right answer, no marks cut for a wrong one.
            </p>
          </header>

          <div className="mt-6">
            <HomiBhabhaCalculator practiceHref={calc.practiceHref} notesHref="/notes/homi-bhabha-9" />
          </div>

          <FaqList items={HB_QUESTIONS} />
        </main>
        <Footer />
      </>
    );
  }

  // "Key is out" = a key loaded for a sitting in the last 45 days.
  let keyLoaded = false;
  try {
    const cutoff = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    keyLoaded = (await listJeeKeySittings()).some((k) => k.sitting >= cutoff);
  } catch (e) {
    console.error("[score-calculator] key list read failed", e);
  }

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 pb-16 pt-8 sm:px-6">
        <header>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">Free score calculator</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">{copy.h1}</h1>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{copy.lead}</p>
        </header>

        <div className="mt-6">
          <JeeCalculator keyLoaded={keyLoaded} practiceHref={calc.practiceHref} />
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold">How to get your response sheet link</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
            <li>Go to jeemain.nta.nic.in and log in with your application number and password.</li>
            <li>Open the answer key challenge page and choose to view your response sheet (question paper with your responses).</li>
            <li>Copy the address of that page from your browser&rsquo;s address bar and paste it above.</li>
          </ol>
        </section>

        <FaqList items={JEE_QUESTIONS} />

        <p className="mt-10 text-sm text-muted-foreground">
          Preparing for Session 2?{" "}
          <Link href="/exams/jee-mains" className="text-brand-accent underline">
            Every JEE Main past question, chapter by chapter
          </Link>
          .
        </p>
      </main>
      <Footer />
    </>
  );
}

function FaqList({ items }: { items: Faq[] }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">Questions</h2>
      <div className="mt-3 flex flex-col gap-2">
        {items.map((x) => (
          <details key={x.q} className="rounded-lg border bg-card p-4">
            <summary className="cursor-pointer font-medium">{x.q}</summary>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{x.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
