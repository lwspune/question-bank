import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MM_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Magnetism and Gauss's Law",
  title: "Magnetism and Gauss's Law",
  oneLineDefinition:
    "Gauss's law for magnetism says the net magnetic flux through any closed surface is zero, because isolated magnetic poles do not exist; so magnetic field lines have no start or end and always form closed loops.",
  whyItMatters:
    "3 questions, all from MP Board papers: why magnetic field lines have no end point (2023, a written OR), the statement and mathematical form of Gauss's law for magnetism (2024, a written OR), and a true or false on field lines always forming closed loops (2025). One idea answers all three: there are no magnetic monopoles.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmm-zero-flux",
      name: "Gauss's law for magnetism",
      intuition:
        "Wrap any closed bag round a magnet, or round part of it, or round empty space near it. Count the field lines that come out of the bag and the lines that go in. The two counts always match, because a magnetic line never starts or stops inside the bag.",
      definition:
        "- **Magnetic flux** through a small area element \\(\\Delta\\vec{S}\\): \\(\\Delta\\phi_B = \\vec{B} \\cdot \\Delta\\vec{S}\\). Unit weber (Wb), \\(1\\ \\text{Wb} = 1\\ \\text{T m}^2\\).\n" +
        "- **Statement:** the net magnetic flux through any closed surface is zero.\n" +
        "- **Mathematical form:** \\(\\phi_B = \\sum_{\\text{all}} \\vec{B} \\cdot \\Delta\\vec{S} = 0\\), or \\(\\oint \\vec{B} \\cdot d\\vec{S} = 0\\).\n" +
        "- In electrostatics the flux through a closed surface is \\(\\dfrac{q}{\\varepsilon_0}\\), q the charge inside. The magnetic law has zero because **isolated magnetic poles (monopoles) are not known to exist**: there are no sources or sinks of B.\n" +
        "- The simplest magnetic element is a dipole or a current loop.\n" +
        "- If monopoles did exist, the right-hand side would be \\(\\mu_0 q_m\\), \\(q_m\\) the magnetic charge enclosed.",
      formula: {
        label: "Gauss's law for magnetism",
        latex: "\\oint \\vec{B} \\cdot d\\vec{S} = 0",
      },
      authoredExample: {
        prompt:
          "A cube of side 10 cm sits in a uniform magnetic field of 0.2 T that runs at right angles to two of its faces. Find the flux through each face and the net flux through the cube.",
        steps: [
          "Area of a face: \\(S = (0.1)^2 = 0.01\\) m².",
          "Face where the field enters: \\(\\phi = -BS = -0.2 \\times 0.01 = -2 \\times 10^{-3}\\) Wb.",
          "Opposite face where it leaves: \\(\\phi = +2 \\times 10^{-3}\\) Wb.",
          "Four side faces: B lies along them, so \\(\\vec{B} \\cdot \\Delta\\vec{S} = 0\\) for each.",
          "Net flux \\(= -2 \\times 10^{-3} + 2 \\times 10^{-3} + 0 = 0\\), as Gauss's law says.",
        ],
        answer: "±2 × 10⁻³ Wb through the two end faces, zero through the others; net flux zero",
      },
      selfCheckExample: {
        prompt: "A magnetic flux of 3.5 × 10⁻⁴ Wb enters a closed box that holds part of a magnet. How much flux leaves the box?",
        steps: ["The net flux through a closed surface is zero.", "So the flux leaving equals the flux entering: \\(3.5 \\times 10^{-4}\\) Wb."],
        answer: "3.5 × 10⁻⁴ Wb",
      },
      practiceSet: [
        { prompt: "What is the SI unit of magnetic flux?", answer: "The weber (Wb); 1 Wb = 1 T m²." },
        { prompt: "What would the right-hand side of Gauss's law for magnetism be if a magnetic charge q_m were enclosed?", answer: "\\(\\mu_0 q_m\\)" },
        { prompt: "Write Gauss's law of electrostatics in symbols.", answer: "\\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\), q being the charge enclosed." },
      ],
      pyqExampleId: "fdfb32dc-58de-40fa-97f9-78d0a517538f",
      traps: [
        {
          title: "Copying q/ε₀ or μ₀I to the right side",
          body: "For magnetism the right side is ZERO. \\(q/\\varepsilon_0\\) belongs to the electric law, and \\(\\mu_0 I\\) is Ampere's circuital law for a closed path, not a closed surface.",
        },
        {
          title: "Statement without the reason",
          body: "A full answer gives the statement, the formula and the reason: isolated magnetic poles do not exist. Leaving out the closed surface (writing just any surface) also costs the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppmm-no-ends",
      name: "Why magnetic field lines form closed loops",
      intuition:
        "An electric line has somewhere to begin and somewhere to end: a positive charge and a negative charge. A magnetic line has nothing like that. Cut a magnet as often as you like and every piece still has a north and a south pole, so the lines just keep going round.",
      definition:
        "- Outside a bar magnet the lines run from the N pole to the S pole; **inside** the magnet they run from S back to N. So each line closes on itself.\n" +
        "- Isolated north or south poles cannot be made: cut a bar magnet in two and you get two smaller magnets, each with a north and a south pole.\n" +
        "- Because the lines are closed, every line that leaves a closed surface comes back into it, which is Gauss's law for magnetism.\n" +
        "- For a true or false, say why: no monopoles, so no start and no end.",
      table: {
        columns: ["Point", "Magnetic field lines", "Electric field lines"],
        rows: [
          { cells: ["Where they begin and end", "Nowhere: they are continuous", "Begin on a positive charge, end on a negative charge or go off to infinity"] },
          {
            cells: ["Closed loops", "Always form closed loops", "Do not form closed loops"],
            noteAmber: "Board 2025 asked true or false: magnetic field lines always form closed loops. True.",
          },
          { cells: ["Isolated source", "No monopole exists", "Isolated charges exist"] },
          { cells: ["Net flux through a closed surface", "Always zero", "q/ε₀, not zero when charge is enclosed"] },
        ],
      },
      practiceSet: [
        { prompt: "In which direction do the field lines run inside a bar magnet?", answer: "From the south pole to the north pole." },
        { prompt: "A bar magnet is cut across into two halves. Can one half be a single north pole?", answer: "No. Each half is a complete magnet with its own north and south pole." },
        { prompt: "Do the electric field lines of a single positive charge form closed loops?", answer: "No. They start on the charge and go off to infinity." },
      ],
      pyqExampleId: "f11fa7da-6cc6-4b5a-af3e-b799ef45dad8",
      traps: [
        {
          title: "Lines stopping at the poles",
          body: "The lines do not end at the S pole. They carry on through the magnet from S to N and close the loop. A sketch that stops them at the poles is wrong.",
        },
        {
          title: "Thinking a cut gives a lone pole",
          body: "No cut, across or along the magnet, isolates a pole. That is the reason the lines have no end point; say it in the answer.",
        },
      ],
    },
  ],
};
