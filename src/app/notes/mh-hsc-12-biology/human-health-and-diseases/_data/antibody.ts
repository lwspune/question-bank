import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_HH_ANTIBODY_NOTE: SubtopicNote = {
  subtopicName: "Structure of Antibody",
  title: "Antibody Structure, Antigen Antibody Complex and Blood Groups",
  oneLineDefinition:
    "The Y-shaped antibody of two heavy and two light chains, how its paratopes lock onto an antigen's epitopes, and the antigens on red blood cells: the ABO groups and the Rh factor.",
  whyItMatters:
    "Nine questions, three from the board: the paratope (2025), 2000 antibodies a second (2026) and a labelled sketch of an antibody (2026). The exercise adds antigen against antibody, the antigen antibody complex, blood group antigens and the Rh factor.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbhh-antibody-structure",
      name: "Structure of an antibody and the antigen antibody complex",
      intuition:
        "An antibody is a Y with two hands. Each hand is shaped to fit one particular antigen, the way a key fits one lock, so it grabs that antigen and nothing else.",
      definition:
        "**Antibodies** are **glycoproteins**, also called **immunoglobulins (Ig)**, made by **plasma cells** (from B lymphocytes) at about **2000 molecules per second**.\n\n" +
        "Structure:\n" +
        "- A **Y-shaped** molecule of **four polypeptide chains**: two **heavy (H)** and two **light (L)** chains, held together by **disulphide bonds** (S-S).\n" +
        "- The region joining the arms to the stem is the **hinge**.\n" +
        "- Each chain has a **variable region** and a **constant region**. The variable regions at the tips of the arms form the **antigen binding sites**, the **paratopes**.\n" +
        "- Small variations in the variable regions make each antibody specific for one antigen.\n\n" +
        "Antigen antibody complex:\n" +
        "- The study of antigen antibody interactions is **serology**.\n" +
        "- The combining sites of an antigen are its **antigenic determinants (epitopes)**. They bind the antibody's **paratopes** in a **lock and key** manner, forming the **antigen antibody complex**.\n\n" +
        "To sketch: draw the Y; mark the two long heavy chains and two short light chains, the disulphide bonds, the hinge, the variable and constant regions, and the antigen binding sites at the two tips.",
      table: {
        columns: ["Part", "What it is"],
        rows: [
          { cells: ["Heavy chains (2)", "Long chains forming the stem and inner arms"] },
          { cells: ["Light chains (2)", "Short chains on the outer arms"] },
          { cells: ["Disulphide bonds", "Hold the four chains together"] },
          { cells: ["Hinge", "Joins the arms to the stem"] },
          {
            cells: ["Paratope (antigen binding site)", "On the variable region; binds the epitope"],
            pyqExampleId: "df00f4e6-ea56-49af-8c6d-035f51a4fcfc",
          },
        ],
      },
      pyqExampleId: "b79b5015-ab98-4706-a605-acc2cbff8e5e",
      selfCheckExample: {
        prompt: "What is the difference between an epitope and a paratope?",
        steps: ["One is on the antigen, the other on the antibody; they fit like a lock and key."],
        answer: "The epitope is the antigenic determinant on the antigen; the paratope is the antigen binding site on the antibody.",
      },
      practiceSet: [
        { prompt: "How many antibody molecules does a mature plasma cell make per second?", answer: "About 2000" },
        { prompt: "What holds the four chains of an antibody together?", answer: "Disulphide bonds" },
        { prompt: "What is serology?", answer: "The study of antigen antibody interactions" },
        { prompt: "An antibody is a molecule that does what?", answer: "Binds specifically to an antigen" },
      ],
      traps: [
        {
          title: "Paratope on the antibody, epitope on the antigen",
          body: "The part of the **antibody** that binds is the **paratope**. The **epitope** belongs to the antigen. MCQs offer both.",
        },
        {
          title: "Label both kinds of chain",
          body: "A Y with no labels scores little. Mark **two heavy and two light chains**, disulphide bonds, hinge, variable and constant regions, and the antigen binding sites.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbhh-blood-antigens",
      name: "Antigens on blood cells: ABO and Rh",
      intuition:
        "Red blood cells carry name tags on their surface. Blood with a tag your plasma does not recognise gets clumped by your antibodies, which is why the groups must match in a transfusion.",
      definition:
        "Several **antigens** on human red blood cells give rise to blood group systems: **ABO, Rh, Duffy, Kidd, Lewis, P, MNS, Bombay**.\n\n" +
        "ABO groups:\n" +
        "- Discovered by **Karl Landsteiner (1900)**; group AB by his students **Decastello and Sturli (1902)**.\n" +
        "- Antigens (agglutinogens) **A and B** on the RBCs; antibodies (agglutinins) **a and b** in the plasma.\n\n" +
        "**Rh factor:**\n" +
        "- An antigenic protein (**D antigen**) on the RBCs, discovered by **Landsteiner and Wiener (1940)** on the RBCs of the **Rhesus monkey**. People with it are **Rh positive**; without it, **Rh negative**.\n" +
        "- When an **Rh negative mother** carries an **Rh positive foetus**, foetal RBCs entering her blood at childbirth make her produce anti-Rh antibodies. In a later Rh positive pregnancy these destroy the foetus's RBCs: **haemolytic disease of the newborn (erythroblastosis foetalis)**.\n" +
        "- It is prevented by injecting the Rh negative mother with **anti-Rh antibodies** during pregnancies with an Rh positive foetus.",
      table: {
        columns: ["Group", "Antigen on RBC", "Antibody in plasma"],
        rows: [
          { cells: ["A", "A", "b"] },
          { cells: ["B", "B", "a"] },
          {
            cells: ["AB (universal recipient)", "A and B", "None"],
            pyqExampleId: "227ef175-2370-4729-a3e5-4ab01d005ae4",
          },
          { cells: ["O (universal donor)", "None", "a and b"] },
        ],
      },
      pyqExampleId: "c83a8748-e12a-4e6e-afdd-a762e294cc0a",
      selfCheckExample: {
        prompt: "Why does erythroblastosis foetalis usually affect the second Rh positive baby, not the first?",
        steps: [
          "The mother meets Rh positive foetal RBCs mainly at the first childbirth.",
          "Only then does she make anti-Rh antibodies, which attack the next Rh positive foetus.",
        ],
        answer: "The mother's anti-Rh antibodies form after the first delivery, so they harm the second Rh positive foetus.",
      },
      practiceSet: [
        { prompt: "What is Rh factor?", answer: "An antigenic protein (D antigen) on the surface of red blood cells, first found in the Rhesus monkey" },
        { prompt: "Who discovered the ABO blood groups?", answer: "Karl Landsteiner, in 1900" },
        { prompt: "Which blood group has no antibodies in its plasma?", answer: "AB" },
        { prompt: "How is haemolytic disease of the newborn prevented?", answer: "By injecting the Rh negative mother with anti-Rh antibodies" },
      ],
      traps: [
        {
          title: "Antigen on the cell, antibody in the plasma",
          body: "Group A has antigen **A on its RBCs** and antibody **b in its plasma**. Writing \"antibody A\" for group A reverses the system.",
        },
      ],
    },
  ],
};
