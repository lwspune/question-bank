import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_MC_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Motion of a Charge in a Magnetic Field",
  title: "Motion of a Charge in a Magnetic Field",
  oneLineDefinition:
    "Straight, circular and helical paths, their radius and period, and the cyclotron.",
  whyItMatters:
    "14 questions: 4 from KEAM Pharmacy and 10 from KEAM Engineering (8 of them EASY). The period does not depend on the speed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepmc-radius",
      name: "Path and radius",
      intuition:
        "The magnetic force is always at right angles to the velocity. It turns the charge but never changes its speed.",
      definition:
        "- \\(\\vec F=q\\,\\vec v\\times\\vec B\\). Along the field: straight line. At right angles: circle. At another angle: helix.\n" +
        "- \\(r=\\dfrac{mv}{qB}=\\dfrac{p}{qB}=\\dfrac{\\sqrt{2mK}}{qB}\\).\n" +
        "- Same speed: \\(r\\propto\\dfrac mq\\). Same momentum: \\(r\\propto\\dfrac1q\\). Same energy: \\(r\\propto\\dfrac{\\sqrt m}{q}\\).\n" +
        "- Proton \\((m,e)\\), deuteron \\((2m,e)\\), alpha particle \\((4m,2e)\\).\n" +
        "- Straight motion is certain when both \\(E\\) and \\(B\\) are zero.\n" +
        "- Size of the force: \\(qvB\\sin\\theta\\), greatest at \\(90^\\circ\\) and zero along the field.",
      formula: {
        label: "Radius",
        latex: "r=\\dfrac{mv}{qB}=\\dfrac{\\sqrt{2mK}}{qB}",
      },
      authoredExample: {
        prompt: "A proton and an alpha particle have the same kinetic energy in one field. Find the ratio of their radii.",
        steps: [
          "\\(r\\propto\\dfrac{\\sqrt m}{q}\\): \\(\\dfrac11\\) and \\(\\dfrac{\\sqrt4}{2}\\).",
        ],
        answer: "\\(1:1\\)",
      },
      selfCheckExample: {
        prompt: "A proton with 8 MeV has a path of radius \\(R\\). What energy has an alpha particle with the same radius in the same field?",
        steps: [
          "\\(K\\propto\\dfrac{q^2}{m}\\): factor \\(\\dfrac44=1\\).",
        ],
        answer: "8 MeV",
      },
      practiceSet: [
        { prompt: "Work done by a magnetic field on a charge?", answer: "zero" },
        { prompt: "Speed doubled: radius?", answer: "doubled" },
        { prompt: "Velocity along the field: force?", answer: "zero" },
        { prompt: "Same speed, proton and alpha: ratio of the radii?", answer: "\\(1:2\\)" },
      ],
      pyqExampleId: "a72489ec-3e64-4f2f-b5d1-436df1510b77",
      traps: [
        {
          title: "Read what is equal",
          body: "The same pair of particles gives different ratios for equal speed, momentum and energy. Write the matching formula first.",
        },
        {
          title: "Energy with the same radius",
          body: "\\(K=\\dfrac{q^2B^2r^2}{2m}\\). The heavier particle of equal charge needs less energy.",
        },
        {
          title: "Helix",
          body: "A velocity component along the field is not changed. Together with the circle it makes a helix, not an ellipse.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepmc-period",
      name: "Period and cyclotron",
      intuition:
        "A faster charge moves on a larger circle, so each turn takes the same time. The cyclotron is built on this fact.",
      definition:
        "- \\(T=\\dfrac{2\\pi m}{qB}\\) and \\(\\nu=\\dfrac{qB}{2\\pi m}\\).\n" +
        "- Independent of speed and radius.\n" +
        "- \\(\\nu\\propto\\dfrac qm\\) in the same field.\n" +
        "- Resonance: the frequency of the electric field equals the cyclotron frequency.\n" +
        "- Greatest energy: \\(K=\\dfrac{q^2B^2R^2}{2m}\\).",
      formula: {
        label: "Cyclotron frequency",
        latex: "\\nu=\\dfrac{qB}{2\\pi m}",
      },
      authoredExample: {
        prompt: "A deuteron and an alpha particle are in the same field. Find the ratio of their cyclotron frequencies.",
        steps: [
          "\\(\\dfrac qm\\): \\(\\dfrac12\\) and \\(\\dfrac24\\).",
        ],
        answer: "\\(1:1\\)",
      },
      selfCheckExample: {
        prompt: "Two particles of equal charge have masses \\(1:3\\). Find the ratio of their periods in one field.",
        steps: [
          "\\(T\\propto m\\).",
        ],
        answer: "\\(1:3\\)",
      },
      practiceSet: [
        { prompt: "Speed doubled: period?", answer: "unchanged" },
        { prompt: "Field doubled: frequency?", answer: "doubled" },
        { prompt: "Charge doubled, same mass: period?", answer: "halved" },
        { prompt: "Can a cyclotron speed up neutrons?", answer: "no" },
      ],
      pyqExampleId: "c046bab1-2858-4ba4-b031-e250ce4923e2",
      traps: [
        {
          title: "Period and frequency",
          body: "The two are inverse. \\(\\dfrac{2\\pi m}{qB}\\) is offered where the frequency is asked.",
        },
        {
          title: "Radius and the electric field",
          body: "The radius is fixed by speed and magnetic field. KEAM's key takes it as unchanged when only the frequency of the electric field changes.",
        },
      ],
    },
  ],
};
