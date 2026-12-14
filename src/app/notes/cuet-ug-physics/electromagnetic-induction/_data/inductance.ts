import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Self and Mutual Inductance",
  title: "Self and Mutual Inductance",
  oneLineDefinition:
    "Self inductance, a coil opposing changes in its own current, and mutual inductance, a change of current in one coil inducing an emf in its neighbour.",
  whyItMatters:
    "This page has 6 questions, one or two every year. Three are on self inductance: what it opposes, the emf when a switch breaks a steady current, and two statements that print L in the wrong unit (the chapter's one HARD question). Three are on mutual inductance: M from a flux and a current, what M depends on, and the crest emf in a transformer's secondary.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpei-self",
      name: "Self inductance",
      intuition:
        "A coil's own current makes a flux through its own turns. When the current tries to change, so does that flux, and the coil induces an emf against the change. It slows the current's rise when switched on and its fall when switched off: it is the electrical version of inertia.",
      definition:
        "- \\(N\\Phi = LI\\); unit henry (H). \\(\\varepsilon = -L\\dfrac{dI}{dt}\\), or on average \\(L\\dfrac{\\Delta I}{\\Delta t}\\).\n" +
        "- It opposes BOTH the growth and the decay of current.\n" +
        "- Long solenoid: \\(L = \\mu_0 n^{2} A l = \\dfrac{\\mu_0 N^{2} A}{l}\\); an iron core multiplies it by \\(\\mu_r\\).\n" +
        "- Energy stored: \\(U = \\dfrac{1}{2}LI^{2}\\).\n" +
        "- A current that REVERSES from +I to −I changes by 2I.\n" +
        "- Opening a switch on a steady current I = V/R that falls to zero in Δt gives \\(\\varepsilon = \\dfrac{LI}{\\Delta t}\\), which can be far larger than the battery's voltage.",
      formula: {
        label: "Self inductance",
        latex: "\\varepsilon = -L\\frac{dI}{dt}, \\qquad U = \\frac{1}{2}LI^{2}, \\qquad L = \\frac{\\mu_0 N^{2} A}{l}",
      },
      authoredExample: {
        prompt: "The current in a 40 mH coil falls from 3 A to 1 A in 0.02 s. Find the average emf.",
        steps: ["\\(\\varepsilon = L\\dfrac{\\Delta I}{\\Delta t} = 0.04 \\times \\dfrac{2}{0.02} = 4\\ \\text{V}\\)."],
        answer: "4 V",
      },
      selfCheckExample: {
        prompt: "How much energy does a 0.2 H coil store with 3 A flowing?",
        steps: ["\\(U = \\tfrac{1}{2}LI^{2} = 0.5 \\times 0.2 \\times 9 = 0.9\\ \\text{J}\\)."],
        answer: "0.9 J",
      },
      practiceSet: [
        { prompt: "The current in a coil reverses from 2 A to −2 A. What is ΔI?", answer: "4 A" },
        { prompt: "The number of turns of a solenoid is doubled, all else the same. What happens to L?", answer: "It becomes 4 times" },
        { prompt: "Does self inductance oppose the current or the change in current?", answer: "The change in current" },
        { prompt: "How many millihenry is 0.25 H?", answer: "250 mH" },
      ],
      pyqExampleId: "ff6ebd15-88c6-469d-be91-8a21e54854e5",
      traps: [
        {
          title: "A reversed current changes by 2I",
          body: "From 4 A one way to 4 A the other is a change of 8 A, not zero and not 4 A.",
        },
        {
          title: "Check the unit of L",
          body: "\\(L = \\varepsilon\\Delta t/\\Delta I\\) comes out in henry. A statement printing the right number in mH is off by 1000, and is false as printed.",
        },
        {
          title: "It opposes growth AND decay",
          body: "An inductor resists any change. An option limiting it to growth only, or decay only, is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpei-mutual",
      name: "Mutual inductance",
      intuition:
        "Part of the flux from one coil passes through a neighbouring coil. Change the current in the first, and that shared flux changes, inducing an emf in the second. How much flux is shared depends only on the two coils' shapes, turns, positions and the material between them.",
      definition:
        "- \\(N_2\\Phi_2 = MI_1\\); induced emf in coil 2: \\(\\varepsilon_2 = -M\\dfrac{dI_1}{dt}\\).\n" +
        "- So \\(M = \\dfrac{N_2\\Delta\\Phi_2}{\\Delta I_1}\\) from a change of flux and current.\n" +
        "- M depends on the coils' geometry, number of turns, relative position and orientation, and the medium between them; NOT on the currents or how fast they change.\n" +
        "- \\(M_{12} = M_{21}\\). Two coaxial solenoids, inner of area A: \\(M = \\mu_0 n_1 n_2 A l\\).\n" +
        "- For an AC current \\(I = I_0\\sin\\omega t\\), the peak emf in the secondary is \\(M\\omega I_0\\).",
      formula: {
        label: "Mutual inductance",
        latex: "N_2\\Phi_2 = MI_1, \\qquad \\varepsilon_2 = -M\\frac{dI_1}{dt}",
      },
      authoredExample: {
        prompt: "When the current in one coil changes from 2 A to 6 A in 0.1 s, the emf in a nearby coil is 8 V. Find M.",
        steps: ["\\(M = \\dfrac{\\varepsilon\\,\\Delta t}{\\Delta I} = \\dfrac{8 \\times 0.1}{4} = 0.2\\ \\text{H}\\)."],
        answer: "0.2 H",
      },
      selfCheckExample: {
        prompt: "One coil is turned so its axis is at right angles to its neighbour's. What happens to their mutual inductance?",
        steps: ["Little of one coil's flux now passes through the other, so M falls, close to zero."],
        answer: "It falls, close to zero",
      },
      practiceSet: [
        { prompt: "Does mutual inductance depend on the current in the coils?", answer: "No" },
        { prompt: "A current of 5 A in coil 1 gives a flux linkage of 2 Wb in coil 2. Find M.", answer: "0.4 H" },
        { prompt: "How does the peak emf in the secondary depend on the frequency of an AC primary current?", answer: "It is proportional to it (Mω I₀)" },
      ],
      pyqExampleId: "f8c596a6-fcab-4b1a-a82b-2820088697c3",
      traps: [
        {
          title: "M is geometry, not current",
          body: "The rate of change of current sets the EMF, not M. Options naming the currents or how fast they change are wrong.",
        },
        {
          title: "Flux over current, not over time",
          body: "\\(M = N\\Delta\\Phi/\\Delta I\\). Dividing the flux by the time instead gives an emf, not an inductance.",
        },
      ],
    },
  ],
};
