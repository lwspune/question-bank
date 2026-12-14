import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_MATTER_HEAT_NOTE: SubtopicNote = {
  subtopicName: "Properties of Matter and Heat",
  title: "Properties of Matter and Heat",
  oneLineDefinition:
    "Surface tension and capillarity, relative density, Bernoulli's equation, viscosity of gases, mica in an iron, engine efficiency, Fahrenheit to Celsius and heat flow in rods.",
  whyItMatters:
    "Twelve questions in the bank: seven on liquids and solids, five on heat. Capillarity and engine efficiency are the ones to learn first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphmh-fluids",
      name: "Surface tension, capillarity and flow",
      intuition:
        "A liquid's surface behaves like a stretched skin, and the same pull drags liquid up narrow tubes and fibres.",
      definition:
        "- **Surface tension** (पृष्ठताण) makes drops **spherical**, even without gravity.\n" +
        "- **Capillarity** (केशीकत्व) works blotting paper, the wick of a kerosene lamp and the rise of water in trees. City water flows by pump pressure, not capillarity.\n" +
        "- **Relative density** (सापेक्ष घनता) = density of substance ÷ density of water; it has **no unit**.\n" +
        "- The aspirator pump, the Venturi pump and the speed of efflux all come from **Bernoulli's equation**.\n" +
        "- Heating a **gas** **raises** its viscosity (स्निग्धता); heating a liquid lowers it.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Statements on water drops: surface tension, no gravity, stretching", "All three correct"], pyqExampleId: "90c98043-6b43-451e-9f10-b908f765cfc6" },
          { cells: ["Without capillarity: blotting paper, kerosene lamp, trees, city pipes", "(a), (b) and (c) only"], pyqExampleId: "a5b1ff3d-070b-499d-9ca1-a6e36639b620" },
          { cells: ["Copper \\(8.9 \\times 10^3\\) kg/m³, water 1000 kg/m³: relative density", "8.9"], pyqExampleId: "9f066ae2-9614-46af-9402-073ec4a3b7a4" },
          { cells: ["Not an application of Bernoulli: aspirator, Venturi, efflux", "None of the above"], pyqExampleId: "7e91bf33-30f0-42db-96a2-f4a1fcb42ea8" },
          { cells: ["Effect of rising temperature on viscosity of gases", "Increases"], pyqExampleId: "8d91963e-0821-4044-96ae-86822728f553" },
        ],
      },
      pyqExampleId: "a5b1ff3d-070b-499d-9ca1-a6e36639b620",
      selfCheckExample: {
        prompt: "Honey is warmed in a pan. Does its viscosity rise or fall?",
        steps: ["Honey is a liquid.", "Heating a liquid weakens the pull between its molecules, so it flows more easily."],
        answer: "It falls.",
      },
      practiceSet: [
        { prompt: "What makes rain drops spherical?", answer: "Surface tension" },
        { prompt: "What is the unit of relative density?", answer: "It has none" },
      ],
      traps: [
        {
          title: "Pipes are not capillaries",
          body: "Blotting paper, a lamp wick and trees rely on capillarity. Water in **city pipes** moves by pump pressure, so statement (d) is false.",
        },
        {
          title: "Gases and liquids go opposite ways",
          body: "A hot **gas** is more viscous; a hot **liquid** is less viscous. The question asks about gases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphmh-heat",
      name: "Heat, temperature and engines",
      intuition:
        "Heat flows from hot to cold through a material; an engine turns only part of the heat it takes in into work.",
      definition:
        "- **Mica** conducts heat but **not** electricity, which is why it sits in an electric iron.\n" +
        "- \\(C = \\frac{5}{9}(F - 32)\\).\n" +
        "- **Efficiency** = work out ÷ heat in. By the **second law of thermodynamics** it is always **less than one**.\n" +
        "- Heat flow through a rod: \\(H = \\frac{kA\\,\\Delta T}{L}\\), so for one material \\(H \\propto \\frac{r^2}{L}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Mica in a pressing iron: conductor of", "Heat only"], pyqExampleId: "cd460182-efc4-4b3d-b5e5-7c4f74446591" },
          { cells: ["Fever of 104°F in Celsius", "40°C"], pyqExampleId: "72cffd9c-0d6a-4d54-9ad2-7ebe9d30211d" },
          { cells: ["Work \\(5.4 \\times 10^8\\) J from \\(3.6 \\times 10^9\\) J of heat: efficiency", "15%"], pyqExampleId: "6604f323-1c05-4606-8457-75bec4e0eaca" },
          { cells: ["Efficiency of a heat engine by the second law", "Less than one"], pyqExampleId: "39a726f3-4f58-449c-b3b8-605c1dc857ea" },
          { cells: ["Rods with L : r of 1 : 2 and 2 : 3: ratio of heat flow", "8 : 9"], pyqExampleId: "65547704-c995-4815-a4b4-6982f9213b71" },
        ],
      },
      pyqExampleId: "72cffd9c-0d6a-4d54-9ad2-7ebe9d30211d",
      selfCheckExample: {
        prompt: "Water in a kettle is at 50°C. What is that in Fahrenheit?",
        steps: ["\\(F = \\frac{9}{5}C + 32\\).", "\\(\\frac{9}{5} \\times 50 + 32 = 90 + 32 = 122\\)."],
        answer: "122°F.",
      },
      practiceSet: [
        { prompt: "Can a heat engine have efficiency equal to one?", answer: "No, it is always less than one" },
        { prompt: "Why is mica used in an electric iron?", answer: "It conducts heat but not electricity" },
      ],
      traps: [
        {
          title: "Mica is an electrical insulator",
          body: "Mica passes **heat** to the clothes and keeps the **current** away. Calling it a good conductor of electricity is the trap.",
        },
        {
          title: "Efficiency is the useful part",
          body: "\\(\\frac{5.4 \\times 10^8}{3.6 \\times 10^9} = 15\\%\\). The 85% option is the heat **wasted**, not the efficiency.",
        },
      ],
    },
  ],
};
