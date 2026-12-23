import { describe, expect, it } from "vitest";
import {
  altLangName,
  altLangOf,
  cancelledLine,
  defaultLangFor,
  effectiveLang,
  hintVersions,
  hasTranslation,
  isLangChecked,
  langLabel,
  switchLangs,
  optionVersions,
  parseLangPref,
  scriptLang,
  solutionVersions,
  stemVersions,
  translationsFromRows,
  type Bilingual,
} from "../src/lib/i18n/bilingual";

const withMr: Bilingual = {
  text: "Who wrote it ?",
  context: "Passage",
  options: [
    { label: "A", text: "One" },
    { label: "B", text: "Two" },
  ],
  translations: {
    mr: { text: "कोणी लिहिले ?", context: "उतारा", options: { A: "एक", B: "दोन" } },
  },
};
const englishOnly: Bilingual = { text: "Only English", context: null, options: [{ label: "A", text: "x" }] };

describe("parseLangPref", () => {
  it("accepts the three stored values and nothing else", () => {
    expect(parseLangPref("en")).toBe("en");
    expect(parseLangPref("mr")).toBe("mr");
    expect(parseLangPref("both")).toBe("both");
    expect(parseLangPref("fr")).toBeNull();
    expect(parseLangPref(null)).toBeNull();
  });
});

describe("effectiveLang", () => {
  it("honours the preference when Marathi exists", () => {
    expect(effectiveLang("mr", withMr)).toBe("mr");
    expect(effectiveLang("both", withMr)).toBe("both");
  });

  it("falls back to English for a question that has no Marathi, whatever the preference", () => {
    expect(effectiveLang("mr", englishOnly)).toBe("en");
    expect(effectiveLang("both", englishOnly)).toBe("en");
  });
});

describe("stemVersions", () => {
  it("English only", () => {
    expect(stemVersions(withMr, "en")).toEqual([{ lang: "en", text: "Who wrote it ?", context: "Passage" }]);
  });

  it("Marathi only", () => {
    expect(stemVersions(withMr, "mr")).toEqual([{ lang: "mr", text: "कोणी लिहिले ?", context: "उतारा" }]);
  });

  it("both, Marathi first — the order the booklet prints", () => {
    expect(stemVersions(withMr, "both").map((v) => v.lang)).toEqual(["mr", "en"]);
  });

  it("never shows an empty Marathi block for an English-only question", () => {
    expect(stemVersions(englishOnly, "mr")).toEqual([{ lang: "en", text: "Only English", context: null }]);
  });
});

describe("optionVersions", () => {
  it("returns the option in each chosen language, Marathi first", () => {
    expect(optionVersions(withMr, withMr.options[1], "both")).toEqual([
      { lang: "mr", text: "दोन" },
      { lang: "en", text: "Two" },
    ]);
  });

  it("prints an option once when both languages read the same (a number, a formula)", () => {
    const same: Bilingual = {
      ...withMr,
      options: [{ label: "A", text: "\\(x^2 = 4x\\)" }],
      translations: { mr: { text: "प्रश्न", context: null, options: { A: "\\(x^2 = 4x\\)" } } },
    };
    expect(optionVersions(same, same.options[0], "both")).toEqual([{ lang: "en", text: "\\(x^2 = 4x\\)" }]);
  });

  it("falls back to English for an option with no Marathi text", () => {
    const partial: Bilingual = { ...withMr, translations: { mr: { text: "x", context: null, options: {} } } };
    expect(optionVersions(partial, partial.options[0], "mr")).toEqual([{ lang: "en", text: "One" }]);
  });
});

describe("translationsFromRows", () => {
  it("assembles the Marathi translation from embedded rows", () => {
    expect(
      translationsFromRows(
        [{ lang: "mr", text: "प्रश्न", context: null }],
        [
          { label: "A", option_translations: [{ lang: "mr", text: "एक" }] },
          { label: "B", option_translations: [] },
        ]
      )
    ).toEqual({ mr: { text: "प्रश्न", context: null, options: { A: "एक" } } });
  });

  it("is undefined for a question with no translation, so English rows carry nothing", () => {
    expect(translationsFromRows([], [{ label: "A", option_translations: [] }])).toBeUndefined();
    expect(translationsFromRows(null, null)).toBeUndefined();
  });
});

describe("translationsFromRows — solution", () => {
  it("carries the Marathi solution when the row has one", () => {
    expect(translationsFromRows([{ lang: "mr", text: "प्रश्न", context: null, solution: "टीप" }], [])).toEqual({
      mr: { text: "प्रश्न", context: null, solution: "टीप", options: {} },
    });
  });
});

