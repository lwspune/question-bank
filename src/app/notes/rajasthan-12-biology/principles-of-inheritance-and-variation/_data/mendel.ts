import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_PI_MENDEL_NOTE: SubtopicNote = {
  subtopicName: "Mendel's Laws of Inheritance",
  title: "Mendel's Work on Pea and Its Rediscovery",
  oneLineDefinition:
    "How Mendel ran his pea experiments, what made them convincing, why the work lay unaccepted from 1865 to 1900, and which three scientists brought it back.",
  whyItMatters:
    "This page has one question, a 2026 Rajasthan Board MCQ asking who rediscovered Mendel's results. The options mix the rediscoverers with the names behind the chromosomal theory, the cell theory and the DNA model, so learn each pair of names with its discovery.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbpi-mendelwork",
      name: "Mendel's experiments and the 1900 rediscovery",
      intuition:
        "Mendel worked like a careful accountant. He started with plants that always bred true, crossed them, counted thousands of offspring and repeated the test in the next generation. Numbers, not impressions, gave him his rules. His age was not ready for that kind of biology, so the rules waited 35 years for others to find the same thing.",
      definition:
        "- Gregor Mendel made **hybridisation experiments on the garden pea for seven years, 1856 to 1863**.\n" +
        "- He was the first to bring **statistical analysis and mathematical logic** to a problem in biology. His **large sample sizes** and his checks over **successive generations** made his results general rules.\n" +
        "- He chose characters with **two opposing traits**, such as tall or dwarf plants and yellow or green seeds: seven characters in all (stem height, flower colour, flower position, pod shape, pod colour, seed shape and seed colour).\n" +
        "- A **true-breeding line** shows the same trait, stably, for several generations after continuous self-pollination. Mendel picked **14 true-breeding varieties**, in pairs that differed in one character only.\n" +
        "- He published in **1865**, but the work stayed **unrecognised till 1900**, for four reasons: communication was slow; his stable, non-blending factors did not fit the continuous variation people saw in nature; using mathematics in biology was new and disliked; and he had no physical proof that factors exist.\n" +
        "- In **1900, de Vries, Correns and von Tschermak** each rediscovered his results on their own.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["Years of the pea experiments", "1856 to 1863, seven years"] },
          { cells: ["Paper published", "1865"] },
          { cells: ["Rediscovered", "1900, independently, by de Vries, Correns and von Tschermak"] },
          { cells: ["New method he used", "Statistics and mathematical logic, with a large sample"] },
          { cells: ["Varieties used", "14 true-breeding pea varieties, seven pairs of contrasting traits"] },
        ],
      },
      selfCheckExample: {
        prompt: "Of the four reasons Mendel's work went unaccepted, which two came from his science itself rather than from the slow communication of his time?",
        steps: [
          "His factors were stable and did not blend, which seemed to clash with the smooth, continuous variation seen in nature.",
          "He explained biology with mathematics, which most biologists of his day would not accept.",
          "The fourth reason, no physical proof of factors, also belongs to the science, so either of these can be the second answer.",
        ],
        answer: "Non-blending discrete factors that did not fit continuous variation, and the use of mathematics (or the lack of physical proof of factors)",
      },
      practiceSet: [
        { prompt: "In which year did Mendel publish his work on inheritance?", answer: "1865" },
        { prompt: "What is a true-breeding line?", answer: "A line that, after continuous self-pollination, shows stable inheritance and expression of a trait for several generations" },
        { prompt: "How many true-breeding pea varieties did Mendel select?", answer: "14, as seven pairs differing in one character" },
      ],
      pyqExampleId: "f58f75ea-7f32-461b-93ea-c49df68b8da1",
      traps: [
        {
          title: "Keep each pair of names with its own discovery",
          body: "de Vries, Correns and von Tschermak rediscovered Mendel. Sutton and Boveri gave the chromosomal theory of inheritance. Schleiden and Schwann gave the cell theory, and Watson and Crick the double helix. A board MCQ lists all four sets as options.",
        },
        {
          title: "Three different dates",
          body: "Experiments 1856 to 1863, paper 1865, rediscovery 1900. Writing 1900 as the year Mendel published is a common slip.",
        },
      ],
    },
  ],
};
