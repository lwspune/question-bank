/**
 * CBSE Class 10 LANGUAGE board papers: English Language and Literature (184,
 * papers 2/s/n), Hindi A (002, 3/s/n) and Hindi B (085, 4/s/n), 2022-2026.
 *
 * Apart from scripts/cbse-12-pyq because a language paper has no per-question
 * mark bands: every task is a sub-question, "any ten of twelve" and whole
 * extract sets are choices, and most answers are prose. It reuses the language
 * record builder (scripts/mh-ssc-10/lib.ts) and the any-N-of-M page engine
 * (src/lib/questionPapers/mhPattern.ts).
 *
 * Source: CBSE's own papers and marking schemes, cbse.gov.in, saved under
 * C:\Vilas\PYQVault\PYQs\CBSE\X\{English,Hindi_A,Hindi_B}\<year>\{qp,ms}.
 */
import { join } from "node:path";
export { ORG_ID, CREATED_BY } from "../mh-hsc-12-pyq/config";

export const EXAM_NAME = "CBSE Class 10";
export const DATA = join(__dirname, "data");
export const questionsPath = (id: string) => join(DATA, `${id}.questions.json`);

export type Lang = "english" | "hindi-a" | "hindi-b";
export type Catalog = { subjectName: string; chapters: Record<string, string[]> };

const LESSON = ["Extract-based Questions", "Short Answer Questions", "Long Answer Questions"];
const lessons = (names: string[]) => Object.fromEntries(names.map((n) => [n, LESSON]));

/** One chapter per lesson, in book order, so a student can open the lesson being studied. */
export const FIRST_FLIGHT = [
  "A Letter to God",
  "Dust of Snow",
  "Fire and Ice",
  "Nelson Mandela: Long Walk to Freedom",
  "A Tiger in the Zoo",
  "Two Stories about Flying",
  "How to Tell Wild Animals",
  "The Ball Poem",
  "From the Diary of Anne Frank",
  "Amanda!",
  "Glimpses of India",
  "The Trees",
  "Mijbil the Otter",
  "Fog",
  "Madam Rides the Bus",
  "The Tale of Custard the Dragon",
  "The Sermon at Benares",
  "For Anne Gregory",
  "The Proposal",
];
export const FOOTPRINTS = [
  "A Triumph of Surgery",
  "The Thief's Story",
  "The Midnight Visitor",
  "A Question of Trust",
  "Footprints without Feet",
  "The Making of a Scientist",
  "The Necklace",
  "Bholi",
  "The Book That Saved the Earth",
];
/** Lessons the 2022 papers still ask and the rationalised book dropped. */
export const ENGLISH_OUTDATED = ["The Hundred Dresses [Outdated]", "Animals [Outdated]", "The Hack Driver [Outdated]"];

const HINDI_LESSON = [
  "पठित अंश पर प्रश्न (Extract-based Questions)",
  "बहुविकल्पी प्रश्न (Multiple Choice Questions)",
  "लघु उत्तरीय प्रश्न (Short Answer Questions)",
  "दीर्घ उत्तरीय प्रश्न (Long Answer Questions)",
];
const hindiLessons = (names: string[]) => Object.fromEntries(names.map((n) => [n, HINDI_LESSON]));
const HINDI_UNSEEN = "अपठित बोध (Unseen Passages)";
const HINDI_GRAMMAR = "व्यावहारिक व्याकरण (Grammar)";
const HINDI_WRITING = "रचनात्मक लेखन (Writing Skills)";

