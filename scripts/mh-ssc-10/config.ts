// Config for the MAHARASHTRA STATE BOARD Class-10 (SSC) BOARD-PYQ ingestion.
//
// UNLIKE every prior State Board pipeline (mh-hsc-12 / mh-sb-9 / cbse-12, which
// ingest TEXTBOOK exercises → question_kind='practice', practiceOnly), Class 10
// IS a board year, so the source is REAL past-year BOARD QUESTION PAPERS →
// question_kind='pyq', NOT practiceOnly. New exam mh-ssc-10 (seeded 2026-07-17).
//
// Source: scanned board QP PDFs under SOURCE_ROOT — pure RASTER scans (1 full-page
// image/page, ZERO text layer), so extraction is VISION-ONLY (like scripts/neet +
// scripts/cds), NOT the text+vision hybrid of the Class-9/12 textbook pipelines.
// The papers carry NO answer key (board QPs never do), so MCQ keys are DERIVED and
// subjective model answers are AUTHORED, every one REVIEW-flagged in the data JSON
// (the CDS-English precedent: derive → confidence-flag → publish → human spot-check).
//
// Paper shape (English medium, "Revised Course", Max 40, 2 hours):
//   Q1(A) — MCQ block (Maths 4 / Science 5) → deriveable keys → question_format='mcq'
//   Q1(B) onward — subjective (short + long answer) → question_format='subjective'
//   "Complete the activity" fill-in-the-blank worked solutions → fill the blanks
//   Internal choice ("attempt any two of four") → ingest ALL sub-questions
//     independently (the choice is a paper-delivery concern, not a bank concern).
// Figures (Geometry-heavy: triangles/circles; Science: apparatus/electron-dot) are
// vector line-art → crop-and-attach via the shared snapCrop + verify gate.
//
// A paper spans MANY chapters, so — unlike the chapter-centric textbook configs —
// each transcribed question carries its OWN chapter + subtopic (validated against
// the subject CATALOG below); commitStaged auto-creates chapters/subtopics per row.
import { join } from "node:path";

// LWS Pune org + admin (same identities as the practice / stateboard / ncert pipelines).
export { ORG_ID, CREATED_BY } from "../practice/config";
// Maharashtra State Board Class 10 exam (seeded 2026-07-17); 4 subjects seeded alongside:
// Algebra · Geometry · Science and Technology I · Science and Technology II.
export const EXAM_ID = "a41ef5c6-fa20-4bc1-be8b-ba4263d5afd2";

export const SOURCE_ROOT =
  "C:\\Vilas\\LWS_Pune\\NDA_Subjects_Content\\Subjects\\State-Board\\02. 10th\\PYQPs";
export const OUT = join(__dirname, "out"); // gitignored: rendered PNGs
export const DATA = join(__dirname, "data"); // committed: transcription (source of truth)

const src = (name: string) => join(SOURCE_ROOT, name);

// ── Subject → canonical chapter → subtopic CATALOG ───────────────────────────
// The classification target. `chapter` is HARD-validated per question (prevents
// catch-all drift — the CDS/NEET lesson). Subtopics are the canonical list the
// transcription agents pick from; an off-catalog subtopic is a SOFT flag (still
// committed + auto-created), since board PYQs blend topics more than a textbook
// exercise does — a later Phase-D pass canonicalises stragglers.
export type SubjectCatalog = { subjectName: string; chapters: Record<string, string[]> };

// ── Sanskrit subtopics (task kinds), shared by both Sanskrit catalogs ──────────
// Every lesson chapter carries the same list; a subtopic is created only when a
// question uses it, so the prose lessons never grow an empty अन्वयः.
const SAN_LESSON = [
  "अवबोधनम् (Comprehension)",
  "शब्दज्ञानम् (Word Study)",
  "पृथक्करणम् (Charts and Sequencing)",
  "सरलार्थः (Simple Meaning)",
  "माध्यमभाषया उत्तरम् (Answer in the Medium Language)",
  "पद्यपूर्तिः (Write the Verse)",
  "अन्वयः (Prose Order)",
];
const SAN_EASY = ["चित्रं दृष्ट्वा नामानि (Name the Pictures)", "सङ्ख्याः (Numbers)", "समयः (Telling the Time)"];
const SAN_FORMS = [
  "नामतालिका (Noun Forms Table)",
  "सर्वनामतालिका (Pronoun Forms Table)",
  "नाम-सर्वनाम-पृथक्करणम् (Sorting Nouns and Pronouns)",
  "प्रातिपदिकम् (Find the Stem)",
  "कारकपरिचयः (Identify the Case Role)",
];
const SAN_VERBS = [
  "क्रियापदतालिका (Verb Forms Table)",
  "लकारपरिवर्तनम् (Change of Tense)",
  "वाच्यपरिवर्तनम् (Change of Voice)",
  "वाक्यपरिवर्तनम् (Sentence Transformation)",
  "योग्यः पर्यायः (Choose the Right Form)",
  "लकारनिर्देशः (Name the Tense)",
];
const SAN_COMPOUNDS = ["समासतालिका (Compounds Table)"];
const SAN_PARTICIPLES = [
  "धातुसाधित-विशेषण-तालिका (Participles Table)",
  "त्वान्त-ल्यबन्त-अव्ययानि (Gerunds)",
  "क्रियापद-धातुसाधित-पृथक्करणम् (Sorting Verbs and Participles)",
];
const SAN_CAUSATIVE = ["णिजन्तरूपाणि (Causative Forms)"];
const SAN_NUMBERS = ["सङ्ख्याविशेषणानि (Number Adjectives)"];
const SAN_VOCAB = ["समानार्थक-विरुद्धार्थकशब्दाः (Synonyms and Antonyms)"];
const SAN_WRITING = [
  "वाक्यनिर्माणम् (Sentence Making)",
  "संस्कृतानुवादः (Translation into Sanskrit)",
  "निबन्धलेखनम् (Essay Writing)",
  "चित्रवर्णनम् (Picture Description)",
  "संवादलेखनम् (Dialogue Writing)",
];
const SAN_UNSEEN = ["अपठितः गद्यांशः (Unseen Prose)", "अपठितः पद्यांशः (Unseen Verse)"];

function sanskritCatalog(subjectName: string, chapters: Array<[string, string[]]>): SubjectCatalog {
  return { subjectName, chapters: Object.fromEntries(chapters) };
}

// ── Hindi subtopics (task kinds), shared by both Hindi catalogs ────────────────
// Names follow the HSC Hindi paper (scripts/mh-hsc-12-lang) where the task is
// the same. Every lesson chapter carries the same list; a subtopic is created
// only when a question uses it.
const HIN_LESSON = [
  "आकलन (Comprehension)",
  "शब्द संपदा (Vocabulary)",
  "अभिव्यक्ति (Personal Expression)",
  "सरल अर्थ (Simple Meaning)",
  "पद्य विश्लेषण (Poem Analysis)",
];
const HIN_GRAMMAR = [
  "शब्द भेद (Parts of Speech)",
  "अव्यय (Indeclinables)",
  "संधि (Sandhi)",
  "सहायक क्रिया (Auxiliary Verbs)",
  "प्रेरणार्थक क्रिया (Causative Verbs)",
  "मुहावरे (Idioms)",
  "कारक (Case)",
  "विरामचिह्न (Punctuation)",
  "काल (Tenses)",
  "वाक्य भेद (Sentence Types)",
  "वाक्य शुद्धि (Correcting Sentences)",
  "मानक वर्तनी (Standard Spelling)",
];
const HIN_WRITING = [
  "पत्रलेखन (Letter Writing)",
  "गद्य आकलन (Framing Questions)",
  "वृत्तांत लेखन (Report Writing)",
  "कहानी लेखन (Story Writing)",
  "विज्ञापन लेखन (Advertisement Writing)",
  "निबंध लेखन (Essay Writing)",
];
const HIN_UNSEEN = ["आकलन (Comprehension)", "शब्द संपदा (Vocabulary)", "अभिव्यक्ति (Personal Expression)"];

