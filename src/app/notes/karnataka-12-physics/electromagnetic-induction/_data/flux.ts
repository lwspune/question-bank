import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Flux and Faraday's Law",
  title: "Magnetic Flux and Faraday's Law",
  oneLineDefinition:
    "Magnetic flux Φ = BA cos θ counts the field passing through a loop, in weber; Faraday's experiments show that an emf is induced in a coil only while the flux linked with it changes, ε = −N dΦ/dt.",
  whyItMatters:
    "2 questions: the 2024 paper set an MCQ on a bar magnet rotated about its own axis beside a coil (is a current induced?), and the 2026 Exam 2 paper asked you to describe the coil and bar magnet experiment for 3 marks. One tests whether the flux really changes; the other wants each observation and the conclusion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapei-experiment",
      name: "The coil and magnet experiment and Faraday's law",
      intuition:
        "Join a coil to a galvanometer and leave out the battery. The needle sits at zero until you move a magnet. Push the magnet in and the needle kicks; stop and it falls back; pull out and it kicks the other way. The coil is not reacting to the magnet being there, only to the magnet's field through it being on the move.",
      definition:
        "**Set-up:** a coil joined to a sensitive galvanometer G, with no cell in the circuit, and a bar magnet.\n" +
        "- North pole pushed towards the coil: G deflects, so a current flows in the coil.\n" +
        "- The deflection lasts only while the magnet moves. Magnet held still: no deflection.\n" +
        "- North pole pulled away: G deflects the opposite way. Using the south pole reverses each deflection.\n" +
        "- Faster motion gives a larger deflection. Moving the coil with the magnet held fixed gives the same effects.\n" +
        "- **Conclusion:** relative motion of magnet and coil changes the magnetic flux linked with the coil, and a changing flux induces an emf and a current. This is electromagnetic induction.\n" +
        "**Faraday's law:** the magnitude of the induced emf equals the rate of change of magnetic flux through the circuit. For a coil of N closely wound turns, \\(\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}\\). The minus sign is Lenz's law.",
      formula: {
        label: "Faraday's law for a coil of N turns",
        latex: "\\varepsilon = -N\\frac{d\\Phi_B}{dt}",
        symbols: [
          { symbol: "\\(N\\)", meaning: "number of turns of the coil" },
          { symbol: "\\(\\Phi_B\\)", meaning: "flux through one turn, in weber" },
          { symbol: "\\(t\\)", meaning: "time, in second" },
        ],
      },
      authoredExample: {
        prompt:
          "A coil of 400 turns is joined to a galvanometer. A magnet pushed towards it raises the flux through each turn from 1.5 × 10⁻⁴ Wb to 6.5 × 10⁻⁴ Wb in 0.25 s. Find the average induced emf.",
        steps: [
          "Given: \\(N = 400\\), \\(\\Delta\\Phi = 6.5 \\times 10^{-4} - 1.5 \\times 10^{-4} = 5.0 \\times 10^{-4}\\ \\text{Wb}\\), \\(\\Delta t = 0.25\\ \\text{s}\\).",
          "Formula: \\(|\\varepsilon| = N\\dfrac{\\Delta\\Phi}{\\Delta t}\\).",
          "Substitution: \\(|\\varepsilon| = 400 \\times \\dfrac{5.0 \\times 10^{-4}}{0.25} = 0.8\\ \\text{V}\\).",
        ],
        answer: "0.8 V",
      },
      selfCheckExample: {
        prompt:
          "In the coil and magnet experiment, the same magnet is pushed in over the same distance but in half the time. What happens to the average emf and to the deflection, and why?",
        steps: [
          "The flux changes by the same amount in half the time, so the rate of change of flux doubles.",
          "By Faraday's law the average emf doubles, so the current and the deflection are larger.",
        ],
        answer: "The average emf doubles and the deflection is larger",
      },
      practiceSet: [
        { prompt: "A bar magnet rests inside a coil joined to a galvanometer. What does the galvanometer show?", answer: "No deflection, because the flux is not changing" },
        { prompt: "In the coil and magnet experiment the south pole is pushed in instead of the north pole. How does the deflection change?", answer: "It is in the opposite direction" },
        { prompt: "The flux through each turn of a 250-turn coil changes by 0.002 Wb in 0.5 s. Find the average induced emf.", answer: "ε = 250 × 0.002 / 0.5 = 1 V" },
      ],
      pyqExampleId: "313001e9-deaf-470b-bba3-d1ff39b8208e",
      traps: [
        {
          title: "Current while the magnet rests",
          body: "There is no deflection while the magnet is held still, even deep inside the coil. Write that the deflection lasts only while there is relative motion.",
        },
        {
          title: "Observations with no conclusion",
          body: "A 3-mark 'describe the experiment' answer loses its last mark if it stops at the deflections. End with the conclusion: a change of magnetic flux linked with the coil induces an emf.",
        },
        {
          title: "A cell in the coil circuit",
          body: "The coil is joined to the galvanometer alone. A cell in the sketch would explain the deflection some other way and spoils the experiment.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapei-fluxchange",
      name: "Magnetic flux and when it changes",
      intuition:
        "Flux is how many field lines thread a loop. It changes only if the field at the loop changes, the loop's area changes, or the loop tilts. Any motion that leaves the field pattern at the loop exactly as it was changes nothing, however busy it looks.",
      definition:
        "- **Magnetic flux:** \\(\\Phi_B = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta\\), with θ the angle between B and the area vector (the normal to the loop).\n" +
        "- Flux is a **scalar**. SI unit **weber** (Wb); 1 Wb = 1 T m².\n" +
        "- Flux changes if B changes (a magnet moves nearer or farther, a nearby current changes), if A changes, or if θ changes (the loop turns).\n" +
        "- A bar magnet's field is the same all round its own long axis. Spinning the magnet about that axis leaves the field at a coil on the axis unchanged, so the flux does not change and nothing is induced.",
      formula: {
        label: "Magnetic flux through a plane loop",
        latex: "\\Phi_B = BA\\cos\\theta",
        symbols: [
          { symbol: "\\(B\\)", meaning: "uniform magnetic field, in tesla" },
          { symbol: "\\(A\\)", meaning: "area of the loop, in square metre" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the field and the normal to the loop" },
        ],
      },
      authoredExample: {
        prompt:
          "A circular coil of area 0.05 m² has its normal at 60° to a uniform field of 0.4 T. Find the flux through it. The coil is then turned until its normal lies along the field. Find the change in flux.",
        steps: [
          "Given: \\(B = 0.4\\ \\text{T}\\), \\(A = 0.05\\ \\text{m}^2\\), \\(\\theta_1 = 60^\\circ\\), \\(\\theta_2 = 0^\\circ\\).",
          "Formula: \\(\\Phi = BA\\cos\\theta\\).",
          "At first: \\(\\Phi_1 = 0.4 \\times 0.05 \\times \\cos 60^\\circ = 0.01\\ \\text{Wb}\\).",
          "After turning: \\(\\Phi_2 = 0.4 \\times 0.05 \\times \\cos 0^\\circ = 0.02\\ \\text{Wb}\\).",
          "Change: \\(\\Delta\\Phi = 0.02 - 0.01 = 0.01\\ \\text{Wb}\\).",
        ],
        answer: "0.01 Wb at first; the flux rises by 0.01 Wb",
      },
      selfCheckExample: {
        prompt:
          "A square loop of side 10 cm has its plane at right angles to a uniform field of 0.8 T. Find the flux through it, and the flux after the loop is turned through 90°.",
        steps: [
          "Area: \\(A = 0.1 \\times 0.1 = 0.01\\ \\text{m}^2\\); the normal is along B, so \\(\\theta = 0^\\circ\\).",
          "\\(\\Phi = 0.8 \\times 0.01 \\times 1 = 0.008\\ \\text{Wb}\\).",
          "After 90° the normal is at right angles to B, so \\(\\Phi = 0\\).",
        ],
        answer: "0.008 Wb, then zero",
      },
      practiceSet: [
        { prompt: "Write the SI unit of magnetic flux and express it in tesla and metre.", answer: "Weber; 1 Wb = 1 T m²" },
        { prompt: "Name three ways of changing the magnetic flux through a coil.", answer: "Change the field B, change the area A, or change the angle θ by turning the coil" },
        { prompt: "A coil rests in a steady uniform field and does not move. Is an emf induced in it?", answer: "No, the flux through it does not change" },
      ],
      pyqExampleId: "6f3f69cd-2819-4146-8ea4-ecc9b88246f6",
      traps: [
        {
          title: "Any motion means a changing flux",
          body: "Only motion that changes the field AT the coil counts. A magnet spun about its own long axis keeps the same field pattern, so a coil on that axis gets no emf and no current.",
        },
        {
          title: "θ taken from the plane",
          body: "In \\(BA\\cos\\theta\\) the angle is measured from the NORMAL to the loop. Given the angle with the plane, use 90° minus it.",
        },
      ],
    },
  ],
};
