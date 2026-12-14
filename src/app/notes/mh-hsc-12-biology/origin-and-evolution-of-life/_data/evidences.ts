import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OE_EVIDENCES_NOTE: SubtopicNote = {
  subtopicName: "Evidences of Organic Evolution",
  title: "Evidences of Evolution: Fossils, Homologous, Analogous and Vestigial Organs",
  oneLineDefinition:
    "The proof that evolution happened: fossils and connecting links such as Archaeopteryx, homologous and analogous organs, vestigial organs and molecular evidence.",
  whyItMatters:
    "Eleven questions, five from the board: vestigial organs (2024), molecular evidence and Seymouria (2025), Archaeopteryx and analogous organs (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscboe-palaeontology",
      name: "Fossils and connecting links",
      intuition:
        "Rocks are a history book written in layers. The lower, older layers hold simpler life, the upper layers more advanced life, and a few fossils sit right between two groups.",
      definition:
        "**Palaeontology** is the study of ancient life with the help of **fossils**, the dead remains of plants and animals preserved in geological layers. Fossils give the **most direct evidence** of evolution; primitive forms lie in older, lower layers and advanced forms in upper layers.\n\n" +
        "**Types of fossils:** actual remains (Woolly Mammoth in Siberian ice, insects in amber), moulds (footprints), casts and compressions.\n\n" +
        "**Significance of fossils:** they help reconstruct phylogeny, show the forms of extinct animals and their habits, and record **missing links**.\n\n" +
        "**Connecting (missing) links** are fossil forms intermediate between two groups: *Seymouria* (amphibians and reptiles) and *Archaeopteryx* (reptiles and birds).\n\n" +
        "*Archaeopteryx lithographica*, a crow-sized toothed bird from Jurassic rocks of Germany:\n" +
        "- **Reptilian characters:** long tail, claws and scales; jaws with teeth; sternum without keel; solid (non-pneumatic) bones; abdominal ribs.\n" +
        "- **Avian characters:** feathers; forelimbs modified into wings; jaws modified into a beak; fused skull bones; large rounded cranium; bird-like limb bones.",
      table: {
        columns: ["Connecting link", "Between"],
        rows: [
          { cells: ["*Seymouria*", "Amphibians and reptiles"], pyqExampleId: "6bd441a4-3280-4481-89c8-b3ff636c81bc" },
          { cells: ["*Archaeopteryx*", "Reptiles and birds"], pyqExampleId: "e4b42505-89ce-4ac4-a870-1e978dd1aad1" },
          { cells: ["Fossils in general", "Direct record of past life"], pyqExampleId: "964001c3-c8c4-473a-bd6e-18a8fe60e443" },
        ],
      },
      pyqExampleId: "c4e48907-4039-42f3-88da-32c4df7360b7",
      selfCheckExample: {
        prompt: "A fossil has feathers and wings but also teeth and a long bony tail. What is it, and which two groups does it link?",
        steps: ["Feathers and wings are bird characters.", "Teeth and a long tail are reptile characters."],
        answer: "*Archaeopteryx*, linking reptiles and birds.",
      },
      practiceSet: [
        { prompt: "What is palaeontology?", answer: "The study of ancient life with the help of fossils" },
        { prompt: "Name the connecting link between amphibians and reptiles.", answer: "*Seymouria*" },
        { prompt: "Give two reptilian characters of *Archaeopteryx*.", answer: "Any two: long tail, teeth, claws, scales, keel-less sternum, solid bones" },
      ],
      traps: [
        {
          title: "Teeth and tail are reptilian",
          body: "In *Archaeopteryx*, **teeth, a long tail, claws and solid bones** are reptilian. **Feathers, wings and a beak** are avian. Do not list teeth as a bird feature.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-homologous-analogous",
      name: "Homologous and analogous organs",
      intuition:
        "A bat's wing and your arm look different but have the same bones inside: same plan, different job. A bat's wing and a butterfly's wing do the same job but are built from nothing alike.",
      definition:
        "- **Homologous organs:** structurally **similar** (same basic plan and origin) but perform **different functions**. They show **common ancestry** and **divergent evolution** (adaptive radiation). Examples: forelimbs of lizard, bird, bat, horse, whale and man (all with humerus, radius-ulna, carpals, metacarpals, phalanges); vertebrate heart and brain; thorns of *Bougainvillea* and tendrils of *Cucurbita*.\n" +
        "- **Analogous organs:** structurally **dissimilar** but **functionally similar**. They show **convergent evolution** and do not trace common ancestry. Examples: wings of butterfly and bird (or bat); eye of octopus and of mammals; flippers of penguin and dolphin; sweet potato (root) and potato (stem).",
      table: {
        columns: ["Pair", "Homologous or analogous"],
        rows: [
          { cells: ["Forelimbs of whale and bat", "Homologous"] },
          { cells: ["Flippers of dolphin and penguin", "Analogous"], pyqExampleId: "cb07b685-99f4-49ef-bbcb-62bf403b40b1" },
          { cells: ["Wings of butterfly and bat", "Analogous"], pyqExampleId: "9c0eccc0-2b52-4f13-a995-7ca71987916f" },
          { cells: ["Thorn of Bougainvillea and tendril of Cucurbita", "Homologous"], pyqExampleId: "6b04e8ff-e3d5-472f-89ff-c9ed0a85c58c" },
        ],
      },
      pyqExampleId: "5fffa2b4-1b53-448b-a720-2640a94beaa1",
      selfCheckExample: {
        prompt: "The eye of an octopus and the eye of a man both see, but their retina and lens develop differently. Homologous or analogous?",
        steps: ["Same function, vision.", "Different structure and origin."],
        answer: "Analogous.",
      },
      practiceSet: [
        { prompt: "What are homologous organs?", answer: "Organs structurally similar but performing different functions" },
        { prompt: "Analogous organs lead to which type of evolution?", answer: "Convergent evolution" },
        { prompt: "Are sweet potato and potato homologous or analogous?", answer: "Analogous: one is a root, the other a stem, both store starch" },
      ],
      traps: [
        {
          title: "Judge by structure, not by job",
          body: "**Same structure, different job = homologous** (divergent). **Different structure, same job = analogous** (convergent). A pair that does the same job is not homologous on that ground.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscboe-vestigial-molecular",
      name: "Vestigial organs and molecular evidence",
      intuition:
        "Some body parts are leftovers: still there, no longer useful, but working fully in related animals. And at the level of molecules, all life uses the same cell, the same DNA and the same ATP.",
      definition:
        "**Vestigial organs** are imperfectly developed, **non-functional**, degenerate structures that were functional in ancestors or related animals. In man:\n" +
        "- vestigial **nictitating membrane** (plica semilunaris);\n" +
        "- **wisdom teeth** (third molars);\n" +
        "- **coccyx** (tail bone), reduced because of erect posture;\n" +
        "- **vermiform appendix** and caecum, functional in herbivores for digesting cellulose.\n\n" +
        "They show that man descended from simpler primates.\n\n" +
        "**Molecular evidences:**\n" +
        "- The **cell** is the basic unit of life in all organisms.\n" +
        "- **Similar proteins and genetic material** doing similar functions in diverse organisms show common ancestry.\n" +
        "- Basic **metabolic activities** occur in a similar way in all organisms.\n" +
        "- **ATP** is the energy source in all living organisms.",
      table: {
        columns: ["Evidence", "Examples"],
        rows: [
          { cells: ["Vestigial organs in man", "Nictitating membrane, wisdom teeth, coccyx, appendix"], pyqExampleId: "e6d14777-af6b-464a-a5f2-39f3b5db3b63" },
          { cells: ["Molecular evidence", "Same cell plan, similar DNA and proteins, ATP"], pyqExampleId: "36660264-fb89-4625-b956-3369ba2526a9" },
        ],
      },
      pyqExampleId: "0bb84773-e90a-4e19-97bf-0d71b325d81b",
      selfCheckExample: {
        prompt: "The caecum is large and working in a cow but small in man. Why is it called vestigial in man?",
        steps: ["In herbivores it digests cellulose.", "Man eats cooked food and the organ has lost that function."],
        answer: "It is non-functional in man but functional in related animals, so it is vestigial.",
      },
      practiceSet: [
        { prompt: "Give two vestigial organs of man.", answer: "Any two: nictitating membrane, wisdom teeth, coccyx, vermiform appendix" },
        { prompt: "Give two molecular evidences of evolution.", answer: "Any two: cell as the basic unit, similar proteins and DNA, similar metabolism, ATP as energy source" },
      ],
      traps: [
        {
          title: "Vestigial means useless here, useful elsewhere",
          body: "A vestigial organ is non-functional **in this organism** but functional in **related animals or ancestors**. An organ that was never functional in any relative is not vestigial.",
        },
      ],
    },
  ],
};
