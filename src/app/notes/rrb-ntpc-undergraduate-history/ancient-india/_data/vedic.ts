import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_VEDIC_NOTE: SubtopicNote = {
  subtopicName: "Vedic Age, Society and Literature",
  title: "Vedic Age, Society and Literature",
  oneLineDefinition:
    "What each of the four Vedas holds, and how life changed from the early Vedic age of the Rigveda to the later Vedic age of farming, iron and a fixed varna order.",
  whyItMatters:
    "Eight questions in the bank, six of them EASY. Three are about the Rigveda itself (what it holds, who composed it, why it is the oldest) and one about the Samaveda; three more ask how early and later Vedic society differ, and the last one asks about the pottery of the Iron Age.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhanve-vedas",
      name: "The four Vedas",
      intuition:
        "Each Veda has one job. The Rigveda praises, the Samaveda sings, the Yajurveda tells the priest what to do at a sacrifice, and the Atharvaveda holds charms for everyday troubles.",
      definition:
        "- **Rigveda:** the **oldest** Veda and the main source on the early Vedic people. A collection of **1,028 hymns** (suktas) in **10 books** (mandalas), mostly praising gods such as Agni, Indra and Soma. The hymns were made by **many rishi families over generations** (Vishvamitra, Vasishtha, Atri and others) and passed on by word of mouth. No single author wrote it.\n" +
        "- **Samaveda:** **melodies** for singing the hymns at a sacrifice. It is called the Veda of music, the root of Indian music.\n" +
        "- **Yajurveda:** **formulas and rules for sacrifices**. It has two branches, Shukla (white) and Krishna (black).\n" +
        "- **Atharvaveda:** **spells and charms** against illness and evil, and for daily life.\n\n" +
        "The Samaveda, Yajurveda and Atharvaveda belong to the later Vedic age. Texts built on the Vedas: the **Brahmanas** explain the rituals, the **Aranyakas** are forest texts, and the **Upanishads** hold the philosophy.",
      table: {
        columns: ["Text", "What it holds", "Age"],
        rows: [
          { cells: ["Rigveda", "1,028 hymns in 10 mandalas", "Early Vedic (the oldest)"], pyqExampleId: "3e724e82-9679-414e-815d-e839427e6fc8" },
          { cells: ["Samaveda", "Melodies for chanting; the Veda of music", "Later Vedic"] },
          { cells: ["Yajurveda", "Formulas and rules for sacrifices", "Later Vedic"] },
          { cells: ["Atharvaveda", "Spells, charms and remedies", "Later Vedic"] },
          { cells: ["Upanishads", "Philosophy", "End of the Vedic age"] },
        ],
      },
      pyqExampleId: "d18029b3-7446-49bd-9ba6-a282878e7114",
      selfCheckExample: {
        prompt: "Which Vedic text gives formulas and rules for performing a sacrifice, and which kind of text explains the meaning of those rituals?",
        steps: [
          "The formulas and rules for sacrifices are in the Yajurveda.",
          "The texts that explain the rituals are the Brahmanas.",
        ],
        answer: "The Yajurveda; the Brahmanas.",
      },
      practiceSet: [
        { prompt: "How many hymns does the Rigveda contain?", answer: "1,028" },
        { prompt: "Into how many mandalas is the Rigveda divided?", answer: "10" },
        { prompt: "Which Veda is a collection of spells and charms?", answer: "The Atharvaveda" },
        { prompt: "Who composed the hymns of the Rigveda?", answer: "Many families of sages, over several generations" },
        { prompt: "Which texts hold the philosophy of the Vedic age?", answer: "The Upanishads" },
      ],
      traps: [
        {
          title: "Vyasa and Valmiki did not write the Rigveda",
          body: "Vyasa is linked with arranging the Vedas and with the Mahabharata, and Valmiki with the Ramayana. The Rigveda has no single author.",
        },
        {
          title: "Hymns, not manuals",
          body: "Ritual manuals are the Brahmanas and philosophy is the Upanishads. The Rigveda itself is mainly hymns.",
        },
        {
          title: "Only one Veda is early",
          body: "The Rigveda alone belongs to the early Vedic age. An option that names the Samaveda, Yajurveda or Atharvaveda as the oldest is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanve-society",
      name: "Early and later Vedic society",
      intuition:
        "Think of two pictures. Early on, cattle herders in the land of seven rivers, with loose groups. Later, farmers in the Ganga plain with iron tools, and a society split into four varnas by birth.",
      definition:
        "**Early Vedic (Rigvedic) age**, about 1500 to 1000 BCE:\n" +
        "- Home: **Sapta Sindhu**, the land of seven rivers (the Indus and its tributaries and the Saraswati).\n" +
        "- Mainly **herding**, with cattle as wealth. The tribe (jana) was led by a chief (rajan), with assemblies called the **sabha** and **samiti**.\n" +
        "- The Rigveda speaks of **arya varna** and **dasa varna**: the Vedic people set apart from the non-Vedic groups they met. Varna was not yet a fixed order of birth.\n\n" +
        "**Later Vedic age**, about 1000 to 600 BCE:\n" +
        "- People moved east into the **Ganga-Yamuna doab**. Names such as Aryavarta and Madhyadesha come from this time and after.\n" +
        "- **Farming** and settled villages grew; **iron** came into use; rituals and sacrifices became larger.\n" +
        "- The **four varnas** became **rigid and hereditary**, with Brahmanas and Kshatriyas on top.\n" +
        "- Its pottery is the **Painted Grey Ware** (PGW). The **Northern Black Polished Ware** (NBPW) followed it, about 700 to 200 BCE. Together these two are the Iron Age pottery cultures of North India.",
      table: {
        columns: ["Point", "Early Vedic", "Later Vedic"],
        rows: [
          { cells: ["Region", "Sapta Sindhu (Punjab)", "Ganga-Yamuna doab"], pyqExampleId: "d59341e9-621b-4c64-8b43-43cb5416b2a1" },
          { cells: ["Way of life", "Mainly herding cattle", "Settled farming"] },
          { cells: ["Varna", "Loose; arya and dasa set apart", "Four rigid varnas by birth"], pyqExampleId: "73aa0982-8075-416a-afe8-52c2bcdea737" },
          { cells: ["Metal and pottery", "Copper and bronze", "Iron; Painted Grey Ware"], pyqExampleId: "b57cfda1-895d-4922-a4b4-b683baf4e73b" },
        ],
      },
      pyqExampleId: "8682e68f-5e1f-446a-8dd8-95d26675a6c8",
      selfCheckExample: {
        prompt: "Name the two Vedic assemblies, and say in which part of India the later Vedic people settled.",
        steps: [
          "The two assemblies of the Vedic tribe were the sabha and the samiti.",
          "The later Vedic people settled in the Ganga-Yamuna doab.",
        ],
        answer: "Sabha and samiti; the Ganga-Yamuna doab.",
      },
      practiceSet: [
        { prompt: "What does Sapta Sindhu mean?", answer: "The land of seven rivers" },
        { prompt: "Which two varnas stood at the top of later Vedic society?", answer: "The Brahmanas and the Kshatriyas" },
        { prompt: "Which pottery is linked with the later Vedic people?", answer: "Painted Grey Ware" },
        { prompt: "What was the main form of wealth in the early Vedic age?", answer: "Cattle" },
        { prompt: "Which pottery culture followed the Painted Grey Ware in North India?", answer: "Northern Black Polished Ware" },
      ],
      traps: [
        {
          title: "The change runs towards farming",
          body: "Later Vedic people farmed more and settled down. An option saying farming declined, or people became nomads, runs the wrong way.",
        },
        {
          title: "Dasa varna is not the fourth caste",
          body: "In the Rigveda, arya and dasa varna separate the Vedic people from others. The fourfold order by birth comes only in the later Vedic age.",
        },
        {
          title: "Ochre pottery is earlier",
          body: "Ochre Coloured Pottery belongs to the copper age before iron. The Iron Age pottery of North India is the Painted Grey Ware and then the Northern Black Polished Ware.",
        },
      ],
    },
  ],
};
