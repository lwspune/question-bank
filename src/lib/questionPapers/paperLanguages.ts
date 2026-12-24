/**
 * A board paper's second URL in its other language (2026-12-06, owner: "first
 * create bilingual pages for existing content").
 *
 * WHY: a paper page renders its second language behind an in-page switch, so
 * Google indexes one language per URL: UP Board's English and MH SSC's
 * Marathi-only reading were invisible to search. Google's way is one URL per
 * language, each naming the other with hreflang. So a fully translated paper
 * keeps its URL exactly as it was and gains `<paper>/<lang>`, which shows only
 * the other language.
 *
 * Which papers: the database decides (board_paper_languages, migration 0326):
 * every question has the translation's text, and its passage and solution
 * where the English has one. A half-translated page would read as broken.
 *
 * Pure. Spec: tests/paper-languages.test.ts.
 */
import { defaultLangFor, type AltLang, type PrintedLang, type QuestionLang } from "@/lib/i18n/bilingual";
import { slugify } from "@/lib/board/query";

/** One fully translated paper group, as board_paper_languages returns it. */
export type PaperLangRow = { examId: string; subjectId: string; groupSlug: string; lang: AltLang };

export type PaperLangPair = {
  /** The language the paper is translated into. */
  translated: AltLang;
  /** What the existing URL shows today (the exam's default rule). */
  originalView: QuestionLang;
  /** The existing URL's hreflang ("both" is tagged English, its titles' language). */
  original: PrintedLang;
  /** The language the new URL shows, alone. */
  alternate: PrintedLang;
};

/**
 * The existing URL keeps the view it has always had (no ranking moves); the new
 * URL shows the language that view does not show alone.
 */
export function paperLangPair(examDefault: QuestionLang | null, translated: AltLang): PaperLangPair {
  const originalView = defaultLangFor(translated, examDefault);
  const alternate: PrintedLang = originalView === translated ? "en" : translated;
  const original: PrintedLang = originalView === "both" ? "en" : (originalView as PrintedLang);
  return { translated, originalView, original, alternate };
}

/** This paper's pair, or null when the database did not list it. */
export function langPairFor(
  rows: readonly PaperLangRow[],
  paper: { examId: string; subjectId: string; groupSlug: string },
  examDefault: QuestionLang | null
): PaperLangPair | null {
  const row = rows.find(
    (r) => r.examId === paper.examId && r.subjectId === paper.subjectId && r.groupSlug === paper.groupSlug
  );
  return row ? paperLangPair(examDefault, row.lang) : null;
}

const SEGMENTS: readonly string[] = ["en", "hi", "mr", "ml"];

export function isLangSegment(s: string): s is PrintedLang {
  return SEGMENTS.includes(s);
}

export function paperLangPath(basePath: string, lang: PrintedLang): string {
  return `${basePath}/${lang}`;
}

/** Both URLs name each other; the existing URL is the default. */
export function hreflangAlternates(basePath: string, pair: PaperLangPair): Record<string, string> {
  return {
    [pair.original]: basePath,
    [pair.alternate]: paperLangPath(basePath, pair.alternate),
    "x-default": basePath,
  };
}

const ALT_NAMES: Record<AltLang, { english: string; own: string }> = {
  hi: { english: "Hindi", own: "हिन्दी" },
  mr: { english: "Marathi", own: "मराठी" },
  ml: { english: "Malayalam", own: "മലയാളം" },
  te: { english: "Telugu", own: "తెలుగు" },
  bn: { english: "Bengali", own: "বাংলা" },
};

/** "Read in English and <language>", in that language, for the way back to the two-print page. */
const BOTH_LINE: Record<AltLang, string> = {
  mr: "इंग्रजी व मराठीत वाचा",
  hi: "अंग्रेज़ी और हिन्दी में पढ़ें",
  ml: "ഇംഗ്ലീഷിലും മലയാളത്തിലും വായിക്കുക",
  te: "ఇంగ్లీషు మరియు తెలుగులో చదవండి",
  bn: "ইংরেজি ও বাংলায় পড়ুন",
};

/**
 * The link between the two URLs, written in the language it leads to, so a
 * reader finds theirs. "both" is the way back to a page that shows two prints.
 */