/** Kshitij 2, then Kritika 2, in book order; then what the 2022 papers ask and the rationalised books dropped. */
export const HINDI_A_LESSONS = [
  "सूरदास के पद (Surdas ke Pad)",
  "राम-लक्ष्मण-परशुराम संवाद (Ram Lakshman Parshuram Samvad)",
  "आत्मकथ्य (Aatmkathya)",
  "उत्साह (Utsah)",
  "अट नहीं रही है (At Nahin Rahi Hai)",
  "यह दंतुरित मुसकान (Yah Danturit Muskan)",
  "फसल (Fasal)",
  "संगतकार (Sangatkar)",
  "नेताजी का चश्मा (Netaji ka Chashma)",
  "बालगोबिन भगत (Balgobin Bhagat)",
  "लखनवी अंदाज़ (Lakhnavi Andaz)",
  "एक कहानी यह भी (Ek Kahani Yah Bhi)",
  "नौबतखाने में इबादत (Naubatkhane Mein Ibadat)",
  "संस्कृति (Sanskriti)",
  "माता का अँचल (Mata ka Aanchal)",
  "साना-साना हाथ जोड़ि (Sana Sana Hath Jodi)",
  "मैं क्यों लिखता हूँ? (Main Kyon Likhta Hoon)",
];
export const HINDI_A_OUTDATED = [
  "कन्यादान (Kanyadan) [Outdated]",
  "मानवीय करुणा की दिव्य चमक (Manviya Karuna ki Divya Chamak) [Outdated]",
  "जॉर्ज पंचम की नाक (George Pancham ki Naak) [Outdated]",
];
/** Sparsh 2 (poems, then prose), then Sanchayan 2. */
export const HINDI_B_LESSONS = [
  "साखी (Kabir ki Sakhi)",
  "मीरा के पद (Meera ke Pad)",
  "मनुष्यता (Manushyata)",
  "पर्वत प्रदेश में पावस (Parvat Pradesh Mein Pavas)",
  "तोप (Top)",
  "कर चले हम फ़िदा (Kar Chale Hum Fida)",
  "आत्मत्राण (Aatmtran)",
  "बड़े भाई साहब (Bade Bhai Sahab)",
  "डायरी का एक पन्ना (Diary ka Ek Panna)",
  "तताँरा-वामीरो कथा (Tatanra Vamiro Katha)",
  "तीसरी कसम के शिल्पकार शैलेंद्र (Teesri Kasam ke Shilpkar Shailendra)",
  "अब कहाँ दूसरे के दुख से दुखी होने वाले (Ab Kahan Doosre ke Dukh se Dukhi Hone Wale)",
  "पतझर में टूटी पत्तियाँ: झेन की देन (Jhen ki Den)",
  "कारतूस (Kartoos)",
  "हरिहर काका (Harihar Kaka)",
  "सपनों के-से दिन (Sapnon ke se Din)",
  "टोपी शुक्ला (Topi Shukla)",
];

export const CATALOG: Record<Lang, Catalog> = {
  english: {
    subjectName: "English",
    chapters: {
      "Reading Comprehension": ["Descriptive and Factual Passages", "Case-based Passages with Data"],
      Grammar: [
        "Tenses and Verb Forms",
        "Subject-Verb Agreement",
        "Modals",
        "Reported Speech",
        "Determiners",
        "Prepositions, Pronouns and Connectors",
        "Word Choice and Word Forms",
      ],
      "Writing Skills": ["Formal Letters", "Analytical Paragraphs"],
      ...lessons([...FIRST_FLIGHT, ...FOOTPRINTS, ...ENGLISH_OUTDATED]),
    },
  },
  "hindi-a": {
    subjectName: "Hindi Course A",
    chapters: {
      [HINDI_UNSEEN]: ["अपठित गद्यांश (Unseen Prose)", "अपठित काव्यांश (Unseen Poetry)"],
      [HINDI_GRAMMAR]: ["वाक्य-भेद (Types of Sentences)", "वाच्य (Voice)", "पद-परिचय (Parsing)", "अलंकार (Figures of Speech)"],
      [HINDI_WRITING]: [
        "अनुच्छेद लेखन (Paragraph Writing)",
        "पत्र लेखन (Letter Writing)",
        "स्ववृत्त लेखन (Bio-data Writing)",
        "ई-मेल लेखन (Email Writing)",
        "विज्ञापन लेखन (Advertisement Writing)",
        "संदेश लेखन (Message Writing)",
      ],
      ...hindiLessons([...HINDI_A_LESSONS, ...HINDI_A_OUTDATED]),
    },
  },
  "hindi-b": {
    subjectName: "Hindi Course B",
    chapters: {
      [HINDI_UNSEEN]: ["अपठित गद्यांश (Unseen Prose)", "अपठित काव्यांश (Unseen Poetry)"],
      [HINDI_GRAMMAR]: ["पदबंध (Phrases)", "वाक्य रूपांतरण (Sentence Transformation)", "समास (Compounds)", "मुहावरे (Idioms)"],
      [HINDI_WRITING]: [
        "अनुच्छेद लेखन (Paragraph Writing)",
        "पत्र लेखन (Letter Writing)",
        "सूचना लेखन (Notice Writing)",
        "विज्ञापन लेखन (Advertisement Writing)",
        "लघुकथा लेखन (Short Story Writing)",
        "ई-मेल लेखन (Email Writing)",
      ],
      ...hindiLessons(HINDI_B_LESSONS),
    },
  },
};

