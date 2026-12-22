import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_WBC_NOTE: SubtopicNote = {
  subtopicName: "White Blood Corpuscles",
  title: "White Blood Corpuscles (Leucocytes)",
  oneLineDefinition:
    "Granulocytes and agranulocytes, the five types of WBC with their share of the count, their stains and nuclei, what each one does, and the disorders of WBC number.",
  whyItMatters:
    "10 questions, one of them MODERATE: two from 2025 and eight from 2026. Four ask for an order or a number (increasing or decreasing share, neutrophils out of a total count, the smallest WBC); the other six ask which cells are granulocytes, which divide, who secretes histamine, who is antihistaminic, which dye stains which cell and what monocytes become.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-wbc-types",
      name: "Types of WBC and their share",
      intuition:
        "Split WBCs by their cytoplasm: grainy ones (granulocytes, with lobed nuclei) and clear ones (agranulocytes, with big round or bean nuclei). Then rank the five by number with the phrase Never Let Monkeys Eat Bananas.",
      definition:
        "- WBCs are **colourless, nucleated, amoeboid** cells, larger than RBCs; they squeeze out of capillaries by **diapedesis**. An adult has **5000 to 11000 per mm³**.\n" +
        "- **Granulocytes (about 72%):** granular cytoplasm, lobed nuclei (polymorphonuclear). Formed from **myeloid stem cells** and **do not divide** once formed. Three kinds: **neutrophils, basophils, eosinophils (acidophils)**.\n" +
        "- **Agranulocytes (about 28%):** no granules, large unlobed nuclei. Formed from **lymphoid stem cells** and **can divide by mitosis**. Two kinds: **lymphocytes and monocytes**.\n" +
        "- **Share of the count:** neutrophils about **70%**, lymphocytes **25 to 30%**, monocytes **3 to 5%**, eosinophils **1 to 3%**, basophils **0.5 to 1%**.\n" +
        "- **Size:** the **lymphocyte is the smallest** WBC; the **monocyte is the largest**.\n" +
        "- **Number disorders:** below 4000 is **leucopenia** (HIV, TB, radiation); a temporary rise is **leucocytosis** (infection, pregnancy, newborns); an uncontrolled rise is **leukemia**, a blood cancer.",
      table: {
        columns: ["WBC", "Group", "Share", "Nucleus"],
        rows: [
          { cells: ["Neutrophil", "Granulocyte", "About 70%", "Several lobes"], pyqExampleId: "587a6cd7-3447-413e-8075-c62afb9a143e" },
          { cells: ["Lymphocyte", "Agranulocyte", "25 to 30%", "Large, spherical"], pyqExampleId: "93470b12-ac6d-4fc4-acb6-9f7a8fb6e3b1" },
          { cells: ["Monocyte", "Agranulocyte", "3 to 5%", "Large, bean or kidney shaped"] },
          { cells: ["Eosinophil", "Granulocyte", "1 to 3%", "Two lobes"], pyqExampleId: "d36ebc71-f60e-4363-87c5-3d531c32d5dd" },
          { cells: ["Basophil", "Granulocyte", "0.5 to 1%", "Twisted"], pyqExampleId: "d7c15f83-0171-4f3b-b27f-dda43dc316c3" },
          { cells: ["Cell division", "Granulocytes: none after forming", "Agranulocytes: by mitosis", "Myeloid or lymphoid stem cells"], pyqExampleId: "b549fd68-f215-406f-a659-6fbcf379d3c2" },
        ],
      },
      pyqExampleId: "e4813f36-a6fa-4b50-aaac-325575f49547",
      selfCheckExample: {
        prompt: "A person's total WBC count is 8000 per mm³ and lymphocytes are 25% of it. How many lymphocytes is that, and is the total count normal?",
        steps: [
          "25% of 8000 = 0.25 × 8000 = 2000 per mm³.",
          "The normal range is 5000 to 11000 per mm³, and 8000 lies inside it.",
        ],
        answer: "2000 lymphocytes per mm³; the total count is normal.",
      },
      practiceSet: [
        { prompt: "Which is the largest WBC?", answer: "The monocyte" },
        { prompt: "What is a WBC count below 4000 per mm³ called?", answer: "Leucopenia" },
        { prompt: "From which stem cells are granulocytes formed?", answer: "Myeloid stem cells" },
        { prompt: "Out of 6000 WBCs, about how many are monocytes if they are 4%?", answer: "240", method: "0.04 × 6000" },
      ],
      traps: [
        {
          title: "Smallest is the lymphocyte",
          body: "The **lymphocyte** is the smallest WBC, the **monocyte** the largest. Neutrophils are the most **numerous**, not the smallest.",
        },
        {
          title: "Monocytes rank third, not last",
          body: "In decreasing order: **neutrophils, lymphocytes, monocytes, eosinophils, basophils**. Options that put monocytes or lymphocytes at the bottom are wrong; **basophils** are the fewest.",
        },
        {
          title: "Only agranulocytes divide",
          body: "Granulocytes **do not divide** after they form; agranulocytes **can divide by mitosis**. Both of those statements are true together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-wbc-jobs",
      name: "Stains and jobs of each WBC",
      intuition:
        "The names come from the dyes. Basic dye (methylene blue, a blue colour, hence cyano-) stains basophils; acidic eosin stains eosinophils red; neutral dye stains neutrophils. Then pair each with its job: eat germs, release histamine, calm histamine, make antibodies, become macrophages.",
      definition:
        "- **Neutrophils:** very fine, evenly spread granules, take **neutral** stains. **Phagocytic**; they destroy pathogens. **Pus** is dead neutrophils, damaged tissue and dead microbes.\n" +
        "- **Basophils (cyanophils):** few large granules, stain with **basic** dyes such as **methylene blue**; non-phagocytic. They secrete **heparin, histamine and serotonin**.\n" +
        "- **Eosinophils (acidophils):** granules stain **red** with the acid dye **eosin**. They destroy antigen-antibody complexes by phagocytosis, rise in **allergy**, show **antihistaminic** action and do **detoxification** by producing **antitoxins**.\n" +
        "- **Lymphocytes:** **B-lymphocytes** mature in the bone marrow and make **antibodies** (humoral immunity); **T-lymphocytes** mature in the **thymus** and give **cell-mediated immunity** (helper, killer, memory and suppressor T-cells).\n" +
        "- **Monocytes:** actively motile and phagocytic; they become **macrophages**, the scavenger cells that clear bacteria and dead or damaged tissue.",
      table: {
        columns: ["WBC", "Other name or stain", "Main job"],
        rows: [
          { cells: ["Neutrophil", "Neutral stain", "Phagocytosis of pathogens; forms pus"] },
          { cells: ["Basophil", "Cyanophil; methylene blue", "Secretes heparin, histamine, serotonin"], pyqExampleId: "baf487ae-ee04-452b-9a3e-d594e6a35a88" },
          { cells: ["Eosinophil", "Acidophil; eosin", "Antihistaminic; detoxification by antitoxins"], pyqExampleId: "7fbfc0db-c3db-476b-9622-43251994e887" },
          { cells: ["Lymphocyte", "B and T types", "Antibodies (B); cell-mediated immunity (T)"] },
          { cells: ["Monocyte", "Largest WBC", "Becomes macrophage; scavenger"], pyqExampleId: "0ebd4641-6140-49fc-9baf-9e775fb7c5e8" },
        ],
      },
      pyqExampleId: "1ba8084b-8ce6-4f70-a399-288a0cd380ce",
      selfCheckExample: {
        prompt: "An infected wound fills with pus. Which WBC makes up most of the pus, and what was it doing there?",
        steps: [
          "Pus is a mixture of dead neutrophils, damaged tissue and dead microbes.",
          "Neutrophils are phagocytes that engulf and destroy pathogens.",
        ],
        answer: "Neutrophils; they were destroying the germs by phagocytosis.",
      },
      practiceSet: [
        { prompt: "Which WBC is non-phagocytic and has a twisted nucleus?", answer: "The basophil" },
        { prompt: "Where do T-lymphocytes mature?", answer: "In the thymus" },
        { prompt: "Which acid dye stains the granules of acidophils red?", answer: "Eosin" },
        { prompt: "Which WBC makes antibodies for humoral immunity?", answer: "The B-lymphocyte" },
      ],
      traps: [
        {
          title: "Cyanophils release histamine, acidophils fight it",
          body: "**Basophils = cyanophils** secrete **histamine** (and heparin). **Eosinophils = acidophils** are **antihistaminic**. The shifts swap the two names in one statement.",
        },
        {
          title: "Antitoxins come from acidophils",
          body: "**Detoxification by antitoxins** belongs to **acidophils**. Neutrophils are phagocytes; they do not make antitoxins.",
        },
      ],
    },
  ],
};
