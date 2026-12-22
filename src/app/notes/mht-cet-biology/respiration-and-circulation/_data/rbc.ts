import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_RBC_NOTE: SubtopicNote = {
  subtopicName: "Red Blood Corpuscles",
  title: "Red Blood Corpuscles and Blood Groups",
  oneLineDefinition:
    "The shape, count, life, making and breakdown of red blood corpuscles, what they do, their disorders, and the ABO and Rh blood groups with haemolytic disease of the newborn.",
  whyItMatters:
    "9 questions, all EASY: one from 2025 and eight from 2026. Six are about the RBC itself (its shape, where it is made and destroyed, what haemoglobin breaks down into, why bilirubin matters, the name for a low count, what it does not do); three are blood groups, one of them a discoverer-and-year match.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-erythrocytes",
      name: "Erythrocytes: structure, life and breakdown",
      intuition:
        "A red cell throws out its nucleus to make room for haemoglobin, so it cannot repair itself. After about four months it wears out and is broken up in the spleen and liver, and its parts are recycled or thrown out in bile.",
      definition:
        "- RBCs are the **most abundant cells** of the body: **circular, biconcave and without a nucleus**, with no mitochondria or other membrane-bound organelles. The cytoplasm (**stroma**) is packed with **haemoglobin** and also holds **carbonic anhydrase**.\n" +
        "- **Count:** about **5.1 to 5.8 million per mm³** in men and **4.3 to 5.2 million per mm³** in women. **Life span: 120 days.**\n" +
        "- **Erythropoiesis** (their making): in the **foetus** the **liver and spleen**; in the **adult** mainly the **red bone marrow**. It needs **vitamin B₁₂, folic acid and iron**, and is stimulated by **erythropoietin** from the **kidney**.\n" +
        "- Old RBCs are destroyed in the **liver and spleen**; the spleen is the **graveyard of RBCs**.\n" +
        "- **Jobs:** carry O₂ and CO₂, keep the **pH and viscosity** of blood, help in clotting.\n" +
        "- **Haemoglobin** has 4 globin chains (2 alpha, 2 beta), each with a haem. On breakdown: **globin gives amino acids**, iron is stored as **ferritin** in the liver, and porphyrin becomes green **biliverdin**, then red-orange **bilirubin**, which leaves with the **bile** in the faeces.\n" +
        "- **Jaundice** shows as high serum bilirubin; fat-soluble bilirubin can enter and harm the brain, so its level matters.\n" +
        "- **Disorders:** more RBCs is **polycythemia**; fewer is **erythrocytopenia**. **Anaemia** is fewer RBCs, less haemoglobin, or both (heavy blood loss causes it).",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Shape", "Circular, biconcave, no nucleus"], pyqExampleId: "42c6d2d3-01ca-4586-9d72-e55d34a0abb6" },
          { cells: ["Life span", "120 days"] },
          { cells: ["Made in", "Foetus: liver and spleen; adult: red bone marrow"] },
          { cells: ["Hb breakdown gives", "Amino acids (globin) and bilirubin (haem)"], pyqExampleId: "591a6c56-b0c8-42d0-a01c-ac849cd5dcb7" },
          { cells: ["Fall in RBC count", "Erythrocytopenia, leading to anaemia"], pyqExampleId: "fbf8c78d-9bfd-41a4-870a-536576b92274" },
          { cells: ["Jobs", "Gas transport, pH, viscosity, clotting"], pyqExampleId: "eeb8fc64-9e2a-4716-a96d-f551d4769d17" },
          { cells: ["Serum bilirubin in jaundice", "Fat-soluble bilirubin is toxic to the brain"], pyqExampleId: "cc30d21d-9be2-416c-99da-599bc2cf85b8" },
        ],
      },
      pyqExampleId: "813177c7-6a74-4800-b5d0-05030e5b2403",
      selfCheckExample: {
        prompt: "A patient with failing kidneys becomes anaemic even though he eats enough iron. Give the link.",
        steps: [
          "The kidney makes erythropoietin.",
          "Erythropoietin stimulates the red bone marrow to make RBCs, so less of it means fewer RBCs.",
        ],
        answer: "Diseased kidneys make little erythropoietin, so the bone marrow makes fewer RBCs.",
      },
      practiceSet: [
        { prompt: "What is the average life span of a human RBC?", answer: "120 days" },
        { prompt: "In what form is the iron of broken haemoglobin stored in the liver?", answer: "Ferritin" },
        { prompt: "What is a rise in the number of RBCs called?", answer: "Polycythemia" },
        { prompt: "Which green pigment forms from the porphyrin of haem before bilirubin?", answer: "Biliverdin" },
      ],
      traps: [
        {
          title: "RBCs do not make antitoxins",
          body: "**Antitoxins** come from WBCs (acidophils). An RBC carries gases and keeps the pH and viscosity of blood.",
        },
        {
          title: "Biconcave and without a nucleus",
          body: "Human RBCs are **non-nucleated and biconcave**. \"Biconvex\" or \"nucleated\" is the word swap in the wrong options.",
        },
        {
          title: "Amino acids and bilirubin",
          body: "Haemoglobin breakdown gives **amino acids** (from globin) and **bilirubin** (from haem). **Urea, uric acid and urochrome** are excretory products and do not come straight from haemoglobin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-blood-groups",
      name: "ABO and Rh blood groups",
      intuition:
        "An RBC wears antigens on its surface like a badge; the plasma carries antibodies against the badges it does not wear. Transfusion and the Rh problem of pregnancy are both about a badge meeting its antibody.",
      definition:
        "- **Discovery:** **Karl Landsteiner** found the **A, B and O** groups in **1900**; **Decastello and Sturli** found **AB** in **1902**; **Landsteiner and Wiener** found the **Rh** factor in **1940**.\n" +
        "- **Antigens** sit on the **surface of RBCs**; **antibodies** are in the **plasma**.\n" +
        "- **Group B:** antigen B on RBCs, **antibody a** in plasma, genotype \\(I^BI^B\\) or \\(I^Bi\\) (two genotypes); can receive from **B and O**.\n" +
        "- **Group A** is the mirror (antigen A, antibody b). **AB** has both antigens and no antibodies, the **universal recipient**. **O** has no antigens and both antibodies, the **universal donor**.\n" +
        "- **Haemolytic disease of the newborn (erythroblastosis foetalis):** an **Rh-negative mother** carrying an **Rh-positive child** (from an **Rh-positive father**) makes anti-Rh antibodies, usually after the first birth. In a **later** Rh-positive pregnancy these antibodies cross the placenta and destroy the foetus's RBCs.",
      table: {
        columns: ["Group", "Antigen on RBC", "Antibody in plasma", "Genotype or note"],
        rows: [
          { cells: ["A", "A", "b", "\\(I^AI^A\\), \\(I^Ai\\)"] },
          { cells: ["B", "B", "a", "\\(I^BI^B\\), \\(I^Bi\\)"], pyqExampleId: "d705d72e-c494-4908-8728-3a55a6dfff59" },
          { cells: ["AB", "A and B", "None", "\\(I^AI^B\\)"] },
          { cells: ["O", "None", "a and b", "\\(ii\\)"] },
          {
            cells: ["Rh-positive", "Rh antigen", "No anti-Rh", "Rh found by Landsteiner and Wiener, 1940"],
            noteAmber: "26 April 2026 Shift I: ABO to Landsteiner (1900), AB to Decastello and Sturli (1902), Rh to Landsteiner and Wiener (1940).",
            pyqExampleId: "3386aa24-c787-4c7f-87a1-80ca74f1c714",
          },
        ],
      },
      pyqExampleId: "f637b10a-647c-40b0-a5e4-baf7e292fcbd",
      selfCheckExample: {
        prompt: "A woman of group A needs blood. From which groups can she receive it, and why not from B?",
        steps: [
          "Her plasma carries antibody b, which would attack RBCs bearing antigen B.",
          "Group A and group O RBCs carry no antigen B.",
        ],
        answer: "From A and O; B blood carries antigen B, which her antibody b would attack.",
      },
      practiceSet: [
        { prompt: "Which blood group is the universal donor?", answer: "O" },
        { prompt: "Who discovered the AB blood group, and in which year?", answer: "Decastello and Sturli, 1902" },
        { prompt: "Which antibodies are present in the plasma of a person of group AB?", answer: "None" },
        { prompt: "Is the first Rh-positive child of an Rh-negative mother usually affected by haemolytic disease?", answer: "No; usually a later Rh-positive child is affected" },
      ],
      traps: [
        {
          title: "The mother is the Rh-negative one",
          body: "Trouble comes when the **mother is Rh-negative** and the **father Rh-positive**. The reverse pairing (Rh-positive mother) does not cause the disease.",
        },
        {
          title: "Antibodies are in plasma",
          body: "Antigens are on **RBCs**; antibodies are in **plasma**. \"Antibody a on the surface of WBCs\" is the false statement.",
        },
      ],
    },
  ],
};
