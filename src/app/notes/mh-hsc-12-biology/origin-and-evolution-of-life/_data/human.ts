import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_HUMAN_NOTE: SubtopicNote = {
  subtopicName: "Human Evolution",
  title: "Human Evolution: From Dryopithecus to Homo sapiens",
  oneLineDefinition:
    "The stages of human evolution with their common names, places and cranial capacities, and the skeletal features of Homo erectus.",
  whyItMatters:
    "Nine questions, four from the board: ordering stages by cranial capacity (2024), the skeletal features of Homo erectus (asked twice in 2026) and Neanderthal man's 1400 cc (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-hominid-stages",
      name: "Stages of human evolution",
      intuition:
        "Walk down the line from ape-like ancestors to us and watch one number climb: the brain size, from about 500 cc to about 1450 cc.",
      definition:
        "Man evolved from a tree-dwelling, shrew-like ancestor; we are most closely related to gibbons, chimpanzees and gorillas. **Cranial capacity** increased over time, and a large frontal lobe gave a high forehead.\n\n" +
        "- *Dryopithecus*: ape-like ancestor, Miocene, 20 to 25 million years ago, Lake Victoria.\n" +
        "- *Ramapithecus*: man-like ape, Haritalyangar (Himachal Pradesh), Shivalik hills.\n" +
        "- *Australopithecus*: **connecting link between ape and man**, the **man with ape brain**; walked upright; 450 to 600 cc; Ethiopia, Kenya, Tanzania.\n" +
        "- *Homo habilis*: the **handy man**, Olduvai Gorge; 650 to 800 cc; made stone tools.\n" +
        "- *Homo erectus*: the **ape man**, Java and Peking; about 900 cc; used fire.\n" +
        "- Neanderthal man: advanced prehistoric man, Neanderthal valley, Germany; **1400 cc**; buried the dead, used hides and flint tools.\n" +
        "- *Homo sapiens*: **modern man**; about **1450 cc**; cave art about 18,000 years ago.",
      table: {
        columns: ["Stage", "Known as", "Cranial capacity"],
        rows: [
          { cells: ["*Australopithecus*", "Man with ape brain, connecting link", "450 to 600 cc"], pyqExampleId: "1abb3a8a-5c6a-42fe-b357-ec9eefb23e24" },
          { cells: ["*Homo habilis*", "Handy man", "650 to 800 cc"] },
          { cells: ["*Homo erectus*", "Ape man", "About 900 cc"] },
          { cells: ["Neanderthal man", "Advanced prehistoric man", "1400 cc"], pyqExampleId: "8e223972-31a8-4cd4-aa48-7a499c75a826" },
          { cells: ["*Homo sapiens*", "Modern man", "About 1450 cc"], pyqExampleId: "3c313363-8bb3-463d-9990-bcd0381b1f7d" },
        ],
      },
      pyqExampleId: "84ddbf0b-b388-411a-b70d-fc62ab940517",
      selfCheckExample: {
        prompt: "Arrange *Homo erectus*, *Australopithecus*, *Homo sapiens* and Neanderthal man in increasing cranial capacity.",
        steps: ["*Australopithecus* 450 to 600 cc, *Homo erectus* about 900 cc.", "Neanderthal 1400 cc, *Homo sapiens* about 1450 cc."],
        answer: "*Australopithecus*, *Homo erectus*, Neanderthal man, *Homo sapiens*.",
      },
      practiceSet: [
        { prompt: "Which ancestor is called the man with ape brain?", answer: "*Australopithecus*" },
        { prompt: "What is the scientific name of modern man?", answer: "*Homo sapiens*" },
        { prompt: "Which stage is called the handy man?", answer: "*Homo habilis*" },
      ],
      traps: [
        {
          title: "Neanderthal 1400, modern man 1450",
          body: "The two figures are close: Neanderthal man has **1400 cc** and *Homo sapiens* about **1450 cc**. *Homo erectus* is about 900 cc.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-homo-erectus-apes",
      name: "Homo erectus and the features of apes",
      intuition:
        "*Homo erectus* stood upright like us but still had an ape's face: a jutting jaw, no chin and heavy brows.",
      definition:
        "Skeletal features of *Homo erectus* (ape man, fossils from Java and Peking, about 1.5 million years ago):\n" +
        "- cranial capacity about **900 cc**;\n" +
        "- height about 5 feet, **erect posture**;\n" +
        "- **prognathous** (projecting) face;\n" +
        "- **chin absent**;\n" +
        "- **bony brow ridges** over the eyes;\n" +
        "- used **fire**.\n\n" +
        "**Apes** (gibbon, orangutan, gorilla, chimpanzee) are **tailless**; they have a prognathous face, no chin, and forelimbs longer than hind limbs. A tail is a monkey feature, not an ape's.\n\n" +
        "DNA differs by only about **2.5%** between chimpanzee and man, and about **10%** between monkey and man.",
      table: {
        columns: ["Feature", "Ape or not"],
        rows: [
          { cells: ["Prognathous face", "Ape feature"] },
          { cells: ["Chin absent", "Ape feature"] },
          { cells: ["Tail present", "Not an ape feature (apes are tailless)"], pyqExampleId: "7b640948-4e7e-4083-8791-31407bb148b4" },
          { cells: ["Erect posture, 900 cc, used fire", "*Homo erectus*"], pyqExampleId: "56029df2-5b0b-4a43-9a5a-fe44282239de" },
        ],
      },
      pyqExampleId: "2d54a252-c04c-40f2-81bd-84e6931ac163",
      selfCheckExample: {
        prompt: "Name three skeletal features of *Homo erectus* that are still ape-like.",
        steps: ["Look at the face and skull, not the posture."],
        answer: "Prognathous face, absent chin and bony brow ridges.",
      },
      practiceSet: [
        { prompt: "What was the cranial capacity of *Homo erectus*?", answer: "About 900 cc" },
        { prompt: "Where were fossils of *Homo erectus* found?", answer: "Java and Peking" },
        { prompt: "Which feature is not shown by apes: tail or prognathous face?", answer: "Tail; apes are tailless" },
      ],
      traps: [
        {
          title: "Apes have no tail",
          body: "**Monkeys** have tails; **apes** do not. An option saying \"tail is present\" is the one apes do **not** show.",
        },
      ],
    },
  ],
};
