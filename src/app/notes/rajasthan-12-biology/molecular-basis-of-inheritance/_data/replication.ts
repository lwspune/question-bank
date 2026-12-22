import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MB_REPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Replication",
  title: "Replication: the Machinery at the Replication Fork",
  oneLineDefinition:
    "DNA copies itself semiconservatively: starting at an origin, DNA polymerase builds new strands only 5' to 3', continuously on one template and in short pieces on the other, and DNA ligase joins the pieces.",
  whyItMatters:
    "1 Rajasthan Board question, a long answer in 2025: explain the machinery of DNA replication in E. coli and draw a labelled replicating fork. It needs the enzymes, the direction rule and the leading and lagging strands, all on one diagram.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmb-forkwork",
      name: "Enzymes, direction and the two new strands at a fork",
      intuition:
        "DNA polymerase is a builder that can lay bricks in one direction only. As the helix opens, one template lets it follow the opening fork smoothly. The other template points the wrong way, so the builder makes short runs backwards from the fork, and a second enzyme stitches the runs together.",
      definition:
        "- **Semiconservative**: each daughter DNA keeps one old strand and gets one new strand. **Meselson and Stahl** showed this in **1958** with E. coli grown on heavy nitrogen (¹⁵N) and then moved to normal nitrogen (¹⁴N).\n" +
        "- Replication starts at a fixed place, the **origin of replication**. That is why a piece of DNA to be multiplied in recombinant work needs a **vector**: the vector supplies the origin.\n" +
        "- The two strands cannot be opened along their whole length (too much energy), so copying happens in a small opening, the **replication fork**.\n" +
        "- The main enzyme is **DNA-dependent DNA polymerase**. It builds only in the **5' to 3'** direction and cannot start replication on its own.\n" +
        "- **Deoxyribonucleoside triphosphates** do two jobs: they are the **substrates** and their high-energy phosphates **supply the energy**.\n" +
        "- On the template of polarity **3' to 5'** the new strand is made **continuously** (the leading strand). On the template of polarity **5' to 3'** it is made **discontinuously** in short pieces, often called Okazaki fragments (the lagging strand).\n" +
        "- **DNA ligase** joins the short pieces.\n" +
        "- Speed and accuracy: E. coli, with **\\(4.6 \\times 10^{6}\\) bp**, finishes replication in about **18 minutes**, an average rate of about **2000 bp per second**. A mistake in copying becomes a mutation.\n" +
        "- In eukaryotes replication happens in the **S phase** of the cell cycle. If the cell does not divide after replicating, the result is **polyploidy**.\n" +
        "- **Labels for the fork diagram**: parent helix opening, the two templates with their polarity, leading strand, lagging strand in pieces, direction arrows for each new strand, DNA polymerase and DNA ligase.",
      table: {
        columns: ["Part of the machinery", "Job"],
        rows: [
          { cells: ["Origin of replication", "Fixed point where copying begins"] },
          { cells: ["Replication fork", "Small opened stretch of the helix where copying happens"] },
          { cells: ["DNA-dependent DNA polymerase", "Adds deoxynucleotides in the 5' to 3' direction only"] },
          { cells: ["Deoxyribonucleoside triphosphates", "Substrate and source of energy"] },
          { cells: ["Leading strand", "Made continuously on the 3' to 5' template"] },
          { cells: ["Lagging strand", "Made in short pieces on the 5' to 3' template"] },
          { cells: ["DNA ligase", "Seals the short pieces into one strand"] },
        ],
      },
      selfCheckExample: {
        prompt: "At a replication fork, template X runs 3' to 5' towards the fork and template Y runs 5' to 3'. On which template is the new strand built in short pieces, and why?",
        steps: [
          "DNA polymerase can add nucleotides only in the 5' to 3' direction.",
          "On template X the new strand grows 5' to 3' in the same direction the fork opens, so it is made in one run.",
          "On template Y, growing 5' to 3' means moving away from the fork, so the strand is made in short pieces that DNA ligase joins later.",
        ],
        answer: "On template Y (5' to 3'), because polymerase works only 5' to 3' and must build away from the fork there",
      },
      practiceSet: [
        { prompt: "Which enzyme seals the short pieces of the lagging strand?", answer: "DNA ligase" },
        { prompt: "In which phase of the eukaryotic cell cycle is DNA copied?", answer: "The S phase" },
        { prompt: "Which two scientists showed that replication is semiconservative?", answer: "Matthew Meselson and Franklin Stahl (1958)" },
      ],
      pyqExampleId: "93ad683a-8551-4b42-94ea-517f31ce9880",
      traps: [
        {
          title: "Polymerase cannot begin anywhere",
          body: "DNA polymerase cannot start replication on its own, and copying does not begin at random points. It begins at the origin of replication.",
        },
        {
          title: "The lagging strand is the one in pieces",
          body: "The leading strand is continuous; the lagging strand is discontinuous. Writing that both new strands are continuous misses the whole point of the 5' to 3' rule.",
        },
        {
          title: "Arrows and polarity carry the fork marks",
          body: "A fork drawn without 3' and 5' on the templates, or without arrows for the direction of each new strand, cannot show leading and lagging strands. Label ligase on the lagging side.",
        },
      ],
    },
  ],
};