const PREFIX: Record<string, Lang> = { "2": "english", "3": "hindi-a", "4": "hindi-b" };
const CBSE_CODE: Record<Lang, string> = { english: "184", "hindi-a": "002", "hindi-b": "085" };

export type PaperId = { id: string; year: number; code: string; lang: Lang; set: number; leader: string; sourceFile: string; note: string };

export function parseId(id: string): PaperId {
  const m = /^(20\d\d)-(\d+)-(\d)-(\d)$/.exec(id);
  const lang = m ? PREFIX[m[2]] : undefined;
  if (!m || !lang) throw new Error(`"${id}" is not a CBSE 10 language paper (<year>-2|3|4-<series>-<set>)`);
  const year = Number(m[1]);
  const code = `${m[2]}/${m[3]}/${m[4]}`;
  const subject = CATALOG[lang].subjectName;
  return {
    id,
    year,
    code,
    lang,
    set: Number(m[4]),
    leader: `${year}-${m[2]}-${m[3]}-1`,
    sourceFile: `CBSE_10_${subject.replace(/ /g, "_")}_${year}_${m[2]}-${m[3]}-${m[4]}.pdf`,
    note: `CBSE ${code} (${CBSE_CODE[lang]})`,
  };
}

/**
 * How a paper prints its choices. `fromRows`: the marks are printed on each
 * part, so each row carries its own.
 */
export type SpecBlock = { ref: string; fromRows?: true; each?: number; attempt?: number; or?: true; orOf?: string };
export type Spec = {
  maxMarks: number;
  minutes: number;
  sections: { key: string; title: string; from: number; to: number }[];
  blocks: SpecBlock[];
};

/** Read off the printed 2022 papers (Term 2): seven questions, 40 marks, two hours. */
const ENGLISH_2022: Spec = {
  maxMarks: 40,
  minutes: 120,
  sections: [
    { key: "A", title: "Section A: Reading", from: 1, to: 2 },
    { key: "B", title: "Section B: Writing and Grammar", from: 3, to: 5 },
    { key: "C", title: "Section C: Literature", from: 6, to: 7 },
  ],
  blocks: [
    { ref: "Q1", each: 1, attempt: 5 },
    { ref: "Q2", each: 1, attempt: 5 },
    { ref: "Q3", each: 5, or: true },
    { ref: "Q4", fromRows: true },
    { ref: "Q5", fromRows: true },
    { ref: "Q6", each: 2, attempt: 6 },
    { ref: "Q7", each: 4, attempt: 2 },
  ],
};

