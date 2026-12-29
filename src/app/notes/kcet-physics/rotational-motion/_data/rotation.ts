import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_RO_ROTATION_NOTE: SubtopicNote = {
  subtopicName: "Moment of Inertia, Torque and Angular Momentum",
  title: "Moment of Inertia, Torque and Angular Momentum",
  oneLineDefinition:
    "How mass is spread about an axis, what torque does, and when the spin is conserved.",
  whyItMatters:
    "6 questions, 2 from 2026. When a body changes its size, use angular momentum.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpro-inertia",
      name: "Moment of inertia",
      intuition:
        "It is easier to spin a pencil about its length than about its middle. The mass is the same, but in the second case it is farther from the axis.",
      definition:
        "- \\(I=\\sum mr^2\\): it depends on the mass, on its shape and size, and on the axis.\n" +
        "- Disc or solid cylinder: \\(\\dfrac12MR^2\\). Ring: \\(MR^2\\). Solid sphere: \\(\\dfrac25MR^2\\). Rod about its middle: \\(\\dfrac{ML^2}{12}\\).\n" +
        "- Parallel axis: \\(I=I_{cm}+Md^2\\).\n" +
        "- Several bodies about one axis: add their \\(I\\).",
      visualizationSlug: "jee-parallel-axis",
      formula: {
        label: "Parallel axis theorem",
        latex: "I=I_{cm}+Md^2",
      },
      authoredExample: {
        prompt: "Find the moment of inertia of a solid sphere of mass \\(M\\) and radius \\(R\\) about a tangent.",
        steps: [
          "\\(\\dfrac25MR^2+MR^2\\).",
        ],
        answer: "\\(\\dfrac75MR^2\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(I\\) of a rod of mass \\(M\\) and length \\(L\\) about one end.",
        steps: [
          "\\(\\dfrac{ML^2}{12}+M\\left(\\dfrac L2\\right)^2\\).",
        ],
        answer: "\\(\\dfrac{ML^2}3\\)",
      },
      practiceSet: [
        { prompt: "Same M and R: larger I, ring or disc?", answer: "Ring" },
        { prompt: "Radius of gyration of a ring about its axis?", answer: "R" },
        { prompt: "Disc about a tangent at right angles to its plane?", answer: "\\(\\dfrac32MR^2\\)" },
        { prompt: "SI unit of I?", answer: "\\(kg\\,m^2\\)" },
      ],
      pyqExampleId: "9bb0822d-ed26-482b-bc84-18f4c4f51582",
      traps: [
        {
          title: "How many discs",
          body: "The text shows seven discs but asks for the system of six. Six outer discs give \\(27mR^2\\), and with the central one it is \\(\\dfrac{55}2mR^2\\). KEA accepted both.",
        },
        {
          title: "Distance between centres",
          body: "Discs that touch have centres \\(2R\\) apart. So \\(Md^2\\) is \\(4mR^2\\), not \\(mR^2\\).",
        },
        {
          title: "Not a fixed number of the body",
          body: "Mass is fixed, but \\(I\\) changes when the axis changes. That is why three of the four statements in 2023 were wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpro-momentum",
      name: "Torque, angular momentum and energy",
      intuition:
        "A skater pulls the arms in and spins faster. Nobody twists the skater from outside, so \\(I\\omega\\) cannot change. When \\(I\\) gets smaller, \\(\\omega\\) must grow.",
      definition:
        "- \\(\\tau=I\\alpha\\) and \\(\\vec\\tau=\\dfrac{d\\vec L}{dt}\\), \\(L=I\\omega\\).\n" +
        "- No outside torque: \\(I_1\\omega_1=I_2\\omega_2\\).\n" +
        "- Period: \\(T\\propto I\\), so for a sphere of fixed mass \\(T\\propto R^2\\).\n" +
        "- Energy of rotation: \\(\\dfrac12I\\omega^2=\\dfrac{L^2}{2I}\\).\n" +
        "- Belt without slipping: \\(\\alpha_1r_1=\\alpha_2r_2\\).",
      visualizationSlug: "torque-moment",
      formula: {
        label: "No outside torque",
        latex: "I_1\\omega_1=I_2\\omega_2",
      },
      authoredExample: {
        prompt: "A student with \\(I=6\\ kg\\,m^2\\) turns at 2 rad/s and pulls the arms in until \\(I=4\\ kg\\,m^2\\). Find the new \\(\\omega\\) and the change in kinetic energy.",
        steps: [
          "\\(\\omega=\\dfrac{12}4=3\\) rad/s.",
          "Before 12 J, after 18 J.",
        ],
        answer: "3 rad/s, 6 J more",
      },
      selfCheckExample: {
        prompt: "A torque of 12 N m acts on a wheel with \\(I=3\\ kg\\,m^2\\) from rest. Find \\(\\omega\\) after 5 s.",
        steps: [
          "\\(\\alpha=4\\ rad\\,s^{-2}\\).",
        ],
        answer: "20 rad/s",
      },
      practiceSet: [
        { prompt: "No outside torque: what stays constant?", answer: "Angular momentum" },
        { prompt: "R of a star becomes R/3: its period?", answer: "\\(\\dfrac19\\)" },
        { prompt: "I = 2 kg m², ω = 5 rad/s: L?", answer: "\\(10\\ kg\\,m^2\\,s^{-1}\\)" },
        { prompt: "Force through the axis: torque?", answer: "Zero" },
      ],
      pyqExampleId: "58279968-bce3-427c-98b6-9df2a78a1d1e",
      traps: [
        {
          title: "A quarter, not a half",
          body: "\\(I\\) goes with \\(R^2\\). Half the radius gives a quarter of the period, 6 h. Taking a simple half gives 12 h.",
        },
        {
          title: "The pulley turns too",
          body: "A pulley of 2 kg takes a part of the energy. With \\(I=\\dfrac12MR^2\\) the speed is 4 m/s. Without the pulley it is \\(4\\sqrt2\\) m/s. KEA accepted both in 2024.",
        },
        {
          title: "The belt does not carry the torque over unchanged",
          body: "The two wheels share the acceleration of the rim, not \\(\\alpha\\) and not \\(\\tau\\). \\(\\alpha_2=\\dfrac{2.5\\times0.2}{0.3}=\\dfrac53\\), and then \\(\\tau_2=20\\times\\dfrac53\\).",
        },
      ],
    },
  ],
};
