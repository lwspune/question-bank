import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_PI_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Experiments on Garden Pea",
  oneLineDefinition:
    "Why Mendel's hybridisation experiments on garden pea succeeded, what a true-breeding line is, the seven pairs of contrasting traits he studied, and why his work went unrecognised until 1900.",
  whyItMatters:
    "7 questions, and five of them come from board papers in 2025 and 2026. The board asks for four reasons Mendel succeeded, what true-breeding lines are, why his work stayed unnoticed for over three decades, and which of his traits is recessive. Learn the seven pairs of traits with the dominant form first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbpi-experiments",
      name: "Mendel's experiments and why they succeeded",
      intuition:
        "Mendel did not just cross plants and look. He used pure lines, counted large numbers of offspring, followed them over several generations, and used mathematics to find the pattern. That is why his results became general rules rather than guesses.",
      definition:
        "- Gregor Mendel conducted **hybridisation experiments on garden peas for seven years (1856-1863)** and proposed the laws of inheritance.\n" +
        "- For the first time, **statistical analysis and mathematical logic** were applied to problems in biology.\n" +
        "- His experiments had a **large sampling size**, which gave greater credibility to his data.\n" +
        "- He confirmed his inferences over **successive generations**, so his results pointed to general rules.\n" +
        "- He studied characters with **two opposing traits** (tall or dwarf, yellow or green seeds).\n" +
        "- A **true-breeding line** is one that, after continuous self-pollination, shows stable trait inheritance and expression for several generations. Mendel selected **14 true-breeding varieties**, as pairs similar except for one character.\n" +
        "- His work, published in **1865**, remained unrecognised till **1900**: communication was not easy; his idea of stable, discrete, non-blending factors did not fit the apparently continuous variation in nature; using mathematics in biology was new and unacceptable; and he could give no physical proof of factors.\n" +
        "- In 1900, **de Vries, Correns and von Tschermak** independently rediscovered his results.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          {
            cells: ["What is a true-breeding line?", "One that shows stable inheritance and expression of a trait for several generations after continuous self-pollination"],
            pyqExampleId: "9df4757c-8e63-47fc-9f93-7eadb5fbb3fe",
            noteAmber: "Board 2025 asked what true-breeding pea lines are.",
          },
          {
            cells: ["Why was the work ignored?", "Poor communication; non-blending factors did not fit continuous variation; maths in biology was unacceptable; no physical proof of factors"],
            pyqExampleId: "0606144e-9d07-43c8-9b58-fd1db013da99",
            noteAmber: "Board 2026 asked why the work remained unnoticed for over three decades.",
          },
          { cells: ["Who rediscovered it?", "de Vries, Correns and von Tschermak, in 1900"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why would counting only a few offspring have made Mendel's conclusions weaker?",
        steps: [
          "A small sample can give a ratio far from the true one by chance.",
          "Mendel's large sampling size gave greater credibility to his data.",
        ],
        answer: "Small samples can mislead by chance; his large sampling size made his ratios reliable",
      },
      practiceSet: [
        { prompt: "For how many years did Mendel experiment on garden peas?", answer: "Seven years (1856-1863)" },
        { prompt: "How many true-breeding pea varieties did Mendel select?", answer: "14" },
        { prompt: "Name the three scientists who rediscovered Mendel's work.", answer: "de Vries, Correns and von Tschermak" },
      ],
      pyqExampleId: "aab7b8b4-7791-465e-889f-74537ab1b414",
      traps: [
        {
          title: "Unrecognised until 1900, not lost",
          body: "Mendel published in 1865. The work was not lost; it was not accepted, for four reasons NCERT lists. Give reasons, not \"nobody read it\".",
        },
        {
          title: "True-breeding means stable over generations",
          body: "A true-breeding line has bred true through continuous self-pollination for several generations. It is not just \"a pure plant\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbpi-traits",
      name: "The seven pairs of contrasting traits",
      intuition:
        "Mendel picked seven characters in pea, each with two clear forms. In every pair, one form appeared in all the first-generation hybrids: that form is the dominant one. The other form hid in the first generation and came back in the second.",
      definition:
        "- Mendel studied **seven pairs of contrasting traits** in the garden pea. In each pair below, the **dominant** form is written first.\n" +
        "- In each cross, the \\(\\text{F}_1\\) showed only one parental trait (the dominant one); the other (recessive) reappeared in the \\(\\text{F}_2\\).\n" +
        "- **Law of Dominance**: characters are controlled by discrete units called **factors**; factors occur in **pairs**; in a dissimilar pair, one member **dominates** the other.",
      table: {
        columns: ["Character", "Dominant", "Recessive"],
        rows: [
          { cells: ["Stem height", "Tall", "Dwarf"] },
          { cells: ["Flower colour", "Violet", "White"] },
          { cells: ["Flower position", "Axial", "Terminal"] },
          { cells: ["Pod shape", "Inflated", "Constricted"] },
          { cells: ["Pod colour", "Green", "Yellow"] },
          { cells: ["Seed shape", "Round", "Wrinkled"] },
          {
            cells: ["Seed colour", "Yellow", "Green"],
            pyqExampleId: "7be44903-9387-4f21-b243-dc471d3baf45",
            noteAmber: "An NCERT exercise asks you to explain the Law of Dominance with a monohybrid cross.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A pea plant has yellow pods and terminal flowers. Are these dominant or recessive forms?",
        steps: [
          "For pod colour, green is dominant and yellow is recessive.",
          "For flower position, axial is dominant and terminal is recessive.",
        ],
        answer: "Both are recessive forms",
      },
      practiceSet: [
        { prompt: "Which form of flower position is dominant in pea?", answer: "Axial" },
        { prompt: "Which pod shape is recessive?", answer: "Constricted" },
        { prompt: "State the three points of the Law of Dominance.", answer: "Characters are controlled by discrete factors; factors occur in pairs; in a dissimilar pair one factor dominates the other" },
      ],
      pyqExampleId: "b21034e8-cc5d-4ff0-8587-16dc5966e2de",
      traps: [
        {
          title: "Green is dominant in pods, recessive in seeds",
          body: "Green pod is dominant over yellow pod, but yellow seed is dominant over green seed. The board sets these two against each other.",
        },
        {
          title: "Violet, not purple or red",
          body: "NCERT names the pea flower colours violet and white. Red and white belong to snapdragon, which shows incomplete dominance.",
        },
      ],
    },
  ],
};
