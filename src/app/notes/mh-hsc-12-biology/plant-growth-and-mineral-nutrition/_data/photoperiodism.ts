import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_PHOTOPERIODISM_NOTE: SubtopicNote = {
  subtopicName: "Photoperiodism",
  title: "Photoperiodism: Short Day, Long Day and Day Neutral Plants",
  oneLineDefinition:
    "The effect of day length on flowering, the leaf as the receptor, florigen and phytochrome, and short day, long day and day neutral plants.",
  whyItMatters:
    "Seven questions, two from the 2026 board paper: what long day plants are, and which plant is not day neutral (tobacco).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-photoperiod",
      name: "Photoperiodism and phytochrome",
      intuition:
        "Plants tell the season by measuring the night. A pigment in the leaf flips between two forms in red and far-red light, and that switch decides whether the plant flowers.",
      definition:
        "**Photoperiodism** is the influence of the **duration of light** (photoperiod) on flowering. The term was given by **Garner and Allard (1920)**, working on soybean and Maryland Mammoth tobacco.\n\n" +
        "- The **leaf** receives the stimulus (Knott, 1934): a defoliated plant does not flower.\n" +
        "- The stimulus passes through the phloem as a hormone-like substance, **florigen**.\n" +
        "- **Critical photoperiod:** the day length above or below which a plant flowers.\n" +
        "- The receptor pigment is **phytochrome** (Hendricks and Borthwick, 1952), in two interconvertible forms: **Pr** absorbs red light (**660 nm**) and becomes **Pfr**; **Pfr** absorbs far-red light (**730 nm**) and becomes **Pr**; in darkness Pfr slowly changes back to Pr.\n" +
        "- By day **Pfr** builds up: it **inhibits** flowering in short day plants and **promotes** it in long day plants.\n" +
        "- Control of growth and form by light and phytochrome is **photomorphogenesis**.",
      table: {
        columns: ["Form", "Absorbs", "Changes to"],
        rows: [
          { cells: ["Pr", "Red light, 660 nm", "Pfr"] },
          { cells: ["Pfr", "Far-red light, 730 nm", "Pr"] },
          { cells: ["Flowering needs", "A definite photoperiod", ""], pyqExampleId: "4b75ed60-968e-4871-a69c-7474d20ea75a" },
        ],
      },
      pyqExampleId: "60eaf7d1-3654-46e8-b41c-868057cb34f0",
      selfCheckExample: {
        prompt: "A short day plant's long night is broken by a flash of red light, then at once by far-red light. Will it flower?",
        steps: ["Red light turns Pr into Pfr, which would stop flowering.", "Far-red at once turns Pfr back into Pr."],
        answer: "Yes. The far-red light reverses the effect of the red flash.",
      },
      practiceSet: [
        { prompt: "Define photoperiodism.", answer: "The effect of the duration of light on flowering" },
        { prompt: "Which part of the plant receives the photoperiodic stimulus?", answer: "The leaf" },
        { prompt: "What is the flowering hormone called?", answer: "Florigen" },
      ],
      traps: [
        {
          title: "Pfr is the active form by day",
          body: "**Pfr** builds up in daylight: bad for **short day** plants, good for **long day** plants. Darkness turns it back to **Pr**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-sdp-ldp",
      name: "Short day, long day and day neutral plants",
      intuition:
        "Short day plants are really long night plants: break their night with a flash of light and they will not flower. Long day plants do not mind.",
      definition:
        "- **Short day plants (SDP):** flower when the day is **shorter** than the critical photoperiod (winter, late summer). They are **long night plants** needing a long, **uninterrupted dark period**; a flash of light in the night stops flowering. The critical period for them is the **dark period**. Examples: *Dahlia*, *Aster*, **tobacco**, *Chrysanthemum*, soybean, cocklebur (*Xanthium*).\n" +
        "- **Long day plants (LDP):** flower when the day is **longer** than the critical photoperiod (summer). They are **short night plants**; a flash of light during a long night lets them flower. Examples: pea, radish, sugar beet, cabbage, spinach, wheat, poppy.\n" +
        "- **Day neutral plants (DNP):** flower all year, **independent** of photoperiod. Examples: cucumber, tomato, cotton, sunflower, maize, balsam.",
      table: {
        columns: ["Type", "Flowers when", "Examples"],
        rows: [
          { cells: ["Short day (long night)", "Day shorter than critical", "Tobacco, soybean, Chrysanthemum"], pyqExampleId: "7268d9fa-1ba7-4105-877d-602f7586482c" },
          { cells: ["Long day (short night)", "Day longer than critical", "Wheat, radish, spinach"], pyqExampleId: "d346c1a3-7c2c-44f3-a701-99438542b9b2" },
          { cells: ["Day neutral", "Any day length", "Tomato, cucumber, cotton"], pyqExampleId: "fd1de119-9ec5-47cc-8f43-5df1518df317" },
          { cells: ["Critical period for SDP", "The dark period", ""], pyqExampleId: "69a4c17a-954b-4951-afcf-9d34bda7efb4" },
        ],
      },
      pyqExampleId: "97a10972-5d7d-4d75-b8fc-f3c9865591c5",
      selfCheckExample: {
        prompt: "Which of cucumber, tomato, cotton and tobacco is not a day neutral plant?",
        steps: ["Cucumber, tomato and cotton flower at any day length.", "Tobacco needs short days."],
        answer: "Tobacco, a short day plant.",
      },
      practiceSet: [
        { prompt: "What are long day plants?", answer: "Plants that flower when the day is longer than the critical photoperiod, e.g. wheat, radish" },
        { prompt: "Give two short day plants.", answer: "Any two: tobacco, soybean, Chrysanthemum, Dahlia, Aster, Xanthium" },
      ],
      traps: [
        {
          title: "It is the night that counts",
          body: "A short day plant needs an **unbroken long night**; interrupting the night with light stops flowering, even if the day was short.",
        },
      ],
    },
  ],
};