function hindiCatalog(subjectName: string, lessons: string[], unseen: boolean): SubjectCatalog {
  const chapters: Array<[string, string[]]> = [
    ...lessons.map((l): [string, string[]] => [l, HIN_LESSON]),
    ["भाषा अध्ययन (Grammar)", HIN_GRAMMAR],
    ["रचना विभाग (Writing)", HIN_WRITING],
    ...(unseen ? [["अपठित गद्यांश (Unseen Passage)", HIN_UNSEEN] as [string, string[]]] : []),
  ];
  return { subjectName, chapters: Object.fromEntries(chapters) };
}

export const CATALOG: Record<string, SubjectCatalog> = {
  Algebra: {
    subjectName: "Algebra",
    chapters: {
      "Linear Equations in Two Variables": [
        "Methods of Solving Linear Equations",
        "Determinant Method (Cramer's Rule)",
        "Equations Reducible to Linear Form",
        "Graph of Linear Equations",
        "Word Problems and Applications",
      ],
      "Quadratic Equations": [
        "Roots of a Quadratic Equation",
        "Solving by Factorisation",
        "Solving by Formula and Completing the Square",
        "Nature of Roots (Discriminant)",
        "Relation between Roots and Coefficients",
        "Word Problems and Applications",
      ],
      "Arithmetic Progression": [
        "nth Term of an A.P.",
        "Sum of n Terms of an A.P.",
        "Word Problems and Applications",
      ],
      "Financial Planning": [
        "Goods and Services Tax (GST)",
        "Shares — Face Value, Market Value, Brokerage",
        "Mutual Funds and SIP",
      ],
      Probability: [
        "Sample Space and Events",
        "Probability of an Event",
      ],
      Statistics: [
        "Mean, Median and Mode of Grouped Data",
        "Pictorial Representation of Statistical Data",
      ],
      // Class-9 prerequisite topics that the OLD-pattern (pre-2020) Class-10
      // Algebra board paper drew on for quick 1-mark Q1 items (surfaced by the
      // 2019 paper). Kept as honest distinct chapters; a later Phase-D pass can
      // merge/canonicalise if preferred.
      Polynomials: [
        "Coefficient Form of a Polynomial",
        "Value of a Polynomial",
        "Operations on Polynomials",
      ],
      Surds: [
        "Multiplication of Surds",
        "Operations on Surds",
        "Rationalisation of Surds",
      ],
      Sets: [
        "Union and Intersection of Sets",
        "Types of Sets and Subsets",
      ],
      "Ratio and Proportion": [
        "Reduced Form of a Ratio",
        "Properties of Proportion",
      ],
    },
  },
  Geometry: {
    subjectName: "Geometry",
    chapters: {
      Similarity: [
        "Ratio of Areas of Two Triangles",
        "Basic Proportionality Theorem",
        "Tests of Similarity of Triangles",
        "Theorem of Areas of Similar Triangles",
      ],
      "Pythagoras Theorem": [
        "Pythagorean Triplet",
        "Property of 30-60-90 and 45-45-90 Triangles",
        "Similarity and Right Angled Triangles",
        "Theorem of Geometric Mean",
        "Pythagoras Theorem and its Converse",
        "Application of Pythagoras Theorem",
        "Apollonius Theorem",
      ],
      Circle: [
        "Tangent and Secant to a Circle",
        "Tangent Segment Theorem",
        "Inscribed Angle and Intercepted Arc",
        "Cyclic Quadrilateral",
        "Theorems on Chords and Tangents",
      ],
      "Geometric Constructions": [
        "Division of a Line Segment",
        "Construction of a Similar Triangle",
        "Construction of a Tangent to a Circle",
      ],
      "Co-ordinate Geometry": [
        "Distance Formula",
        "Section Formula",
        "Slope of a Line",
      ],
      Trigonometry: [
        "Trigonometric Ratios and Identities",
        "Heights and Distances",
      ],
      Mensuration: [
        "Surface Area and Volume of Solids",
        "Combination of Solids and Frustum",
        "Area of Sector and Segment of a Circle",
      ],
    },
  },
  "Science and Technology I": {
    subjectName: "Science and Technology I",
    chapters: {
      Gravitation: [
        "Kepler's Laws and Circular Motion",
        "Newton's Universal Law of Gravitation",
        "Acceleration due to Gravity, Mass and Weight",
        "Free Fall",
        "Escape Velocity",
      ],
      "Periodic Classification of Elements": [
        "Early Classification and Mendeleev's Periodic Table",
        "Modern Periodic Table",
        "Electronic Configuration, Position and Valency",
        "Periodic Trends",
      ],
      "Chemical Reactions and Equations": [
        "Chemical Changes and Balancing Equations",
        "Types of Chemical Reactions",
        "Rate of Chemical Reaction",
        "Oxidation, Reduction and Corrosion",
      ],
      "Effects of Electric Current": [
        "Energy Transfer and Electric Power",
        "Heating Effect of Electric Current",
        "Domestic Electric Circuits and Safety",
        "Magnetic Effect of Current and Electric Motor",
        "Electromagnetic Induction and Generator",
      ],
      Heat: [
        "Heat, Change of State and Latent Heat",
        "Anomalous Behaviour of Water",
        "Dew Point and Humidity",
        "Specific Heat Capacity",
        "Principle of Heat Exchange",
      ],
      "Refraction of Light": [
        "Refraction, Its Laws and Refractive Index",
        "Dispersion of Light",
        "Atmospheric Refraction and Total Internal Reflection",
      ],
      Lenses: [
        "Lenses and Image Formation",
        "Lens Formula, Magnification and Power",
        "Human Eye and Defects of Vision",
        "Uses of Lenses",
      ],
      Metallurgy: [
        "Properties of Metals and Non-metals",
        "Reactivity Series and Ionic Compounds",
        "Basic Terms and Concentration of Ores",
        "Extraction of Metals",
        "Corrosion and Its Prevention",
      ],
      "Carbon Compounds": [
        "Bonds in Carbon Compounds",
        "Saturated and Unsaturated Hydrocarbons",
        "Functional Groups and Homologous Series",
        "Nomenclature and Isomerism",
        "Chemical Properties and Polymers",
      ],
      "Space Missions": [
        "Artificial Satellites and Their Orbits",
        "Satellite Launch Vehicles",
        "Space Missions and Space Debris",
      ],
      // OLD-syllabus (pre-2020) Science I chapters surfaced by the 2016/2018
      // board papers — kept as honest distinct chapters (a later Phase-D pass can
      // merge/canonicalise if preferred).
      "Reflection of Light": [
        "Spherical Mirrors and Terminology",
        "Image Formation by Mirrors",
        "Mirror Formula and Magnification",
      ],
      "Current Electricity": [
        "Ohm's Law and Resistance",
        "Resistivity",
        "Series and Parallel Combination of Resistors",
        "Electric Power and Energy",
      ],
      "Acids, Bases and Salts": [
        "Acids, Bases and Indicators",
        "pH Scale",
        "Salts and Their Uses",
      ],
      "Environmental Pollution": [
        "Types and Sources of Pollution",
        "Effects and Control of Pollution",
        "Biodegradable and Non-biodegradable Waste",
      ],
    },
  },
  "Science and Technology II": {
    subjectName: "Science and Technology II",
    chapters: {
      "Heredity and Evolution": [
        "Heredity and Variation",
        "Mendel's Laws of Inheritance",
        "Evolution and its Theories",
        "Speciation and Evidences of Evolution",
      ],
      "Life Processes in Living Organisms Part 1": [
        "Cell Division — Mitosis and Meiosis",
        "Nutrition in Living Organisms",
        "Cellular Respiration",
      ],
      "Life Processes in Living Organisms Part 2": [
        "Types of Reproduction",
        "Human Reproductive System",
        "Reproductive Health",
      ],
      "Environmental Management": [
        "Ecosystem and Ecological Balance",
        "Biodiversity and Conservation",
        "Environmental Conservation",
      ],
      "Towards Green Energy": [
        "Energy Sources",
        "Renewable and Non-Renewable Energy",
        "Green Energy Technologies",
      ],
      "Animal Classification": [
        "Basis of Classification",
        "Non-Chordates",
        "Chordates",
      ],
      "Introduction to Microbiology": [
        "Types of Microorganisms",
        "Useful Microorganisms",
        "Industrial and Applied Microbiology",
      ],
      "Cell Biology and Biotechnology": [
        "Cell Structure and Organelles",
        "Biotechnology and its Applications",
        "Genetic Engineering",
      ],
      "Social Health": [
        "Health and Disease",
        "Social Health and Issues",
        "Addiction and Stress Management",
      ],
      "Disaster Management": [
        "Types of Disasters",
        "Disaster Management and Mitigation",
        "First Aid",
      ],
      // OLD-syllabus (pre-2020) Science II chapters surfaced by the 2018 board
      // paper. Before the 2020 course revision, Paper II was NOT Biology-only —
      // it carried a Chemistry half (carbon compounds, metallurgy, reaction
      // types) plus the Biology "Control and Co-ordination" chapter that the
      // revised course dropped. Named to match the Science I catalog where the
      // topic is the same chapter; kept as honest distinct chapters (a later
      // Phase-D pass can merge/canonicalise if preferred).
      "Chemical Reactions and Equations": [
        "Balancing Chemical Equations",
        "Types of Chemical Reactions",
        "Oxidation, Reduction and Corrosion",
      ],
      Metallurgy: [
        "Properties of Metals and Non-Metals",
        "Reactivity Series and Ionic Compounds",
        "Extraction of Metals",
        "Corrosion and Alloys",
      ],
      "Carbon Compounds": [
        "Covalent Bonding in Carbon",
        "Hydrocarbons and Functional Groups",
        "Nomenclature and Isomerism",
        "Important Organic Compounds",
      ],
      "Control and Co-ordination": [
        "Nervous System and Neurons",
        "Human Brain and Reflex Action",
        "Endocrine System and Hormones",
        "Plant Hormones and Tropisms",
      ],
    },
  },

  // ── Social Sciences ────────────────────────────────────────────────────────
  // Chapters lifted VERBATIM from the split Balbharati Std-10 textbooks on disk
  // (…/10th_Chapters/Geography and …/History_and_Political_Science/{History,
  // Political_Science}), so the hard-validated chapter axis matches the book the
  // students actually read. REVISED COURSE ONLY — the pre-2020 papers are out of
  // scope, so there is deliberately no old-syllabus chapter block here (and no
  // Economics subject: Economics only ever appeared in the 2016-2018 Paper II).
  //
  // The whole Geography course is COMPARATIVE India-vs-Brazil; a single question
  // routinely spans both countries, so country is NOT a taxonomy axis — chapters
  // are thematic and a comparison question files under its theme.
  Geography: {
    subjectName: "Geography",
    chapters: {
      "Field Visit": [
        "Purpose and Planning of a Field Visit",
        "Observation and Recording",
        "Questionnaire and Report Writing",
      ],
      "Location and Extent": [
        "Latitudinal and Longitudinal Extent",
        "Neighbouring Countries and Boundaries",
        "Area, Shape and Standard Time",
      ],
      "Physiography and Drainage": [
        "Physiographic Divisions",
        "Mountains, Plateaus and Plains",
        "Coastal Plains and Islands",
        "River Systems and Drainage Basins",
      ],
      Climate: [
        "Factors Affecting Climate",
        "Temperature and Rainfall Distribution",
        "Winds and Monsoon",
        "Climatic Regions",
      ],
      "Natural Vegetation and Wildlife": [
        "Types of Natural Vegetation",
        "Distribution of Forests",
        "Wildlife and Biodiversity",
        "Conservation of Vegetation and Wildlife",
      ],
      Population: [
        "Distribution and Density of Population",
        "Population Growth and Composition",
        "Sex Ratio, Literacy and Life Expectancy",
        "Migration and Urbanisation",
      ],
      "Human Settlements": [
        "Rural and Urban Settlements",
        "Settlement Patterns",
        "Factors Affecting Settlement",
      ],
      "Economy and Occupations": [
        "Primary, Secondary and Tertiary Activities",
        "Agriculture and Allied Occupations",
        "Minerals, Industries and Manufacturing",
        "Types of Economy and National Income",
      ],
      "Tourism, Transport and Communication": [
        "Types of Tourism",
        "Land, Water and Air Transport",
        "Communication and Media",
        "Tourism and the Economy",
      ],
    },
  },

  // Social Sciences PAPER I carries TWO disciplines — the printed note says
  // "Question Nos. 1 to 5 are based on History and Question Nos. 6 to 9 are
  // based on Political Science" (verified on both the 2017 and 2026 papers). So
  // hist-<year> is registered with `subjects: [History, Political Science]` and
  // every transcribed question carries its own `subject`.
  History: {
    subjectName: "History",
    chapters: {
      "Historiography: Development in the West": [
        "Tradition of Historiography",
        "Modern Historiography",
        "Development of Scientific Perspective in Europe and Historiography",
        "Notable Scholars",
      ],
      "Historiography: Indian Tradition": [
        "Tradition of Indian Historiography",
        "Tradition of Indian Historiography",
        "Indian Historiography: Various Ideological Frameworks",
      ],
      "Applied History": [
        "What is Applied History",
        "Applied History and Research in Various Fields",
        "Applied History and Our Present",
        "Management of Cultural and Natural Heritage",
      ],
      "History of Indian Arts": [
        "What is Art",
        "Indian Traditions of Visual Arts",
        "Indian Traditions of Performing Arts",
        "Art, Applied Art and Professional Opportunities",
      ],
      "Mass Media and History": [
        "Introduction to Mass Media",
        "History of Mass Media",
        "Newspapers, Radio and Television",
        "Critical Understanding of Mass Media",
      ],
      "Entertainment and History": [
        "Why do we need Entertainment",
        "Folk Theatre and Puppetry",
        "Marathi Theatre",
        "Indian Film Industry",
        "Entertainment and Professional Opportunities",
      ],
      "Sports and History": [
        "Importance and Types of Sports",
        "Globalisation of Sports",
        "Game Materials and Toys",
        "Literature and Movies on Sports",
        "Sports and Professional Opportunities",
      ],
      "Tourism and History": [
        "Tourism in the Past",
        "Types of Tourism",
        "Development of Tourism",
        "Conservation and Preservation of Historical Places",
      ],
      "Heritage Management": [
        "Sources of History, their Conservation and Preservation",
        "Museums",
        "Libraries and Archives",
        "Heritage Management and Professional Opportunities",
      ],
    },
  },
  "Political Science": {
    subjectName: "Political Science",
    chapters: {
      "Working of the Constitution": [
        "Democracy and Political Maturity",
        "Right to Vote",
        "Social Justice and Equality",
        "Role of Judiciary",
      ],
      "The Electoral Process": [
        "Election Commission",
        "Representation and Constituencies",
        "Conduct of Elections",
        "Electoral Reforms",
      ],
      "Political Parties": [
        "Characteristics and Functions of Political Parties",
        "National and Regional Parties",
        "Party Systems",
        "Ruling Party and Opposition",
      ],
      "Social and Political Movements": [
        "Why Movements Arise",
        "Types of Movements",
        "Movements and Democracy",
      ],
      "Challenges faced by Indian Democracy": [
        "Challenges before Democracy at the Global Level",
        "Casteism, Communalism and Regionalism",
        "Corruption and Criminalisation of Politics",
        "Deepening of Democracy",
      ],
    },
  },
  // ── The MARATHI LANGUAGE paper (first language, code 01, book कुमारभारती) ──
  // A subject of its own, printed in Marathi only, so its rows are Marathi (the
  // MPSC Mains precedent), never a translation hung off an English row.
  // Chapters = the paper's five printed sections (students practise it by kind
  // of task, not by lesson); subtopics = the task types the sections print.
  // Names lead with Marathi and carry English in brackets: a Devanagari-only
  // name slugifies to "" and would break the /board and /questions URLs.
  "Marathi (First Language)": {
    subjectName: "Marathi (First Language)",
    chapters: {
      "गद्य (Prose)": [
        "आकलन कृती (Comprehension Activities)",
        "स्वमत (Personal Opinion)",
        "अपठित गद्य (Unseen Passage)",
      ],
      "पद्य (Poetry)": [
        "आकलन कृती (Comprehension Activities)",
        "सरळ अर्थ (Simple Meaning)",
        "काव्यसौंदर्य (Poetic Beauty)",
        "कवितेवर आधारित कृती (Poem Analysis)",
        "रसग्रहण (Poem Appreciation)",
      ],
      "स्थूलवाचन (Supplementary Reading)": [
        "स्थूलवाचन कृती (Supplementary Reading Questions)",
      ],
      "भाषाभ्यास (Language Study)": [
        "समास (Compound Words)",
        "शब्दसिद्धी (Word Formation)",
        "वाक्प्रचार (Idioms)",
        "प्रयोग (Voice)",
        "अलंकार (Figures of Speech)",
        "वृत्त (Metre)",
        "सामान्यरूप (Oblique Form)",
        "वाक्यप्रकार (Sentence Types)",
        "वाक्यरूपांतर (Sentence Transformation)",
        "शब्दसंपत्ती (Vocabulary)",
        "लेखननियम (Spelling Rules)",
        "विरामचिन्हे (Punctuation)",
        "पारिभाषिक शब्द (Technical Terms)",
      ],
      "उपयोजित लेखन (Applied Writing)": [
        "पत्रलेखन (Letter Writing)",
        "सारांशलेखन (Summary Writing)",
        "जाहिरातलेखन (Advertisement Writing)",
        "बातमीलेखन (News Writing)",
        "कथालेखन (Story Writing)",
        "प्रसंगलेखन (Event Writing)",
        "आत्मकथन (Autobiography)",
        "वैचारिक लेखन (Opinion Essay)",
      ],
    },
  },
  // ── The ENGLISH LANGUAGE paper (first language, code 03, book English
  // Kumarbharati), sat by English-medium students. A subject of its own, like
  // the Marathi first-language paper: chapters = its six printed sections,
  // subtopics = the kinds of task they print. The second-language English paper
  // (code 17) is a different paper and is not this subject.
  "English (First Language)": {
    subjectName: "English (First Language)",
    chapters: {
      "Language Study": [
        "Verbs and Verb Forms",
        "Tenses",
        "Voice and Speech",
        "Sentence Types and Transformation",
        "Clauses and Phrases",
        "Word Building and Vocabulary",
        "Punctuation",
      ],
      "Textual Passages": [
        "Comprehension Activities",
        "Vocabulary",
        "Grammar in Context",
        "Personal Response",
      ],
      Poetry: [
        "Comprehension Activities",
        "Poetic Devices",
        "Poem Appreciation",
      ],
      "Non-textual Passage": [
        "Comprehension Activities",
        "Vocabulary",
        "Grammar in Context",
        "Personal Response",
        "Summary Writing",
      ],
      "Writing Skills": [
        "Letter Writing",
        "Information Transfer",
        "Speech Writing",
        "Views and Counter-views",
      ],
      "Creative Writing": [
        "Expansion of Ideas",
        "News Report",
        "Story Writing",
        "Narrating an Experience",
      ],
    },
  },
  // ── The SANSKRIT papers: full (संस्कृत संपूर्ण, code 27, book आमोदः) and
  // composite (संस्कृत संयुक्त, book आनन्दः). Unlike the Marathi and English
  // papers, chapters follow the BOOK (owner, 2026-12-19): one per lesson, the
  // book's grammar units, and one for unseen passages, in book order. Subtopics
  // are the kinds of task. Names lead with Sanskrit and carry English in brackets.
  Sanskrit: sanskritCatalog("Sanskrit", [
    ["सुगमसंस्कृतम् (Easy Sanskrit)", SAN_EASY],
    ["आद्यकृषकः पृथुवैन्यः (The First Farmer, Prithu Vainya)", SAN_LESSON],
    ["व्यसने मित्रपरीक्षा (A Friend Is Tested in Trouble)", SAN_LESSON],
    ["सूक्तिसुधा (Nectar of Fine Sayings)", SAN_LESSON],
    ["शब्दरूपाणि (Noun and Pronoun Forms)", SAN_FORMS],
    ["अमूल्यं कमलम् (The Priceless Lotus)", SAN_LESSON],
    ["स एव परमाणुः (That Same Atom)", SAN_LESSON],
    ["युग्ममाला (A Garland of Word Pairs)", SAN_LESSON],
    ["लकारजगत् (Tenses, Moods and Voice)", SAN_VERBS],
    ["संस्कृतनाट्यस्तबकः (A Bouquet of Sanskrit Plays)", SAN_LESSON],
    ["वाचनप्रशंसा (In Praise of Reading)", SAN_LESSON],
    ["धेनोर्व्याघ्रः पलायते (The Tiger Runs from the Cow)", SAN_LESSON],
    ["समासाः (Compounds)", SAN_COMPOUNDS],
    ["नदीसूक्तम् (The Hymn of the Rivers)", SAN_LESSON],
    ["जटायुशौर्यम् (The Courage of Jatayu)", SAN_LESSON],
    ["आदिशङ्कराचार्यः (Adi Shankaracharya)", SAN_LESSON],
    ["धातुसाधित-विशेषणानि (Participles)", SAN_PARTICIPLES],
    ["चित्रकाव्यम् (Poems of Wordplay)", SAN_LESSON],
    ["प्रतिपदं संस्कृतम् (Sanskrit at Every Step)", SAN_LESSON],
    ["मानवताधर्मः (The Duty of Humanity)", SAN_LESSON],
    ["णिजन्ताः (Causative Verbs)", SAN_CAUSATIVE],
    ["सङ्ख्याविश्वम् (World of Numbers)", SAN_NUMBERS],
    ["शब्दसम्पत्तिः (Vocabulary)", SAN_VOCAB],
    ["लेखनकौशलम् (Writing Skills)", SAN_WRITING],
    ["अपठितम् (Unseen Passages)", SAN_UNSEEN],
  ]),
  "Sanskrit (Composite)": sanskritCatalog("Sanskrit (Composite)", [
    ["सुगमसंस्कृतम् (Easy Sanskrit)", SAN_EASY],
    ["आद्यकृषकः पृथुवैन्यः (The First Farmer, Prithu Vainya)", SAN_LESSON],
    ["व्यसने मित्रपरीक्षा (A Friend Is Tested in Trouble)", SAN_LESSON],
    ["सूक्तिसुधा (Nectar of Fine Sayings)", SAN_LESSON],
    ["शब्दरूपाणि (Noun and Pronoun Forms)", SAN_FORMS],
    ["स एव परमाणुः (That Same Atom)", SAN_LESSON],
    ["युग्ममाला (A Garland of Word Pairs)", SAN_LESSON],
    ["लकारजगत् (Tenses, Moods and Voice)", SAN_VERBS],
    ["संस्कृतनाट्ययुग्मम् (A Pair of Sanskrit Plays)", SAN_LESSON],
    ["वाचनप्रशंसा (In Praise of Reading)", SAN_LESSON],
    ["समासाः (Compounds)", SAN_COMPOUNDS],
    ["नदीसूक्तम् (The Hymn of the Rivers)", SAN_LESSON],
    ["आदिशङ्कराचार्यः (Adi Shankaracharya)", SAN_LESSON],
    ["धातुसाधित-विशेषणानि (Participles)", SAN_PARTICIPLES],
    ["चित्रकाव्यम् (Poems of Wordplay)", SAN_LESSON],
    ["मानवताधर्मः (The Duty of Humanity)", SAN_LESSON],
    ["णिजन्ताः (Causative Verbs)", SAN_CAUSATIVE],
    ["सङ्ख्याविश्वम् (World of Numbers)", SAN_NUMBERS],
    ["शब्दसम्पत्तिः (Vocabulary)", SAN_VOCAB],
    ["लेखनकौशलम् (Writing Skills)", SAN_WRITING],
    ["अपठितम् (Unseen Passages)", SAN_UNSEEN],
  ]),
  // ── The HINDI papers: full (हिंदी, code 15, book लोकभारती) and composite
  // (हिंदी संयुक्त, paper B, book लोकवाणी). Like Sanskrit, chapters follow the
  // BOOK: one per lesson in both units' order (each unit numbers from 1), then
  // grammar and writing, and for the full paper its unseen passage. Names lead
  // with the printed Hindi title and carry English in brackets (the slug).
  Hindi: hindiCatalog(
    "Hindi",
    [
      "भारत महिमा (The Glory of India)",
      "लक्ष्मी (Lakshmi)",
      "वाह रे ! हमदर्द (Bravo, Sympathiser!)",
      "मन (The Mind)",
      "गोवा : जैसा मैंने देखा (Goa as I Saw It)",
      "गिरिधर नागर (Giridhar Nagar)",
      "खुला आकाश (The Open Sky)",
      "गजल (A Ghazal)",
      "रीढ़ की हड्डी (The Backbone)",
      "ठेस (A Blow to the Heart)",
      "कृषक का गान (The Farmer's Song)",
      "बरषहिं जलद (The Clouds Pour Down)",
      "दो लघुकथाएँ (Two Short Stories)",
      "श्रम साधना (The Discipline of Labour)",
      "छापा (The Raid)",
      "ईमानदारी की प्रतिमूर्ति (The Image of Honesty)",
      "हम इस धरती की संतति हैं (We Are Children of This Earth)",
      "महिला आश्रम (The Women's Ashram)",
      "अपनी गंध नहीं बेचूँगा (I Will Not Sell My Fragrance)",
      "जब तक जिंदा रहूँ, लिखता रहूँ (As Long as I Live, I Will Write)",
      "बूढ़ी काकी (The Old Aunt)",
      "समता की ओर (Towards Equality)",
    ],
    true,
  ),
  "Hindi (Composite)": hindiCatalog(
    "Hindi (Composite)",
    [
      "सोंधी सुगंध (The Smell of Wet Earth)",
      "खोया हुआ आदमी (The Lost Man)",
      "सफर का साथी और सिरदर्द (A Travel Companion and a Headache)",
      "जिन ढूँढ़ा (Those Who Searched)",
      "अनोखे राष्ट्रपति (A Unique President)",
      "ऐसा भी होता है (It Happens Too)",
      "दो लघुकथाएँ (Two Short Stories)",
      "कर्मवीर (The Man of Action)",
      "मातृभूमि (Motherland)",
      "कलाकार (The Artist)",
      "मुकदमा (The Lawsuit)",
      "दो गजलें (Two Ghazals)",
      "चार हाथ चाँदना (A Little Light)",
      "अति सोहत स्याम जू (How Lovely Shyam Looks)",
      "प्रकृति संवाद (A Dialogue with Nature)",
      "ऐसा वसंत कब आएगा ? (When Will Such a Spring Come?)",
    ],
    false,
  ),
};

