import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "The Ozone Layer and Its Depletion",
  oneLineDefinition:
    "The ozone layer high in the atmosphere absorbs the Sun's harmful ultraviolet rays; chlorofluorocarbons (CFCs) from refrigerators and sprays are thinning it.",
  whyItMatters:
    "5 questions. Four are one-mark MCQs: the formula of ozone, the radiation it stops, and the gas that damages it. One short note asks whether the ozone layer is beneficial or harmful.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsoe-ozone",
      name: "Ozone: how it forms, what it does, what harms it",
      intuition:
        "Ozone is a poison you would never want to breathe, yet a thin shell of it far overhead is a sunscreen for the whole planet. The trouble is that gases we once used in fridges drift up and eat holes in that shell.",
      definition:
        "- **Ozone** is a molecule of **three oxygen atoms**, \\(\\mathrm{O_3}\\). It is **poisonous** at ground level.\n" +
        "- In the upper atmosphere UV light splits oxygen into atoms, which join oxygen molecules to make ozone.\n" +
        "- The **ozone layer** absorbs most of the Sun's harmful **ultraviolet (UV)** radiation, which causes **skin cancer**, eye damage and harm to plants. So high up it is **beneficial**.\n" +
        "- **Depletion:** man-made **chlorofluorocarbons (CFCs)**, used in refrigerators, air conditioners and fire extinguishers, rise up and break down ozone.\n" +
        "- In **1987** the UN Environment Programme agreed to freeze CFC production at 1986 levels.",
      formula: {
        label: "Formation of ozone",
        latex: "\\mathrm{O_2 \\xrightarrow{UV} O + O} \\qquad \\mathrm{O + O_2 \\rightarrow O_3}",
      },
      authoredExample: {
        prompt: "Why are fridges now made without CFCs?",
        steps: [
          "CFCs escaping from old fridges rise to the upper atmosphere.",
          "There they break down ozone and thin the ozone layer.",
          "A thinner layer lets more UV radiation reach the Earth.",
        ],
        answer: "Because CFCs deplete the ozone layer that shields us from UV rays",
      },
      practiceSet: [
        { prompt: "What is the chemical formula of ozone?", answer: "\\(\\mathrm{O_3}\\)" },
        { prompt: "Which radiation does the ozone layer absorb?", answer: "Ultraviolet radiation" },
        { prompt: "Name the chemicals mainly responsible for ozone depletion.", answer: "Chlorofluorocarbons (CFCs)" },
      ],
      pyqExampleId: "626ec44f-a28a-4226-9ff2-8ba819f462f4",
      traps: [
        {
          title: "A one-word answer",
          body: "Marks go to the reasons: say where the ozone is and what it does there, then name what is damaging it.",
        },
        {
          title: "Infrared instead of ultraviolet",
          body: "The ozone layer stops ultraviolet rays. Infrared is heat radiation and is not what it absorbs.",
        },
      ],
    },
  ],
};
