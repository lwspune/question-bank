import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_GREENHOUSE_NOTE: SubtopicNote = {
  subtopicName: "Greenhouse Effect and Global Warming",
  title: "Greenhouse Effect and Global Warming: Gases, Sources and the CO₂ Balance",
  oneLineDefinition:
    "How gases in the atmosphere trap the earth's heat, which gases do it and where each comes from, what adds and removes CO₂, and how the rise in these gases warms the earth.",
  whyItMatters:
    "3 questions, all from the 2026 shifts: the pair of gases that mainly cause the greenhouse effect, which is NOT a source of methane, and which is NOT a reason for rising CO₂. Each turns on knowing a gas's sources, so learn the source list gas by gas.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-gh-gases",
      name: "The greenhouse effect and its gases",
      intuition:
        "A parked car with closed windows gets hot in the sun: light gets in through the glass, but the heat it becomes cannot get out. Some gases in the air act like that glass around the whole earth. Without them the earth would be frozen; with too much of them it overheats.",
      definition:
        "- Of the sunlight reaching the earth, clouds and gases **reflect about a quarter** and absorb some; **about half** reaches the surface and heats it. The surface **re-emits** the heat as **infrared radiation**.\n" +
        "- Gases such as **CO₂ and CH₄** absorb much of this infrared and radiate it back, reheating the surface again and again, as under the glass of a greenhouse.\n" +
        "- Without the greenhouse effect, the earth's average temperature would be about **−18 °C** instead of **15 °C**.\n" +
        "- **Greenhouse gases:** **carbon dioxide, methane, chlorofluorocarbons (CFCs), nitrous oxide** and **water vapour**. Oxygen does not trap heat.",
      table: {
        columns: ["Gas", "Main sources in the book"],
        rows: [
          { cells: ["Carbon dioxide (CO₂)", "Burning fossil fuels in industry and vehicles; burning farm waste; deforestation"] },
          {
            cells: ["Methane (CH₄)", "Biogas plants, paddy fields, cattle sheds"],
            noteAmber: "26 April 2026 Shift I: a fire extinguisher was the option that is NOT a source of methane.",
            pyqExampleId: "549587fb-9439-415e-a1c6-25df8dd3ca1f",
          },
          { cells: ["Chlorofluorocarbons (CFCs)", "Fire extinguishers, air conditioners"] },
        ],
      },
      pyqExampleId: "f423f498-6fea-4500-8542-eee5eca77506",
      selfCheckExample: {
        prompt: "A village has a biogas plant, rice fields and a cattle shed, and an office with air conditioners and fire extinguishers. Which greenhouse gas comes mainly from each group?",
        steps: [
          "Biogas plants, paddy fields and cattle sheds add methane.",
          "Air conditioners and fire extinguishers emit chlorofluorocarbons.",
        ],
        answer: "The village gives methane; the office gives CFCs.",
      },
      practiceSet: [
        { prompt: "In what form does the earth's surface re-emit heat?", answer: "Infrared radiation" },
        { prompt: "What would the earth's average temperature be without the greenhouse effect?", answer: "About −18 °C, instead of 15 °C" },
        { prompt: "Name a greenhouse gas emitted by air conditioners.", answer: "Chlorofluorocarbons (CFCs)" },
        { prompt: "About what share of incoming solar radiation reaches the earth's surface?", answer: "About half" },
      ],
      traps: [
        {
          title: "Oxygen and ozone are not the main pair",
          body: "Pairs with **O₂** or **O₃** look plausible because ozone is in the news. The main greenhouse pair in the book is **CO₂ and CH₄**.",
        },
        {
          title: "Fire extinguishers give CFCs, not methane",
          body: "Cattle, biogas plants and paddy fields are the methane sources. A **fire extinguisher** is on the book's list for **CFCs**, so it is the answer when the stem asks what is NOT a methane source.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbc-warming",
      name: "The CO₂ balance and global warming",
      intuition:
        "Think of the air's CO₂ as water in a tank with taps and drains. Burning fuel, cutting forests and breathing are taps that pour it in. Photosynthesis and the slow weathering of rocks are drains that take it out. When the taps run faster than the drains, the level rises and the earth warms.",
      definition:
        "- **Adding CO₂:** burning of **fossil fuels**, **deforestation** and **respiration**.\n" +
        "- **Removing CO₂:** **photosynthesis**, which largely balances the CO₂ : O₂ ratio, and **weathering of silicate rocks** forming limestone.\n" +
        "- **Global warming:** the rise in greenhouse gases heats the earth. In the past century the earth's temperature rose by **0.6 °C**, most of it in the last three decades.\n" +
        "- Effects: odd climatic changes such as the **El Niño** effect, melting of polar and Himalayan ice caps, and the risk of coastal areas going under the sea.\n" +
        "- Control: less use of fossil fuel, more efficient energy use, less deforestation, tree planting, and checking human population growth.\n" +
        "- **Chewang Norphel**, the 'Ice Man of India' from Ladakh, built **13 artificial glaciers** that recharge ground water and give water for irrigation.",
      table: {
        columns: ["Process", "Effect on CO₂ in the air"],
        rows: [
          { cells: ["Burning of fossil fuels", "Adds CO₂"] },
          { cells: ["Rapid deforestation", "Adds CO₂ (trees hold carbon)"] },
          { cells: ["Respiration of plants and animals", "Adds CO₂"] },
          { cells: ["Photosynthesis", "Removes CO₂"] },
          { cells: ["Weathering of silicate rocks", "Removes CO₂, forming limestone"] },
        ],
      },
      pyqExampleId: "8a5769ae-b6dd-4457-8500-7b98edcc153b",
      selfCheckExample: {
        prompt: "If the earth warmed by 0.6 °C in a century and three quarters of that came in the last three decades, how much warming came in those three decades?",
        steps: [
          "Three quarters of 0.6 °C = 0.75 × 0.6.",
          "0.75 × 0.6 = 0.45 °C.",
        ],
        answer: "About 0.45 °C.",
      },
      practiceSet: [
        { prompt: "Which process of green plants takes CO₂ out of the air?", answer: "Photosynthesis" },
        { prompt: "By how much did the earth's temperature rise in the past century, by the book?", answer: "0.6 °C" },
        { prompt: "Who is called the Ice Man of India?", answer: "Chewang Norphel of Ladakh" },
        { prompt: "Give two ways to control global warming.", answer: "Any two of: less fossil fuel, efficient energy use, less deforestation, planting trees, checking population growth" },
      ],
      traps: [
        {
          title: "Weathering of rocks removes CO₂",
          body: "'Weathering' sounds like damage, so it gets counted as a cause of rising CO₂. Weathering of **silicate rocks takes CO₂ out** of the air. Burning fuel, deforestation and respiration are the ones that add it.",
        },
      ],
    },
  ],
};