export function requireCatalog(subjectName: string): SubjectCatalog {
  const c = CATALOG[subjectName];
  if (!c) throw new Error(`no catalog for subject "${subjectName}". Known: ${Object.keys(CATALOG).join(", ")}`);
  return c;
}

// ── Paper registry (one scanned board QP each) ───────────────────────────────
// NOTE: the two `...2026 (1).pdf` files are MISLABELED — they are the MARCH 2025
// papers (verified vs the printed cover: Algebra N 819 `2025 III 05`, Geometry
// N 832 `2025 III 07`). Never trust the filename; the printed cover is truth.
export type Paper = {
  id: string; // slug → data/<id>.*.json + source_file
  subjectName: string; // primary subject — must be a CATALOG key (DB subject must exist)
  /** Every subject this PRINTED paper carries, in paper order. Absent ⇒ just
   *  [subjectName]. Only the Social Sciences Paper I is multi-subject today
   *  (History Q1-5 + Political Science Q6-9). The FIRST entry is the default for
   *  a transcribed question that omits `subject`. */
  subjects?: string[];
  year: number; // PYQ year (from the printed cover, not the filename)
  month: string; // "March" (SSC board papers)
  paperCode?: string; // printed cover code, e.g. "N 619" (provenance; agent re-confirms)
  pdf: string; // absolute path to the scanned paper PDF
  sourceFile: string; // questions.source_file + upload_jobs.filename (dedup/rollback key)
  note: string; // questions.pyq_note
  /** "board": merge.ts refuses a model answer that breaks the brief's "Model
   *  answers" format (lib.ts answerStyleIssues). Set on every paper authored
   *  after that format was written down (the supplementary sittings); the March
   *  papers predate it and would fail on style alone, so they are not gated. */
  answerStyle?: "board";
  /** "mr": a paper printed in Marathi only (the Marathi language paper). Its
   *  rows are Marathi, and merge.ts refuses a stem, passage or answer that is
   *  mostly Latin letters (lib.ts languageIssues): an English row there is a
   *  translation or a slip, never the print. Absent on every English paper.
   *  "sa": a Sanskrit paper, its print held to the same rule but not its
   *  answers, which carry an English line.
   *  "hi": a Hindi paper, held to the Marathi rule in full: its answers are
   *  written in Hindi too, as the HSC Hindi paper's are. */
  language?: "mr" | "sa" | "hi";
  /** A language paper, transcribed by one lane and answered by a second
   *  (join-answers.ts): merge.ts then checks the answer format only on rows that
   *  already carry an answer (lib.ts mergeGateRows). */
  answersLater?: true;
  /** Subjects where this paper's REPEATS may live. A question word for word one
   *  already in another subject of this exam is stored once, in that subject
   *  (the hash is per exam), so papers:build looks there too. Not a printed
   *  subject: the paper's title and chapters are unchanged. The Sanskrit
   *  composite paper repeats the full paper's questions, and so does the Hindi
   *  composite paper. */
  repeatsFrom?: string[];
};

