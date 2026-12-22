import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_PREPARATION_NOTE: SubtopicNote = {
  subtopicName: "Preparation of Colloids",
  title: "Preparing Colloids: Bredig's Arc and Chemical Methods",
  oneLineDefinition:
    "Metal sols are made by striking an electric arc between metal electrodes under water (Bredig's arc method); other sols come from chemical reactions such as double decomposition, oxidation, reduction and hydrolysis.",
  whyItMatters:
    "1 question, from the 2020 Rajasthan Board paper on the old syllabus: draw a labelled diagram of the electrical dispersion method. That is Bredig's arc method, and the marks are in the labels, so learn the set-up part by part.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-electric-arc",
      name: "Bredig's arc method and chemical methods",
      intuition:
        "You cannot grind gold into pieces small enough for a sol. So you boil it instead: an electric arc is hot enough to turn a little of the metal into vapour, and the cold water around it at once turns that vapour back into tiny solid specks. Too small to settle, the specks stay spread through the water.",
      definition:
        "- **Bredig's arc method** (electrical dispersion): an electric arc is struck between two electrodes of the metal dipped in the dispersion medium. The heat vaporises the metal, and the vapour condenses into particles of colloidal size. It involves **both dispersion and condensation**.\n" +
        "- Used for sols of metals such as gold, silver and platinum.\n" +
        "- The diagram, part by part: a beaker of water (the dispersion medium, with a trace of alkali to keep the sol stable); two metal rods dipping into it, their tips close together; the arc between the tips; the beaker standing in an ice bath; the rods joined to a high voltage supply.\n" +
        "- **Chemical methods** build the particles up from molecules:\n" +
        "- Double decomposition: \\(\\text{As}_2\\text{O}_3 + 3\\text{H}_2\\text{S} \\rightarrow \\text{As}_2\\text{S}_3\\ (\\text{sol}) + 3\\text{H}_2\\text{O}\\)\n" +
        "- Oxidation: \\(\\text{SO}_2 + 2\\text{H}_2\\text{S} \\rightarrow 3\\text{S}\\ (\\text{sol}) + 2\\text{H}_2\\text{O}\\)\n" +
        "- Reduction: \\(2\\text{AuCl}_3 + 3\\text{HCHO} + 3\\text{H}_2\\text{O} \\rightarrow 2\\text{Au}\\ (\\text{sol}) + 3\\text{HCOOH} + 6\\text{HCl}\\)\n" +
        "- Hydrolysis: \\(\\text{FeCl}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{Fe(OH)}_3\\ (\\text{sol}) + 3\\text{HCl}\\)\n" +
        "- **Peptization:** a fresh precipitate is turned into a sol by shaking it with the medium and a little electrolyte.",
      table: {
        columns: ["Label on the diagram", "Why it is there"],
        rows: [
          { cells: ["Metal electrodes (gold, silver or platinum)", "The metal that will form the sol"], pyqExampleId: "02c349a2-f93d-40a1-8b80-f89840ad0e2a", noteAmber: "Rajasthan Board 2020 asked for this labelled diagram." },
          { cells: ["Electric arc between the tips", "Its heat turns the metal into vapour"] },
          { cells: ["Water with a trace of alkali", "The dispersion medium that holds the sol"] },
          { cells: ["Ice bath around the vessel", "Keeps the medium cold so the vapour condenses"] },
          { cells: ["High voltage supply", "Strikes and keeps up the arc"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Write the equation for making a sol of sulphur by passing hydrogen sulphide into a solution of sulphur dioxide, and name the method.",
        steps: [
          "Hydrogen sulphide reduces sulphur dioxide, and both end up as free sulphur.",
          "\\(\\text{SO}_2 + 2\\text{H}_2\\text{S} \\rightarrow 3\\text{S}\\ (\\text{sol}) + 2\\text{H}_2\\text{O}\\)",
          "Check: 3 S, 2 O and 4 H on each side.",
          "The sulphur of H₂S is oxidised, so the book calls this the oxidation method.",
        ],
        answer: "\\(\\text{SO}_2 + 2\\text{H}_2\\text{S} \\rightarrow 3\\text{S}\\ (\\text{sol}) + 2\\text{H}_2\\text{O}\\), the oxidation method.",
      },
      practiceSet: [
        { prompt: "Which kind of sols are made by Bredig's arc method?", answer: "Sols of metals such as gold, silver and platinum" },
        { prompt: "In Bredig's arc method, which step is the condensation?", answer: "The metal vapour cooling in the cold water into colloid-sized particles" },
        { prompt: "How is a ferric hydroxide sol made by hydrolysis?", answer: "By adding ferric chloride to boiling water: \\(\\text{FeCl}_3 + 3\\text{H}_2\\text{O} \\rightarrow \\text{Fe(OH)}_3 + 3\\text{HCl}\\)" },
      ],
      pyqExampleId: "02c349a2-f93d-40a1-8b80-f89840ad0e2a",
      traps: [
        {
          title: "An unlabelled sketch",
          body: "The diagram question is marked on its labels. Name the metal electrodes, the arc, the dispersion medium, the ice bath and the supply.",
        },
        {
          title: "Pure dispersion only",
          body: "Bredig's arc is listed with dispersion methods, yet it involves condensation too: the metal is vaporised first and then condenses.",
        },
        {
          title: "Bredig's arc for a sulphur sol",
          body: "The arc needs electrodes of the metal itself, so it gives metal sols. Sulphur and arsenious sulphide sols come from chemical methods.",
        },
      ],
    },
  ],
};
