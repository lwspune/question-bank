import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MM_GAUSS_NOTE: SubtopicNote = {
  subtopicName: "Magnetism and Gauss's Law",
  title: "Magnetism and Gauss's Law",
  oneLineDefinition:
    "Gauss's law for magnetism says the net magnetic flux through any closed surface is zero, because isolated magnetic poles (monopoles) are not known to exist, so every field line that leaves a closed surface also enters it.",
  whyItMatters:
    "3 questions, all one-mark Part A items: an MCQ naming the law \"the net magnetic flux through any closed surface is zero\" (2025), a blank on what Gauss's law in magnetism says does not exist, monopoles (2026 Exam 1), and a two-statement MCQ on the law and the balance of lines entering and leaving (2026 Exam 2). One fact answers all three: no monopoles, so zero net flux.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmm-flux-zero",
      name: "Net magnetic flux through a closed surface",
      intuition:
        "Draw any closed bag in a magnetic field: round a magnet, round half of it, or round empty space beside it. Count the field lines that come out and the lines that go in. The counts always match, because a magnetic line never begins or ends inside the bag.",
      definition:
        "- **Magnetic flux** through a small area \\(\\Delta\\vec{S}\\): \\(\\Delta\\phi_B = \\vec{B} \\cdot \\Delta\\vec{S}\\). Unit weber, \\(1\\ \\text{Wb} = 1\\ \\text{T m}^2\\).\n" +
        "- Flux leaving a closed surface is counted positive and flux entering it negative.\n" +
        "- **Statement:** the net magnetic flux through any closed surface is zero.\n" +
        "- **In symbols:** \\(\\phi_B = \\sum_{\\text{all}} \\vec{B} \\cdot \\Delta\\vec{S} = 0\\), or \\(\\oint \\vec{B} \\cdot d\\vec{S} = 0\\).\n" +
        "- Compare Gauss's law of electrostatics: \\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\), q the charge enclosed. The magnetic law has zero on the right.\n" +
        "- Ampere's circuital law is about a closed PATH (\\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I\\)); Gauss's law for magnetism is about a closed SURFACE.",
      formula: {
        label: "Gauss's law for magnetism",
        latex: "\\oint \\vec{B} \\cdot d\\vec{S} = 0",
      },
      authoredExample: {
        prompt:
          "A closed cylinder of radius 5 cm stands in a uniform magnetic field of 0.4 T that runs along its axis. Find the flux through each flat end, through the curved surface, and the net flux through the cylinder.",
        steps: [
          "Given: \\(r = 0.05\\) m, \\(B = 0.4\\) T. Area of an end \\(S = \\pi r^2 = \\pi \\times 0.0025 = 7.85 \\times 10^{-3}\\) m².",
          "End where the field enters: \\(\\phi = -BS = -0.4 \\times 7.85 \\times 10^{-3} = -3.14 \\times 10^{-3}\\) Wb.",
          "End where the field leaves: \\(\\phi = +3.14 \\times 10^{-3}\\) Wb.",
          "Curved surface: B runs along it, so \\(\\vec{B} \\cdot \\Delta\\vec{S} = 0\\).",
          "Net flux \\(= -3.14 \\times 10^{-3} + 3.14 \\times 10^{-3} + 0 = 0\\), as Gauss's law says.",
        ],
        answer: "∓3.14 × 10⁻³ Wb through the two ends, zero through the curved surface, net flux zero",
      },
      selfCheckExample: {
        prompt:
          "A closed surface has three parts. A flux of 6.0 × 10⁻³ Wb leaves through the first and 2.5 × 10⁻³ Wb leaves through the second. Find the flux through the third part and say whether it enters or leaves.",
        steps: [
          "Net flux through a closed surface is zero: \\(6.0 \\times 10^{-3} + 2.5 \\times 10^{-3} + \\phi_3 = 0\\).",
          "\\(\\phi_3 = -8.5 \\times 10^{-3}\\) Wb; the minus sign means it enters.",
        ],
        answer: "8.5 × 10⁻³ Wb, entering",
      },
      practiceSet: [
        { prompt: "What is the SI unit of magnetic flux, and how is it related to the tesla?", answer: "The weber (Wb); 1 Wb = 1 T m²." },
        { prompt: "Write Gauss's law of electrostatics in symbols.", answer: "\\(\\oint \\vec{E} \\cdot d\\vec{S} = \\dfrac{q}{\\varepsilon_0}\\), q being the charge enclosed." },
        { prompt: "Which law says the line integral of B round a closed path equals μ₀ times the current enclosed?", answer: "Ampere's circuital law." },
      ],
      pyqExampleId: "76eee8dd-0e2d-458f-b256-562f29522abb",
      traps: [
        {
          title: "Picking the electrostatic law",
          body: "\"Net flux through a closed surface\" appears in both of Gauss's laws. Only the MAGNETIC one gives zero every time; the electric one gives \\(q/\\varepsilon_0\\).",
        },
        {
          title: "Calling it Ampere's law",
          body: "Ampere's circuital law is about a closed path and the current through it. A closed surface and its flux is Gauss's law.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmm-no-monopole",
      name: "No magnetic monopoles, so field lines close on themselves",
      intuition:
        "An electric field line has a place to start and a place to stop: a positive charge and a negative charge. A magnet has nothing like that. Break a magnet as often as you like and each piece still has a north and a south pole, so its field lines just keep going round.",
      definition:
        "- Isolated north or south poles, called **magnetic monopoles**, are not known to exist. There are no sources or sinks of B.\n" +
        "- Break a bar magnet into two halves and you get two weaker bar magnets, each with its own north and south pole.\n" +
        "- The simplest magnetic element is a dipole or a current loop.\n" +
        "- So magnetic field lines are continuous and form **closed loops**: outside a bar magnet they run from N to S, inside it from S back to N.\n" +
        "- Electric field lines begin on a positive charge and end on a negative charge, or fade out at infinity.\n" +
        "- If monopoles did exist, the right-hand side of Gauss's law for magnetism would be \\(\\mu_0 q_m\\), with \\(q_m\\) the magnetic charge enclosed.",
      formula: {
        label: "Gauss's law if a magnetic charge were enclosed",
        latex: "\\oint \\vec{B} \\cdot d\\vec{S} = \\mu_0 q_m",
        symbols: [
          { symbol: "\\(q_m\\)", meaning: "magnetic charge (monopole) inside the surface; zero in nature as far as is known" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space" },
        ],
      },
      authoredExample: {
        prompt:
          "A closed box is drawn round only the north pole end of a long bar magnet. Is the net magnetic flux through the box zero? Explain.",
        steps: [
          "Field lines come out of the N pole and leave the box.",
          "The same lines run through the magnet from S to N, so they enter the box through the part of the magnet inside it.",
          "Every line that leaves also enters, so the net flux is zero.",
          "The box does not hold a lone north pole: the magnet carries its lines on through, because no monopole exists.",
        ],
        answer: "Yes, zero: every line leaving the box also enters it through the magnet",
      },
      selfCheckExample: {
        prompt: "A bar magnet is cut along its length into two thin strips. What does each strip have at its ends?",
        steps: ["No cut can isolate a pole.", "Each strip is a complete magnet with a north pole at one end and a south pole at the other."],
        answer: "A north pole at one end and a south pole at the other",
      },
      practiceSet: [
        { prompt: "Inside a bar magnet, in which direction do its field lines run?", answer: "From the south pole to the north pole." },
        { prompt: "Do the electric field lines of a single negative charge form closed loops?", answer: "No. They come in from infinity and end on the charge." },
        { prompt: "What is the simplest magnetic element, since monopoles do not exist?", answer: "A magnetic dipole, or a current loop." },
      ],
      pyqExampleId: "44a769a0-9e2b-491e-87a5-8d022c3f13a8",
      traps: [
        {
          title: "Lines drawn ending at the poles",
          body: "Magnetic field lines do not stop at the S pole. They go on through the magnet from S to N and close the loop. A sketch that stops them at the poles is wrong.",
        },
        {
          title: "Polarity or dipoles in the blank",
          body: "Every magnet has polarity and every magnet is a dipole, so neither word fits. The things not known to exist are MONOPOLES, isolated N or S poles.",
        },
      ],
    },
  ],
};