describe("hintVersions", () => {
  const q = { ...withMr, hint: "Start here.", translations: { mr: { ...withMr.translations!.mr!, hint: "येथून सुरू करा." } } };

  it("follows the chosen language, Marathi first for both", () => {
    expect(hintVersions(q, "en")).toEqual([{ lang: "en", text: "Start here." }]);
    expect(hintVersions(q, "mr")).toEqual([{ lang: "mr", text: "येथून सुरू करा." }]);
    expect(hintVersions(q, "both")).toEqual([
      { lang: "mr", text: "येथून सुरू करा." },
      { lang: "en", text: "Start here." },
    ]);
  });

  it("falls back to the English hint where the translation has none", () => {
    expect(hintVersions({ ...withMr, hint: "Start here." }, "mr")).toEqual([{ lang: "en", text: "Start here." }]);
  });

  it("is empty when the question has no hint, even if a translation carries one", () => {
    expect(hintVersions({ ...q, hint: null }, "mr")).toEqual([]);
  });
});

describe("translationsFromRows hint", () => {
  it("carries the translation's hint when there is one", () => {
    expect(translationsFromRows([{ lang: "hi", text: "प्रश्न", context: null, hint: "संकेत यहाँ है।" }], [])).toEqual({
      hi: { text: "प्रश्न", context: null, hint: "संकेत यहाँ है।", options: {} },
    });
  });
});

describe("solutionVersions", () => {
  const q = { ...withMr, solution: "Because.", translations: { mr: { ...withMr.translations!.mr!, solution: "कारण." } } };

  it("English only", () => {
    expect(solutionVersions(q, "en")).toEqual([{ lang: "en", text: "Because." }]);
  });

  it("Marathi only", () => {
    expect(solutionVersions(q, "mr")).toEqual([{ lang: "mr", text: "कारण." }]);
  });

  it("both, Marathi first", () => {
    expect(solutionVersions(q, "both")).toEqual([
      { lang: "mr", text: "कारण." },
      { lang: "en", text: "Because." },
    ]);
  });

  it("falls back to the English solution when the Marathi one is missing", () => {
    expect(solutionVersions({ ...withMr, solution: "Because." }, "mr")).toEqual([{ lang: "en", text: "Because." }]);
    expect(solutionVersions({ ...withMr, solution: "Because." }, "both")).toEqual([{ lang: "en", text: "Because." }]);
  });

  it("is empty when there is no solution in any language", () => {
    expect(solutionVersions({ ...withMr, solution: null }, "both")).toEqual([]);
  });

  it("shows a Marathi-only solution even when English has none", () => {
    const mrOnly = { ...withMr, solution: null, translations: { mr: { ...withMr.translations!.mr!, solution: "कारण." } } };
    expect(solutionVersions(mrOnly, "en")).toEqual([{ lang: "mr", text: "कारण." }]);
  });
});

/**
 * MONOLINGUAL MARATHI. The MPSC Mains language papers print their Marathi
 * section in Marathi ONLY — there is no English to be canonical. Such a row
 * stores the Marathi as its canonical text with no translation, and every
 * language choice shows it. What must not happen is tagging it lang="en",
 * which makes a screen reader read Devanagari with an English voice.
 */
describe("monolingual Marathi rows", () => {
  const q = {
    text: "'सर्वांना समज दिली जाईल' या वाक्याचा प्रयोग ओळखा.",
    context: null,
    solution: null,
    options: [
      { label: "A" as const, text: "शक्यकर्मणी" },
      { label: "B" as const, text: "कर्मकर्तरी" },
      { label: "C" as const, text: "पुरुषकर्मणी" },
      { label: "D" as const, text: "भावकर्तरी" },
    ],
  };

  it("detects the script of a canonical text", () => {
    expect(scriptLang(q.text)).toBe("mr");
    expect(scriptLang("Choose the correct expression out of the alternatives :")).toBe("en");
    expect(scriptLang("\(x^2\) = 4")).toBe("en");
  });

  it("shows the Marathi text once, tagged mr, whatever was chosen", () => {
    for (const pref of ["en", "mr", "both"] as const) {
      expect(stemVersions(q, pref)).toEqual([{ lang: "mr", text: q.text, context: null }]);
      expect(optionVersions(q, q.options[1], pref)).toEqual([{ lang: "mr", text: "कर्मकर्तरी" }]);
    }
  });

  it("tags a Marathi-only solution mr", () => {
    expect(solutionVersions({ ...q, solution: "कर्मकर्तरी प्रयोग." }, "en")).toEqual([
      { lang: "mr", text: "कर्मकर्तरी प्रयोग." },
    ]);
  });

  it("leaves an English canonical row tagged en", () => {
    const en = { ...q, text: "Pick the synonym.", options: [{ label: "A" as const, text: "big" }] };
    expect(stemVersions(en, "mr")[0].lang).toBe("en");
  });
});

