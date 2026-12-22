import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_SE_CONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Conventional Sources of Energy",
  title: "Nuclear Energy: Its Gains and Its Hazards",
  oneLineDefinition:
    "In nuclear fission a heavy nucleus such as uranium is split by a neutron and a tiny loss of mass becomes a huge amount of energy; a nuclear plant gives much energy with no smoke, but its used fuel stays radioactive and is hard to store safely.",
  whyItMatters:
    "2 questions, both short written answers on nuclear power: its hazards (2023) and why it is both an advantage and a disadvantage (2024). The paper has not set this page since 2024, so give it less time than the rest of the paper.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsse-fission",
      name: "Nuclear fission and why it gives so much energy",
      intuition:
        "Burning coal changes only the outer parts of atoms, so each atom gives a little energy. Fission breaks the centre of the atom itself, and a very small amount of lost mass turns into a very large amount of energy.",
      definition:
        "- **Nuclear fission:** the nucleus of a heavy atom, such as **uranium**, **plutonium** or **thorium**, is hit by a slow neutron and splits into lighter nuclei, releasing a great deal of energy.\n" +
        "- The mass of the products is a little **less** than the mass of the original nucleus. This lost mass becomes energy by **Einstein's equation**, E = mc².\n" +
        "- In a **nuclear power plant** the heat from a controlled chain of fission turns water into steam, which runs a turbine to make electricity.\n" +
        "- **Advantages:** a small amount of fuel gives a very large amount of energy, and the plant gives out no smoke and no carbon dioxide.",
      formula: {
        label: "Mass turned into energy",
        latex: "E = \\Delta m \\, c^2",
        symbols: [
          { symbol: "\\(E\\)", meaning: "energy released, in joules" },
          { symbol: "\\(\\Delta m\\)", meaning: "mass lost, in kilograms" },
          { symbol: "\\(c\\)", meaning: "speed of light, 3 × 10⁸ m/s" },
        ],
      },
      authoredExample: {
        prompt: "In a reactor, 1 g of mass is lost in fission. How much energy is released? Take the speed of light as \\(3 \\times 10^8\\) m/s.",
        steps: [
          "Given: \\(\\Delta m = 1\\) g \\(= 0.001\\) kg, \\(c = 3 \\times 10^8\\) m/s.",
          "Formula: \\(E = \\Delta m \\, c^2\\).",
          "Substitution: \\(E = 0.001 \\times (3 \\times 10^8)^2 = 0.001 \\times 9 \\times 10^{16}\\).",
          "\\(E = 9 \\times 10^{13}\\) J.",
        ],
        answer: "\\(9 \\times 10^{13}\\) J",
      },
      selfCheckExample: {
        prompt: "How much energy comes from a mass loss of 2 mg in fission? Take \\(c = 3 \\times 10^8\\) m/s.",
        steps: [
          "\\(\\Delta m = 2\\) mg \\(= 2 \\times 10^{-6}\\) kg.",
          "\\(E = 2 \\times 10^{-6} \\times 9 \\times 10^{16} = 1.8 \\times 10^{11}\\) J.",
        ],
        answer: "\\(1.8 \\times 10^{11}\\) J",
      },
      practiceSet: [
        { prompt: "Name two elements used as fuel in nuclear fission.", answer: "Uranium and plutonium (thorium is also used)" },
        { prompt: "What hits a uranium nucleus to start fission?", answer: "A slow neutron" },
        { prompt: "Name the nuclear power station in Karnataka.", answer: "Kaiga" },
      ],
      pyqExampleId: "e4a67668-069b-4bf7-b174-ebac88c2d0da",
      traps: [
        {
          title: "Fission and burning mixed up",
          body: "Fission splits the nucleus of an atom. Burning is a chemical change that does not touch the nucleus, so it gives far less energy.",
        },
        {
          title: "Only one side of the statement",
          body: "\"Advantageous and also disadvantageous\" wants both: at least one gain (much energy, no smoke) and at least one harm (waste, leaks, cost).",
        },
        {
          title: "Mass not changed to kilograms",
          body: "In E = mc² the mass must be in kilograms. Putting 1 g straight in as 1 makes the answer a thousand times too big.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsse-hazards",
      name: "Hazards of nuclear power",
      intuition:
        "A nuclear plant is clean while it runs, but its ash is the problem. That used fuel stays dangerous for a very long time, and nobody has a perfectly safe place to keep it.",
      definition:
        "- **Waste:** the used (spent) fuel stays **radioactive** for a very long time, so storing and disposing of it is very hard.\n" +
        "- **Accidents and leaks:** an accident or an improper store can let out harmful **nuclear radiation**, which damages living things.\n" +
        "- **Cost:** a nuclear plant is very costly to set up.\n" +
        "- **Fuel:** uranium is available only in **limited** amounts.",
      table: {
        columns: ["Hazard", "Why it matters"],
        rows: [
          { cells: ["Radioactive waste", "Stays harmful for a very long time and is hard to store"], pyqExampleId: "1f6a49c1-374b-4284-94f4-85e6c0fa0313", noteAmber: "Board 2023 asked: list the hazards of nuclear power generation" },
          { cells: ["Leaks and accidents", "Release radiation that harms people, animals and plants"] },
          { cells: ["High cost", "Plants are very expensive to build"] },
          { cells: ["Limited fuel", "Uranium is not available in large amounts"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the used fuel of a nuclear reactor hard to dispose of?", answer: "It stays radioactive for a very long time" },
        { prompt: "Give one reason why nuclear power is not used more widely in India.", answer: "The plants are very costly and uranium is limited" },
      ],
      pyqExampleId: "1f6a49c1-374b-4284-94f4-85e6c0fa0313",
      traps: [
        {
          title: "Smoke listed as a hazard",
          body: "A nuclear plant gives no smoke or carbon dioxide. Its hazards are radioactive waste, leaks, cost and limited fuel.",
        },
        {
          title: "Points without a reason",
          body: "\"List the hazards\" for more than one mark wants each hazard with a short reason, such as why the waste is a danger.",
        },
      ],
    },
  ],
};