// After the 2026-07-21 canonical rename, every source PDF is named exactly
// `MH_SSC_10_<Subject>_<Year>.pdf` (== sourceFile == the DB dedup key), so the
// pdf path, sourceFile and note are all derivable from (subjectName, year).
const FILE_SUBJECT: Record<string, string> = {
  Algebra: "Algebra",
  Geometry: "Geometry",
  "Science and Technology I": "Science_I",
  "Science and Technology II": "Science_II",
  Geography: "Geography",
  History: "History",
  "Marathi (First Language)": "Marathi_First_Language",
  // The English paper's files were named before the second-language paper was
  // in view: "English" is the FIRST-language paper (code 03), read from each cover.
  "English (First Language)": "English",
  Sanskrit: "Sanskrit",
  "Sanskrit (Composite)": "Sanskrit_Composite",
  Hindi: "Hindi",
  "Hindi (Composite)": "Hindi_Composite",
};
// ⚠ "geo" is GEOMETRY. Geography is "geog" — the two subjects are distinct and
// a shared prefix would collide their paper ids AND their data/<id>.*.json.
const ID_PREFIX: Record<string, string> = {
  Algebra: "alg",
  Geometry: "geo",
  "Science and Technology I": "sci1",
  "Science and Technology II": "sci2",
  Geography: "geog",
  History: "hist",
  "Marathi (First Language)": "mar1",
  "English (First Language)": "eng1",
  Sanskrit: "san",
  "Sanskrit (Composite)": "sanc",
  Hindi: "hin",
  "Hindi (Composite)": "hinc",
};
const PAPER_LABEL: Record<string, string> = {
  Algebra: "Algebra (Mathematics Part I)",
  Geometry: "Geometry (Mathematics Part II)",
  "Science and Technology I": "Science and Technology Part I",
  "Science and Technology II": "Science and Technology Part II",
  Geography: "Social Sciences Paper II — Geography",
  History: "Social Sciences Paper I — History and Political Science",
  "Marathi (First Language)": "Marathi First Language",
  "English (First Language)": "English First Language",
  Sanskrit: "Sanskrit",
  "Sanskrit (Composite)": "Sanskrit Composite",
  Hindi: "Hindi",
  "Hindi (Composite)": "Hindi Composite",
};
// A printed paper that carries more than one discipline. Keyed by the PRIMARY
// subject; order is paper order (History Q1-5, then Political Science Q6-9).
const MULTI_SUBJECT: Record<string, string[]> = {
  History: ["History", "Political Science"],
};

