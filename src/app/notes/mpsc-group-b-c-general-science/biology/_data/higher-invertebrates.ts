import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_HIGHER_INVERTEBRATES_NOTE: SubtopicNote = {
  subtopicName: "Annelids, Arthropods and Molluscs",
  title: "Annelids, Arthropods and Molluscs",
  oneLineDefinition:
    "Earthworms and leeches, the cockroach and its relatives, Peripatus and the silverfish, and the shells of snails and Dentalium.",
  whyItMatters:
    "Eleven questions in the bank, three of them on the cockroach. Learn the counts and names below; there is no working to do.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbihi-annelids",
      name: "Annelids",
      intuition:
        "Annelids are ringed worms; earthworms and leeches carry both sexes, and the sea worm Nereis grows special segments to breed.",
      definition:
        "- **Oligochaeta** (earthworms) and **Hirudinea** (leeches) are **hermaphrodite** (द्विलिंगी); Polychaeta have separate sexes.\n" +
        "- The earthworm excretes through **nephridia**, as the cockroach does through Malpighian tubules.\n" +
        "- In *Heteronereis* the posterior segments that bear gonads are **epitokes**.\n" +
        "- Orders: Indian earthworm **Opisthopora**, cattle leech **Gnathobdellida**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Hermaphrodite classes of Annelida", "Oligochaeta and Hirudinea"], pyqExampleId: "8ffb9dd6-305e-489c-9a16-f9977bcbe906" },
          { cells: ["Cockroach : Malpighian tubules :: Earthworm : ?", "Nephridium"], pyqExampleId: "99757341-de32-4c9a-beb6-2436f34ea498" },
          { cells: ["Gonad-bearing segments of Heteronereis", "Epitoke"], pyqExampleId: "d4dff4c0-c079-46d9-8ea9-06e99f428d61" },
        ],
      },
      pyqExampleId: "8ffb9dd6-305e-489c-9a16-f9977bcbe906",
      selfCheckExample: {
        prompt: "What are the ordinary, non-breeding segments of Heteronereis called?",
        steps: ["The gonad-bearing segments are epitokes.", "The others are atokes."],
        answer: "Atokes.",
      },
      practiceSet: [{ prompt: "What is the excretory organ of the earthworm?", answer: "Nephridium" }],
      traps: [
        {
          title: "Polychaetes have separate sexes",
          body: "Any option with **Polychaeta** is wrong. The hermaphrodite pair is **Oligochaeta and Hirudinea**.",
        },
        {
          title: "Not the kidney",
          body: "Kidneys belong to vertebrates. The earthworm's excretory organ is the **nephridium**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbihi-arthropods",
      name: "Arthropods",
      intuition:
        "Arthropods have jointed legs and a hard outer skeleton; the cockroach is the type the textbooks dissect.",
      definition:
        "- The cockroach abdomen has **10 terga and 9 sterna**. The genus name *Periplaneta* was given by **Burmeister (1838)**.\n" +
        "- A **crab** has 2 pairs of antennae, stalked compound eyes, gills and 3 or more pairs of mouthparts.\n" +
        "- ***Peripatus*** has **14 to 43 pairs** of legs.\n" +
        "- The **silverfish** lives among **old books**.\n" +
        "- Orders: honey bee **Hymenoptera**, bedbug **Hemiptera**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Terga and sterna in the cockroach abdomen", "10 terga, 9 sterna"], pyqExampleId: "8d211d44-5c0d-412f-a692-f44dfffbe08f" },
          { cells: ["Named the genus Periplaneta", "Burmeister, 1838"], pyqExampleId: "d33122ae-4c5f-47a8-886d-a0240f6505e6" },
          { cells: ["Arthropod with 2 pairs of antennae, stalked eyes, gills", "Crab"], pyqExampleId: "f79f7114-495a-4eae-b7e4-8b471e6a706e" },
          { cells: ["Legs of Peripatus", "14 to 43 pairs"], pyqExampleId: "d417acff-72a7-44aa-bf9e-90c250096485" },
          { cells: ["Where silverfish live", "Among old books"], pyqExampleId: "ee3e3175-debd-4ffd-8779-e59a56824d00" },
          { cells: ["Earthworm, cattle leech, honey bee, bedbug", "Opisthopora, Gnathobdellida, Hymenoptera, Hemiptera"], pyqExampleId: "35213b6c-ebea-4ba2-ad24-979716ecd274" },
        ],
      },
      pyqExampleId: "8d211d44-5c0d-412f-a692-f44dfffbe08f",
      selfCheckExample: {
        prompt: "To which order does the honey bee belong?",
        steps: ["Bees, wasps and ants share membranous wings.", "That order is Hymenoptera."],
        answer: "Hymenoptera.",
      },
      practiceSet: [{ prompt: "How many sterna are in a cockroach's abdomen?", answer: "9" }],
      traps: [
        {
          title: "One sternum fewer",
          body: "The cockroach has **10 terga** but only **9 sterna**. The option 10 and 10 forgets that the last sternum is missing.",
        },
        {
          title: "Gills point to a crab",
          body: "Butterflies, centipedes and scorpions breathe air. **Gills** and **two pairs of antennae** mark the crustacean, the **crab**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbihi-molluscs",
      name: "Molluscs",
      intuition:
        "Molluscs are soft-bodied, most with a shell; the number of shell pieces separates the classes.",
      definition:
        "- **Gastropoda** (snails) have a **single-valved** shell.\n" +
        "- ***Dentalium***, the tusk shell, belongs to **Mollusca**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Shell of a gastropod", "Single-valved"], pyqExampleId: "c116b5d0-402c-498d-8133-3b91a4c9f455" },
          { cells: ["Phylum of Dentalium", "Mollusca"], pyqExampleId: "be89b035-2242-4696-81ab-9ecff03ebe1c" },
        ],
      },
      pyqExampleId: "be89b035-2242-4696-81ab-9ecff03ebe1c",
      selfCheckExample: {
        prompt: "A mussel has a shell in two halves. Is it a gastropod?",
        steps: ["Gastropods have one shell.", "A two-valved shell marks a bivalve."],
        answer: "No, it is a bivalve.",
      },
      practiceSet: [{ prompt: "How many valves does a snail's shell have?", answer: "One" }],
      traps: [
        {
          title: "Single, not double",
          body: "Double-valved shells belong to the **bivalves**. Snails, the **gastropods**, carry a **single** shell.",
        },
        {
          title: "Tusk shell is a mollusc",
          body: "Dentalium's long tube looks like a worm's tube, but it is a **shell**: Mollusca, not Annelida.",
        },
      ],
    },
  ],
};
