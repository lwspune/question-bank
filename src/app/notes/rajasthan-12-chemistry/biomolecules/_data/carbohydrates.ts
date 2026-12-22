import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_BM_CARBOHYDRATES_NOTE: SubtopicNote = {
  subtopicName: "Carbohydrates",
  title: "Carbohydrates: Classes by Hydrolysis, and Sucrose",
  oneLineDefinition:
    "Carbohydrates are sorted by how many sugar units water breaks them into: one for a monosaccharide such as glucose, two for a disaccharide such as sucrose (glucose and fructose), and many for a polysaccharide such as starch or glycogen.",
  whyItMatters:
    "4 questions, every one of them on the class of a sugar or on sucrose. The 2025 paper had an MCQ picking the disaccharide and a blank on what sucrose gives besides glucose, the 2026 paper an MCQ picking the polysaccharide, and the 2023 paper asked for the Haworth structure of sucrose. Learn the class of each common sugar and the two units of sucrose, and most of this page is done.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcbm-unit-count",
      name: "Monosaccharides, disaccharides and polysaccharides",
      intuition:
        "Picture boiling each carbohydrate with dilute acid and counting what comes out. A sugar that will not split at all is a single unit. One that splits into exactly two is a pair. One that falls apart into hundreds of glucose units is a long chain. The class is simply that count.",
      definition:
        "- **Carbohydrates** are optically active polyhydroxy aldehydes or ketones, or compounds that give these on hydrolysis.\n" +
        "- **Monosaccharides** cannot be hydrolysed into a simpler polyhydroxy aldehyde or ketone. Examples: glucose, fructose, ribose.\n" +
        "- **Disaccharides** split into exactly two monosaccharide units: sucrose into glucose and fructose, maltose into two glucose units, lactose (milk sugar) into galactose and glucose.\n" +
        "- **Polysaccharides** give a large number of monosaccharide units: starch, cellulose, glycogen and gums. They are not sweet, so they are also called non-sugars.\n" +
        "- **Starch** is the main food store of plants; **cellulose** builds the cell walls of plants; **glycogen** is the store of the animal body, kept in the liver, muscles and brain. Glycogen is called animal starch because it is built like amylopectin, only more branched.",
      table: {
        columns: ["Carbohydrate", "Class", "What hydrolysis gives"],
        rows: [
          { cells: ["Ribose", "Monosaccharide", "Cannot be hydrolysed further"] },
          { cells: ["Fructose", "Monosaccharide", "Cannot be hydrolysed further"] },
          {
            cells: ["Sucrose", "Disaccharide", "One glucose and one fructose unit"],
            noteAmber: "Board 2025 MCQ: sucrose is the disaccharide when the other choices are glucose, fructose and starch.",
            pyqExampleId: "0905e6b6-9772-4e45-95e2-047da54c563a",
          },
          { cells: ["Maltose", "Disaccharide", "Two glucose units"] },
          { cells: ["Lactose", "Disaccharide", "One galactose and one glucose unit"] },
          { cells: ["Starch", "Polysaccharide", "Many α-glucose units"] },
          { cells: ["Cellulose", "Polysaccharide", "Many β-glucose units"] },
          { cells: ["Glycogen", "Polysaccharide", "Many α-glucose units, from a highly branched chain"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are polysaccharides called non-sugars, and why is glycogen called animal starch?",
        steps: [
          "Sugars such as glucose and sucrose taste sweet. Polysaccharides are huge molecules and are not sweet, so they are called non-sugars.",
          "Glycogen is the form in which the animal body stores carbohydrate, in the liver, muscles and brain.",
          "Its structure is like amylopectin, one part of plant starch, only more highly branched.",
          "So it does the job starch does in plants and looks like starch in structure: hence animal starch.",
        ],
        answer: "Polysaccharides are not sweet; glycogen stores carbohydrate in animals and has a starch-like (amylopectin-like) structure.",
      },
      practiceSet: [
        { prompt: "Name the disaccharide that gives only glucose on hydrolysis.", answer: "Maltose" },
        { prompt: "Name the milk sugar and the two units it gives on hydrolysis.", answer: "Lactose; galactose and glucose" },
        { prompt: "Which polysaccharide makes the cell walls of plants?", answer: "Cellulose" },
      ],
      pyqExampleId: "5837dc15-40c4-430b-a795-5736d41cfb32",
      traps: [
        {
          title: "Starch picked as a disaccharide",
          body: "Starch gives hundreds of glucose units on hydrolysis, so it is a polysaccharide. Only sugars that give exactly two units (sucrose, maltose, lactose) are disaccharides.",
        },
        {
          title: "Lactose or sucrose ticked as the polysaccharide",
          body: "A familiar name is not a big molecule. Lactose and sucrose give two units each, so they are disaccharides; ribose is a single unit. Glycogen, starch and cellulose are the polysaccharides.",
        },
        {
          title: "Glycogen put in plants",
          body: "Plants store starch. Glycogen is the animal store, found in the liver, muscles and brain (and also in yeast and fungi).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcbm-sucrose-bridge",
      name: "Sucrose: the glycosidic link, its Haworth form and invert sugar",
      intuition:
        "Sucrose is two rings holding hands through one oxygen atom. Each ring uses its own reactive end to make that grip, so neither hand is free to reduce Fehling's solution. Split the grip with water and you get the two separate sugars back.",
      definition:
        "- **Glycosidic linkage:** the oxide link (through an oxygen atom) that joins two monosaccharide units, formed with the loss of a water molecule.\n" +
        "- **Sucrose** is made of α-D-glucose and β-D-fructose joined by a glycosidic link between C1 of glucose and C2 of fructose.\n" +
        "- On hydrolysis it gives an equimolar mixture of D-(+)-glucose and D-(−)-fructose: \\(\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{H}^+} \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{glucose}) + \\text{C}_6\\text{H}_{12}\\text{O}_6\\ (\\text{fructose})\\).\n" +
        "- **Haworth structure:** glucose is drawn as a six-membered pyranose ring (five carbons and one oxygen), fructose as a five-membered furanose ring (four carbons and one oxygen), and the two rings are joined by an oxygen bridge from C1 of glucose to C2 of fructose.\n" +
        "- Both reducing groups (the aldehyde end of glucose and the ketone end of fructose) are used up in the link, so **sucrose is a non-reducing sugar**. Maltose and lactose keep a free reducing group and are reducing sugars.\n" +
        "- **Invert sugar:** sucrose is dextrorotatory, but fructose (−92.4°) turns light more than glucose (+52.5°), so the mixture after hydrolysis is laevorotatory. The sign of rotation inverts, and the product is called invert sugar.\n" +
        "- Free glucose keeps its CHO group. **Bromine water**, a mild oxidising agent, turns it into COOH and gives gluconic acid: \\(\\text{CHO(CHOH)}_4\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Br}_2\\ \\text{water}} \\text{COOH(CHOH)}_4\\text{CH}_2\\text{OH}\\).",
      table: {
        columns: ["Disaccharide", "Units and the link", "Reducing or not"],
        rows: [
          { cells: ["Sucrose", "α-D-glucose C1 to β-D-fructose C2", "Non-reducing: both reducing groups are in the link"] },
          { cells: ["Maltose", "Two α-D-glucose units, C1 of one to C4 of the other", "Reducing: the second unit can open to a free CHO at C1"] },
          { cells: ["Lactose", "β-D-galactose C1 to β-D-glucose C4", "Reducing: the glucose unit can give a free CHO at C1"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sucrose is dextrorotatory, yet the solution after its hydrolysis is laevorotatory. Explain, and name the product.",
        steps: [
          "Hydrolysis gives equal amounts of glucose and fructose.",
          "Glucose turns plane polarised light to the right, +52.5°; fructose turns it to the left, −92.4°.",
          "The left turn of fructose is the larger, so the mixture as a whole turns light to the left.",
          "The sign of rotation has changed from dextro (+) to laevo (−), so the change is called inversion and the mixture invert sugar.",
        ],
        answer: "Fructose's laevorotation (−92.4°) outweighs glucose's dextrorotation (+52.5°); the mixture is invert sugar.",
      },
      practiceSet: [
        { prompt: "Between which carbon atoms is the glycosidic link in maltose?", answer: "C1 of one glucose unit and C4 of the other" },
        { prompt: "What is formed when glucose is oxidised by bromine water?", answer: "Gluconic acid, COOH(CHOH)₄CH₂OH" },
        { prompt: "How many atoms are in the ring of fructose in the Haworth structure of sucrose, and which one is not carbon?", answer: "Five atoms; one of them is oxygen" },
      ],
      pyqExampleId: "556697c2-47ac-4e26-9e4d-e00c015e9969",
      traps: [
        {
          title: "Sucrose called a reducing sugar",
          body: "Sucrose uses both reducing ends in its glycosidic link, so it does not reduce Fehling's solution or Tollens' reagent. Maltose and lactose do.",
        },
        {
          title: "Both rings drawn six-membered",
          body: "In the Haworth structure of sucrose only the glucose ring is six-membered (pyranose). The fructose ring is five-membered (furanose), and the bridge oxygen joins C1 of glucose to C2 of fructose.",
        },
        {
          title: "Invert sugar taken to mean sucrose",
          body: "Invert sugar is the glucose and fructose mixture formed AFTER hydrolysis. Sucrose itself is dextrorotatory; the mixture is laevorotatory.",
        },
      ],
    },
  ],
};