// SSC board papers are a March sitting, with ONE exception on disk: the March
// 2020 Social Sciences Paper II (Geography) was postponed past the COVID
// lockdown and printed as "BOARD QUESTION PAPER: JULY 2020". Paper I (History)
// was NOT postponed — its cover code N 452 decodes as `2020 III 21`, i.e. 21
// March 2020 — and the four 2020 Maths/Science papers all print MARCH, so this
// override is exactly one paper wide. Keyed by paper id.
const MONTH_OVERRIDE: Record<string, string> = {
  "geog-2020": "July",
  // Social Sciences Paper I 2022 was sat on 1 APRIL — cover code N 752 decodes
  // as `2022 IV 01 1030`. (The Geography 2022 source we hold is a publisher's
  // typeset reproduction headed "BOARD QUESTION PAPER: MARCH 2022", so the two
  // 2022 papers carry different months; each follows its own source.)
  "hist-2022": "April",
};

// The board's SUPPLEMENTARY sitting (July; June from 2026) sets a fresh paper for
// every subject in the same year as the March one, so a supplementary paper's id
// and source file carry the sitting: `alg-2024-jul`, `MH_SSC_10_Algebra_2024_July.pdf`.
// Without it they would collide with the March paper's, and the source file is
// the dedup and rollback key. Its printed N-code is a per-subject code the board
// reuses across supplementary sittings (Algebra is N 384 in July 2024 AND June
// 2026), so it is provenance, never an identity.
type Sitting = "July" | "June";
const SITTING_SUFFIX: Record<Sitting, string> = { July: "jul", June: "jun" };