/**
 * HINDI (SSC CGL, 2026-10-20). SSC prints every non-English question in
 * English and Hindi. Hindi is stored exactly like Marathi (a translation of
 * the canonical English row, lang 'hi'); a question carries at most one
 * second language, and the switch's middle button means "the other print",
 * so a stored preference of "mr" still picks the Hindi on an SSC page and a
 * stored "hi" still picks the Marathi on an MPSC page.
 */
describe("Hindi translations", () => {
  const withHi: Bilingual = {
    text: "A is the wife of B. How is D related to C?",
    context: null,
    options: [
      { label: "A", text: "Granddaughter" },
      { label: "B", text: "Daughter" },
    ],
    translations: {
      hi: { text: "A, B की पत्नी है। D का C से क्या संबंध है?", context: null, options: { A: "पोती", B: "पुत्री" } },
    },
  };

  it("parses a stored hi preference", () => {
    expect(parseLangPref("hi")).toBe("hi");
  });

  it("names the question's second language", () => {
    expect(altLangOf(withHi)).toBe("hi");
    expect(altLangOf(withMr)).toBe("mr");
    expect(altLangOf(englishOnly)).toBeNull();
    expect(hasTranslation(withHi)).toBe(true);
    expect(hasTranslation(englishOnly)).toBe(false);
  });

  it("treats either translated preference as 'the other print'", () => {
    expect(effectiveLang("hi", withHi)).toBe("hi");
    expect(effectiveLang("mr", withHi)).toBe("hi");
    expect(effectiveLang("hi", withMr)).toBe("mr");
    expect(effectiveLang("hi", englishOnly)).toBe("en");
  });

  it("shows the Hindi stem, tagged hi, and puts it first for both", () => {
    expect(stemVersions(withHi, "hi")).toEqual([{ lang: "hi", text: withHi.translations!.hi!.text, context: null }]);
    expect(stemVersions(withHi, "mr")[0].lang).toBe("hi");
    expect(stemVersions(withHi, "both").map((v) => v.lang)).toEqual(["hi", "en"]);
    expect(stemVersions(withHi, "en")).toEqual([{ lang: "en", text: withHi.text, context: null }]);
  });

  it("returns options in Hindi", () => {
    expect(optionVersions(withHi, withHi.options[0], "both")).toEqual([
      { lang: "hi", text: "पोती" },
      { lang: "en", text: "Granddaughter" },
    ]);
  });

  it("falls back to the English solution when there is no Hindi one", () => {
    expect(solutionVersions({ ...withHi, solution: "Because." }, "hi")).toEqual([{ lang: "en", text: "Because." }]);
  });

  it("assembles a Hindi translation from embedded rows", () => {
    expect(
      translationsFromRows(
        [{ lang: "hi", text: "प्रश्न", context: null }],
        [{ label: "A", option_translations: [{ lang: "hi", text: "एक" }] }]
      )
    ).toEqual({ hi: { text: "प्रश्न", context: null, options: { A: "एक" } } });
  });

  it("labels the switch in the exam's own script", () => {
    expect(switchLangs("hi")).toEqual(["en", "hi", "both"]);
    expect(switchLangs("mr")).toEqual(["en", "mr", "both"]);
    expect(langLabel("hi", "hi")).toBe("हिन्दी");
    expect(langLabel("both", "hi")).toBe("Both / दोनों");
    expect(langLabel("both", "mr")).toBe("Both / दोन्ही");
    expect(langLabel("mr", "mr")).toBe("मराठी");
  });

  it("defaults SSC (Hindi) readers to English and MPSC (Marathi) readers to both (owner, 2026-10-20)", () => {
    expect(defaultLangFor("hi")).toBe("en");
    expect(defaultLangFor("mr")).toBe("both");
    expect(defaultLangFor(null)).toBe("both");
  });

  it("lets an exam that names its default win over the language rule (UP Board opens in Hindi, owner 2026-11-17)", () => {
    expect(defaultLangFor("hi", "hi")).toBe("hi");
    expect(defaultLangFor("hi", "both")).toBe("both");
    expect(defaultLangFor("hi", null)).toBe("en");
    expect(defaultLangFor("hi", undefined)).toBe("en");
  });

  it("marks the middle button checked for either translated preference", () => {
    expect(isLangChecked("hi", "mr", "hi")).toBe(true);
    expect(isLangChecked("hi", "hi", "hi")).toBe(true);
    expect(isLangChecked("en", "mr", "hi")).toBe(false);
    expect(isLangChecked("both", "both", "hi")).toBe(true);
  });
});

