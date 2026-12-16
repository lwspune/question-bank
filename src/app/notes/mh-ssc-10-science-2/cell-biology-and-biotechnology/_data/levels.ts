import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_CB_LEVELS_NOTE: SubtopicNote = {
  subtopicName: "Levels of Body Organization",
  title: "Cell Biology, Stem Cells and Organ Donation",
  oneLineDefinition:
    "Cell biology (cytology) studies the cell; stem cells give rise to every other type of cell in the body, and organs that fail can be replaced by organ transplantation, from a living donor or after death.",
  whyItMatters:
    "7 questions, four of them from board papers: the organ donation passage (2019, the liberal view and four organs that can be donated), labelling the organs of the human body in a figure (2020) and an MCQ on organs donated after death (2022). The textbook exercise adds stem cell research and the uses of stem cells.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2cb-cytology",
      name: "Cytology, body organisation and stem cells",
      intuition:
        "Your body is built in steps: cells make tissues, tissues make organs, organs work together in systems. At the very start, though, there were only stem cells, plain cells that can still turn into any kind of cell.",
      definition:
        "- **Cell biology or cytology** is the study of the structure, types and organelles of the cell, and of cell division and other aspects of the cell.\n" +
        "- Cell biology has brought revolutionary changes in **human health**. Institutes for research on cells: **National Center for Cell Science, Pune** and **Instem, Bengaluru**.\n" +
        "- The body is organised in levels: **cell, tissue, organ, organ system, organism**. Brain, lungs, heart, liver and kidneys are organs.\n" +
        "- **Stem cells** are special cells of multicellular organisms that **give rise to all other types of cells** of the body. They also play an important role in **wound healing**.\n" +
        "- The zygote divides into a mass of cells that are almost alike: these are stem cells. Later they **differentiate** into different cells and tissues; once a tissue is formed, its cells can form only the same type of cells.\n" +
        "- **Stem cell research** is called a **revolutionary event in biotechnology after cloning**, because it can bring fundamental changes in medical science.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["Levels of organisation", "Cell, tissue, organ, organ system, organism"] },
          { cells: ["Where stem cells are found", "Umbilical cord, blastocyst stage of the embryo, red bone marrow and adipose connective tissue of adults"] },
          { cells: ["Two types by source", "Embryonic stem cells and adult stem cells"] },
          { cells: ["Place in biotechnology", "Stem cell research is a revolutionary event after cloning"] },
          { cells: ["Use 1: cell therapy", "Replace dead cells in diabetes, myocardial infarction, Alzheimer's disease, Parkinson's disease"] },
          { cells: ["Use 2: blood cells", "Produce blood cells needed in anaemia, thalassemia, leukemia"] },
          { cells: ["Use 3: organ transplantation", "Kidney and liver produced with the help of stem cells and transplanted"] },
        ],
      },
      selfCheckExample: {
        prompt: "The zygote divides into a small mass of cells. Why are these cells called stem cells?",
        steps: [
          "At this earliest stage all the cells of the mass are almost alike.",
          "During further development they form every type of cell and tissue of the body.",
          "Cells that give rise to all other types of cells are stem cells.",
        ],
        answer: "They are alike and can still form every other type of cell in the body",
      },
      practiceSet: [
        { prompt: "What is cytology?", answer: "The study of the structure, types and organelles of the cell, and of cell division (cell biology)" },
        { prompt: "Name two institutes in India that do research on cells.", answer: "National Center for Cell Science, Pune and Instem, Bengaluru" },
        { prompt: "Name two sources of stem cells in an adult human.", answer: "Red bone marrow and adipose connective tissue (also blood)" },
        { prompt: "Arrange in order: organ, cell, organism, tissue, organ system.", answer: "Cell, tissue, organ, organ system, organism" },
      ],
      pyqExampleId: "f5cc9d05-cd4d-42dc-8745-d0a3a9540c3e",
      traps: [
        {
          title: "Uses of stem cells from outside the book",
          body: "The concept map is marked against the book's three uses: cell therapy, production of blood cells, organ transplantation. Write those three, each with one disease or organ.",
        },
        {
          title: "A labelled figure left half done",
          body: "When the board gives a figure of the body (2020), every box is a mark. Name each organ exactly where its line points, and write the name, not its function.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2cb-donation",
      name: "Organ transplantation and organ donation",
      intuition:
        "Some organs can be spared while you live, because you have two of them or the body regrows them. Others you cannot live without, so they can be given only after death, and a donor after death can save several lives.",
      definition:
        "- Organs become less efficient or **completely functionless** due to **aging, accidents, infections and disorders**. Life becomes difficult or may end; a new organ can save it.\n" +
        "- **Availability of a donor** is an important requirement. The **blood group, diseases, disorders and age** of donor and recipient are checked.\n" +
        "- A person has two kidneys and excretion can go on with one, so **one kidney** can be donated in life; so can **skin** from certain parts of the body.\n" +
        "- **Liver, heart and eyes can be donated after death only.** This led to **posthumous (after death) donation** of the body and organs.\n" +
        "- **The liberal view:** after death our body should be useful to other needful persons, so that their miserable life becomes comfortable.\n" +
        "- Donation saves lives, the **blind can regain vision**, and a donated body is used for **research in medical studies**.\n" +
        "- Organ donation and transplantation are controlled by the **Transplantation of Human Organs Act, 1994**, amended in 2009, 2011 and 2014, so that the process is transparent and nobody is cheated.",
      table: {
        columns: ["Organ", "When it can be donated", "Why"],
        rows: [
          { cells: ["Kidney", "During life (one of the pair)", "Excretion can go on with a single kidney"] },
          { cells: ["Skin", "During life", "Skin from certain parts of the body can be given"] },
          { cells: ["Liver", "After death only", "The body cannot do without it"] },
          {
            cells: ["Heart", "After death only", "The body cannot do without it"],
            noteAmber: "Board 2022 MCQ: heart is the organ the book names for donation after death.",
            pyqExampleId: "a2489b8d-9cfb-47f4-90ea-ecea224ace53",
          },
          { cells: ["Eyes", "After death only", "The blind can regain vision"] },
        ],
        caption: "The book's figure of organs that can be donated also shows lungs, pancreas and bone.",
      },
      selfCheckExample: {
        prompt: "Why can a living person donate a kidney but not the liver?",
        steps: [
          "Each person has a pair of kidneys, and excretion can go on with one.",
          "The liver cannot be spared during life; the book lists it with organs donated after death only.",
        ],
        answer: "One kidney is enough for excretion; the liver can be donated only after death",
      },
      practiceSet: [
        { prompt: "Name the Act that controls organ donation and transplantation in India.", answer: "Transplantation of Human Organs Act, 1994 (amended 2009, 2011, 2014)" },
        { prompt: "Name two things about the donor and the recipient that must be checked before transplantation.", answer: "Any two: blood group, diseases, disorders, age" },
        { prompt: "What is posthumous donation?", answer: "Donation of the body or organs after death" },
        { prompt: "Give two reasons why an organ may stop working.", answer: "Any two: aging, accidents, infections, disorders" },
      ],
      pyqExampleId: "3ff6dd9f-373e-47ea-a01d-3eaa8b46b81b",
      traps: [
        {
          title: "Kidney listed as after death only",
          body: "A kidney can be donated during life because excretion goes on with one kidney. Liver, heart and eyes are the book's after death only organs.",
        },
        {
          title: "Why organs are valuable, answered with one line",
          body: "A reason for 'some organs are most valuable' needs the chain: organs fail with age, accidents or disease; life is at risk; a new organ saves it; donors are few and some organs come only after death.",
        },
      ],
    },
  ],
};
