import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_MU_UNITS_NOTE: SubtopicNote = {
  subtopicName: "Units of Length, Weight and Capacity",
  title: "Units of Length, Weight and Capacity",
  oneLineDefinition:
    "Length is measured in metres, weight in grams and capacity in litres; kilo means 1000, centi means one hundredth and milli means one thousandth, so converting is multiplying or dividing by 10, 100 or 1000.",
  whyItMatters:
    "Half the chapter: eleven questions, nine EASY and two MODERATE. Six convert one unit to another (ml to litres, km to m, decagrams to kg, a 50 cm radius to a diameter in metres, glasses of juice to litres, which unit measures capacity) and five add, share or count with mixed units, such as how many 9 g coins make an 18 kg sack.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6muun-metric",
      name: "Metric units and converting",
      intuition:
        "The metric system works like our number system: each step is a power of ten. Kilo always means a thousand (1 km = 1000 m, 1 kg = 1000 g), and milli always means a thousandth (1 litre = 1000 ml). Going to a SMALLER unit, the number gets BIGGER, so multiply.",
      definition:
        "- **Length**: metre (m). **Weight (mass)**: gram (g). **Capacity** (how much a container holds): litre (l).\n" +
        "- **Bigger unit to smaller: multiply.** Smaller unit to bigger: divide.\n" +
        "- **Deca** means 10: 1 decagram = 10 g. **Hecto** means 100.\n" +
        "- **Volume to capacity**: 1 cubic metre holds 1000 litres; 1 cubic centimetre holds 1 ml.",
      table: {
        columns: ["Measures", "Conversion"],
        rows: [
          { cells: ["Length", "1 km = 1000 m"] },
          { cells: ["Length", "1 m = 100 cm"] },
          { cells: ["Length", "1 cm = 10 mm"] },
          { cells: ["Weight", "1 kg = 1000 g"] },
          { cells: ["Weight", "1 decagram = 10 g"] },
          { cells: ["Weight", "1 tonne = 1000 kg"] },
          { cells: ["Capacity", "1 litre = 1000 ml"] },
          { cells: ["Volume and capacity", "1 cubic metre = 1000 litres"] },
          { cells: ["Volume and capacity", "1 cubic cm = 1 ml"] },
        ],
        caption: "Which unit? Length in m, weight in kg or g, the capacity of a bottle in litres or ml.",
      },
      selfCheckExample: {
        prompt: "Convert 3500 g to kg.",
        steps: ["Smaller unit to bigger: divide by 1000."],
        answer: "3.5 kg",
      },
      practiceSet: [
        { prompt: "How many centimetres are there in 4 metres?", answer: "400" },
        { prompt: "Convert 2.5 litres to ml.", answer: "2500 ml" },
        { prompt: "Which unit measures the weight of a bag of rice: litre, kilogram or metre?", answer: "Kilogram" },
        { prompt: "How many litres does a tank of 2 cubic metres hold?", answer: "2000 litres" },
      ],
      pyqExampleId: "98395bea-5ad7-4bd0-ae36-961ab9f1586c",
      traps: [
        {
          title: "Dividing when going to a smaller unit",
          body: "3 km to metres makes the number bigger: 3 × 1000 = 3000 m, not 3 ÷ 1000.",
        },
        {
          title: "Reading deca as 1000",
          body: "Deca is 10. 5000 decagrams is 50000 g, which is 50 kg.",
        },
        {
          title: "Using a litre for weight",
          body: "Litres measure capacity (liquids in a container); grams and kilograms measure weight; metres measure length.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6muun-mixed",
      name: "Adding, sharing and counting with mixed units",
      intuition:
        "2 m 50 cm and 1 m 75 cm are hard to add as they stand. Turn both into the smaller unit (250 cm and 175 cm) and the sum is easy: 425 cm. Do the same before sharing or counting.",
      definition:
        "- Put every quantity in **one unit** first, usually the smaller one.\n" +
        "- 4 l 45 ml is **4045 ml** (45 ml, not 450): write it as 4.045 l.\n" +
        "- **How many fit**: total ÷ size of one, both in the same unit (18 kg = 18000 g, ÷ 9 g).\n" +
        "- **Sharing equally**: total ÷ number of people.",
      formula: {
        label: "How many fit",
        latex: "\\text{number} = \\frac{\\text{total}}{\\text{one}} \\quad (\\text{same unit})",
        symbols: [
          { symbol: "total", meaning: "the whole amount" },
          { symbol: "one", meaning: "the size of one piece, bottle or coin" },
        ],
      },
      authoredExample: {
        prompt: "How many 250 ml cups can be filled from a 3 litre jug?",
        steps: [
          "3 litres = 3000 ml.",
          "\\(3000 \\div 250 = 12\\).",
        ],
        answer: "12 cups",
      },
      selfCheckExample: {
        prompt: "Add 3 kg 400 g and 2 kg 750 g. Give the answer in grams.",
        steps: ["3400 g + 2750 g."],
        answer: "6150 g",
      },
      practiceSet: [
        { prompt: "A ribbon 1 m 20 cm long is cut into 4 equal pieces. How long is each in cm?", answer: "30 cm" },
        { prompt: "Add 2 litres 75 ml and 1 litre 500 ml. Give the answer in litres.", answer: "3.575 litres" },
        { prompt: "A bag of 5 kg sugar is packed into 250 g packets. How many packets?", answer: "20" },
        { prompt: "How many 500 ml bottles can be filled from 2 cubic metres of water?", answer: "2000 litres = 2000000 ml, so 4000" },
      ],
      pyqExampleId: "3ab5df3c-e6f0-4179-bdd6-615dde74ffa4",
      traps: [
        {
          title: "Writing 45 ml as 0.45 litre",
          body: "45 ml is 45 thousandths of a litre: 0.045 l. So 4 l 45 ml + 5 l 500 ml = 9.545 l.",
        },
        {
          title: "Dividing kilograms by grams",
          body: "Change 18 kg to 18000 g before dividing by 9 g; the answer is 2000 coins, not 2.",
        },
      ],
    },
  ],
};
