import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_SE_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Environmental Consequences",
  title: "Environmental Consequences: Global Warming and the Energy Crisis",
  oneLineDefinition:
    "Burning fossil fuels adds carbon dioxide, a greenhouse gas that warms the earth, and their stock is running out, so saving energy and turning to renewable sources is the way out of the energy crisis.",
  whyItMatters:
    "3 questions, all from 2025 and 2026. The MCQ \"which gas causes global warming\" came in both 2025 and 2026, and a 2025 written answer asked what the energy crisis is and how to solve it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsse-global-warming",
      name: "Pollution from fuels and global warming",
      intuition:
        "A car parked in the sun with its windows shut gets very hot inside: light gets in, but the heat cannot get out. Carbon dioxide round the earth acts like that glass, and more of it means a warmer earth.",
      definition:
        "- Burning **coal, petrol and diesel** gives off **carbon dioxide**, and also oxides of **sulphur and nitrogen**, smoke and ash.\n" +
        "- Oxides of sulphur and nitrogen dissolve in rain water and cause **acid rain**.\n" +
        "- **Greenhouse effect:** some gases in the air, mainly **carbon dioxide**, let sunlight in but **trap the heat** given out by the earth.\n" +
        "- **Global warming:** as more carbon dioxide is added by burning fuels and cutting forests, more heat is trapped and the **average temperature of the earth rises**.\n" +
        "- Its effects: ice at the poles and on mountains **melts**, the **sea level rises**, and the weather and crops are upset.\n" +
        "- Ways to cut it: burn less fossil fuel, use clean and renewable sources, and **plant trees**, which take in carbon dioxide.",
      table: {
        columns: ["Gas", "Its harm"],
        rows: [
          { cells: ["Carbon dioxide", "Traps heat and causes global warming"] },
          { cells: ["Oxides of sulphur", "Cause acid rain"] },
          { cells: ["Oxides of nitrogen", "Cause acid rain"] },
        ],
      },
      practiceSet: [
        { prompt: "Which gases from burning coal cause acid rain?", answer: "Oxides of sulphur and nitrogen" },
        { prompt: "Write one effect of global warming.", answer: "Any one of: ice melts, the sea level rises, weather and crops are upset" },
        { prompt: "How do trees help to reduce global warming?", answer: "They take in carbon dioxide from the air" },
      ],
      pyqExampleId: "bb831d9b-5ac5-493e-a604-f50507e60127",
      traps: [
        {
          title: "Oxygen or nitrogen blamed",
          body: "Oxygen and nitrogen make up most of the air and do not trap heat. Carbon dioxide is the gas named for global warming.",
        },
        {
          title: "Greenhouse effect and global warming taken as the same",
          body: "The greenhouse effect is the trapping of heat by gases such as carbon dioxide. Global warming is the rise in the earth's temperature when that trapping grows.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsse-energy-crisis",
      name: "The energy crisis and how to meet it",
      intuition:
        "If a family spends more water every day than its tank receives, the tank will one day run dry. Our use of coal and petroleum is like that: we use them far faster than nature can make them.",
      definition:
        "- **Energy crisis:** the state in which the **demand for energy is more than its supply**.\n" +
        "- Why it arises: our main sources, **coal and petroleum**, are **limited** and are being used up fast, while the need for energy grows with population and industry.\n" +
        "- **How to meet it**, in points:\n" +
        "- **Save energy:** switch off lights and fans when not needed, use **LED bulbs** and efficient machines.\n" +
        "- **Use less fuel on the road:** walk or cycle for short trips, and use **public transport** and car pools.\n" +
        "- **Use renewable sources:** solar, wind, hydro, biogas and tidal energy.\n" +
        "- **Cut waste:** improve power plants and machines, and lose less electricity in the wires.",
      table: {
        columns: ["Step", "How it helps"],
        rows: [
          { cells: ["Switching off unused lights and fans", "Less electricity is needed"] },
          { cells: ["Using buses, trains and cycles", "Less petrol and diesel are burnt"] },
          { cells: ["Building solar and wind plants", "Energy comes from a source that does not run out"] },
          { cells: ["Using biogas in villages", "Cow dung gives fuel and manure instead of being wasted"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two ways a student can save electricity at home.", answer: "Any two of: switch off lights and fans when leaving a room, use LED bulbs, do not leave the TV or charger on" },
        { prompt: "Why do coal and petroleum stocks keep falling?", answer: "They are used much faster than nature can make them, and they take millions of years to form" },
        { prompt: "Name two renewable sources a country can develop to meet its energy needs.", answer: "Any two of: solar, wind, hydro, biogas, tidal energy" },
      ],
      pyqExampleId: "574721ab-f517-46f2-81ed-54a187be3ebf",
      traps: [
        {
          title: "Definition without the measures",
          body: "\"What is the energy crisis? Mention the measures\" has two parts. Give the meaning (demand more than supply) and then at least four measures in points.",
        },
        {
          title: "Measures that only repeat one idea",
          body: "\"Save energy\" written four ways earns little. Cover different steps: saving, transport, renewable sources and cutting waste.",
        },
      ],
    },
  ],
};
