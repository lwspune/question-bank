import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BA_CLASSES_NOTE: SubtopicNote = {
  subtopicName: "Classification and Nomenclature of Enzymes",
  title: "Classification and Nomenclature of Enzymes",
  oneLineDefinition:
    "The six classes of enzymes, each named by the kind of reaction it speeds up, with the examples the papers use, and how the international system builds an enzyme's two-part name.",
  whyItMatters:
    "4 questions, all EASY and all from the 2026 shifts. Three asked for an enzyme's class: a match of four enzymes with their reactions (23 April Shift I), the class of glucokinase (24 April Shift II), and the one enzyme in a list that is not an isomerase (21 April Shift I). One was a pair of statements on what the two parts of an enzyme's name stand for (25 April Shift I).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbacl-classes",
      name: "The six classes of enzymes",
      intuition:
        "Ask one question of any reaction: what is happening to the molecules? Hydrogen or electrons moving between them, a group carried across, a bond split with water, a group pulled off without water, atoms shuffled within one molecule, or two molecules stitched together with ATP. Each answer is one of the six classes, always in the same numbered order.",
      definition:
        "Enzymes fall into **six classes**, numbered in this order:\n" +
        "- **1. Oxidoreductases:** catalyse **oxidation and reduction**, moving hydrogen or electrons. Dehydrogenases and oxidases, such as **alcohol dehydrogenase**.\n" +
        "- **2. Transferases:** **transfer a group** (other than hydrogen) from one molecule to another. **Glucokinase** moves a phosphate from ATP to glucose, making glucose-6-phosphate; transaminases move amino groups.\n" +
        "- **3. Hydrolases:** break bonds by **adding water** (hydrolytic reactions). **Sucrase**, lipase, amylase, pepsin.\n" +
        "- **4. Lyases:** remove a group **without water**, leaving a double bond. Aldolase, decarboxylases.\n" +
        "- **5. Isomerases:** **rearrange atoms within one molecule**, turning it into an isomer. **Epimerases, racemases, mutases.**\n" +
        "- **6. Ligases:** **join two molecules**, using energy from ATP. DNA ligase, synthetases.",
      table: {
        columns: ["Class", "Reaction catalysed", "Example"],
        rows: [
          { cells: ["1. Oxidoreductases", "Oxidation and reduction", "Alcohol dehydrogenase"] },
          {
            cells: ["2. Transferases", "Transfer of a group between two molecules", "Glucokinase, transaminases"],
            noteAmber: "24 April 2026 Shift II: glucokinase, adding a phosphate from ATP to glucose, was a transferase, not a ligase.",
            pyqExampleId: "9ae30799-9215-4614-a20b-c5bdf4531434",
          },
          { cells: ["3. Hydrolases", "Splitting bonds with water", "Sucrase, lipase, amylase"] },
          { cells: ["4. Lyases", "Removing a group without water", "Aldolase, decarboxylase"] },
          {
            cells: ["5. Isomerases", "Rearrangement within one molecule", "Epimerases, racemases, mutases"],
            noteAmber: "21 April 2026 Shift I: sucrase was the odd one out among epimerases, racemases and mutases.",
            pyqExampleId: "95d1b776-7875-43b9-8960-204e9e1bdd18",
          },
          { cells: ["6. Ligases", "Joining two molecules using ATP", "DNA ligase, synthetases"] },
        ],
      },
      pyqExampleId: "f6f1da52-ead4-4249-a134-a6611ffd1920",
      selfCheckExample: {
        prompt: "An enzyme turns fructose-1,6-bisphosphate into two three-carbon sugars without adding water. To which class does it belong?",
        steps: [
          "The molecule is split, so it is not a transferase, isomerase or ligase.",
          "No water is used, so it is not a hydrolase. Splitting without water is the work of a lyase.",
        ],
        answer: "Lyases (the enzyme is aldolase).",
      },
      practiceSet: [
        { prompt: "To which class does lipase belong?", answer: "Hydrolases" },
        { prompt: "Which class joins two molecules using ATP?", answer: "Ligases" },
        { prompt: "Which class is number 4 in the list of six?", answer: "Lyases" },
        { prompt: "To which class do transaminases belong?", answer: "Transferases" },
      ],
      traps: [
        {
          title: "Glucokinase uses ATP but is not a ligase",
          body: "A ligase uses ATP to **join two molecules**. Glucokinase only **moves a phosphate group** from ATP onto glucose, so it is a **transferase**. Every kinase is a transferase.",
        },
        {
          title: "\"-ase\" alone does not tell the class",
          body: "Sucrase ends like racemase, but sucrase **splits sucrose with water** (a hydrolase) while racemase **rearranges one molecule** (an isomerase). Decide the class from the reaction, not the ending.",
        },
        {
          title: "Dehydrogenase means oxidoreductase",
          body: "Removing hydrogen is oxidation. So **alcohol dehydrogenase** matches **oxidation and reduction**, not transfer of a group.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbbacl-naming",
      name: "How an enzyme is named",
      intuition:
        "An enzyme's systematic name reads like a short sentence: what it works on, then what it does to it. Alcohol dehydrogenase works on alcohol and removes hydrogen from it. Read any name that way and the class usually follows.",
      definition:
        "- Many enzymes have an older, simple name: the suffix **-ase** added to the **substrate** (sucrase acts on sucrose, lipase on lipids, maltase on maltose), or a **trivial name** with no such clue (**pepsin**, **trypsin**).\n" +
        "- Under the **international code of enzyme nomenclature**, a name has **two parts**:\n" +
        "- The **first part** shows the **substrate** the enzyme acts on.\n" +
        "- The **second part**, ending in **-ase**, shows the **kind of reaction** it catalyses.\n" +
        "- Each enzyme also gets a **code number of four digits**; the **first digit is its class** (1 for oxidoreductases up to 6 for ligases).",
      table: {
        columns: ["Enzyme", "First part: substrate", "Second part: reaction", "Class"],
        rows: [
          { cells: ["Alcohol dehydrogenase", "Alcohol", "Removes hydrogen", "Oxidoreductase"] },
          { cells: ["Glucokinase", "Glucose", "Adds a phosphate (kinase)", "Transferase"] },
          { cells: ["Pyruvate decarboxylase", "Pyruvate", "Removes carbon dioxide", "Lyase"] },
          { cells: ["Glucose-6-phosphate isomerase", "Glucose-6-phosphate", "Rearranges it into an isomer", "Isomerase"] },
        ],
      },
      pyqExampleId: "398f3d80-b34d-40dd-87aa-7e7501acd9a3",
      selfCheckExample: {
        prompt: "An enzyme is called lactate dehydrogenase. What does each part of its name tell you, and what is its class?",
        steps: [
          "The first part, lactate, is the substrate.",
          "The second part, dehydrogenase, is the reaction: removing hydrogen, which is oxidation. So it is an oxidoreductase.",
        ],
        answer: "Substrate lactate, reaction dehydrogenation; an oxidoreductase.",
      },
      practiceSet: [
        { prompt: "On which substrate does maltase act?", answer: "Maltose" },
        { prompt: "Name two enzymes with trivial names that give no clue to their substrate.", answer: "Pepsin and trypsin" },
        { prompt: "What does the first digit of an enzyme's code number show?", answer: "Its class" },
        { prompt: "Which ending do the reaction parts of enzyme names share?", answer: "-ase" },
      ],
      traps: [
        {
          title: "Substrate first, reaction second",
          body: "Both statements \"the first part is the substrate\" and \"the second part is the reaction\" are true together. The hurried student swaps the order or marks one of them false; remember the name reads **what it acts on, then what it does**.",
        },
      ],
    },
  ],
};