function mkPaper(subjectName: string, year: number, paperCode?: string, sitting?: Sitting): Paper {
  const sourceFile = `MH_SSC_10_${FILE_SUBJECT[subjectName]}_${year}${sitting ? `_${sitting}` : ""}.pdf`;
  const subjects = MULTI_SUBJECT[subjectName];
  const id = `${ID_PREFIX[subjectName]}-${year}${sitting ? `-${SITTING_SUFFIX[sitting]}` : ""}`;
  const month = sitting ?? MONTH_OVERRIDE[id] ?? "March";
  return {
    id,
    subjectName,
    ...(subjects ? { subjects } : {}),
    year,
    month,
    ...(paperCode ? { paperCode } : {}),
    pdf: src(sourceFile),
    sourceFile,
    note: `Maharashtra State Board Class 10 (SSC) — ${PAPER_LABEL[subjectName]}, ${sitting ?? "March"} ${year} board paper`,
    ...(sitting ? { answerStyle: "board" as const } : {}),
  };
}

/** Every catalog a paper's questions may classify into, in paper order. */
export function paperCatalogs(paper: Paper): SubjectCatalog[] {
  return (paper.subjects ?? [paper.subjectName]).map(requireCatalog);
}

// One scanned board QP each. Years present on disk per subject (2021: no exam
// held; Science I has no 2017). Verified printed-cover codes passed where known.
const PAPER_SPECS: Array<[string, number, string?]> = [
  // Algebra (Mathematics Part I)
  ["Algebra", 2016], ["Algebra", 2017], ["Algebra", 2018], ["Algebra", 2019],
  ["Algebra", 2020], ["Algebra", 2022], ["Algebra", 2023],
  ["Algebra", 2024, "N 619"], ["Algebra", 2025, "N 819"], ["Algebra", 2026, "N 919"],
  // Geometry (Mathematics Part II)
  ["Geometry", 2016], ["Geometry", 2017], ["Geometry", 2018], ["Geometry", 2019],
  ["Geometry", 2020], ["Geometry", 2022], ["Geometry", 2023], ["Geometry", 2024],
  ["Geometry", 2025, "N 832"], ["Geometry", 2026, "N 932"],
  // Science and Technology I (no 2017 on disk)
  ["Science and Technology I", 2016], ["Science and Technology I", 2018],
  ["Science and Technology I", 2019], ["Science and Technology I", 2020],
  ["Science and Technology I", 2022], ["Science and Technology I", 2023],
  ["Science and Technology I", 2024], ["Science and Technology I", 2025],
  ["Science and Technology I", 2026],
  // Science and Technology II (Biology)
  ["Science and Technology II", 2016], ["Science and Technology II", 2017],
  ["Science and Technology II", 2018], ["Science and Technology II", 2019],
  ["Science and Technology II", 2020], ["Science and Technology II", 2022],
  ["Science and Technology II", 2023], ["Science and Technology II", 2024],
  ["Science and Technology II", 2025], ["Science and Technology II", 2026],
  // ── Social Sciences — REVISED COURSE ONLY (2020+) ──────────────────────────
  // The 2016-2018 papers are OUT OF SCOPE (old syllabus: Paper II bundled
  // ECONOMICS, Paper I a different History syllabus). 2019 is absent from disk
  // for both subjects; 2021 had no exam. So 6 sittings each, not 10.
  //
  // ⚠ 2023 IS DELIBERATELY ABSENT FOR BOTH SUBJECTS — the only 2023 Social
  // Sciences PDFs on disk are MARATHI-MEDIUM prints, and the medium is on the
  // cover, not in the filename: Geography 2023 is `N 964 … GEOGRAPHY PAPER-II
  // (M)` and History 2023 is `N 956 … PAPER-I (M)`, both wholly Devanagari.
  // This corpus is English medium throughout. Do NOT ingest a translation:
  // `content_hash` is computed from the stem, so translated rows would fail to
  // dedup against the real English paper if it is ever sourced, permanently
  // duplicating the sitting. Source the (E) prints, then add the years back.
  //
  // Geography (Social Sciences Paper II) — comparative India + Brazil.
  ["Geography", 2020], ["Geography", 2022],
  ["Geography", 2024, "N 669"], ["Geography", 2025, "N 869"], ["Geography", 2026, "N 969"],
  // History and Political Science (Social Sciences Paper I) — MULTI-SUBJECT.
  ["History", 2020, "N 452"], ["History", 2022, "N 752"],
  ["History", 2024, "N 661"], ["History", 2025, "N 861"], ["History", 2026, "N 961"],
];

