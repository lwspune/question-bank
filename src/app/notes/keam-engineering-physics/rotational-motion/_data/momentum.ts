import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RM_MOMENTUM_NOTE: SubtopicNote = {
  subtopicName: "Angular Momentum",
  title: "Angular Momentum",
  oneLineDefinition:
    "When angular momentum stays constant, and how a torque changes it.",
  whyItMatters:
    "9 questions: 1 from KEAM Pharmacy and 8 from KEAM Engineering (5 from 2025). Ask first whether there is an outside torque.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keprm-conserve",
      name: "Conservation of angular momentum",
      intuition:
        "Without an outside torque, \\(I\\omega\\) stays the same. If the body pulls its mass closer to the axis, it must turn faster.",
      definition:
        "- \\(I_1\\omega_1=I_2\\omega_2\\) for one body that changes its shape.\n" +
        "- A diver, a dancer and an acrobat reduce \\(I\\) by folding arms and legs, so \\(\\omega\\) rises.\n" +
        "- Two discs joined on one axis: the total \\(I\\omega\\) before is the total after.\n" +
        "- The kinetic energy is not constant in these cases.",
      formula: {
        label: "No outside torque",
        latex: "I_1\\omega_1=I_2\\omega_2",
      },
      authoredExample: {
        prompt: "A disc with \\(I=3\\) at 8 rad/s is placed on a disc at rest with \\(I=1\\), on the same axis (SI units). Find the common angular speed.",
        steps: [
          "\\(3\\times8=(3+1)\\omega\\).",
        ],
        answer: "6 rad/s",
      },
      selfCheckExample: {
        prompt: "A dancer reduces her moment of inertia to \\(\\dfrac23\\) of its value. How does her angular speed change?",
        steps: [
          "\\(\\omega\\propto\\dfrac1I\\).",
        ],
        answer: "It becomes 1.5 times.",
      },
      practiceSet: [
        { prompt: "I halved without a torque: angular speed?", answer: "doubled" },
        { prompt: "In that case the kinetic energy?", answer: "doubled", method: "Energy comes from the work of the muscles." },
        { prompt: "Arms stretched out: angular speed?", answer: "falls" },
        { prompt: "If the earth shrank, the day would be?", answer: "shorter" },
      ],
      pyqExampleId: "6c9fda41-d422-4a54-966e-09996aa30cc0",
      traps: [
        {
          title: "Arms out or in",
          body: "Pulling in makes the turns faster. Stretching out makes them slower, and options mix the two for arms and legs.",
        },
        {
          title: "Energy is not the principle",
          body: "Rotational energy changes when the arms are pulled in. The conserved quantity is angular momentum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keprm-rate",
      name: "Torque changes angular momentum",
      intuition:
        "This is the second law for rotation. If the torque about a point is zero, the angular momentum about that point is constant.",
      definition:
        "- \\(\\vec\\tau=\\dfrac{d\\vec L}{dt}\\), so \\(\\Delta L=\\tau\\,\\Delta t\\).\n" +
        "- Particle: \\(L=mvr\\sin\\theta\\). Rigid body: \\(L=I\\omega\\).\n" +
        "- In uniform circular motion the force passes through the centre, so \\(L\\) about the centre is constant.\n" +
        "- Constant \\(L\\) means zero torque. It does not mean zero force.",
      formula: {
        label: "Angular impulse",
        latex: "\\Delta L=\\tau\\,\\Delta t",
      },
      authoredExample: {
        prompt: "A thin rod of 3 kg and length 2 m turns about its middle at 5 rad/s. Find its angular momentum.",
        steps: [
          "\\(I=\\dfrac{3\\times4}{12}=1\\).",
          "\\(L=1\\times5\\).",
        ],
        answer: "\\(5\\text{ kg m}^2\\text{s}^{-1}\\)",
      },
      selfCheckExample: {
        prompt: "A torque of 2.5 N m acts for 6 s. Find the change of angular momentum.",
        steps: [
          "\\(2.5\\times6\\).",
        ],
        answer: "\\(15\\text{ kg m}^2\\text{s}^{-1}\\)",
      },
      practiceSet: [
        { prompt: "0.5 kg at 4 m/s in a circle of 2 m: L?", answer: "\\(4\\text{ kg m}^2\\text{s}^{-1}\\)" },
        { prompt: "L grows by 12 in 3 s: torque?", answer: "4 N m" },
        { prompt: "Torque on a planet about the sun?", answer: "zero" },
        { prompt: "Unit of L in terms of joule?", answer: "J s" },
      ],
      pyqExampleId: "c6a15672-c954-4da5-b1ec-ac84f7aee159",
      traps: [
        {
          title: "Zero torque, not zero force",
          body: "A particle on a circle has a force towards the centre, but this force has no torque about the centre.",
        },
        {
          title: "Middle or end of the rod",
          body: "About an end \\(I=\\dfrac{ml^2}{3}\\), about the middle \\(\\dfrac{ml^2}{12}\\). The axis decides the number in front.",
        },
      ],
    },
  ],
};
