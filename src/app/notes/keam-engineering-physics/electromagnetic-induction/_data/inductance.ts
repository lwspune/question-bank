import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Self and Mutual Inductance",
  title: "Self and Mutual Inductance",
  oneLineDefinition:
    "Emf from a changing current, inductance of a coil, and its stored energy.",
  whyItMatters:
    "10 questions, none from KEAM Pharmacy, 4 from 2026. Inductance depends on the coil, never on the current.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepei-self",
      name: "Self-induced emf",
      intuition:
        "A coil stands in its own field. When its current changes, its own flux changes, and it opposes this with an emf.",
      definition:
        "- \\(|\\varepsilon|=L\\dfrac{\\Delta I}{\\Delta t}\\).\n" +
        "- \\(N\\Phi=LI\\), with \\(\\Phi\\) the flux through one turn.\n" +
        "- Unit: henry \\(=V\\,s\\,A^{-1}\\).\n" +
        "- For the same coil, the emf is proportional to the rate of change of current.",
      formula: {
        label: "Self-induced emf",
        latex: "|\\varepsilon|=L\\dfrac{\\Delta I}{\\Delta t}",
      },
      authoredExample: {
        prompt: "The current in a coil of 50 mH falls from 6 A to 2 A in 0.1 s. Find the emf.",
        steps: [
          "\\(0.05\\times\\dfrac{4}{0.1}\\).",
        ],
        answer: "2 V",
      },
      selfCheckExample: {
        prompt: "A coil of 500 turns has a flux of \\(2\\times10^{-3}\\) Wb per turn at 4 A. Find \\(L\\).",
        steps: [
          "\\(\\dfrac{500\\times2\\times10^{-3}}{4}\\).",
        ],
        answer: "0.25 H",
      },
      practiceSet: [
        { prompt: "Steady current: self-induced emf?", answer: "zero" },
        { prompt: "10 V at 50 A/s: L?", answer: "0.2 H" },
        { prompt: "Rate of change halved: emf?", answer: "halved" },
        { prompt: "5 mH and 3 A: flux linkage?", answer: "0.015 Wb" },
      ],
      pyqExampleId: "a884225c-7026-4590-89ec-82f76e735099",
      traps: [
        {
          title: "Change of current",
          body: "Use the difference of the two currents, not the final value.",
        },
        {
          title: "Flux per turn",
          body: "\"Per turn\" means you must multiply by \\(N\\). Without it the inductance is far too small.",
        },
        {
          title: "Milli",
          body: "Millihenry gives a factor \\(10^{-3}\\). The answer is in volt.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepei-coil",
      name: "Inductance of a solenoid and stored energy",
      intuition:
        "More turns make more field, and the same turns also catch it. So the number of turns counts twice.",
      definition:
        "- \\(L=\\dfrac{\\mu_r\\mu_0N^2A}{l}\\).\n" +
        "- \\(L\\propto N^2\\), and a core of relative permeability \\(\\mu_r\\) makes it \\(\\mu_r\\) times.\n" +
        "- It depends on turns, area, length and medium. It does not depend on the current.\n" +
        "- Energy: \\(U=\\dfrac12LI^2\\).",
      formula: {
        label: "Solenoid and energy",
        latex: "L=\\dfrac{\\mu_r\\mu_0N^2A}{l},\\qquad U=\\dfrac12LI^2",
      },
      authoredExample: {
        prompt: "An inductor of 0.5 H stores 16 J. Find the current.",
        steps: [
          "\\(I^2=\\dfrac{2\\times16}{0.5}=64\\).",
        ],
        answer: "8 A",
      },
      selfCheckExample: {
        prompt: "An air solenoid has 2 mH. A core with \\(\\mu_r=400\\) fills it, and the number of turns stays the same. Find the new inductance.",
        steps: [
          "\\(400\\times2\\) mH.",
        ],
        answer: "0.8 H",
      },
      practiceSet: [
        { prompt: "Turns made 3 times, all else equal: L?", answer: "9 times" },
        { prompt: "Current doubled: energy?", answer: "4 times" },
        { prompt: "Current doubled: L?", answer: "unchanged" },
        { prompt: "Turns and length both doubled: L?", answer: "doubled" },
      ],
      pyqExampleId: "9ab223e4-b676-46e4-94b1-c0e835055ceb",
      traps: [
        {
          title: "Square of the turns",
          body: "Doubling the turns makes \\(L\\) four times. \\(2L\\) is printed as an option.",
        },
        {
          title: "Half in the energy",
          body: "\\(LI^2\\) is twice the energy. Keep the \\(\\dfrac12\\).",
        },
        {
          title: "Current is not a property of the coil",
          body: "\\(L=\\dfrac{N\\Phi}{I}\\) looks as if \\(L\\) falls with \\(I\\), but \\(\\Phi\\) grows with \\(I\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepei-mutual",
      name: "Mutual inductance",
      intuition:
        "A changing current in one coil changes the flux in a coil near it. This is how a transformer passes energy without a wire between the coils.",
      definition:
        "- \\(|\\varepsilon_2|=M\\dfrac{\\Delta I_1}{\\Delta t}\\) and \\(N_2\\Phi_2=MI_1\\).\n" +
        "- \\(M\\) depends on the turns, the areas, the distance, the relative position and orientation, and the core.\n" +
        "- It does not depend on the currents or on their rate of change.\n" +
        "- \\(M_{12}=M_{21}\\).",
      formula: {
        label: "Emf in the second coil",
        latex: "|\\varepsilon_2|=M\\dfrac{\\Delta I_1}{\\Delta t}",
      },
      authoredExample: {
        prompt: "The current in one coil falls from 5 A to 1 A in 0.2 s, and 10 V appears in the other. Find \\(M\\).",
        steps: [
          "\\(M=\\dfrac{10\\times0.2}{4}\\).",
        ],
        answer: "0.5 H",
      },
      selfCheckExample: {
        prompt: "When is the mutual inductance of two flat coils greatest: with parallel planes facing each other, or with planes at right angles?",
        steps: [
          "Most of the flux of one passes through the other when they face each other.",
        ],
        answer: "Parallel and facing",
      },
      practiceSet: [
        { prompt: "Unit of M?", answer: "henry" },
        { prompt: "Coils moved apart: M?", answer: "decreases" },
        { prompt: "Iron core added: M?", answer: "increases" },
        { prompt: "M = 2 H, 3 A/s: emf?", answer: "6 V" },
      ],
      pyqExampleId: "d52e648a-1b31-4937-aaaa-86f9486c5905",
      traps: [
        {
          title: "Cause and constant",
          body: "The rate of change of current decides the emf, not \\(M\\). This mix-up is printed twice among the options of one question.",
        },
        {
          title: "Material of the wire",
          body: "Copper or aluminium changes the resistance, not the mutual inductance.",
        },
      ],
    },
  ],
};
