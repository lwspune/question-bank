import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_MU_UNITS_NOTE: SubtopicNote = {
  subtopicName: "Length, Mass and Capacity",
  title: "Length, Mass and Capacity",
  oneLineDefinition:
    "Metric units go up in steps of ten: kilo means a thousand and milli a thousandth, so to go to a smaller unit multiply and to go to a bigger unit divide.",
  whyItMatters:
    "Nine questions, six EASY and three MODERATE. Four change a measure from one unit to another (kilometres to millimetres, kilograms and grams to kilograms, a rod shared into equal parts), and five add or take away weights, lengths or capacities given in two units.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6muun-convert",
      name: "Metric units and converting",
      intuition:
        "The metric units work like our number system: each step is a power of ten. Kilo always means a thousand (1 km = 1000 m, 1 kg = 1000 g) and milli always means a thousandth (1 litre = 1000 ml). Going to a smaller unit, the number gets bigger, so multiply.",
      definition:
        "- **Length**: metre (m). **Mass (weight)**: gram (g). **Capacity** (how much a container holds): litre (l).\n" +
        "- **Bigger unit to smaller: multiply.** Smaller unit to bigger: divide.\n" +
        "- Centimetres take **two** places after the point in metres: 6 m 4 cm = 6.04 m.\n" +
        "- Grams in kilograms, millilitres in litres and metres in kilometres take **three** places: 7 kg 45 g = 7.045 kg.\n" +
        "- To share a length equally, change it to the smaller unit first, divide, then change back.",
      table: {
        columns: ["Measures", "Conversion"],
        rows: [
          { cells: ["Length", "1 km = 1000 m"] },
          { cells: ["Length", "1 m = 100 cm"] },
          { cells: ["Length", "1 cm = 10 mm"] },
          { cells: ["Length", "1 m = 1000 mm"] },
          { cells: ["Mass", "1 kg = 1000 g"] },
          { cells: ["Mass", "1 tonne = 1000 kg"] },
          { cells: ["Capacity", "1 litre = 1000 ml"] },
        ],
        caption: "Kilo is a thousand times bigger; milli is a thousand times smaller.",
      },
      selfCheckExample: {
        prompt: "Write 6 m 4 cm in metres.",
        steps: ["4 cm is 4 hundredths of a metre."],
        answer: "6.04 m",
      },
      practiceSet: [
        { prompt: "How many grams are there in 3.25 kg?", answer: "3.25 × 1000 = 3250 g" },
        { prompt: "Write 9 kg 60 g in kilograms.", answer: "9.060 kg" },
        { prompt: "How many millimetres are there in 5 m?", answer: "5000 mm" },
        { prompt: "Convert 4500 ml to litres.", answer: "4500 ÷ 1000 = 4.5 litres" },
      ],
      pyqExampleId: "c95e42bc-e6a9-447d-aaeb-399afc36d9af",
      traps: [
        {
          title: "Writing 5 cm as 0.5 m",
          body: "5 cm is 5 hundredths of a metre: 0.05 m. Write 0.5 m only for 50 cm.",
        },
        {
          title: "Writing 7 g as 0.7 kg",
          body: "Grams need three places after the point in kilograms: 7 g = 0.007 kg, and 70 g = 0.070 kg.",
        },
        {
          title: "Dividing when going to a smaller unit",
          body: "Kilograms to grams makes the number bigger: 2 kg = 2000 g. Multiply by 1000; do not divide.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6muun-sums",
      name: "Adding and taking away mixed units",
      intuition:
        "You cannot add kilograms to grams directly, just as you cannot add rupees to paise without care. Change every measure into the same unit first, either all into the smaller unit (grams) or all into decimals of the bigger unit (kilograms), then add or take away as usual.",
      definition:
        "- Change everything to **one unit** before adding or taking away.\n" +
        "- Easiest: change to the **smaller unit** (grams, centimetres, millilitres), work with whole numbers, then change back.\n" +
        "- Or write each as a **decimal** with the right number of places (3 kg 7 g = 3.007 kg) and line up the points.\n" +
        "- Anything **returned** or **used up** is taken away from the total.",
      formula: {
        label: "Kilograms and grams into grams",
        latex: "a \\text{ kg } b \\text{ g} = (1000 \\times a + b) \\text{ g}",
        symbols: [
          { symbol: "a", meaning: "the kilograms" },
          { symbol: "b", meaning: "the grams" },
        ],
      },
      authoredExample: {
        prompt: "A shopkeeper had 12 kg 50 g of sugar. He sold 4 kg 375 g and then 2 kg 800 g. How much sugar is left?",
        steps: [
          "In grams: 12050 g, 4375 g and 2800 g.",
          "Sold: \\(4375 + 2800 = 7175\\) g. Left: \\(12050 - 7175 = 4875\\) g.",
          "4875 g = 4 kg 875 g = 4.875 kg.",
        ],
        answer: "4 kg 875 g",
      },
      selfCheckExample: {
        prompt: "Add 4 m 35 cm and 2 m 80 cm.",
        steps: ["435 cm + 280 cm = 715 cm."],
        answer: "7 m 15 cm (7.15 m)",
      },
      practiceSet: [
        { prompt: "Add 1.5 kg and 2 kg 750 g.", answer: "1500 g + 2750 g = 4250 g = 4 kg 250 g" },
        { prompt: "A ribbon 9 m 60 cm long is cut into 6 equal pieces. How long is each piece?", answer: "960 cm ÷ 6 = 160 cm = 1.6 m" },
        { prompt: "Find 5 litres − 1 litre 250 ml.", answer: "5000 ml − 1250 ml = 3750 ml = 3 litres 750 ml" },
        { prompt: "Add 3 kg 8 g, 1 kg 80 g and 800 g.", answer: "3008 + 1080 + 800 = 4888 g = 4.888 kg" },
      ],
      pyqExampleId: "d66fd7b9-f02f-47ca-b2b6-eadecb0b0286",
      traps: [
        {
          title: "Writing a small number of grams in the wrong place",
          body: "3 kg 7 g is 3.007 kg, not 3.7 kg or 3.07 kg. Grams fill three places after the point.",
        },
        {
          title: "Leaving more than 1000 grams in the answer",
          body: "2 kg 600 g + 1 kg 700 g gives 3 kg and 1300 g. Since 1300 g is 1 kg 300 g, the total is 4 kg 300 g.",
        },
        {
          title: "Adding what was returned",
          body: "Rotten fruit sent back to the shop is taken away from what was bought, not added to it.",
        },
      ],
    },
  ],
};
