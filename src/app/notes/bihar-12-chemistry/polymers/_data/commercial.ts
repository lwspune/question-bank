import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_PO_COMMERCIAL_NOTE: SubtopicNote = {
  subtopicName: "Polymers of Commercial Importance",
  title: "Commercial Polymers: Monomers and Uses",
  oneLineDefinition:
    "Each commercial polymer comes from known monomers: Teflon from tetrafluoroethene, nylon-6,6 from adipic acid and hexamethylenediamine, PVC from vinyl chloride, Buna-N from butadiene and acrylonitrile; each has a use that follows from its properties.",
  whyItMatters:
    "4 questions: three from 2024 and one from 2026. The 2024 MCQs ask which is a natural rubber, a raw material for nylon and the polymer of F₂C=CF₂; a 2026 short answer asks what Buna-N rubber is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcpo-monomers",
      name: "Monomers of common polymers",
      intuition:
        "Most questions here are a polymer matched to its monomer. Read the polymer's name for a clue: poly-vinyl-chloride is made of vinyl chloride, poly-tetra-fluoro-ethene of tetrafluoroethene.",
      definition:
        "- **Polythene:** ethene. **PVC:** vinyl chloride CH₂=CHCl. **Polystyrene:** styrene.\n" +
        "- **Teflon:** tetrafluoroethene **CF₂=CF₂**; non-stick, heat and chemical resistant.\n" +
        "- **Nylon-6,6:** **adipic acid** HOOC(CH₂)₄COOH + hexamethylenediamine; fibres, ropes, bristles.\n" +
        "- **Nylon-6:** caprolactam. **Terylene:** ethylene glycol + terephthalic acid.\n" +
        "- **Bakelite:** phenol + formaldehyde. **Glyptal:** ethylene glycol + phthalic acid.",
      table: {
        columns: ["Polymer", "Monomer(s)", "Use"],
        rows: [
          { cells: ["Teflon", "CF₂=CF₂", "Non-stick coating"] },
          { cells: ["PVC", "CH₂=CHCl", "Pipes, raincoats"] },
          { cells: ["Nylon-6,6", "Adipic acid + hexamethylenediamine", "Fibres, ropes"] },
          { cells: ["Terylene", "Ethylene glycol + terephthalic acid", "Fabrics"] },
          { cells: ["Bakelite", "Phenol + formaldehyde", "Switches, handles"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the monomer of PVC?", answer: "Vinyl chloride, CH₂=CHCl" },
        { prompt: "Which polymer is made from caprolactam?", answer: "Nylon-6" },
        { prompt: "Which polymer is used to coat non-stick pans?", answer: "Teflon" },
      ],
      pyqExampleId: "b4dcc320-82ce-4358-b7ae-0d98e5aeb02b",
      traps: [
        {
          title: "Butadiene as a nylon raw material",
          body: "Butadiene makes rubbers. Nylon-6,6 is made from ADIPIC ACID and hexamethylenediamine.",
        },
        {
          title: "Glyptal from CF₂=CF₂",
          body: "CF₂=CF₂ gives Teflon. Glyptal is a polyester of ethylene glycol and phthalic acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcpo-buna",
      name: "Rubbers in use: Buna-N and natural rubber",
      intuition:
        "Natural rubber swells in petrol and oil. Putting the polar CN group of acrylonitrile into the chain makes Buna-N shrug off oil, which is why fuel hoses and oil seals are made of it.",
      definition:
        "- **Natural rubber** is polyisoprene; the option naming 'isoprene' points to it.\n" +
        "- **Buna-N:** copolymer of 1,3-butadiene and acrylonitrile: \\(n\\,\\text{CH}_2\\text{=CH-CH=CH}_2 + n\\,\\text{CH}_2\\text{=CHCN} \\rightarrow\\) Buna-N.\n" +
        "- Resists petrol, lubricating oil and organic solvents: **oil seals, fuel hoses, tank linings**.\n" +
        "- **Buna-S:** butadiene + styrene; tyres, footwear soles.\n" +
        "- **Neoprene:** resists oils and heat; conveyor belts, gaskets.",
      table: {
        columns: ["Rubber", "Special property", "Use"],
        rows: [
          { cells: ["Natural (vulcanised)", "Elastic", "Tyres, rubber goods"] },
          { cells: ["Buna-N", "Resists oil and petrol", "Oil seals, fuel hoses"] },
          { cells: ["Buna-S", "Hard wearing", "Tyres, shoe soles"] },
          { cells: ["Neoprene", "Resists oil and heat", "Conveyor belts, gaskets"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are fuel hoses made of Buna-N?", answer: "It resists petrol and oil" },
        { prompt: "Which synthetic rubber is used in shoe soles?", answer: "Buna-S" },
        { prompt: "Is nitrocellulose a rubber?", answer: "No: it is a modified cellulose" },
      ],
      pyqExampleId: "f5ac4c77-a1eb-43a2-9f58-73fb0763a843",
      traps: [
        {
          title: "Buna-N made with styrene",
          body: "Buna-N uses ACRYLONITRILE; Buna-S uses styrene.",
        },
        {
          title: "Polyethylene or bakelite as rubber",
          body: "Polyethylene is a plastic and bakelite a thermoset. The rubber option is the one naming isoprene.",
        },
      ],
    },
  ],
};
