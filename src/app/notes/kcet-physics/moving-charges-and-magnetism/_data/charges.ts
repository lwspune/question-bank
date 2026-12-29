import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_MC_CHARGES_NOTE: SubtopicNote = {
  subtopicName: "Charges in a Magnetic Field",
  title: "Charges in a Magnetic Field",
  oneLineDefinition:
    "What a moving charge produces, the force on it, and the circle on which it moves.",
  whyItMatters:
    "9 questions, 3 of them from 2026. Find the direction first, then the size.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpmc-force",
      name: "Moving charge and magnetic force",
      intuition:
        "A charge at rest makes only an electric field. If it moves, it is a small current, and a current makes a magnetic field as well. Whether it moves depends on who is watching.",
      definition:
        "- Charge at rest: only \\(\\vec E\\). Moving charge: \\(\\vec E\\) and \\(\\vec B\\).\n" +
        "- Biot-Savart: \\(\\vec B=\\dfrac{\\mu_0}{4\\pi}\\dfrac{q\\,\\vec v\\times\\vec r}{r^3}\\), at right angles to \\(\\vec v\\) and \\(\\vec r\\).\n" +
        "- Force: \\(\\vec F=q(\\vec E+\\vec v\\times\\vec B)\\).\n" +
        "- Magnetic part: \\(qvB\\sin\\theta\\). It does no work.\n" +
        "- \\(\\hat i\\times\\hat j=\\hat k\\), \\(\\hat j\\times\\hat k=\\hat i\\), \\(\\hat k\\times\\hat i=\\hat j\\).",
      formula: {
        label: "Lorentz force",
        latex: "\\vec F=q\\left(\\vec E+\\vec v\\times\\vec B\\right)",
      },
      authoredExample: {
        prompt: "A charge of 2 C moves with \\(3\\hat i\\) m/s in a field of \\(4\\hat j\\) T. Find the magnetic force.",
        steps: [
          "\\(2\\times3\\times4\\,(\\hat i\\times\\hat j)\\).",
        ],
        answer: "\\(24\\hat k\\) N",
      },
      selfCheckExample: {
        prompt: "A proton moves along the magnetic field. Find the force on it.",
        steps: [
          "\\(\\sin0^\\circ=0\\).",
        ],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Force on a charge at rest in a magnetic field?", answer: "Zero" },
        { prompt: "Work done by a magnetic force?", answer: "Zero" },
        { prompt: "\\(\\hat k\\times\\hat j\\)?", answer: "\\(-\\hat i\\)" },
        { prompt: "Field on the line along which a charge moves?", answer: "Zero" },
      ],
      pyqExampleId: "8f753466-ed50-4f09-97ef-5621fbbba1be",
      traps: [
        {
          title: "Ask who is watching",
          body: "For the passenger the charge is at rest, so there is no magnetic field. For the person on the ground it moves. Two people can see different fields.",
        },
        {
          title: "Moving charges keep the electric field",
          body: "\"Only magnetic field\" was printed for a moving electron. Its electric field does not disappear when it moves.",
        },
        {
          title: "A misprint in 2022",
          body: "With the fields as printed, the force is about \\(14.5\\times10^{-13}\\) N, and no option has it. The key fits \\(B\\) with \\(0.2\\hat i\\). Do not lose time when a long calculation fits nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpmc-circle",
      name: "Circular paths and the cyclotron",
      intuition:
        "The magnetic force always pushes sideways, like a string that holds a stone on a circle. A heavy particle is hard to turn and makes a large circle. A large charge is pushed harder and makes a small one.",
      definition:
        "- \\(r=\\dfrac{mv}{qB}\\), \\(T=\\dfrac{2\\pi m}{qB}\\), \\(\\omega=\\dfrac{qB}m\\).\n" +
        "- \\(T\\) does not depend on the speed or on the radius.\n" +
        "- Same \\(v\\): \\(r\\propto\\dfrac mq\\). Same energy: \\(r\\propto\\dfrac{\\sqrt m}q\\).\n" +
        "- Angle turned in time \\(t\\): \\(\\dfrac{qB}mt\\).\n" +
        "- Velocity selector: \\(v=\\dfrac EB\\).\n" +
        "- Cyclotron: the electric field speeds the charge up in the gap, the magnetic field only bends its path.",
      formula: {
        label: "Radius of the circle",
        latex: "r=\\dfrac{mv}{qB}",
      },
      authoredExample: {
        prompt: "A particle with \\(\\dfrac qm=100\\) C/kg moves at 20 m/s across a field of 0.1 T. Find the radius and the angle it turns in 0.05 s.",
        steps: [
          "\\(r=\\dfrac{20}{100\\times0.1}\\).",
          "\\(\\omega=10\\) rad/s.",
        ],
        answer: "2 m and 0.5 rad",
      },
      selfCheckExample: {
        prompt: "A deuteron and a proton have the same speed in the same field. Find the ratio of their radii.",
        steps: [
          "\\(\\dfrac{2m}e:\\dfrac me\\).",
        ],
        answer: "2 : 1",
      },
      practiceSet: [
        { prompt: "Speed doubled: period?", answer: "The same" },
        { prompt: "Field doubled: radius?", answer: "Half" },
        { prompt: "Path for v at 60° to B?", answer: "Helix" },
        { prompt: "Where does the speed grow in a cyclotron?", answer: "In the gap" },
      ],
      pyqExampleId: "22a2d5da-e51f-451d-9f45-b153ec9d0533",
      traps: [
        {
          title: "Mass over charge, not mass",
          body: "An alpha particle has 4 times the mass but also 2 times the charge. So its radius is twice that of the proton: \\(1:2\\), not \\(1:4\\).",
        },
        {
          title: "Which way it turns",
          body: "\\(\\hat i\\times(-\\hat k)=+\\hat j\\), so the positive particle turns to \\(+y\\). The option with \\(-\\hat j\\) comes from a wrong sign.",
        },
        {
          title: "From time to angle",
          body: "\\(\\omega t=2\\pi\\times\\dfrac1{12}=30^\\circ\\). Then the components are \\(10\\cos30^\\circ\\) and \\(10\\sin30^\\circ\\). If you exchange them, you get another printed option.",
        },
        {
          title: "Same speed all the way",
          body: "In the dees only the direction changes. The particle gains speed only between \\(D_1\\) and \\(D_2\\).",
        },
      ],
    },
  ],
};
