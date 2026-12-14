import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_GREENHOUSE_NOTE: SubtopicNote = {
  subtopicName: "Greenhouse Effect and Global Warming",
  title: "Greenhouse Effect and Global Warming",
  oneLineDefinition:
    "How atmospheric gases trap the Earth's re-emitted heat, which gases do it and where they come from, and how their rise causes global warming and its control.",
  whyItMatters:
    "The 2024 board paper asked the greenhouse effect with its gases and their sources; the exercise asks whether it is a boon or a bane. The gas and source table answers the first, and the natural against enhanced effect answers the second.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-greenhouse",
      name: "Greenhouse gases and global warming",
      intuition:
        "Sunlight passes in easily, but the heat the ground gives back is infrared, and some gases in the air catch it and send it back down, like the glass of a greenhouse. A little of this keeps the Earth liveable; too much overheats it.",
      definition:
        "**Greenhouse effect:**\n" +
        "- Of the sunlight reaching the Earth, clouds and gases reflect about a quarter; about half reaches the surface and heats it.\n" +
        "- The surface re-emits heat as **infrared radiation**. Gases such as **CO₂** and **CH₄** absorb much of it and radiate it back, reheating the surface again and again.\n" +
        "- The atmosphere acts like the **glass wall of a greenhouse**. Without this effect the Earth's average temperature would be **−18 °C** instead of **15 °C**.\n\n" +
        "**Global warming:**\n" +
        "- Rising greenhouse gas levels have heated the Earth by **0.6 °C** in the past century, most of it in the last three decades.\n" +
        "- Effects: odd climatic changes such as the **El Niño** effect, melting of polar ice caps and Himalayan snow, and possible submergence of coastal areas.\n" +
        "- Control: use less fossil fuel, use energy efficiently, reduce deforestation, plant trees, check population growth.\n" +
        "- **Chewang Norphel**, the **Ice Man of India** from Ladakh, built **13 artificial glaciers** to recharge ground water and give water for irrigation.\n\n" +
        "**Boon or bane?** Both: the natural effect is a boon (it keeps the Earth warm enough for life); the enhanced effect from human emissions is a bane (global warming).",
      table: {
        columns: ["Greenhouse gas", "Sources"],
        rows: [
          { cells: ["Carbon dioxide (CO₂)", "Burning fossil fuels in industries and vehicles, burning agricultural waste, deforestation"] },
          { cells: ["Methane (CH₄)", "Biogas plants, paddy fields, cattle sheds"] },
          { cells: ["Chlorofluorocarbons (CFCs)", "Fire extinguishers, air conditioners"] },
          { cells: ["Nitrous oxide (N₂O)", "Listed among the greenhouse gases"] },
        ],
      },
      pyqExampleId: "a5ce240f-d4ac-42b2-86c2-922564b20d27",
      selfCheckExample: {
        prompt: "What would the Earth's average temperature be without the greenhouse effect?",
        steps: ["The trapped heat raises the average from what it would otherwise be."],
        answer: "About −18 °C, instead of the present 15 °C.",
      },
      practiceSet: [
        { prompt: "Name four greenhouse gases.", answer: "Carbon dioxide, methane, chlorofluorocarbons, nitrous oxide" },
        { prompt: "Give two sources of methane.", answer: "Any two of: paddy fields, cattle sheds, biogas plants" },
        { prompt: "By how much has the Earth's temperature risen in the past century?", answer: "0.6 °C" },
        { prompt: "Who is called the Ice Man of India?", answer: "Chewang Norphel of Ladakh, who built 13 artificial glaciers" },
        { prompt: "Is the greenhouse effect a boon or a bane?", answer: "Both: the natural effect keeps Earth warm enough for life; the human-enhanced effect causes global warming" },
      ],
      traps: [
        {
          title: "Infrared is what gets trapped",
          body: "The gases trap the **infrared** radiation re-emitted by the Earth's surface, not the incoming visible sunlight.",
        },
        {
          title: "Pair every gas with a source",
          body: "\"With reference to gases and their sources\" wants each gas named with where it comes from, as in the table; a bare list of gases loses half the marks.",
        },
      ],
    },
  ],
};