/**
 * Malayalam (DHSE Kerala Plus Two, 2026-12-07): the same shape as Marathi. The
 * board prints every question in English and Malayalam; English is canonical,
 * Malayalam a translation. Solutions stay English (owner, 2026-12-07).
 */
describe("Malayalam translations", () => {
  const withMl: Bilingual = {
    text: "Name the linkage between two monosaccharide units.",
    context: null,
    options: [
      { label: "A", text: "Peptide" },
      { label: "B", text: "Glycosidic" },
    ],
    translations: {
      ml: { text: "രണ്ട് മോണോസാക്കറൈഡ് യൂണിറ്റുകൾ തമ്മിലുള്ള ബന്ധനം ഏതാണ്?", context: null, options: { A: "പെപ്റ്റൈഡ്", B: "ഗ്ലൈക്കോസിഡിക്" } },
    },
  };

  it("parses a stored ml preference", () => {
    expect(parseLangPref("ml")).toBe("ml");
  });

  it("names the question's second language", () => {
    expect(altLangOf(withMl)).toBe("ml");
    expect(hasTranslation(withMl)).toBe(true);
  });

  it("treats any translated preference as 'the other print'", () => {
    expect(effectiveLang("ml", withMl)).toBe("ml");
    expect(effectiveLang("mr", withMl)).toBe("ml");
    expect(effectiveLang("ml", withMr)).toBe("mr");
    expect(effectiveLang("ml", englishOnly)).toBe("en");
  });

  it("shows the Malayalam stem, tagged ml, first for both", () => {
    expect(stemVersions(withMl, "ml")).toEqual([{ lang: "ml", text: withMl.translations!.ml!.text, context: null }]);
    expect(stemVersions(withMl, "both").map((v) => v.lang)).toEqual(["ml", "en"]);
    expect(optionVersions(withMl, withMl.options[1], "both")).toEqual([
      { lang: "ml", text: "ഗ്ലൈക്കോസിഡിക്" },
      { lang: "en", text: "Glycosidic" },
    ]);
  });

  it("keeps the English solution, since Malayalam rows carry none", () => {
    expect(solutionVersions({ ...withMl, solution: "Glycosidic linkage." }, "ml")).toEqual([
      { lang: "en", text: "Glycosidic linkage." },
    ]);
  });

  it("assembles a Malayalam translation from embedded rows", () => {
    expect(
      translationsFromRows(
        [{ lang: "ml", text: "ചോദ്യം", context: null }],
        [{ label: "A", option_translations: [{ lang: "ml", text: "ഒന്ന്" }] }]
      )
    ).toEqual({ ml: { text: "ചോദ്യം", context: null, options: { A: "ഒന്ന്" } } });
  });

  it("labels the switch in Malayalam script", () => {
    expect(switchLangs("ml")).toEqual(["en", "ml", "both"]);
    expect(langLabel("ml", "ml")).toBe("മലയാളം");
    expect(langLabel("both", "ml")).toBe("Both / രണ്ടും");
    expect(isLangChecked("ml", "hi", "ml")).toBe(true);
  });

  it("opens in both, like the Marathi boards", () => {
    expect(defaultLangFor("ml")).toBe("both");
  });

  it("writes the cancelled notice's second line in Malayalam", () => {
    const line = cancelledLine("ml");
    expect(line?.lang).toBe("ml");
    expect(line?.text).toMatch(/[ഀ-ൿ]/);
  });
});

/**
 * Telugu (APSCHE AP EAPCET, 2026-12-09, migration 0339): the master paper prints
 * every question in English and then Telugu; English is canonical, Telugu a
 * translation, and solutions stay English.
 */