/** 2023-2026: eleven questions, 80 marks, three hours. */
const ENGLISH_80: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: [
    { key: "A", title: "Section A: Reading Skills", from: 1, to: 2 },
    { key: "B", title: "Section B: Grammar and Creative Writing Skills", from: 3, to: 5 },
    { key: "C", title: "Section C: Literature", from: 6, to: 11 },
  ],
  blocks: [
    { ref: "Q1", fromRows: true },
    { ref: "Q2", fromRows: true },
    { ref: "Q3", each: 1, attempt: 10 },
    { ref: "Q4", each: 5, or: true },
    { ref: "Q5", each: 5, or: true },
    { ref: "Q6(a)", fromRows: true },
    { ref: "Q6(b)", fromRows: true, orOf: "Q6(a)" },
    { ref: "Q7(a)", fromRows: true },
    { ref: "Q7(b)", fromRows: true, orOf: "Q7(a)" },
    { ref: "Q8", each: 3, attempt: 4 },
    { ref: "Q9", each: 3, attempt: 2 },
    { ref: "Q10", each: 6, or: true },
    { ref: "Q11", each: 6, or: true },
  ],
};

const each = (from: number, to: number, b: Omit<SpecBlock, "ref">): SpecBlock[] =>
  Array.from({ length: to - from + 1 }, (_, i) => ({ ref: `Q${from + i}`, ...b }));
/** Two half-questions, each with its own अथवा: "6. (i) (क) अथवा (ख) (ii) (क) अथवा (ख)", 2½ each. */
const pair = (n: number): SpecBlock[] => ["i", "ii"].map((r) => ({ ref: `Q${n}(${r})`, each: 2.5, or: true }));