export function langLinkLabel(target: QuestionLang, alt?: AltLang): string {
  if (target === "en") return "Read this paper in English";
  if (target === "hi") return "यह प्रश्नपत्र हिन्दी में पढ़ें";
  if (target === "mr") return "ही प्रश्नपत्रिका फक्त मराठीत वाचा";
  if (target === "ml") return "ഈ ചോദ്യപേപ്പർ മലയാളത്തിൽ മാത്രം വായിക്കുക";
  const a = alt ?? "mr";
  return `Read in English and ${ALT_NAMES[a].english} / ${BOTH_LINE[a]}`;
}

// Balbharati's own subject names, so the title matches what students type.
const MH_SSC_SUBJECTS_MR: Record<string, string> = {
  Algebra: "गणित भाग 1 (बीजगणित)",
  Geometry: "गणित भाग 2 (भूमिती)",
  "Science and Technology I": "विज्ञान आणि तंत्रज्ञान भाग 1",
  "Science and Technology II": "विज्ञान आणि तंत्रज्ञान भाग 2",
  History: "इतिहास व राज्यशास्त्र",
  Geography: "भूगोल",
};

const MONTHS_MR: Record<string, string> = {
  March: "मार्च",
  April: "एप्रिल",
  June: "जून",
  July: "जुलै",
};

/**
 * The paper's name in the page's language. Only the Marathi names exist so far
 * (MH SSC 10's papers are the only ones with a Marathi page); anything without
 * a name keeps the English one rather than a half-translated title.
 */
export function localizedPaperName(
  lang: PrintedLang,
  p: { examSlug: string; subjectName: string; year: number; sitting: string | null; englishName: string }
): string {
  if (lang === "mr" && p.examSlug === "mh-ssc-10") {
    const subject = MH_SSC_SUBJECTS_MR[p.subjectName];
    const month = p.sitting ? MONTHS_MR[p.sitting] : "";
    if (subject && month !== undefined) {
      return `महाराष्ट्र बोर्ड इयत्ता 10 वी ${subject} प्रश्नपत्रिका ${month ? `${month} ` : ""}${p.year}`;
    }
  }
  return p.englishName;
}