describe("Telugu translations", () => {
  const withTe: Bilingual = {
    text: "Which plant is a gymnosperm?",
    context: null,
    options: [
      { label: "A", text: "Cycas" },
      { label: "B", text: "Marchantia" },
    ],
    translations: {
      te: { text: "కింది వాటిలో వివృత బీజ మొక్క ఏది?", context: null, options: { A: "సైకస్", B: "మార్కాంషియా" } },
    },
  };

  it("parses a stored te preference", () => {
    expect(parseLangPref("te")).toBe("te");
  });

  it("names the question's second language", () => {
    expect(altLangOf(withTe)).toBe("te");
    expect(effectiveLang("hi", withTe)).toBe("te");
  });

  it("shows the Telugu stem first for both, and keeps the English solution", () => {
    expect(stemVersions(withTe, "both").map((v) => v.lang)).toEqual(["te", "en"]);
    expect(optionVersions(withTe, withTe.options[0], "te")).toEqual([{ lang: "te", text: "సైకస్" }]);
    expect(solutionVersions({ ...withTe, solution: "Cycas." }, "te")).toEqual([{ lang: "en", text: "Cycas." }]);
  });

  it("assembles a Telugu translation from embedded rows", () => {
    expect(
      translationsFromRows(
        [{ lang: "te", text: "ప్రశ్న", context: null }],
        [{ label: "A", option_translations: [{ lang: "te", text: "ఒకటి" }] }]
      )
    ).toEqual({ te: { text: "ప్రశ్న", context: null, options: { A: "ఒకటి" } } });
  });

  it("labels the switch in Telugu script and opens in both", () => {
    expect(switchLangs("te")).toEqual(["en", "te", "both"]);
    expect(langLabel("te", "te")).toBe("తెలుగు");
    expect(langLabel("both", "te")).toBe("Both / రెండూ");
    expect(altLangName("te")).toBe("Telugu");
    expect(defaultLangFor("te")).toBe("both");
  });

  it("writes the cancelled notice's second line in Telugu", () => {
    const line = cancelledLine("te");
    expect(line?.lang).toBe("te");
    expect(line?.text).toMatch(/[ఀ-౿]/);
  });
});

describe("cancelledLine", () => {
  it("says the question was cancelled in Marathi for a Marathi print", () => {
    expect(cancelledLine("mr")).toEqual({
      lang: "mr",
      text: "हा प्रश्न आयोगाने अंतिम उत्तरतालिकेत रद्द केला आहे; कोणताही पर्याय बरोबर नाही.",
    });
  });

  it("says it in Hindi for a Hindi print (RAS, SSC)", () => {
    const line = cancelledLine("hi");
    expect(line?.lang).toBe("hi");
    expect(line?.text).toMatch(/रद्द/);
    expect(line?.text).not.toMatch(/आयोगाने/); // not the Marathi sentence
  });

  it("adds no second line to an English-only question (CAPF, UPSC)", () => {
    expect(cancelledLine(null)).toBeNull();
  });
});

/**
 * Bengali (WBJEEB's WBJEE, 2026-12-11, migration 0343): the booklet prints every
 * question in English and then Bengali; English is canonical, Bengali a
 * translation, and solutions stay English.
 */
describe("Bengali translations", () => {
  const withBn: Bilingual = {
    text: "Which of the following is correct?",
    context: null,
    options: [
      { label: "A", text: "One" },
      { label: "B", text: "Two" },
    ],
    translations: {
      bn: { text: "নিচের কোনটি সঠিক?", context: null, options: { A: "এক", B: "দুই" } },
    },
  };

  it("parses a stored bn preference", () => {
    expect(parseLangPref("bn")).toBe("bn");
  });

  it("names the question's second language", () => {
    expect(altLangOf(withBn)).toBe("bn");
    expect(effectiveLang("te", withBn)).toBe("bn");
  });

  it("shows the Bengali stem first for both, and keeps the English solution", () => {
    expect(stemVersions(withBn, "both").map((v) => v.lang)).toEqual(["bn", "en"]);
    expect(optionVersions(withBn, withBn.options[0], "bn")).toEqual([{ lang: "bn", text: "এক" }]);
    expect(solutionVersions({ ...withBn, solution: "One." }, "bn")).toEqual([{ lang: "en", text: "One." }]);
  });

  it("assembles a Bengali translation from embedded rows", () => {
    expect(
      translationsFromRows(
        [{ lang: "bn", text: "প্রশ্ন", context: null }],
        [{ label: "A", option_translations: [{ lang: "bn", text: "এক" }] }]
      )
    ).toEqual({ bn: { text: "প্রশ্ন", context: null, options: { A: "এক" } } });
  });

  it("labels the switch in Bengali script and opens in both", () => {
    expect(switchLangs("bn")).toEqual(["en", "bn", "both"]);
    expect(langLabel("bn", "bn")).toBe("বাংলা");
    expect(langLabel("both", "bn")).toBe("Both / দুটোই");
    expect(altLangName("bn")).toBe("Bengali");
    expect(defaultLangFor("bn")).toBe("both");
  });

  it("writes the cancelled notice's second line in Bengali", () => {
    const line = cancelledLine("bn");
    expect(line?.lang).toBe("bn");
    expect(line?.text).toMatch(/[ঀ-৿]/);
  });
});
