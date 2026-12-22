import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EO_ORGANS_NOTE: SubtopicNote = {
  subtopicName: "Role of Other Organs in Excretion",
  title: "Role of Other Organs in Excretion",
  oneLineDefinition:
    "What the skin, lungs and liver excrete besides the kidneys, how sweat differs from sebum, and the three hormones the kidney itself makes.",
  whyItMatters:
    "3 questions, all EASY: one from a 2025 shift and two from 2026. They ask what sweat contains, which statement is not a function of sebum, and a match of erythropoietin, calcitriol, renin and ADH with their jobs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbeoot-skin",
      name: "Skin, lungs and liver as excretory organs",
      intuition:
        "The kidneys do most of the cleaning, but not all of it. The skin leaks a little salty water, the lungs breathe out carbon dioxide, and the liver pours some wastes into the bile. The skin has two kinds of gland, and only one of them excretes.",
      definition:
        "- **Sweat glands** of the skin give out **sweat**: mostly **water**, with **NaCl** and small amounts of **lactic acid and urea**. Sweating mainly cools the body.\n" +
        "- **Sebaceous glands** of the skin give out **sebum**, an oily secretion. Sebum **forms a lubricating layer** on the skin, **makes the skin softer** and **protects it from infection and injury**. It does not carry the water, salt and urea that sweat does.\n" +
        "- The **lungs** remove **carbon dioxide** and **water vapour**.\n" +
        "- The **liver** sends **bile pigments** (bilirubin and biliverdin), cholesterol and broken down hormones, vitamins and drugs out through the **bile**.\n" +
        "- **Saliva** carries out small amounts of nitrogenous waste.",
      table: {
        columns: ["Organ or gland", "What it excretes or does"],
        rows: [
          { cells: ["Sweat glands", "Water, NaCl, lactic acid and urea"] },
          { cells: ["Sebaceous glands", "Sebum: lubricates, softens and protects the skin"] },
          { cells: ["Lungs", "Carbon dioxide and water vapour"] },
          { cells: ["Liver", "Bile pigments, cholesterol, broken down hormones and drugs, through bile"] },
        ],
      },
      pyqExampleId: "9753652f-b8a5-40a9-8ef0-a27390489b93",
      selfCheckExample: {
        prompt: "After a football match a player's shirt is wet and salty. Which skin gland made this fluid, and name two wastes in it besides salt.",
        steps: [
          "A watery, salty fluid on the skin is sweat, from the sweat glands.",
          "Besides water and NaCl, sweat carries small amounts of lactic acid and urea.",
        ],
        answer: "The sweat glands; the fluid also carries lactic acid and urea.",
      },
      practiceSet: [
        { prompt: "Which two bile pigments does the liver excrete?", answer: "Bilirubin and biliverdin" },
        { prompt: "Which skin secretion keeps the skin soft and lubricated?", answer: "Sebum" },
        { prompt: "Which excretory product do the lungs remove besides water vapour?", answer: "Carbon dioxide" },
        { prompt: "What is the main substance in sweat?", answer: "Water" },
      ],
      traps: [
        {
          title: "Sweat excretes, sebum protects",
          body: "Water, NaCl, lactic acid and urea leave in **sweat**. An option giving these to **sebum** is the false one; sebum lubricates, softens and protects.",
        },
        {
          title: "Do not leave water out of sweat",
          body: "An option listing only NaCl, lactic acid and urea looks complete but misses the main part: sweat is **mostly water**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbeoot-hormones",
      name: "Hormones made by the kidney",
      intuition:
        "The kidney is a gland as well as a filter. It sends out signals that make red blood cells, help you absorb calcium and keep up blood pressure. A dialysis machine can filter blood, but it cannot send these signals.",
      definition:
        "The kidney secretes three hormones:\n" +
        "- **Erythropoietin** stimulates the **production of RBCs**.\n" +
        "- **Calcitriol** (the active form of vitamin D) helps the **absorption of dietary calcium**.\n" +
        "- **Renin** helps **increase blood pressure**, through angiotensin.\n\n" +
        "**ADH** is not a kidney hormone: it is released from the pituitary and acts on the kidney to **retain water during dehydration**.",
      table: {
        columns: ["Hormone", "Source", "Job"],
        rows: [
          { cells: ["Erythropoietin", "Kidney", "Production of RBCs"] },
          { cells: ["Calcitriol", "Kidney", "Absorption of dietary calcium"] },
          { cells: ["Renin", "Kidney (JG cells)", "Raises blood pressure"] },
          { cells: ["ADH", "Neurohypophysis", "Water retention when dehydrated"] },
        ],
      },
      pyqExampleId: "d1065927-deec-43b9-9cfe-ab052ef58caa",
      selfCheckExample: {
        prompt: "A patient with failed kidneys becomes anaemic and has weak bones even on dialysis. Which two kidney hormones explain this?",
        steps: [
          "Fewer RBCs means too little erythropoietin, the hormone that drives RBC production.",
          "Weak bones point to poor calcium absorption, which needs calcitriol.",
        ],
        answer: "Erythropoietin (anaemia) and calcitriol (poor calcium absorption).",
      },
      practiceSet: [
        { prompt: "Which kidney hormone stimulates RBC production?", answer: "Erythropoietin" },
        { prompt: "Which kidney hormone helps absorb dietary calcium?", answer: "Calcitriol" },
        { prompt: "Name one hormone a dialysis machine cannot replace.", answer: "Any of erythropoietin, renin or calcitriol" },
        { prompt: "Is ADH made by the kidney?", answer: "No: it is released from the neurohypophysis and acts on the kidney" },
      ],
      traps: [
        {
          title: "Renin raises pressure; ADH retains water",
          body: "In a match, **renin** goes with **increasing blood pressure** and **ADH** with **water retention during dehydration**. Swapping these two is the usual wrong option.",
        },
      ],
    },
  ],
};
