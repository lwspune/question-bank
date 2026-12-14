import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_PISTIL_NOTE: SubtopicNote = {
  subtopicName: "Pollen-Pistil Interaction",
  title: "Pollen-Pistil Interaction",
  oneLineDefinition:
    "How the stigma recognises and accepts compatible pollen, the events from pollen landing to the tube entering a synergid, incompatibility, and artificial hybridization.",
  whyItMatters:
    "2 questions, both from the textbook exercise: the part of the gynoecium that decides whether pollen is compatible, and why incompatibility is a natural barrier to the fusion of gametes. No board paper from 2024 to 2026 asked from this page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-pollen-recognition",
      name: "Events of pollen-pistil interaction",
      intuition:
        "Many kinds of pollen land on a stigma, but the stigma checks each one like a gatekeeper. Pollen of the right species is let in and fed; it germinates and its tube grows all the way to the embryo sac. Wrong pollen is turned away at the door.",
      definition:
        "- **Pollen-pistil interaction** is the interaction of pollen grains with the sporophytic tissue (stigma). It **begins with pollination and ends with fertilization**: all events from pollen landing on the stigma to the pollen tube entering the ovule (synergid).\n" +
        "- Pollination does not guarantee the right pollen; wrong kinds also land on the stigma. The **pistil recognises and accepts compatible pollen of the same species** and discards the wrong kind.\n" +
        "- Compatibility and incompatibility are decided by **special proteins**. The process is pollen **recognition**, followed by **promotion or inhibition** of the pollen.\n" +
        "- The stigmatic surface provides what the pollen needs to germinate. Intense competition develops even among compatible pollen grains.\n" +
        "- Pollen can also be made to germinate in a **synthetic medium**: **sucrose** induces germination and tube growth, and **boric acid** helps and speeds up germination.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1. Landing", "Pollen grains, right and wrong, land on the stigma"] },
          { cells: ["2. Recognition", "The stigma accepts compatible pollen of the same species and refuses wrong or incompatible pollen; special proteins decide"] },
          { cells: ["3. Germination", "Compatible pollen absorbs water and nutrients from the stigma surface and forms a pollen tube"] },
          { cells: ["4. Growth in the style", "The tube's growth through the style is directed by specific chemicals"] },
          { cells: ["5. Entry", "The tube is pushed through the ovule and reaches the embryo sac"] },
          { cells: ["6. Release", "The tube tip enters one synergid and ruptures, releasing its contents"] },
        ],
      },
      pyqExampleId: "88b3b8b2-4a8d-4933-ad2a-53e98784b0da",
      selfCheckExample: {
        prompt: "Which two substances help pollen grains germinate in a synthetic medium, and what does each do?",
        steps: [
          "Sucrose induces pollen germination and the growth of the tube in vitro.",
          "Adding boric acid facilitates and speeds up germination.",
        ],
        answer: "Sucrose (induces germination and tube growth) and boric acid (helps and speeds up germination).",
      },
      practiceSet: [
        { prompt: "With which event does pollen-pistil interaction begin, and with which does it end?", answer: "It begins with pollination and ends with fertilization" },
        { prompt: "What does compatible pollen absorb from the surface of the stigma?", answer: "Water and nutrients" },
        { prompt: "What directs the growth of the pollen tube through the style?", answer: "Specific chemicals" },
      ],
      traps: [
        {
          title: "Name the deciding substance",
          body: "Saying \"the stigma accepts the right pollen\" is half an answer. Add that **special proteins** decide compatibility, and that only pollen of the **same species** germinates.",
        },
        {
          title: "The interaction does not stop at the stigma",
          body: "It covers every event up to the pollen tube entering a **synergid** of the embryo sac, not just the landing and germination.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-incompatibility",
      name: "Incompatibility and artificial hybridization",
      intuition:
        "Incompatibility is the plant's own filter: a physiological check makes sure only pollen of the same species, and sometimes only pollen of another plant, can go on to fertilize. Plant breeders do the opposite job by hand: they pick the exact pollen they want and keep every other pollen away.",
      definition:
        "- **Incompatibility:** the stigma refuses wrong or incompatible pollen; a **physiological mechanism** lets only **intraspecific** pollen germinate. Incompatible pollen does not reach the egg, so unsuitable gametes never fuse.\n" +
        "- **Self incompatibility (self sterility):** a **genetic mechanism** stops pollen germinating on the stigma of the **same flower** (tobacco, *Thea*).\n" +
        "- **Artificial hybridization**, a major approach in crop improvement: only the **desired pollen** is hand pollinated and used for fertilization, through **emasculation and bagging**. In breeding programmes plants such as wheat and rice are hand pollinated to make sure of cross pollination between chosen varieties.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          { cells: ["Incompatibility", "Pistil rejects pollen of the wrong type; only intraspecific pollen germinates", "Pollen of another species fails on the stigma"] },
          { cells: ["Self incompatibility (self sterility)", "Genetic mechanism inhibits pollen germination on the stigma of the same flower", "Tobacco, *Thea*"] },
          { cells: ["Artificial hybridization", "Only desired pollen is hand pollinated, through emasculation and bagging", "Hand pollination of selected varieties of wheat and rice"] },
        ],
      },
      pyqExampleId: "127c4087-cd81-4fa0-8dad-ad6682719d4d",
      selfCheckExample: {
        prompt: "Name one plant that shows self incompatibility, and say whether the mechanism is genetic or structural.",
        steps: [
          "Tobacco and *Thea* show self incompatibility.",
          "Self incompatibility is a genetic mechanism that stops pollen germinating on the same flower's stigma.",
        ],
        answer: "Tobacco (or *Thea*); the mechanism is genetic.",
      },
      practiceSet: [
        { prompt: "By which two procedures is artificial hybridization carried out?", answer: "Emasculation and bagging" },
        { prompt: "What is self incompatibility also called?", answer: "Self sterility" },
        { prompt: "Name two crops hand pollinated in breeding programmes.", answer: "Wheat and rice" },
      ],
      traps: [
        {
          title: "Explain why it is a barrier",
          body: "To explain \"incompatibility is a natural barrier\", say that incompatible pollen does not germinate, so its male gametes never reach the egg. Defining incompatibility alone does not justify the statement.",
        },
        {
          title: "Self incompatibility is genetic",
          body: "Herkogamy is a **physical** barrier; self incompatibility is a **genetic** one. Do not call self incompatibility a structural device.",
        },
      ],
    },
  ],
};
