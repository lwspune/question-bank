import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Food and Nutrition",
  title: "Food and Nutrition",
  oneLineDefinition:
    "Each nutrient in food has its own job: some give energy, some build the body and some protect it, and food stays fresh when germs cannot grow in it.",
  whyItMatters:
    "Seven questions are here: four EASY and three MODERATE. Four ask what a nutrient or vitamin does (body-building food, energy food, vitamin C and vitamin D) and three ask how food is kept fresh or made (curd bacteria, natural ways of keeping food, and a match of foods with how each is kept).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snfo-nutrients",
      name: "Nutrients and vitamins",
      intuition:
        "Think of the body as a house being built. Carbohydrates and fats are the fuel that keeps the workers going, proteins are the bricks, and vitamins and minerals are the guards that keep diseases away.",
      definition:
        "- **Energy-giving foods:** carbohydrates and fats.\n" +
        "- **Body-building food:** proteins. Growing children need more of them to build muscles and repair the body.\n" +
        "- **Protective foods:** vitamins and minerals.\n" +
        "- Lack of **vitamin A** causes night blindness; lack of **vitamin C** causes scurvy (bleeding gums, wounds that heal slowly, aching limbs); lack of **vitamin D** causes rickets (soft, weak bones in children).\n" +
        "- The skin makes **vitamin D** in sunlight. **Calcium** builds bones and teeth, **iron** is needed for blood, and **iodine** prevents goitre.",
      table: {
        columns: ["Nutrient", "Main job", "Found in"],
        rows: [
          { cells: ["Carbohydrates", "give energy", "rice, wheat, potato, sugar"] },
          { cells: ["Fats", "give even more energy", "ghee, butter, oil, nuts"] },
          { cells: ["Proteins", "build and repair the body", "milk, eggs, pulses, fish"] },
          { cells: ["Vitamins", "protect from diseases", "fruits and green vegetables"] },
          { cells: ["Minerals", "keep bones, blood and teeth healthy", "milk, green leafy vegetables, salt"] },
        ],
      },
      selfCheckExample: {
        prompt: "Lack of which vitamin causes night blindness?",
        steps: ["Each vitamin's lack causes its own disease. Night blindness comes from too little vitamin A."],
        answer: "Vitamin A",
      },
      practiceSet: [
        { prompt: "Rice, wheat and potato are rich in which nutrient?", answer: "Carbohydrates" },
        { prompt: "Which vitamin does the skin make in sunlight?", answer: "Vitamin D" },
        { prompt: "Which vitamin do oranges, lemons and amla give us?", answer: "Vitamin C" },
        { prompt: "Which mineral builds strong bones and teeth?", answer: "Calcium" },
      ],
      pyqExampleId: "09216100-e123-4b7c-a5b8-034f9d9d0a56",
      traps: [
        {
          title: "Proteins are not the main energy food",
          body: "Proteins build and repair the body. The foods that mainly give energy are carbohydrates and fats.",
        },
        {
          title: "Scurvy and rickets",
          body: "Scurvy (bleeding gums) comes from too little vitamin C. Rickets (soft bones) comes from too little vitamin D.",
        },
        {
          title: "Vitamins do not give energy",
          body: "Vitamins and minerals protect the body from diseases. They are needed in small amounts and give no energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snfo-keeping",
      name: "Microbes and keeping food fresh",
      intuition:
        "Food goes bad because tiny germs grow in it. Germs need water, air and warmth. Take away one of these, or kill the germs, and food lasts longer.",
      definition:
        "- **Drying, salting, adding sugar and pickling in oil** are natural ways of keeping food. **Adding chemical preservatives** is not a natural way.\n" +
        "- Everyday kitchen ways: **milk is boiled**, **cooked rice** is kept in a bowl standing in a container of water so ants cannot reach it, **onion and garlic** are kept in an open, dry place, and **green coriander** is wrapped in a damp cloth.\n" +
        "- Some microbes are useful. **Lactobacillus** bacteria turn milk into curd. **Yeast** makes dough rise for bread.",
      table: {
        columns: ["Way of keeping food", "Examples", "Why it works"],
        rows: [
          { cells: ["Drying in the sun", "papad, raw mango slices, red chillies", "germs cannot grow without water"] },
          { cells: ["Salt and oil", "pickles, salted fish", "salt draws out water and oil keeps out air"] },
          { cells: ["Sugar", "jam, murabba, aam papad", "sugar draws out water"] },
          { cells: ["Boiling", "milk", "heat kills the germs"] },
          { cells: ["Cold", "fruit, vegetables and milk in a fridge", "germs grow very slowly in the cold"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does jam keep for many months while fresh fruit spoils in a few days?",
        steps: ["Jam is full of sugar, and sugar draws water out of germs so they cannot grow."],
        answer: "The sugar in it stops germs from growing.",
      },
      practiceSet: [
        { prompt: "Which bacteria turn milk into curd?", answer: "Lactobacillus" },
        { prompt: "Which tiny living thing makes bread dough rise?", answer: "Yeast" },
        { prompt: "Why are pickles kept in plenty of salt and oil?", answer: "So that germs cannot grow in them" },
        { prompt: "Name one food that is kept by drying it in the sun.", answer: "Papad (or raw mango slices, or red chillies)" },
      ],
      pyqExampleId: "9fe279b8-49d4-4422-bf75-008468d51666",
      traps: [
        {
          title: "Preservatives are not a natural way",
          body: "Drying, salting, sugar and pickling are natural ways of keeping food. Adding chemical preservatives is a factory way.",
        },
        {
          title: "Not every microbe is harmful",
          body: "Lactobacillus bacteria make curd from milk and yeast makes bread rise. These microbes are useful.",
        },
        {
          title: "Dry for onions, damp for leaves",
          body: "Onion and garlic keep best in an open, dry place. Green leaves like coriander stay fresh wrapped in a damp cloth.",
        },
      ],
    },
  ],
};
