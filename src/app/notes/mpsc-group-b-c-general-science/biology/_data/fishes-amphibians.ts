import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_BI_FISHES_AMPHIBIANS_NOTE: SubtopicNote = {
  subtopicName: "Fishes and Amphibians",
  title: "Fishes and Amphibians",
  oneLineDefinition:
    "The jawless lamprey, cartilaginous and bony fishes, what makes a fish a fish, and the three orders of amphibians with salamanders and caecilians.",
  whyItMatters:
    "Thirteen questions in the bank, four of them on salamanders or caecilians. Learn the three amphibian orders and one feature of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgbifa-fishes",
      name: "Fishes",
      intuition:
        "The lamprey has no jaws, sharks have a skeleton of cartilage, and most other fishes have bone.",
      definition:
        "- **Agnatha** (jawless, most primitive vertebrates): ***Petromyzon***, the lamprey. Its **salivary glands** secrete an anticoagulant.\n" +
        "- **Shark**: cartilaginous skeleton, **ventral mouth**, **viviparous**, **placoid** scales and an **asymmetric (heterocercal) tail fin**.\n" +
        "- **Osteichthyes** (bony fishes): ***Catla***. Sharks and rays are cartilaginous.\n" +
        "- Fishes are fully **aquatic**, **cold-blooded** and **scaly**, with a **two-chambered** heart.\n" +
        "- Flying fish: ***Exocoetus***. Catfish taste with whisker-like **barbels**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Most primitive (jawless) vertebrate", "Petromyzon (lamprey)"], pyqExampleId: "af8ade7b-cc5f-4171-99ab-86ee3ffb0174" },
          { cells: ["Petromyzon's anticoagulant comes from", "Salivary gland"], pyqExampleId: "0881d9ed-c2bf-44e9-b643-4355a5fe4a1f" },
          { cells: ["True of the shark", "Ventral mouth, viviparity, cartilaginous skeleton"], pyqExampleId: "baf008d7-a129-4019-b4e5-f7bd2eab5c66" },
          { cells: ["Fish with an asymmetric tail fin", "Shark"], pyqExampleId: "24fd9ba7-fd36-4e33-aefe-a87b25dffa70" },
          { cells: ["Bony fish: shark, sting ray, Catla, electric ray", "Catla"], pyqExampleId: "44677d1f-31d9-4837-a16e-45ed185b14a2" },
          { cells: ["Why fishes are Pisces", "Aquatic, cold-blooded, scaly (not a three-chambered heart)"], pyqExampleId: "72471cbb-6ed0-421f-9262-adf668731bc6" },
          { cells: ["Flying fishes", "Exocoetus"], pyqExampleId: "45d2b40c-ed50-4e83-8fcc-7bab962a4707" },
          { cells: ["Catfish taste organs", "Barbels"], pyqExampleId: "d34a30d6-710f-4c73-93b5-2a92208cf73a" },
        ],
      },
      pyqExampleId: "baf008d7-a129-4019-b4e5-f7bd2eab5c66",
      selfCheckExample: {
        prompt: "Is a sting ray a bony or a cartilaginous fish?",
        steps: ["Rays are close relatives of sharks.", "Both have skeletons of cartilage."],
        answer: "Cartilaginous.",
      },
      practiceSet: [
        { prompt: "How many chambers does a fish's heart have?", answer: "Two" },
        { prompt: "Which fish is the lamprey's group, jawed or jawless?", answer: "Jawless (Agnatha)" },
      ],
      traps: [
        {
          title: "Shark scales are placoid",
          body: "**Cycloid** scales belong to bony fishes. A shark has **placoid** scales, so statement (c) is the one to drop.",
        },
        {
          title: "A fish heart has two chambers",
          body: "Three chambers is the amphibian heart. Leave out (b); the answer is **a, c and d**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgbifa-amphibians",
      name: "Amphibians",
      intuition:
        "Amphibians (उभयचर) were the first vertebrates on land; their three orders differ by tail and legs.",
      definition:
        "- **Amphibians** were the **first vertebrates adapted to land**.\n" +
        "- **Urodela**: tailed, with limbs, lizard-like: the **salamander**.\n" +
        "- **Anura**: frogs and toads, no tail as adults.\n" +
        "- **Apoda** (Gymnophiona): legless **caecilians**, which are **blind**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["First vertebrates adapted to land", "Amphibians"], pyqExampleId: "a922d0e6-f26b-462a-8367-296d3a9d1d9f" },
          { cells: ["Amphibian with tail and limbs", "Salamander"], pyqExampleId: "1f33fba4-d640-4941-924e-c235450db708" },
          { cells: ["Class of the salamander", "Amphibia"], pyqExampleId: "240b6744-3ba9-47cd-ab4d-ed6b48e1b31c" },
          { cells: ["Order of the lizard-like salamander", "Urodela"], pyqExampleId: "61e9fc0e-1cee-433e-bf3d-5b6fdb12acda" },
          { cells: ["Blind amphibians", "Caecilians"], pyqExampleId: "308e1c24-98ac-406e-8359-81932ff0c8ee" },
        ],
      },
      pyqExampleId: "61e9fc0e-1cee-433e-bf3d-5b6fdb12acda",
      selfCheckExample: {
        prompt: "In which order is the frog?",
        steps: ["Frogs and toads lose their tail as adults.", "Tailless amphibians form Anura."],
        answer: "Anura.",
      },
      practiceSet: [
        { prompt: "Which amphibians have no legs?", answer: "Caecilians (Apoda)" },
        { prompt: "Which were the first vertebrates on land?", answer: "Amphibians" },
      ],
      traps: [
        {
          title: "A salamander is not a reptile",
          body: "It looks like a lizard, but the **salamander** has moist skin and lays eggs in water: **Amphibia**, order **Urodela**.",
        },
        {
          title: "The blind ones are caecilians",
          body: "Frogs, toads and salamanders all see. The **blind** amphibians are the legless **caecilians**.",
        },
      ],
    },
  ],
};