// SUPPLEMENTARY sittings, from the board's own site (mahahsscboard.in/en/questionPaper,
// 2026-10-13), which publishes born-digital English (E) PDFs with a text layer.
// Codes and dates are from each printed cover: July 2024 and July 2025 papers
// carry `<year> VII <day>`; the June 2026 papers print `DATE : 22/06/2026` and on.
const SUPPLEMENTARY_CODES: Record<string, string> = {
  Algebra: "N 384", Geometry: "N 397",
  "Science and Technology I": "N 405", "Science and Technology II": "N 418",
  History: "N 426", Geography: "N 434",
};
const SUPPLEMENTARY_CODES_2025: Record<string, string> = {
  Algebra: "N 684", Geometry: "N 697",
  "Science and Technology I": "N 705", "Science and Technology II": "N 718",
  History: "N 726", Geography: "N 734",
};
const SUPPLEMENTARY_SPECS: Array<[string, number, string, Sitting]> = Object.keys(SUPPLEMENTARY_CODES).flatMap(
  (s): Array<[string, number, string, Sitting]> => [
    [s, 2024, SUPPLEMENTARY_CODES[s], "July"],
    [s, 2025, SUPPLEMENTARY_CODES_2025[s], "July"],
    [s, 2026, SUPPLEMENTARY_CODES[s], "June"],
  ],
);

// The MARATHI LANGUAGE paper (first language, code 01): the board's own PDFs from
// mahahsscboard.in, downloaded 2026-12-02, typeset but with NO Marathi text layer
// (a non-Unicode font), so read from the image. Code, date and sitting from each
// cover. The board lists N 601 under "July 2025", but its cover prints
// `2025 VI 24`: the sitting is June, and the cover wins.
const MARATHI_FIRST_LANGUAGE = "Marathi (First Language)";
const MARATHI_FIRST_LANGUAGE_SPECS: Array<[number, string, Sitting?]> = [
  [2024, "N 501"], [2024, "N 301", "July"],
  [2025, "N 701"], [2025, "N 601", "June"],
  [2026, "N 801"], [2026, "N 301", "June"],
];
function mkMarathiFirstLanguagePaper(year: number, paperCode: string, sitting?: Sitting): Paper {
  return {
    ...mkPaper(MARATHI_FIRST_LANGUAGE, year, paperCode, sitting),
    note: `Maharashtra State Board Class 10 (SSC), Marathi first language, ${sitting ?? "March"} ${year} board paper`,
    answerStyle: "board",
    language: "mr",
    answersLater: true,
  };
}

// The ENGLISH LANGUAGE paper (first language, code 03). March 2024-2026 are scans
// on disk (no text layer); the supplementary sittings are the board's own PDFs
// from mahahsscboard.in, downloaded 2026-12-03, with a text layer. Code, date and
// sitting from each cover: the board lists N 682 under "July 2025", but its cover
// prints `2025 VI 30`, so the sitting is June.
const ENGLISH_FIRST_LANGUAGE = "English (First Language)";
const ENGLISH_FIRST_LANGUAGE_SPECS: Array<[number, string, Sitting?]> = [
  [2024, "N 580"], [2024, "N 382", "July"],
  [2025, "N 815"], [2025, "N 682", "June"],
  [2026, "N 915"], [2026, "N 382", "June"],
];
function mkEnglishFirstLanguagePaper(year: number, paperCode: string, sitting?: Sitting): Paper {
  return {
    ...mkPaper(ENGLISH_FIRST_LANGUAGE, year, paperCode, sitting),
    note: `Maharashtra State Board Class 10 (SSC), English first language, ${sitting ?? "March"} ${year} board paper`,
    answerStyle: "board",
    answersLater: true,
  };
}