/** The page's fixed words in its language: header lines and the OR between choices. */
export function paperPageCopy(lang: PrintedLang): {
  withAnswers: string;
  maxMarks: string;
  time: (hours: number) => string;
  intro: string;
  or: string;
  /** The search description's closing sentence: every question as printed, with marks and answer. */
  asPrinted: string;
  /** The end-of-paper card (2026-12-24): its heading and links. */
  nextStep: string;
  nextPaper: string;
  /** "Next paper" on the oldest paper, which leads back to the newest. */
  newestPaper: string;
  morePapers: (subject: string) => string;
  allPapers: (count: number, subject: string) => string;
  byChapter: (subject: string) => string;
  /** The row of section links above a set's first question. */
  jumpTo: string;
  /** The desktop side column's list of sections. */
  sectionsLabel: string;
} {
  if (lang === "mr") {
    return {
      withAnswers: "उत्तरांसह",
      maxMarks: "एकूण गुण",
      time: (h) => `वेळ ${h} तास`,
      intro:
        "प्रत्येक प्रश्न आधी स्वतः सोडवा, मग त्याचे आदर्श उत्तर उघडा. जिथे प्रश्नपत्रिकेत पर्याय आहे, तिथे दोन्ही प्रश्न 'किंवा' ने जोडून दाखवले आहेत.",
      or: "किंवा",
      asPrinted: "प्रत्येक प्रश्न छापल्याप्रमाणे, गुण आणि आदर्श उत्तरासह.",
      nextStep: "पुढे काय",
      nextPaper: "पुढची प्रश्नपत्रिका",
      newestPaper: "सर्वात नवी प्रश्नपत्रिका",
      morePapers: (s) => `${s} च्या आणखी प्रश्नपत्रिका`,
      allPapers: (n, s) => (n === 1 ? `${s} प्रश्नपत्रिका` : `${s} च्या सर्व ${n} प्रश्नपत्रिका`),
      byChapter: (s) => `${s} प्रकरणानुसार PYQs`,
      jumpTo: "थेट जा",
      sectionsLabel: "विभाग",
    };
  }
  if (lang === "ml") {
    // DHSE's own words: marks are "score", the choice between two questions "അല്ലെങ്കിൽ".
    return {
      withAnswers: "ഉത്തരങ്ങൾ സഹിതം",
      maxMarks: "ആകെ സ്കോർ",
      time: (h) => `സമയം ${h} മണിക്കൂർ`,
      intro:
        "ഓരോ ചോദ്യവും ആദ്യം സ്വയം ചെയ്തുനോക്കുക, പിന്നെ അതിന്റെ ഉത്തരം തുറക്കുക. ചോദ്യപേപ്പറിൽ ഒന്ന് തിരഞ്ഞെടുക്കാനുള്ളിടത്ത് രണ്ട് ചോദ്യങ്ങളും 'അല്ലെങ്കിൽ' ചേർത്ത് കാണിച്ചിരിക്കുന്നു.",
      or: "അല്ലെങ്കിൽ",
      asPrinted: "ഓരോ ചോദ്യവും അച്ചടിച്ചതുപോലെ, സ്കോറും ഉത്തരവും സഹിതം.",
      nextStep: "അടുത്തത്",
      nextPaper: "അടുത്ത ചോദ്യപേപ്പർ",
      newestPaper: "ഏറ്റവും പുതിയ ചോദ്യപേപ്പർ",
      morePapers: (s) => `കൂടുതൽ ${s} ചോദ്യപേപ്പറുകൾ`,
      allPapers: (n, s) => (n === 1 ? `${s} ചോദ്യപേപ്പർ` : `എല്ലാ ${n} ${s} ചോദ്യപേപ്പറുകളും`),
      byChapter: (s) => `${s} അധ്യായം തിരിച്ചുള്ള PYQs`,
      jumpTo: "നേരിട്ട് പോകുക",
      sectionsLabel: "വിഭാഗങ്ങൾ",
    };
  }
  if (lang === "hi") {
    return {
      withAnswers: "उत्तर सहित",
      maxMarks: "पूर्णांक",
      time: (h) => `समय ${h} घंटे`,
      intro:
        "पहले हर प्रश्न स्वयं हल करें, फिर उसका आदर्श उत्तर खोलें। जहाँ प्रश्नपत्र में विकल्प है, वहाँ दोनों प्रश्न 'अथवा' के साथ दिखाए गए हैं।",
      or: "अथवा",
      asPrinted: "हर प्रश्न जैसा छपा है, अंक और आदर्श उत्तर के साथ।",
      nextStep: "आगे क्या करें",
      nextPaper: "अगला प्रश्नपत्र",
      newestPaper: "सबसे नया प्रश्नपत्र",
      morePapers: (s) => `${s} के और प्रश्नपत्र`,
      allPapers: (n, s) => (n === 1 ? `${s} प्रश्नपत्र` : `${s} के सभी ${n} प्रश्नपत्र`),
      byChapter: (s) => `${s} अध्यायवार PYQs`,
      jumpTo: "सीधे जाएँ",
      sectionsLabel: "खंड",
    };
  }
  return {
    withAnswers: "with answers",
    maxMarks: "Maximum marks",
    time: (h) => `Time ${h} ${h === 1 ? "hour" : "hours"}`,
    intro:
      "Try each question first, then open its model answer. Where the paper offers a choice, both questions are shown with OR between them.",
    or: "OR",
    asPrinted: "Every question of the English-medium print, with its marks and a model answer.",
    nextStep: "Next step",
    nextPaper: "Next paper",
    newestPaper: "Newest paper",
    morePapers: (s) => `More ${s} papers`,
    allPapers: (n, s) => (n === 1 ? `${s} papers` : `All ${n} ${s} papers`),
    byChapter: (s) => `${s} PYQs by chapter`,
    jumpTo: "Jump to",
    sectionsLabel: "Sections",
  };
}

/** Every fully translated paper's second URL, for the sitemap. */
export function paperLangSitemapPaths(
  rows: readonly PaperLangRow[],
  papers: readonly { examId: string; examName: string; subjectId: string; subjectName: string; groupSlug: string }[],
  examSlugOf: (examName: string) => string | null,
  examDefaultOf: (examSlug: string) => QuestionLang | null
): string[] {
  const paths = new Set<string>();
  for (const r of rows) {
    const p = papers.find((x) => x.examId === r.examId && x.subjectId === r.subjectId && x.groupSlug === r.groupSlug);
    if (!p) continue;
    const exam = examSlugOf(p.examName);
    if (!exam) continue;
    const pair = paperLangPair(examDefaultOf(exam), r.lang);
    paths.add(paperLangPath(`/question-papers/${exam}/${slugify(p.subjectName)}/${p.groupSlug}`, pair.alternate));
  }
  return [...paths].sort();
}
