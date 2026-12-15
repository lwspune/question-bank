import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CC_POLLUTION_NOTE: SubtopicNote = {
  subtopicName: "Pollution and Waste",
  title: "Pollution and Waste",
  oneLineDefinition:
    "The Air Quality Index, smog, pollutants and their effects, water pollution and heavy metals, noise levels and ways of disposing of waste.",
  whyItMatters:
    "Twelve questions in the bank, most of them match-the-pair tables. Learn each pollutant with its medium and its effect.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsccpo-air",
      name: "Air pollution",
      intuition:
        "Air pollution is read on one daily scale, and each gas does a named harm: acid rain, smog or warming.",
      definition:
        "- India's **Air Quality Index** (हवेच्या गुणवत्ता निर्देशांक) is reported daily on a **500-point** scale from the main pollutants; a higher value means dirtier air.\n" +
        "- **Nitrogen oxides** cause **acid rain** (आम्ल पर्जन्य). With hydrocarbons and sunlight they form **PAN** (peroxyacetyl nitrate) in **photochemical smog**.\n" +
        "- **Methane** in the air adds to **global warming**.\n" +
        "- UNEP's media: nitrogen oxides in **air**, petroleum hydrocarbons in the **sea**, fluorides in **fresh water**, mycotoxins in **food**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Air Quality Index: daily, higher is worse, 500-point scale, pollutant monitors", "All four correct"], pyqExampleId: "d923fc07-297e-416d-8506-a0178ccea1f9" },
          { cells: ["PAN is formed from", "Nitrogen oxides and hydrocarbons"], pyqExampleId: "508b493c-2e00-4202-99d8-4270f8bbd217" },
          { cells: ["UNEP media of nitrogen oxides, petroleum hydrocarbons, fluorides, mycotoxins", "Air, sea, fresh water, food"], pyqExampleId: "53a88fff-bd67-4efe-9c74-5cd2fadcbef3" },
          { cells: ["Effects of phosphates, methane, detergents, nitrogen oxides", "Eutrophication, global warming, higher BOD, acid rain"], pyqExampleId: "c2d2cd19-522f-481c-be5a-f0d462c78e1c" },
        ],
      },
      pyqExampleId: "c2d2cd19-522f-481c-be5a-f0d462c78e1c",
      selfCheckExample: {
        prompt: "Besides nitrogen oxides, which gas from coal-fired power plants causes acid rain?",
        steps: [
          "Acid rain forms when gases dissolve in rain water to make acids.",
          "Burning coal gives off sulphur dioxide, which forms sulphuric acid.",
        ],
        answer: "Sulphur dioxide.",
      },
      practiceSet: [{ prompt: "Does an Air Quality Index of 450 mean clean air or badly polluted air?", answer: "Badly polluted air" }],
      traps: [
        {
          title: "PAN needs nitrogen oxides",
          body: "Sulphur dioxide and carbon monoxide are pollutants too, but **PAN** forms from **nitrogen oxides and hydrocarbons** in sunlight.",
        },
        {
          title: "Higher index, worse air",
          body: "The index runs opposite to a marks scale: **0 is best** and 500 is the worst.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsccpo-water",
      name: "Water pollution and heavy metals",
      intuition:
        "Too many nutrients choke a lake with algae, and metals build up in the body until they cause a named disease.",
      definition:
        "- **Eutrophication** (सुपोषण) is the over-enrichment of still water with **nitrogen and phosphorus**. Algal blooms then use up the oxygen, and fish die.\n" +
        "- **Mercury** causes **Minamata** disease (Japan). **Cadmium** causes **itai-itai**. **Nitrates** in drinking water cause methaemoglobinaemia (blue-baby syndrome).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Gas mainly responsible for eutrophication", "Nitrogen"], pyqExampleId: "26e1abc0-c687-4cce-900f-efc080903def" },
          { cells: ["Mercury in the human body leads to", "Minamata disease"], pyqExampleId: "dc41c8a2-92d0-4555-809c-e4493d5d8eed" },
        ],
      },
      pyqExampleId: "dc41c8a2-92d0-4555-809c-e4493d5d8eed",
      selfCheckExample: {
        prompt: "Is eutrophied water rich in oxygen?",
        steps: [
          "Algae bloom on the extra nutrients.",
          "When they die, the bacteria decomposing them use up the dissolved oxygen.",
        ],
        answer: "No. It is poor in oxygen, and fish die in it.",
      },
      practiceSet: [{ prompt: "Which metal causes itai-itai disease?", answer: "Cadmium" }],
      traps: [
        {
          title: "Minamata is mercury, itai-itai is cadmium",
          body: "Both diseases were first seen in Japan. Pair **mercury** with **Minamata**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsccpo-noise",
      name: "Noise and waste",
      intuition:
        "Noise harms more as the decibels rise, and waste is buried, burnt, spread on fields or heated without air.",
      definition:
        "- **Noise pollution** (ध्वनी प्रदूषण) levels: about **40 dB** disturbs sleep, **70 dB** speech, **90 dB** working efficiency, and **100 dB** can cause permanent hearing loss.\n" +
        "- Noise also raises **blood pressure** and can harm reproduction and an unborn child.\n" +
        "- Waste disposal: a **sanitary landfill** buries refuse and presses it down with bulldozers; **incineration** burns it; **pulverising** spreads it on fields; **pyrolysis** burns it without oxygen.\n" +
        "- The **Green Dot** recycling programme began in **Germany**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Adverse effects of noise (five listed)", "All five"], pyqExampleId: "1cac1432-833e-420a-9708-670b2cec75fa" },
          { cells: ["Match 100, 40, 70 and 90 dB", "Hearing loss, sleep, speech, working efficiency"], pyqExampleId: "7040060d-13d7-4872-a34d-802d2d70a0bb" },
          { cells: ["Match landfill, incineration, pulverising, pyrolysis", "Bulldozed refuse, burning, spreading on fields, burning without oxygen"], pyqExampleId: "1287ec17-f565-457b-b896-21f694c8166f" },
          { cells: ["Country where the Green Dot programme began", "Germany"], pyqExampleId: "7f36e193-0b73-44ed-85a4-a6a2a2fead6f" },
        ],
      },
      pyqExampleId: "7040060d-13d7-4872-a34d-802d2d70a0bb",
      selfCheckExample: {
        prompt: "In which unit is the loudness of noise measured?",
        steps: [
          "Loudness is measured on a logarithmic scale.",
          "Each step of 10 on it means ten times the sound intensity.",
        ],
        answer: "The decibel (dB).",
      },
      practiceSet: [{ prompt: "Which disposal method burns waste in the absence of oxygen?", answer: "Pyrolysis" }],
      traps: [
        {
          title: "Pyrolysis is not incineration",
          body: "Both use heat. **Incineration** burns waste in air; **pyrolysis** heats it **without oxygen**.",
        },
      ],
    },
  ],
};
