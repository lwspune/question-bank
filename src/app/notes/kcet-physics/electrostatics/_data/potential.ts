import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_ES_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Dipoles and Electric Potential",
  title: "Dipoles and Electric Potential",
  oneLineDefinition:
    "The field, torque and energy of a dipole, and the work needed to carry a charge.",
  whyItMatters:
    "10 questions, 3 from 2022 and 2 from 2026. Keep the signs of charge and potential.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpes-dipole",
      name: "Electric dipole",
      intuition:
        "A dipole is a plus and a minus charge a small step apart. In a uniform field one is pulled forward and the other back. The pulls cancel, but they twist the dipole until it lies along the field.",
      definition:
        "- \\(p=q\\times2a\\), from \\(-q\\) to \\(+q\\).\n" +
        "- Far away: \\(E\\propto\\dfrac1{r^3}\\), \\(V\\propto\\dfrac1{r^2}\\).\n" +
        "- On the axis \\(E=\\dfrac{2kp}{r^3}\\). On the equatorial line \\(E=\\dfrac{kp}{r^3}\\), opposite to \\(\\vec p\\), and \\(V=0\\).\n" +
        "- Uniform field: net force 0, \\(\\vec\\tau=\\vec p\\times\\vec E\\), \\(\\tau=pE\\sin\\theta\\).\n" +
        "- \\(U=-pE\\cos\\theta\\).",
      visualizationSlug: "cet-dipole-torque",
      formula: {
        label: "Energy in a field",
        latex: "U=-pE\\cos\\theta",
      },
      authoredExample: {
        prompt: "A dipole with \\(p=2\\times10^{-8}\\) C m lies along a field of \\(10^5\\) N/C. Find the work needed to turn it by \\(90^\\circ\\) and by \\(180^\\circ\\).",
        steps: [
          "\\(pE=2\\times10^{-3}\\) J.",
          "\\(W=pE(1-\\cos\\theta)\\).",
        ],
        answer: "\\(2\\times10^{-3}\\) J and \\(4\\times10^{-3}\\) J",
      },
      selfCheckExample: {
        prompt: "At which angle is the torque half of its greatest value?",
        steps: [
          "\\(\\sin\\theta=\\dfrac12\\).",
        ],
        answer: "30° or 150°",
      },
      practiceSet: [
        { prompt: "Potential on the equatorial line?", answer: "Zero" },
        { prompt: "Axis field compared with equatorial field, same r?", answer: "2 : 1" },
        { prompt: "Stable position?", answer: "θ = 0°" },
        { prompt: "Distance doubled: field of a dipole?", answer: "1/8" },
      ],
      pyqExampleId: "b80a6977-f564-4517-933f-d2d2608874ec",
      traps: [
        {
          title: "Cosine beyond 90 degrees",
          body: "\\(\\cos120^\\circ=-\\dfrac12\\), so \\(U=+\\dfrac12pE\\). \\(\\cos180^\\circ=-1\\) gives \\(+pE\\), the highest energy.",
        },
        {
          title: "One power more",
          body: "A single charge has \\(\\dfrac1{r^2}\\) and \\(\\dfrac1r\\). A dipole has \\(\\dfrac1{r^3}\\) and \\(\\dfrac1{r^2}\\). Do not mix the two pairs.",
        },
        {
          title: "Sine of 30 is one half",
          body: "\\(pE=2\\times10^{-4}\\) in the 2022 question, and the torque is half of it. The option with \\(\\sqrt3\\) comes from the cosine.",
        },
        {
          title: "Force on a negative charge",
          body: "On the equatorial line the field is against \\(\\vec p\\). The force on \\(-q\\) is turned round once more, so it is along \\(+\\hat i\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-work",
      name: "Potential and work",
      intuition:
        "Potential is like height. To carry a charge from one height to another costs the same on any path. If you walk round the hill at the same height, you do no work.",
      definition:
        "- Point charges: \\(V=\\sum\\dfrac{kq}r\\), with signs and without directions.\n" +
        "- \\(W_{A\\to B}=q(V_B-V_A)\\), done by the outside agent.\n" +
        "- Uniform field: \\(V\\) falls by \\(Ex\\) along the field.\n" +
        "- Equipotential surface: work 0, and \\(\\vec E\\) at right angles to it.\n" +
        "- \\(U=qV\\).",
      formula: {
        label: "Work from A to B",
        latex: "W=q\\,(V_B-V_A)",
      },
      authoredExample: {
        prompt: "Find the work needed to carry \\(-2\\) C from a point at 4 V to a point at \\(-6\\) V.",
        steps: [
          "\\(-2\\times(-6-4)\\).",
        ],
        answer: "+20 J",
      },
      selfCheckExample: {
        prompt: "Charges of \\(+3\\ \\mu C\\) and \\(-1\\ \\mu C\\) are 2 m apart. Find the potential in the middle.",
        steps: [
          "\\(9\\times10^9\\times\\dfrac{2\\times10^{-6}}1\\).",
        ],
        answer: "\\(1.8\\times10^4\\) V",
      },
      practiceSet: [
        { prompt: "Work once round a closed path?", answer: "Zero" },
        { prompt: "Field 50 V/m, 0.2 m along it: V changes by?", answer: "−10 V" },
        { prompt: "1 eV in joules?", answer: "\\(1.6\\times10^{-19}\\)" },
        { prompt: "Shape of equipotentials of a point charge?", answer: "Spheres" },
      ],
      pyqExampleId: "b316d8b8-11fe-498d-9e38-27ff2c821245",
      traps: [
        {
          title: "Final minus initial",
          body: "From B to A means \\(V_A-V_B=-3-5=-8\\) V. So the work is negative. If you take \\(5-(-3)\\), you lose the sign.",
        },
        {
          title: "Minus twenty volts",
          body: "\\(V-(-20)=V+20=40\\), so \\(V=20\\). If you take the potential difference as the answer, you choose 40.",
        },
        {
          title: "Distance to the middle",
          body: "The charges are 40 cm apart, but each is 20 cm from the middle. Add the charges first: \\(4.6\\ \\mu C\\).",
        },
        {
          title: "Along the field it falls",
          body: "\\(V_B=V_A-Ex\\). The curved path in the figure changes nothing.",
        },
      ],
    },
  ],
};
