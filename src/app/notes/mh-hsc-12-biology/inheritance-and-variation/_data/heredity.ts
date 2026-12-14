import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_IV_HEREDITY_NOTE: SubtopicNote = {
  subtopicName: "Chromosomes and Mechanism of Inheritance",
  title: "Heredity, Mendel's Success and His Seven Pea Characters",
  oneLineDefinition:
    "What heredity is, how Mendel explained it with factors, why his experiments succeeded, and the seven pairs of contrasting characters he studied in the garden pea.",
  whyItMatters:
    "Three questions. One was set in the 2024 board paper: the reasons for Mendel's success. The textbook asks the same reasons again and the seven pairs of characters Mendel chose in the pea plant, so both lists are worth learning point by point.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbiv-mendel-success",
      name: "Mendel's factors and the reasons for his success",
      intuition:
        "Before anyone had seen a chromosome or heard of a gene, Mendel worked out how traits pass from parents to children. He did it by planning well, counting large numbers of plants and turning his counts into ratios. The board asks you to list why he succeeded, so learn the reasons as separate points, one idea each.",
      definition:
        "- **Heredity (inheritance):** the transmission of genetic information from generation to generation.\n" +
        "- **Gregor Mendel**, son of a peasant farmer, was born in **Moravia in 1822**. He first gave the accurate explanation of the mechanism of inheritance, using the **hybridization technique** on the garden pea.\n" +
        "- He said traits are not inherited as such but through 'something' in the gamete, which he called **factors**. Factors are particulate; today they are called **genes**.\n" +
        "- Factors occur **in pairs** in the parents and **segregate** from each other during gamete formation **without blending or mixing**.\n" +
        "- His principles became the fundamental laws of heredity, as proposed by **Correns (1900)**.\n" +
        "- He introduced the ideas of **dominance and recessiveness**.",
      table: {
        columns: ["Reason for success", "Why it helped"],
        rows: [
          { cells: ["Experiments carefully planned, with large samples", "Large numbers made his results reliable, not chance"] },
          {
            cells: ["Counted the plants of each type and expressed results as ratios", "Ratios showed a pattern that a rough description would hide"],
            noteAmber: "Board 2024 asked the reasons for Mendel's success.",
          },
          { cells: ["Chose the pea plant, whose contrasting characters are easily recognized", "Each plant could be sorted into one form or the other without doubt"] },
          { cells: ["Each of the seven characters was controlled by a single factor, on separate chromosomes", "Each character could be followed on its own"] },
          { cells: ["Studied one character at a time, or two or three together", "Simple crosses gave results that were easy to interpret"] },
          { cells: ["Processed the data mathematically and statistically", "He could compare the counts with expected ratios"] },
        ],
      },
      pyqExampleId: "efbe86d9-1476-4458-b69f-0784adacd182",
      selfCheckExample: {
        prompt: "What did Mendel call the 'something' in the gamete that controls a trait, and what is it called today?",
        steps: [
          "Mendel said traits are passed on through particles present in the gametes.",
          "He called these particles factors. They are now called genes.",
        ],
        answer: "Factors; today they are called genes.",
      },
      practiceSet: [
        { prompt: "Define heredity.", answer: "The transmission of genetic information from generation to generation" },
        { prompt: "Where and in which year was Gregor Mendel born?", answer: "In Moravia, in 1822" },
        { prompt: "Do Mendel's factors blend in a hybrid?", answer: "No. They occur in pairs and segregate during gamete formation without blending or mixing" },
      ],
      traps: [
        {
          title: "One reason, one point",
          body: "A list question earns one mark a point. Writing 'he worked carefully with peas' joins three reasons into one vague line. Write large samples, ratios, easily recognized characters, one factor each, one trait at a time, and statistics as separate points.",
        },
        {
          title: "Factors do not blend",
          body: "Mendel's factors stay separate in the hybrid and segregate when gametes form. An answer that says the factors mix in the hybrid contradicts the very idea that made his laws work.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbiv-seven-traits",
      name: "The seven pairs of contrasting characters in pea",
      intuition:
        "Mendel chose seven characters of the pea plant, each with two clear forms, one dominant and one recessive. Two of them are about the seed, two about the pod, two about the flower and one about the height of the plant. Learn them in those groups and the list stays in your head.",
      definition:
        "- The garden pea is *Pisum sativum*.\n" +
        "- For each character, one form appears in the F1 (dominant) and the other is hidden in the F1 (recessive).\n" +
        "- Seed shape and seed colour are two separate characters; so are pod shape and pod colour.\n" +
        "- Yellow is the dominant **seed** colour, but green is the dominant **pod** colour.",
      table: {
        columns: ["Character", "Dominant", "Recessive"],
        rows: [
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          { cells: ["Seed colour", "Yellow", "Green"] },
          { cells: ["Pod shape", "Inflated", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          { cells: ["Flower colour", "Purple (violet)", "White"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Plant height", "Tall", "Short (dwarf)"] },
        ],
      },
      pyqExampleId: "f32e6cd6-8769-4dd1-af7b-d08391a2374e",
      selfCheckExample: {
        prompt: "Yellow appears in two of Mendel's pea characters. In which is yellow dominant, and in which is it recessive?",
        steps: ["For seed colour, yellow seeds are dominant over green seeds.", "For pod colour, green pods are dominant over yellow pods."],
        answer: "Yellow is dominant for seed colour and recessive for pod colour.",
      },
      practiceSet: [
        { prompt: "In the pea plant, which flower position is dominant: axial or terminal?", answer: "Axial" },
        { prompt: "Is a constricted pod a dominant or a recessive trait in pea?", answer: "Recessive (inflated is dominant)" },
        { prompt: "Write the scientific name of the garden pea correctly.", answer: "*Pisum sativum* (genus with a capital letter, species small, in italics or underlined)" },
      ],
      traps: [
        {
          title: "Green pods, yellow seeds",
          body: "Green is dominant for **pod colour**, yellow is dominant for **seed colour**. Carrying one character's dominant colour over to the other loses the mark.",
        },
        {
          title: "Writing the scientific name",
          body: "Write *Pisum sativum*: the genus begins with a capital letter and the species with a small one. 'Pisum Sativum' is marked wrong.",
        },
      ],
    },
  ],
};