// The SANSKRIT papers. The board publishes no Sanskrit paper, so these are
// third-party scans of its print (image only), gathered 2026-12-19 into their own
// folder with SOURCES.tsv. March sittings only (2021: no exam; no supplementary
// scan found). Year, month and code from each cover: 2025 and 2026 were sat in
// February. The file on disk carries month and code; the dedup key stays
// `MH_SSC_10_Sanskrit[_Composite]_<year>.pdf` like every other paper here.
export const SANSKRIT_DIR = "C:\\Vilas\\PYQVault\\PYQs\\MH_State_Board\\SSC_10_Sanskrit\\papers";
const SANSKRIT_SPECS: Array<[string, number, string, string]> = [
  ["Sanskrit", 2020, "March", "N 327"], ["Sanskrit", 2022, "March", "N 677"],
  ["Sanskrit", 2023, "March", "N 880"], ["Sanskrit", 2024, "March", "N 586"],
  ["Sanskrit", 2025, "February", "N 782"], ["Sanskrit", 2026, "February", "N 882"],
  // maharashtrastudy.com labels N 340 "2022"; its cover reads March 2020.
  ["Sanskrit (Composite)", 2020, "March", "N 340"], ["Sanskrit (Composite)", 2022, "March", "N 690"],
  ["Sanskrit (Composite)", 2023, "March", "N 893"], ["Sanskrit (Composite)", 2024, "March", "N 599"],
  ["Sanskrit (Composite)", 2025, "February", "N 795"], ["Sanskrit (Composite)", 2026, "February", "N 895"],
];
function mkSanskritPaper(subjectName: string, year: number, month: string, paperCode: string): Paper {
  const base = mkPaper(subjectName, year, paperCode);
  const file = `MH_SSC_10_${FILE_SUBJECT[subjectName]}_${year}_${month}_${paperCode.replace(" ", "-")}.pdf`;
  const label = subjectName === "Sanskrit" ? "Sanskrit (full paper, code 27)" : "Sanskrit composite paper";
  return {
    ...base,
    month,
    pdf: join(SANSKRIT_DIR, file),
    note: `Maharashtra State Board Class 10 (SSC), ${label}, ${month} ${year} board paper`,
    answerStyle: "board",
    language: "sa",
    ...(subjectName === "Sanskrit (Composite)" ? { repeatsFrom: ["Sanskrit"] } : {}),
  };
}

// The HINDI papers. The board publishes no Hindi paper either: third-party scans
// of its print (maharashtrastudy.com, image only), gathered 2026-12-27 into their
// own folder with SOURCES.tsv. Every cover reads March. Not found online:
// Composite 2023 and 2025, the full paper 2020; Composite 2019 exists but is
// left out to match the Sanskrit range (owner, 2026-12-27).
export const HINDI_DIR = "C:\\Vilas\\PYQVault\\PYQs\\MH_State_Board\\SSC_10_Hindi\\papers";
const HINDI_SPECS: Array<[string, number, string]> = [
  ["Hindi", 2022, "N 673"], ["Hindi", 2023, "N 876"], ["Hindi", 2024, "N 582"],
  ["Hindi", 2025, "N 817"], ["Hindi", 2026, "N 917"],
  ["Hindi (Composite)", 2020, "N 324"], ["Hindi (Composite)", 2022, "N 674"],
  ["Hindi (Composite)", 2024, "N 583"], ["Hindi (Composite)", 2026, "N 918"],
];
function mkHindiPaper(subjectName: string, year: number, paperCode: string): Paper {
  const base = mkPaper(subjectName, year, paperCode);
  const file = `MH_SSC_10_${FILE_SUBJECT[subjectName]}_${year}_March_${paperCode.replace(" ", "-")}.pdf`;
  const label = subjectName === "Hindi" ? "Hindi (full paper, code 15)" : "Hindi composite paper";
  return {
    ...base,
    month: "March",
    pdf: join(HINDI_DIR, file),
    note: `Maharashtra State Board Class 10 (SSC), ${label}, March ${year} board paper`,
    answerStyle: "board",
    language: "hi",
    ...(subjectName === "Hindi (Composite)" ? { repeatsFrom: ["Hindi"] } : {}),
  };
}

export const PAPERS: Record<string, Paper> = Object.fromEntries(
  [
    ...PAPER_SPECS.map(([subjectName, year, paperCode]) => mkPaper(subjectName, year, paperCode)),
    ...SUPPLEMENTARY_SPECS.map(([subjectName, year, paperCode, sitting]) =>
      mkPaper(subjectName, year, paperCode, sitting),
    ),
    ...MARATHI_FIRST_LANGUAGE_SPECS.map(([year, paperCode, sitting]) =>
      mkMarathiFirstLanguagePaper(year, paperCode, sitting),
    ),
    ...ENGLISH_FIRST_LANGUAGE_SPECS.map(([year, paperCode, sitting]) =>
      mkEnglishFirstLanguagePaper(year, paperCode, sitting),
    ),
    ...SANSKRIT_SPECS.map(([subjectName, year, month, paperCode]) =>
      mkSanskritPaper(subjectName, year, month, paperCode),
    ),
    ...HINDI_SPECS.map(([subjectName, year, paperCode]) => mkHindiPaper(subjectName, year, paperCode)),
  ].map((paper) => [paper.id, paper]),
);

// The board's own born-digital copy of a MARCH paper (mahahsscboard.in, 2024-2026
// only), kept beside the scans for the official cross-check. Same file name as
// the scan, in a subfolder, so the bank's source files are never confused with it.
export const OFFICIAL_DIR = join(SOURCE_ROOT, "_board_site_march");
export const officialPdf = (paper: Paper) => join(OFFICIAL_DIR, paper.sourceFile);

// The board's MARATHI-MEDIUM print of a paper (mahahsscboard.in, 2024-2026 only),
// the same paper as its English twin, read into question_translations (0118)
// via marathi.ts. File = the English source file with an `_M` suffix. Geography
// March 2024 is absent: the board posts no Marathi copy of it. The Marathi-only
// 2023 Social Sciences scans above are a different case: they have no English
// twin to hang off, so they stay out.
export const MARATHI_DIR = join(SOURCE_ROOT, "_board_site_marathi");
export const marathiPdf = (paper: Paper) => join(MARATHI_DIR, paper.sourceFile.replace(/\.pdf$/, "_M.pdf"));

/** Paper id → the Marathi print's cover code (the English code + 1). */
export const MARATHI_CODES: Record<string, string> = {
  "alg-2024": "N 620", "geo-2024": "N 633", "sci1-2024": "N 641", "sci2-2024": "N 654", "hist-2024": "N 662",
  "alg-2025": "N 820", "geo-2025": "N 833", "sci1-2025": "N 841", "sci2-2025": "N 854", "hist-2025": "N 862", "geog-2025": "N 870",
  "alg-2026": "N 920", "geo-2026": "N 933", "sci1-2026": "N 941", "sci2-2026": "N 954", "hist-2026": "N 962", "geog-2026": "N 970",
  "alg-2024-jul": "N 385", "geo-2024-jul": "N 398", "sci1-2024-jul": "N 406", "sci2-2024-jul": "N 419", "hist-2024-jul": "N 427", "geog-2024-jul": "N 435",
  "alg-2025-jul": "N 685", "geo-2025-jul": "N 698", "sci1-2025-jul": "N 706", "sci2-2025-jul": "N 719", "hist-2025-jul": "N 727", "geog-2025-jul": "N 735",
  "alg-2026-jun": "N 385", "geo-2026-jun": "N 398", "sci1-2026-jun": "N 406", "sci2-2026-jun": "N 419", "hist-2026-jun": "N 427", "geog-2026-jun": "N 435",
};

export const marathiJsonPath = (id: string) => join(DATA, `${id}.mr.json`);
export const marathiSolutionsPath = (id: string) => join(DATA, `${id}.mr-sol.json`);

export const questionsJsonPath = (id: string) => join(DATA, `${id}.questions.json`);

export function requirePaper(id: string | undefined): Paper {
  if (!id || !PAPERS[id]) {
    throw new Error(`unknown paper "${id}". Known: ${Object.keys(PAPERS).join(", ")}`);
  }
  return PAPERS[id];
}
