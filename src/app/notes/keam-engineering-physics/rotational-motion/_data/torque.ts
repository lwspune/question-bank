import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RM_TORQUE_NOTE: SubtopicNote = {
  subtopicName: "Torque, Rotational Energy and Rolling",
  title: "Torque, Rotational Energy and Rolling",
  oneLineDefinition:
    "Angular equations of motion, torque, energy and power in rotation, and bodies on a slope.",
  whyItMatters:
    "16 questions: 3 from KEAM Pharmacy and 13 from KEAM Engineering (7 from 2025). Replace each linear quantity by its angular partner.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keprm-torque",
      name: "Angular motion and torque",
      intuition:
        "Torque is to rotation what force is to straight motion. The equations of motion keep the same form with angles.",
      definition:
        "- \\(\\omega=\\omega_0+\\alpha t\\) and \\(\\theta=\\omega_0t+\\dfrac12\\alpha t^2\\).\n" +
        "- One revolution is \\(2\\pi\\) rad. \\(n\\) revolutions per second give \\(\\omega=2\\pi n\\).\n" +
        "- \\(\\tau=I\\alpha=\\dfrac{I(\\omega-\\omega_0)}{t}\\).\n" +
        "- \\(\\vec\\tau=\\vec r\\times\\vec F\\) is at right angles to both \\(\\vec r\\) and \\(\\vec F\\).\n" +
        "- In rotation about a fixed axis every particle moves on its own circle with the same \\(\\omega\\).\n" +
        "- A couple (two equal and opposite forces, not in one line) produces rotation only.",
      visualizationSlug: "torque-moment",
      formula: {
        label: "Torque and angular acceleration",
        latex: "\\tau=I\\alpha",
      },
      authoredExample: {
        prompt: "A wheel with \\(I=0.02\\text{ kg m}^2\\) turns at 10 revolutions per second. Find the torque that stops it in 4 s.",
        steps: [
          "\\(\\omega_0=20\\pi\\), so \\(\\alpha=5\\pi\\).",
          "\\(\\tau=0.02\\times5\\pi\\).",
        ],
        answer: "\\(0.1\\pi\\) N m",
      },
      selfCheckExample: {
        prompt: "A wheel starts at 3 rad/s with \\(\\alpha=4\\text{ rad s}^{-2}\\). Find the angle turned in 2 s.",
        steps: [
          "\\(3(2)+\\dfrac12(4)(4)\\).",
        ],
        answer: "14 rad",
      },
      practiceSet: [
        { prompt: "\\(60\\pi\\) rad: how many revolutions?", answer: "30" },
        { prompt: "90 revolutions per minute in rad/s?", answer: "\\(3\\pi\\)" },
        { prompt: "Torque of 10 N at 0.3 m, at right angles?", answer: "3 N m" },
        { prompt: "Force along the line through the pivot: torque?", answer: "zero" },
      ],
      pyqExampleId: "7ac4e454-6079-4a3d-a61f-711c6efb2668",
      traps: [
        {
          title: "Revolutions are not radians",
          body: "Multiply by \\(2\\pi\\). For values per minute divide by 60 as well.",
        },
        {
          title: "Diameter given",
          body: "If the diameter is 0.5 m, use \\(R=0.25\\) m. With the diameter the moment of inertia is 4 times too large.",
        },
        {
          title: "Angle between r and torque",
          body: "It is always \\(90^\\circ\\), whatever the angle between \\(\\vec r\\) and \\(\\vec F\\) is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keprm-energy",
      name: "Rotational energy, power and partner quantities",
      intuition:
        "Replace \\(m\\), \\(v\\), \\(F\\) and \\(p\\) by \\(I\\), \\(\\omega\\), \\(\\tau\\) and \\(L\\). The formulas for energy and power then need no new learning.",
      definition:
        "- \\(K=\\dfrac12I\\omega^2=\\dfrac{L^2}{2I}\\), so \\(L=\\sqrt{2IK}\\).\n" +
        "- \\(L=I\\omega\\) and \\(P=\\tau\\omega\\).\n" +
        "- Work \\(\\displaystyle =\\int\\tau\\,d\\theta\\), and \\(\\tau\\theta\\) for a constant torque.\n" +
        "- Partners: mass and \\(I\\), force and \\(\\tau\\), displacement and \\(\\theta\\), momentum and \\(L\\).",
      formula: {
        label: "Energy of rotation",
        latex: "K=\\dfrac12I\\omega^2=\\dfrac{L^2}{2I}",
      },
      authoredExample: {
        prompt: "A body has \\(I=2\\text{ kg m}^2\\) and rotational energy 36 J. Find its angular speed and angular momentum.",
        steps: [
          "\\(36=\\omega^2\\), so \\(\\omega=6\\).",
          "\\(L=2\\times6\\).",
        ],
        answer: "6 rad/s and \\(12\\text{ kg m}^2\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "A motor of 6 kW turns a shaft at 120 rad/s. Find its torque.",
        steps: [
          "\\(\\tau=\\dfrac{6000}{120}\\).",
        ],
        answer: "50 N m",
      },
      practiceSet: [
        { prompt: "\\(\\tau=40\\) N m, \\(\\omega=50\\) rad/s: power?", answer: "2 kW" },
        { prompt: "Same L, I doubled: K?", answer: "halved" },
        { prompt: "Same I, angular speed doubled: K?", answer: "4 times" },
        { prompt: "Partner of linear acceleration?", answer: "angular acceleration" },
      ],
      pyqExampleId: "d0d7faef-c0a9-4a02-ac7b-1cc004e65bb7",
      traps: [
        {
          title: "Missing half",
          body: "\\(I\\omega^2\\) is twice the kinetic energy. It is printed as a statement to be rejected.",
        },
        {
          title: "Vibration is not a partner",
          body: "Translational energy goes with rotational energy. Vibrational energy is a different kind of motion.",
        },
        {
          title: "Kilowatt",
          body: "Write 15 kW as 15000 W before dividing by the torque.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keprm-rolling",
      name: "Sliding and rolling on a slope",
      intuition:
        "Friction makes a body turn. Without friction it only slides, and then its shape has no effect.",
      definition:
        "- Smooth slope: every body slides with \\(a=g\\sin\\theta\\).\n" +
        "- Rough slope, rolling: \\(a=\\dfrac{g\\sin\\theta}{1+\\dfrac{k^2}{R^2}}\\).\n" +
        "- Rolling order, first to last: solid sphere, disc or solid cylinder, hollow sphere, ring.\n" +
        "- Rolling is translation of the centre together with rotation about it.\n" +
        "- Kinetic energy of rolling: \\(\\dfrac12mv^2\\left(1+\\dfrac{k^2}{R^2}\\right)\\). For a ring this is \\(mv^2\\).",
      visualizationSlug: "cet-rolling-energy-split",
      formula: {
        label: "Rolling without slipping",
        latex: "a=\\dfrac{g\\sin\\theta}{1+\\dfrac{k^2}{R^2}}",
      },
      authoredExample: {
        prompt: "Find the acceleration of a ring that rolls down a rough slope of \\(30^\\circ\\) (\\(g=10\\)).",
        steps: [
          "\\(\\dfrac{k^2}{R^2}=1\\).",
          "\\(a=\\dfrac{10\\times\\dfrac12}{2}\\).",
        ],
        answer: "\\(2.5\\text{ m s}^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "What part of the kinetic energy of a rolling disc is rotational?",
        steps: [
          "Rotational to translational is \\(\\dfrac{k^2}{R^2}=\\dfrac12\\), so the part is \\(\\dfrac{1}{3}\\).",
        ],
        answer: "\\(\\dfrac13\\)",
      },
      practiceSet: [
        { prompt: "Fastest down a rough slope: ring, disc or solid sphere?", answer: "solid sphere" },
        { prompt: "Speed of the lowest point of a rolling wheel?", answer: "zero" },
        { prompt: "Speed of its highest point?", answer: "\\(2v\\)" },
        { prompt: "Total kinetic energy of a rolling ring?", answer: "\\(mv^2\\)" },
      ],
      pyqExampleId: "351cb66d-15fa-4a10-8c69-80d94c8d2474",
      traps: [
        {
          title: "Smooth or rough",
          body: "The well-known order of sphere, disc and ring is only for rolling. On a frictionless slope they all arrive together.",
        },
        {
          title: "Mass and radius",
          body: "Neither the mass nor the radius changes the acceleration. Only the shape does, and only in rolling.",
        },
      ],
    },
  ],
};
