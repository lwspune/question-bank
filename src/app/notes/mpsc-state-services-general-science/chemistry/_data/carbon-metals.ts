import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_CARBON_METALS_NOTE: SubtopicNote = {
  subtopicName: "Carbon, Metals and Industry",
  title: "Carbon, Metals and Industry",
  oneLineDefinition:
    "Allotropes of carbon, diamond and graphite, the density of four metals, corrosion, calcination, the cyanide process, what cement is made of and three ways to make ammonia.",
  whyItMatters:
    "Nine questions in the bank, three of them on diamond and graphite. The metal questions each turn on one process.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschcm-carbon",
      name: "Diamond, graphite and fullerenes",
      intuition:
        "The same carbon atoms joined in a 3-D network make hard diamond, and in flat sheets make soft, conducting graphite.",
      definition:
        "- **Allotropes** of carbon: **diamond, graphite, fullerenes**. Carbon halides are compounds.\n" +
        "- In diamond each carbon is bonded **tetrahedrally** to four others: very hard, used for rock drilling, **does not conduct**.\n" +
        "- Graphite has **two-dimensional sheets** and **conducts** electricity.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Allotropes of carbon", "Diamond, fullerenes, graphite"], pyqExampleId: "0c9bb5f3-566f-4cb6-9ae2-196338f3601a" },
          { cells: ["Diamond insulates and drills rock; graphite is sheet-like and conducts", "All four true"], pyqExampleId: "4e51e13f-4d33-417e-ae37-a57bd3606dfd" },
          { cells: ["Arrangement of carbon atoms in diamond", "Tetrahedral"], pyqExampleId: "d89ec942-adf9-42bd-8e58-19e724632cb0" },
        ],
      },
      pyqExampleId: "4e51e13f-4d33-417e-ae37-a57bd3606dfd",
      selfCheckExample: {
        prompt: "Why does graphite leave a mark on paper while diamond does not?",
        steps: ["Graphite's sheets are held to each other weakly.", "They slide off onto the paper; diamond's network does not break."],
        answer: "Its layers slide off.",
      },
      practiceSet: [{ prompt: "Which allotrope of carbon conducts electricity?", answer: "Graphite" }],
      traps: [
        {
          title: "Carbon halides are compounds",
          body: "An allotrope is the **element** in a different form. Carbon halides contain halogens too, so they are not allotropes.",
        },
        {
          title: "Diamond does not conduct",
          body: "All of diamond's electrons are in bonds. **Graphite** has free electrons and conducts; diamond is an insulator.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschcm-metals",
      name: "Metals and industrial processes",
      intuition: "Each industrial step has one job: drive off gas, dissolve out a metal, or combine raw materials.",
      definition:
        "- Density: **copper < lead < gold < platinum**.\n" +
        "- **Corrosion** (rusting, गंजणे) is a **chemical** change.\n" +
        "- **Calcination** gives off \\(\\mathrm{CO_2}\\) from carbonates or water from hydrated ores.\n" +
        "- The **cyanide process** extracts **gold and silver**.\n" +
        "- Cement: lime, silica and alumina, \\(\\mathrm{CaO - SiO_2 - Al_2O_3}\\).\n" +
        "- Ammonia can be made from \\(\\mathrm{NH_4Cl + Ca(OH)_2}\\), \\(\\mathrm{N_2 + H_2}\\) or \\(\\mathrm{CaCN_2 + H_2O}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Platinum, gold, copper, lead in increasing density", "Copper, lead, gold, platinum"], pyqExampleId: "93bd5fd0-c486-4e75-8436-d1b2c2a590e3" },
          { cells: ["Corrosion is a result of", "Only chemical reactions"], pyqExampleId: "8268975e-ca85-4942-bad8-7e90bef37570" },
          { cells: ["Given out during calcination", "\\(\\mathrm{CO_2}\\) or water, depending on the ore"], pyqExampleId: "dad173bd-c738-46ff-a894-f8b5eeafc8a0" },
          { cells: ["Metals extracted with cyanide solutions", "Gold and silver"], pyqExampleId: "66b2328d-8a37-456f-8794-10cc8c55ff7f" },
          { cells: ["Composition of cement", "\\(\\mathrm{CaO - SiO_2 - Al_2O_3}\\)"], pyqExampleId: "162381b6-ce38-49eb-86f3-7b5c4b3f2bcb" },
          { cells: ["Reactants that give ammonia", "All three pairs"], pyqExampleId: "b2b2e5a5-9408-4033-ba17-fc0bde69af5e" },
        ],
      },
      pyqExampleId: "93bd5fd0-c486-4e75-8436-d1b2c2a590e3",
      selfCheckExample: {
        prompt: "Which is denser, silver or gold?",
        steps: ["Silver is about 10.5 g/cm³.", "Gold is about 19.3 g/cm³."],
        answer: "Gold.",
      },
      practiceSet: [
        { prompt: "Which two metals does the cyanide process extract?", answer: "Gold and silver" },
        { prompt: "Is rusting a physical or a chemical change?", answer: "Chemical" },
      ],
      traps: [
        {
          title: "Platinum is the densest",
          body: "Gold is heavy, but **platinum** is denser still. Copper is the lightest of the four, then lead.",
        },
        {
          title: "Calcination depends on the ore",
          body: "A carbonate gives \\(\\mathrm{CO_2}\\); a hydrated ore gives water. Neither alone is always right, and \\(\\mathrm{H_2S}\\) is not given out.",
        },
      ],
    },
  ],
};
