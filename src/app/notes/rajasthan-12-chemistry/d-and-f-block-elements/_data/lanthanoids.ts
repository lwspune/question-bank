import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_DF_LANTHANOIDS_NOTE: SubtopicNote = {
  subtopicName: "The Lanthanoids",
  title: "Lanthanoids and the Lanthanoid Contraction",
  oneLineDefinition:
    "The lanthanoids are the fourteen elements after lanthanum, cerium to lutetium, which fill the 4f subshell; their atoms and +3 ions shrink steadily along the series because one 4f electron shields another poorly, and this lanthanoid contraction makes the 5d metals almost the same size as the 4d metals above them.",
  whyItMatters:
    "2 questions, both written: 2025 asks to explain the lanthanoid contraction, and 2026 asks why elements of the second and third transition series have almost the same radii. The 2020 paper also asked why lanthanide radii fall from left to right, as part of a question on the general properties page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcdf-contraction-cause",
      name: "What the lanthanoid contraction is and why it happens",
      intuition:
        "Walk along the series one element at a time. Each step adds one proton to the nucleus and one electron to the 4f subshell. The new 4f electron is a poor screen for its neighbours, so the outer electrons feel a little more of the nuclear pull at every step, and the atom draws in a little tighter.",
      definition:
        "- **Members:** cerium (58) to lutetium (71), fourteen elements filling 4f. Lanthanum (57) is studied with them because it resembles them closely.\n" +
        "- **Main oxidation state:** +3 for every lanthanoid; the +3 ions have the configuration \\(4f^{n}\\), with n rising from 1 to 14.\n" +
        "- **Lanthanoid contraction:** the overall, steady decrease in atomic and ionic radii from lanthanum to lutetium.\n" +
        "- **Cause:** at each step the nuclear charge rises by one and the extra electron enters the 4f subshell.\n" +
        "- **Why that shrinks the atom:** one 4f electron shields another from the nucleus very poorly, less well than one d electron shields another, so the effective nuclear charge felt by the outer electrons rises and the size falls step by step.\n" +
        "- The fall is fairly regular for the M³⁺ ions and less regular for the atoms.",
      table: {
        columns: ["Point to write", "Detail"],
        rows: [
          { cells: ["Definition", "Steady decrease in atomic and ionic size from La to Lu"] },
          {
            cells: ["Cause", "Poor shielding by 4f electrons, so a higher effective nuclear charge"],
            noteAmber: "Board 2025 asked to explain the lanthanoid contraction.",
          },
          { cells: ["Series it belongs to", "Lanthanoids, Ce to Lu, filling 4f"] },
          { cells: ["Main consequence", "5d metals have nearly the same radii as the 4d metals above them"] },
        ],
      },
      practiceSet: [
        { prompt: "Which subshell fills in the lanthanoid series?", answer: "4f" },
        { prompt: "Which is smaller, the La³⁺ ion or the Lu³⁺ ion?", answer: "Lu³⁺: it lies at the end of the series, after the contraction" },
        { prompt: "What is the most common oxidation state of the lanthanoids?", answer: "+3" },
      ],
      pyqExampleId: "4f9d3528-2c3c-471f-99d0-91bee090052b",
      traps: [
        {
          title: "Giving the extra proton as the whole cause",
          body: "Every element in every period gains a proton. The mark goes for the POOR SHIELDING by 4f electrons, which lets the rising charge pull harder.",
        },
        {
          title: "Writing that the radius increases",
          body: "Along the lanthanoids the size DECREASES from lanthanum to lutetium. A new shell is not added, only electrons in an inner 4f subshell.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcdf-4d-5d-twins",
      name: "Why 4d and 5d metals have almost equal radii",
      intuition:
        "Going down a group, a new shell normally makes an atom bigger. Between the 4d and the 5d rows, though, the fourteen lanthanoids slip in, and their contraction takes away almost exactly the size that the new shell would have added. The two rows end up nearly the same size.",
      definition:
        "- Moving from the 4d series to the 5d series adds one more shell, which should raise the radius.\n" +
        "- Between lanthanum and hafnium come the fourteen lanthanoids. Their 4f filling and the lanthanoid contraction cancel the expected increase.\n" +
        "- So each 5d metal has almost the same radius as the 4d metal above it: Zr 160 pm against Hf 159 pm is the standard example.\n" +
        "- **Results:** Zr and Hf are found together in nature and are very hard to separate, and the corresponding 4d and 5d metals have very similar properties.\n" +
        "- For an \"analyse\" question, write three points: the expected rise from the extra shell, the lanthanoids coming in between, and the contraction cancelling the rise.",
      table: {
        columns: ["Pair (4d, 5d)", "Group", "What the contraction does"],
        rows: [
          {
            cells: ["Zr and Hf", "4", "Nearly equal radii, found together, hard to separate"],
            noteAmber: "Board 2026 asked why second and third transition series elements have almost similar radii.",
          },
          { cells: ["Nb and Ta", "5", "Nearly equal radii and very similar chemistry"] },
          { cells: ["Mo and W", "6", "Nearly equal radii and very similar chemistry"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are zirconium and hafnium difficult to separate?", answer: "The lanthanoid contraction gives them almost the same radius, so their chemical properties are nearly the same" },
        { prompt: "Which block of elements lies between lanthanum and hafnium in atomic number?", answer: "The lanthanoids (f-block), cerium to lutetium" },
      ],
      pyqExampleId: "e2482ca3-1dcc-4b6c-a24d-99532d6d3c1c",
      traps: [
        {
          title: "Saying the 5d metals are much bigger",
          body: "The extra shell is cancelled by the lanthanoid contraction. The 5d metals are almost the same size as the 4d metals, not clearly larger.",
        },
        {
          title: "Leaving out the lanthanoids",
          body: "An answer that says only \"the radii are similar\" restates the question. Name the fourteen lanthanoids that come in between and their contraction.",
        },
      ],
    },
  ],
};
