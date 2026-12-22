import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_DISORDERS_NOTE: SubtopicNote = {
  subtopicName: "Nutritional and Digestive Disorders",
  title: "Marasmus, kwashiorkor and digestive disorders",
  oneLineDefinition:
    "How to tell marasmus from kwashiorkor by age, diet and signs, and the causes, signs and care of jaundice, indigestion, constipation, vomiting and diarrhoea.",
  whyItMatters:
    "9 questions, one from the 2025 papers and eight from 2026. Five describe a malnourished child and ask for marasmus or kwashiorkor, so the age and the signs decide the answer. The others ask the signs of indigestion, the cure for constipation, which item is not a sign of jaundice, and one pair of statements on ketone bodies and enterogastrone.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhndo-pem",
      name: "Marasmus and kwashiorkor",
      intuition:
        "Both are forms of protein energy malnutrition in young children. The difference is what is missing and when. In marasmus a baby under one year gets too little of everything, protein and calories, so it wastes away to skin and bone. In kwashiorkor an older child gets enough calories but too little protein, so the body swells with fluid and the belly sticks out.",
      definition:
        "Marasmus:\n" +
        "- Cause: a deficiency of **both proteins and calories**.\n" +
        "- Age: **infants under one year**, often when breast feeding is replaced too early by food poor in both proteins and calories.\n" +
        "- Signs: thin limbs, **prominent ribs**, loss of the fat under the skin, dry, thin and wrinkled skin, poor growth and poor mental development.\n\n" +
        "Kwashiorkor:\n" +
        "- Cause: a deficiency of **protein**, while the calories may be enough.\n" +
        "- Age: **children over one year**, when mother's milk is replaced by a diet high in calories but low in protein.\n" +
        "- Signs: slender legs with **oedema** (swelling), a **protruding belly**, bulging eyes, changes in the colour of skin and hair, poor growth. Some fat is still left under the skin.",
      table: {
        columns: ["Feature", "Marasmus", "Kwashiorkor"],
        rows: [
          {
            cells: ["What is lacking", "Proteins and calories", "Mainly proteins"],
            pyqExampleId: "304d6d16-3d9c-4259-8a03-2d6d76e60c0e",
          },
          {
            cells: ["Usual age", "Under one year", "Over one year"],
            pyqExampleId: "9986d29d-6efa-47f5-bf50-4c11ee81f5f9",
          },
          { cells: ["Fat under the skin", "Lost", "Some still present"] },
          {
            cells: ["Swelling (oedema)", "Absent", "Present, with a protruding belly"],
            pyqExampleId: "d07d2f97-0a93-4bcb-8429-1b974718ac40",
          },
          {
            cells: ["Other signs", "Prominent ribs, thin limbs, dry wrinkled skin", "Bulging eyes, changed skin and hair colour"],
            pyqExampleId: "c83fe8e1-1423-4fd1-9289-44f363940923",
            noteAmber: "24 April 2026, Shift II: oedema, a protruding belly and changed hair colour in a child of 2 to 3 years point to too little protein.",
          },
        ],
      },
      pyqExampleId: "c019d817-6784-40c5-8d65-e2c55d189913",
      selfCheckExample: {
        prompt: "A four-year-old has swollen feet and a puffy face, a large belly and pale, reddish hair, though there is still some fat on the arms. What is the disease, and which nutrient is short?",
        steps: [
          "The child is older than one year.",
          "Oedema and a protruding belly, with fat still under the skin, point to kwashiorkor.",
          "Kwashiorkor is a deficiency of protein.",
        ],
        answer: "Kwashiorkor, caused by too little protein.",
      },
      practiceSet: [
        { prompt: "Which disease is caused by a deficiency of both proteins and calories in infants?", answer: "Marasmus" },
        { prompt: "In which disease is there oedema of the legs and a protruding belly?", answer: "Kwashiorkor" },
        { prompt: "In which of the two diseases is the fat under the skin lost?", answer: "Marasmus" },
        { prompt: "Which nutrient is mainly lacking in kwashiorkor?", answer: "Protein" },
      ],
      traps: [
        {
          title: "Thin and wasted means marasmus, swollen means kwashiorkor",
          body: "**Prominent ribs and thin limbs** with no swelling point to **marasmus**. **Oedema and a swollen belly** point to **kwashiorkor**. The two are each other's distractor in every question.",
        },
        {
          title: "Kwashiorkor is not a calorie or vitamin problem",
          body: "Kwashiorkor is caused by **too little protein**. Options blaming vitamin D, extra fat or a lack of carbohydrates are wrong; rickets and pellagra are vitamin diseases.",
        },
        {
          title: "Check the age",
          body: "A baby **under one year** taken off the breast onto poor food points to **marasmus**. A child **over one year** on a high calorie, low protein diet points to kwashiorkor.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhndo-disorders",
      name: "Jaundice, indigestion, constipation, vomiting and diarrhoea",
      intuition:
        "These are disorders of the working of the canal and the liver rather than of the diet. Each has one or two signs the papers quote word for word. Jaundice is the liver failing to clear bile pigment; indigestion is food not properly digested; constipation is faeces held too long in the rectum.",
      definition:
        "- **Jaundice:** the liver is affected (often by the hepatitis virus) and **bile pigments** build up in the blood. Signs: **yellow skin and yellow conjunctiva** of the eyes, **high serum bilirubin**, pale or white stool and dark urine.\n" +
        "- **Indigestion:** food is not properly digested, with a feeling of fullness. Causes: too little enzyme secretion, anxiety, food poisoning, overeating and spicy food. Signs: **loss of appetite, acidity, heartburn, dyspepsia and stomach pain**.\n" +
        "- **Constipation:** the faeces are kept in the rectum and bowel movements become irregular. Care: more **dietary fibre**, more **fluids** and **exercise**.\n" +
        "- **Vomiting:** the stomach contents are thrown out through the mouth. It is a reflex controlled by the vomit centre in the medulla.\n" +
        "- **Diarrhoea:** bowel movements become frequent and the faeces liquid, so less food is absorbed and the body loses water.",
      table: {
        columns: ["Disorder", "What goes wrong", "Signs or care"],
        rows: [
          {
            cells: ["Jaundice", "Liver affected; bile pigments in the blood", "Yellow skin and eyes, high serum bilirubin, white stool"],
          },
          {
            cells: ["Indigestion", "Food not properly digested", "Loss of appetite, acidity, heartburn, dyspepsia, stomach pain"],
            pyqExampleId: "02876e80-c4bc-4779-9486-ba27d3bc2209",
          },
          {
            cells: ["Constipation", "Faeces held in the rectum", "Care: fibre, fluids and exercise"],
            pyqExampleId: "1ca2e94e-974d-4c0e-831a-565e46007100",
          },
          { cells: ["Vomiting", "Stomach contents thrown out by mouth", "A reflex from the medulla"] },
          { cells: ["Diarrhoea", "Frequent, liquid motions", "Less absorption, loss of water"] },
        ],
      },
      pyqExampleId: "7668e217-496a-42b5-ba55-c40693917b54",
      selfCheckExample: {
        prompt: "A patient eats very little fibre, drinks little water and sits all day. He passes motions only every three or four days, with strain. Name the disorder and two changes that help.",
        steps: [
          "Faeces held in the rectum with irregular bowel movements is constipation.",
          "Fibre adds bulk and fluids soften the faeces.",
          "Exercise also helps the bowel move.",
        ],
        answer: "Constipation; more fibre and more fluids (and exercise) help.",
      },
      practiceSet: [
        { prompt: "Which pigment rises in the blood serum in jaundice?", answer: "Bilirubin" },
        { prompt: "Which disorder shows heartburn, acidity and dyspepsia?", answer: "Indigestion" },
        { prompt: "Which part of the brain controls vomiting?", answer: "The medulla (its vomit centre)" },
        { prompt: "In which disease of high blood sugar does fat breakdown raise ketone bodies?", answer: "Diabetes mellitus" },
      ],
      traps: [
        {
          title: "A cause is not a symptom",
          body: "Jaundice shows **yellowness, high bilirubin and white stool**. Inadequate fluid intake is a **cause** of other problems, not a sign of jaundice. In a NOT question, look for the item that is not a sign at all.",
        },
        {
          title: "Ketone bodies rise in diabetes mellitus",
          body: "Fat breakdown and **ketone bodies** rise in **diabetes mellitus**, where glucose cannot be used. **Diabetes insipidus** is a disorder of water balance. A statement naming insipidus is false.",
        },
      ],
    },
  ],
};
