import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MB_REPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Replication",
  title: "Replication",
  oneLineDefinition:
    "DNA copies itself semiconservatively: each daughter molecule keeps one parental strand, as Meselson and Stahl showed, and DNA polymerase builds the new strand only in the 5' to 3' direction.",
  whyItMatters:
    "18 questions, 16 of them from board papers: three in 2023, two in 2024, six in 2025 and five in 2026. The board asks you to recall Meselson and Stahl's experiment and predict the bands after a number of generations, to draw and label a replication fork, to explain continuous and discontinuous synthesis, and to name the substrate of DNA polymerase.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmb-semiconservative",
      name: "Semiconservative replication: Meselson and Stahl",
      intuition:
        "Unzip the double helix and use each old strand as a template. Every daughter molecule then has one old strand and one new one. Label the old strands heavy, and you can follow them by weight.",
      definition:
        "- Watson and Crick proposed that the two strands separate and each acts as a **template** for a new complementary strand. Each daughter DNA has one parental and one new strand: **semiconservative** replication.\n" +
        "- **Meselson and Stahl (1958)** grew **E. coli** for many generations in a medium with \\(^{15}\\text{NH}_4\\text{Cl}\\) (\\(^{15}\\text{N}\\) the **heavy** isotope) as the only nitrogen source, so all the DNA became heavy.\n" +
        "- They transferred the cells to a medium with \\(^{14}\\text{NH}_4\\text{Cl}\\) and took samples as the cells multiplied. **E. coli divides in 20 minutes.**\n" +
        "- DNA was separated by **caesium chloride (CsCl) density gradient centrifugation**, which separates heavy \\(^{15}\\text{N}\\) DNA from normal \\(^{14}\\text{N}\\) DNA by density.\n" +
        "- After **20 minutes** (one generation) all the DNA was **hybrid** (intermediate density). After **40 minutes** (two generations) there were **equal amounts of hybrid and light** DNA.\n" +
        "- **Taylor and colleagues (1958)** used **radioactive thymidine** on **Vicia faba** (faba beans) to show that DNA in chromosomes also replicates semiconservatively.",
      table: {
        columns: ["Time in the light (N-14) medium", "Generation", "Heavy : Hybrid : Light"],
        rows: [
          { cells: ["0 minutes", "Parent", "All heavy"] },
          { cells: ["20 minutes", "I", "0 : 1 : 0 (all hybrid)"] },
          {
            cells: ["40 minutes", "II", "0 : 1 : 1"],
            pyqExampleId: "6d53c0b7-fbd1-4dbc-ba8d-4281180f1230",
            noteAmber: "Board 2026: share of bacteria still radioactive after two generations.",
          },
          { cells: ["60 minutes", "III", "0 : 1 : 3"] },
          { cells: ["n generations", "n", "Always 2 hybrid molecules; the rest light"] },
        ],
      },
      selfCheckExample: {
        prompt: "Heavy \\(^{15}\\text{N}\\) E. coli are moved to \\(^{14}\\text{N}\\) medium. After 60 minutes, what fraction of the DNA molecules is hybrid?",
        steps: [
          "E. coli divides in 20 minutes, so 60 minutes is three generations: one molecule becomes 8.",
          "The two original heavy strands survive in two hybrid molecules; the other 6 are light.",
        ],
        answer: "2 of 8, one-quarter of the molecules are hybrid",
      },
      practiceSet: [
        { prompt: "Which salt supplied the heavy nitrogen?", answer: "\\(^{15}\\text{NH}_4\\text{Cl}\\)" },
        { prompt: "On which plant did Taylor and colleagues work?", answer: "Vicia faba (faba beans)" },
        { prompt: "Why did no heavy DNA appear after the first generation?", answer: "Each heavy strand paired with a new light strand, so every molecule was hybrid" },
      ],
      pyqExampleId: "d80c0c20-8f42-4506-846a-e758fc79d9d2",
      traps: [
        {
          title: "Count the generations from the time",
          body: "E. coli divides every 20 minutes, so 40 minutes is two generations and 60 minutes is three. Count generations before you count molecules.",
        },
        {
          title: "The hybrid count stays at two",
          body: "However many generations pass, only two molecules ever carry an original strand. The light share grows; the hybrid number does not.",
        },
        {
          title: "Which way the experiment runs",
          body: "The classic experiment goes heavy to light. If a question starts light and moves to heavy, the bands are hybrid and heavy instead: read the order of the media first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmb-machinery",
      name: "The machinery: DNA polymerase and the replication fork",
      intuition:
        "The polymerase can only add to the 3' end. On one template it runs straight along behind the opening fork; on the other it must work backwards in short pieces that are stitched together later.",
      definition:
        "- The main enzyme is **DNA-dependent DNA polymerase**: it uses a DNA template to polymerise deoxynucleotides. It is highly efficient (E. coli, with \\(4.6 \\times 10^{6}\\) bp, completes replication in **18 minutes**, about **2000 bp per second**) and accurate.\n" +
        "- **Deoxyribonucleoside triphosphates** (dNTPs) serve a dual purpose: they are the **substrates** and they provide the **energy** for polymerisation.\n" +
        "- The two strands cannot be separated over the whole length (very high energy cost). Replication occurs within a small opening of the helix, the **replication fork**.\n" +
        "- DNA polymerase polymerises only in the **5' to 3'** direction. So on the template with polarity **3' to 5'** replication is **continuous**; on the template with polarity **5' to 3'** it is **discontinuous**. The discontinuous fragments are joined by **DNA ligase**.\n" +
        "- The polymerase cannot initiate replication on its own, and it does not start randomly: replication starts at a definite region, the **origin of replication**. This is why a piece of DNA needs a **vector** with an origin to be propagated.\n" +
        "- In eukaryotes replication takes place in the **S phase**. Replication and cell division must be highly coordinated: a failure in division after replication gives **polyploidy**.",
      table: {
        columns: ["Template polarity", "New strand made", "Joined by"],
        rows: [
          { cells: ["3' to 5'", "Continuously, 5' to 3'", "Not needed"] },
          { cells: ["5' to 3'", "Discontinuously, in short fragments, each 5' to 3'", "DNA ligase"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a replication fork, which template strand gives the discontinuous new strand, and why?",
        steps: [
          "DNA polymerase adds nucleotides only in the 5' to 3' direction.",
          "The new strand on the 5' to 3' template must grow away from the opening fork, so it is made in short stretches.",
        ],
        answer: "The template with 5' to 3' polarity, because the polymerase can only work 5' to 3'; the fragments are joined by DNA ligase",
      },
      practiceSet: [
        { prompt: "Which enzyme joins the discontinuous fragments?", answer: "DNA ligase" },
        { prompt: "In which phase of the cell cycle does DNA replicate in eukaryotes?", answer: "The S phase" },
        { prompt: "What results if a cell replicates its DNA but fails to divide?", answer: "Polyploidy" },
      ],
      pyqExampleId: "dcfe4add-ca4b-4347-a1f7-7d02389b23bd",
      traps: [
        {
          title: "Nucleoside triphosphate, deoxy for DNA",
          body: "The substrates are deoxyribonucleoside triphosphates. Ribonucleoside triphosphates are for RNA; 'nucleotide triphosphate' is the wrong name.",
        },
        {
          title: "Continuous on the 3' to 5' template",
          body: "The template's polarity, not the new strand's, decides. A 3' to 5' template gives a continuous strand; the new strand itself always grows 5' to 3'.",
        },
        {
          title: "Why only a fork",
          body: "The whole molecule is not opened at once because separating the two strands along its full length needs very high energy.",
        },
      ],
    },
  ],
};
