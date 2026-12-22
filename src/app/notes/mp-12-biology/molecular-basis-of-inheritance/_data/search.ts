import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MB_SEARCH_NOTE: SubtopicNote = {
  subtopicName: "The Search for Genetic Material",
  title: "The Search for Genetic Material: the Hershey and Chase Experiment",
  oneLineDefinition:
    "How Griffith saw transformation, and how Hershey and Chase used radioactive phosphorus and sulphur to tell viral DNA from viral protein and show that DNA is the genetic material.",
  whyItMatters:
    "1 question, a written one in 2024: how Hershey and Chase told DNA apart from protein in their experiment. The answer is marked on the two labels, the blending step and the result.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmb-radioactive-labels",
      name: "Hershey and Chase: labelling DNA with ³²P and protein with ³⁵S",
      intuition:
        "To find out which part of a virus goes into a bacterium, paint the two parts in different colours and see which colour turns up inside. Hershey and Chase used radioactive atoms as the paint: one that only DNA takes up and one that only protein takes up.",
      definition:
        "- **Griffith (Streptococcus pneumoniae):** heat-killed S strain mixed with live R strain killed mice, and live S bacteria were recovered. Something from the dead S strain had **transformed** the R strain. He could not say what it was.\n" +
        "- **Hershey and Chase (1952)** worked with **bacteriophages**, viruses that infect bacteria. A phage has a protein coat and DNA inside.\n" +
        "- **The key difference:** DNA contains **phosphorus** but no sulphur; protein contains **sulphur** but no phosphorus.\n" +
        "- One batch of viruses was grown on radioactive phosphorus (**³²P**): their DNA became radioactive. Another batch was grown on radioactive sulphur (**³⁵S**): their protein became radioactive.\n" +
        "- The phages were allowed to infect *E. coli*. The viral coats were knocked off by **blending**, and the bacteria were separated from the virus particles by **centrifuging**.\n" +
        "- **Result:** bacteria infected with ³²P phages were radioactive; those infected with ³⁵S phages were not, the radioactivity staying in the supernatant with the coats.\n" +
        "- **Conclusion:** DNA, not protein, enters the bacterium, so **DNA is the genetic material**.\n" +
        "- A genetic material must replicate, be chemically and structurally stable, allow slow changes (mutation) for evolution, and express itself as Mendelian characters.",
      table: {
        columns: ["Batch", "Label goes into", "Found after blending and spinning"],
        rows: [
          {
            cells: ["Grown on ³²P", "DNA (has phosphorus)", "Inside the bacteria"],
            noteAmber: "Board 2024 asked how the two molecules were told apart.",
          },
          { cells: ["Grown on ³⁵S", "Protein (has sulphur)", "In the supernatant with the coats"] },
          { cells: ["Conclusion", "DNA enters the host", "DNA is the genetic material"] },
        ],
      },
      selfCheckExample: {
        prompt: "Suppose Hershey and Chase had used radioactive carbon instead of phosphorus and sulphur. Why would the experiment have failed?",
        steps: [
          "Carbon is present in both DNA and protein.",
          "Both parts of the virus would be labelled, so radioactivity inside the bacteria could not show which one entered.",
        ],
        answer: "Carbon labels both DNA and protein, so the two could not be told apart",
      },
      practiceSet: [
        { prompt: "Which element is present in DNA but not in protein?", answer: "Phosphorus" },
        { prompt: "What was the blender used for in the Hershey and Chase experiment?", answer: "To remove the viral coats from the bacteria" },
        { prompt: "Name the bacterium Griffith used in his transformation experiments.", answer: "Streptococcus pneumoniae" },
      ],
      pyqExampleId: "15abc89c-ca6f-4a93-b1cf-66dbd487ce38",
      traps: [
        {
          title: "Swapping the two labels",
          body: "Phosphorus marks DNA and sulphur marks protein. Reversing them turns the whole answer upside down.",
        },
        {
          title: "Leaving out the reason for the choice",
          body: "The question asks how DNA and protein were told apart. Say why: DNA has phosphorus and no sulphur, protein has sulphur and no phosphorus.",
        },
      ],
    },
  ],
};