/** Read off 3/1/1 of 2022 (Term 2). */
const HINDI_A_2022: Spec = {
  maxMarks: 40,
  minutes: 120,
  sections: [
    { key: "क", title: "खण्ड क: पाठ्य-पुस्तक एवं पूरक पाठ्य-पुस्तक", from: 1, to: 3 },
    { key: "ख", title: "खण्ड ख: रचनात्मक लेखन", from: 4, to: 7 },
  ],
  blocks: [
    { ref: "Q1", each: 2 },
    { ref: "Q2", each: 2, attempt: 3 },
    { ref: "Q3", each: 3, attempt: 2 },
    { ref: "Q4", each: 5, or: true },
    { ref: "Q5", each: 5, or: true },
    ...pair(6),
    ...pair(7),
  ],
};
/** Read off 4/1/1 of 2022 (Term 2). */
const HINDI_B_2022: Spec = {
  maxMarks: 40,
  minutes: 120,
  sections: [
    { key: "क", title: "खण्ड क: पाठ्य-पुस्तक एवं पूरक पाठ्य-पुस्तक", from: 1, to: 3 },
    { key: "ख", title: "खण्ड ख: लेखन", from: 4, to: 8 },
  ],
  blocks: [
    { ref: "Q1", each: 2, attempt: 2 },
    { ref: "Q2", each: 4, or: true },
    { ref: "Q3", each: 3, attempt: 2 },
    { ref: "Q4", each: 6, or: true },
    { ref: "Q5", each: 5, or: true },
    ...pair(6),
    ...pair(7),
    { ref: "Q8", each: 5, or: true },
  ],
};
/** 2023 and 2024: forty one-mark MCQs, then written answers. */
const OBJECTIVE_HALF: SpecBlock[] = [
  ...each(1, 2, { each: 1 }),
  ...each(3, 6, { each: 1, attempt: 4 }),
  ...each(7, 10, { each: 1 }),
];
const HALVES = (last: number) => [
  { key: "अ", title: "खण्ड अ: बहुविकल्पी/वस्तुपरक प्रश्न", from: 1, to: 10 },
  { key: "ब", title: "खण्ड ब: वर्णनात्मक प्रश्न", from: 11, to: last },
];
const HINDI_A_2024: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: HALVES(17),
  blocks: [
    ...OBJECTIVE_HALF,
    ...each(11, 12, { each: 2, attempt: 3 }),
    { ref: "Q13", each: 4, attempt: 2 },
    { ref: "Q14", each: 6, or: true },
    ...each(15, 16, { each: 5, or: true }),
    { ref: "Q17", each: 4, or: true },
  ],
};
/** 2023's Q2 prints two poems and asks one: "पद्यांश एक" or "पद्यांश दो". */
const HINDI_A_2023: Spec = {
  ...HINDI_A_2024,
  blocks: HINDI_A_2024.blocks.flatMap((b) =>
    b.ref === "Q2" ? [{ ref: "Q2(एक)", each: 1 }, { ref: "Q2(दो)", each: 1, orOf: "Q2(एक)" }] : [b]
  ),
};
const HINDI_B_2023: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: HALVES(18),
  blocks: [
    ...OBJECTIVE_HALF,
    ...each(11, 13, { each: 3, attempt: 2 }),
    ...each(14, 15, { each: 5, or: true }),
    { ref: "Q16", each: 4, or: true },
    { ref: "Q17", each: 3, or: true },
    { ref: "Q18", each: 5, or: true },
  ],
};
/** 2025 and 2026: four sections, passages with marks printed on each part. */
const FOUR = (title: string, last: number) => [
  { key: "क", title: "खण्ड क: अपठित बोध", from: 1, to: 2 },
  { key: "ख", title: "खण्ड ख: व्यावहारिक व्याकरण", from: 3, to: 6 },
  { key: "ग", title: `खण्ड ग: ${title}`, from: 7, to: 11 },
  { key: "घ", title: "खण्ड घ: रचनात्मक लेखन", from: 12, to: last },
];
const HINDI_A_2025: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: FOUR("पाठ्य-पुस्तक एवं पूरक पाठ्य-पुस्तक", 15),
  blocks: [
    ...each(1, 2, { fromRows: true }),
    ...each(3, 6, { each: 1, attempt: 4 }),
    { ref: "Q7", each: 1 },
    { ref: "Q8", each: 2, attempt: 3 },
    { ref: "Q9", each: 1 },
    { ref: "Q10", each: 2, attempt: 3 },
    { ref: "Q11", each: 4, attempt: 2 },
    { ref: "Q12", each: 6, or: true },
    ...each(13, 14, { each: 5, or: true }),
    { ref: "Q15", each: 4, or: true },
  ],
};
const HINDI_B_2025: Spec = {
  maxMarks: 80,
  minutes: 180,
  sections: FOUR("पाठ्य-पुस्तक एवं पूरक पाठ्य-पुस्तक", 16),
  blocks: [
    ...HINDI_A_2025.blocks.slice(0, 10),
    { ref: "Q11", each: 3, attempt: 2 },
    ...each(12, 13, { each: 5, or: true }),
    { ref: "Q14", each: 4, or: true },
    { ref: "Q15", each: 3, or: true },
    { ref: "Q16", each: 5, or: true },
  ],
};

const SPECS: Partial<Record<Lang, Record<number, Spec>>> = {
  english: { 2022: ENGLISH_2022, 2023: ENGLISH_80, 2024: ENGLISH_80, 2025: ENGLISH_80, 2026: ENGLISH_80 },
  "hindi-a": { 2022: HINDI_A_2022, 2023: HINDI_A_2023, 2024: HINDI_A_2024, 2025: HINDI_A_2025, 2026: HINDI_A_2025 },
  "hindi-b": { 2022: HINDI_B_2022, 2023: HINDI_B_2023, 2024: HINDI_B_2023, 2025: HINDI_B_2025, 2026: HINDI_B_2025 },
};

export function specFor(lang: Lang, year: number): Spec {
  const s = SPECS[lang]?.[year];
  if (!s) throw new Error(`${lang} ${year}: the paper's pattern was not read off its print yet`);
  return s;
}
