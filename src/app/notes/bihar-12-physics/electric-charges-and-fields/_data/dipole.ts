import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_DIPOLE_NOTE: SubtopicNote = {
  subtopicName: "Electric Dipole and Dipole in a Uniform Field",
  title: "Electric Dipole and Dipole in a Uniform Field",
  oneLineDefinition:
    "An electric dipole is a pair of equal and opposite charges a small distance apart, with dipole moment p = q × 2a pointing from −q to +q; in a uniform field it feels no net force but a torque τ = pE sin θ.",
  whyItMatters:
    "6 questions, one each from 2022 and 2024 and two each from 2025 and 2026. Three ask the dipole moment: its SI unit (2022) and its value for given charges and separation (2024, 2025). Three are about a dipole in a field: the angle of largest torque (2026 MCQ), the work done in turning a dipole through 180° (2025) and the derivation of τ = pE sin θ (2026), the one long answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-moment",
      name: "Dipole moment",
      intuition:
        "A dipole is the simplest neutral object that still makes a field: a plus and a minus held close together. How strongly it acts depends on both the size of the charges and how far apart they are, so the dipole moment multiplies the two.",
      definition:
        "- **Electric dipole:** two equal and opposite charges \\(+q\\) and \\(-q\\) separated by a small distance \\(2a\\).\n" +
        "- **Dipole moment:** \\(\\vec{p} = q \\times 2a\\), a vector directed from \\(-q\\) to \\(+q\\) along the axis.\n" +
        "- **SI unit:** coulomb metre (C m).\n" +
        "- The net charge of a dipole is zero, but its field is not: far away it falls as \\(\\dfrac{1}{r^3}\\), faster than a point charge's \\(\\dfrac{1}{r^2}\\).\n" +
        "- Molecules such as water and HCl are permanent dipoles.",
      formula: {
        label: "Electric dipole moment",
        latex: "p = q \\times 2a",
      },
      authoredExample: {
        prompt: "Charges of \\(+4\\ \\mu\\)C and \\(-4\\ \\mu\\)C are 2 mm apart. Find the dipole moment.",
        steps: [
          "\\(p = q \\times 2a = 4 \\times 10^{-6} \\times 2 \\times 10^{-3}\\).",
          "\\(p = 8 \\times 10^{-9}\\) C m, directed from the negative to the positive charge.",
        ],
        answer: "8 × 10⁻⁹ C m",
      },
      selfCheckExample: {
        prompt: "A dipole has moment \\(3 \\times 10^{-8}\\) C m and its charges are 1.5 cm apart. Find the size of each charge.",
        steps: ["\\(q = \\dfrac{p}{2a} = \\dfrac{3 \\times 10^{-8}}{1.5 \\times 10^{-2}} = 2 \\times 10^{-6}\\) C."],
        answer: "2 μC",
      },
      practiceSet: [
        { prompt: "What is the direction of the dipole moment?", answer: "Along the axis, from the negative charge to the positive charge" },
        { prompt: "What is the net charge of an electric dipole?", answer: "Zero" },
        { prompt: "How does the field of a dipole fall with distance far away?", answer: "As 1/r³" },
      ],
      pyqExampleId: "d356cefb-788f-402c-bbb6-609d906d8d5e",
      traps: [
        {
          title: "Centimetres left unconverted",
          body: "Change the separation to metres before multiplying: 4 cm is 0.04 m. Otherwise the dipole moment comes out 100 times too big.",
        },
        {
          title: "Direction from + to −",
          body: "Field lines run from + to −, but the dipole moment points the other way, from −q to +q.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpef-torque",
      name: "Torque and work on a dipole in a uniform field",
      intuition:
        "In a uniform field the push on +q and the pull on −q are equal and opposite, so the dipole does not move off. But the two forces act at different points, so they make a couple that turns the dipole until it lines up with the field.",
      definition:
        "**Derivation of the torque** (board long answer):\n" +
        "- A dipole of charges \\(\\pm q\\), separation \\(2a\\), lies at angle θ to a uniform field E.\n" +
        "- Force on \\(+q\\) is \\(qE\\) along E; force on \\(-q\\) is \\(qE\\) against E. Net force = 0.\n" +
        "- The two forces form a couple. Perpendicular distance between their lines of action = \\(2a\\sin\\theta\\).\n" +
        "- Torque = force × perpendicular distance = \\(qE \\times 2a\\sin\\theta = pE\\sin\\theta\\).\n" +
        "- Vector form: \\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\). It is largest, pE, at θ = 90° and zero at 0° and 180°.\n" +
        "**Work to turn the dipole** from \\(\\theta_1\\) to \\(\\theta_2\\): \\(W = pE(\\cos\\theta_1 - \\cos\\theta_2)\\).\n" +
        "- **Potential energy:** \\(U = -pE\\cos\\theta\\); least (stable) at θ = 0°, greatest (unstable) at θ = 180°.",
      formula: {
        label: "Torque and work on a dipole",
        latex: "\\tau = pE\\sin\\theta, \\qquad W = pE(\\cos\\theta_1 - \\cos\\theta_2)",
      },
      authoredExample: {
        prompt: "A dipole of moment \\(4 \\times 10^{-9}\\) C m makes 30° with a uniform field of \\(5 \\times 10^4\\) N/C. Find the torque on it and the work needed to turn it from 0° to 90°.",
        steps: [
          "\\(\\tau = pE\\sin 30^\\circ = 4 \\times 10^{-9} \\times 5 \\times 10^4 \\times 0.5 = 1 \\times 10^{-4}\\) N m.",
          "\\(W = pE(\\cos 0^\\circ - \\cos 90^\\circ) = 4 \\times 10^{-9} \\times 5 \\times 10^4 \\times (1 - 0) = 2 \\times 10^{-4}\\) J.",
        ],
        answer: "τ = 1 × 10⁻⁴ N m; W = 2 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "A dipole of moment \\(2 \\times 10^{-8}\\) C m feels a largest torque of \\(6 \\times 10^{-4}\\) N m in a uniform field. Find the field.",
        steps: ["Largest torque \\(= pE\\), so \\(E = \\dfrac{6 \\times 10^{-4}}{2 \\times 10^{-8}} = 3 \\times 10^4\\) N/C."],
        answer: "3 × 10⁴ N/C",
      },
      practiceSet: [
        { prompt: "What is the net force on a dipole in a uniform field?", answer: "Zero" },
        { prompt: "In which position is a dipole in stable equilibrium in a uniform field?", answer: "With p along E (θ = 0°)" },
        { prompt: "Write the torque on a dipole in vector form.", answer: "\\(\\vec{\\tau} = \\vec{p} \\times \\vec{E}\\)" },
      ],
      pyqExampleId: "c9148629-7be2-439a-8fe3-56a90685f4ca",
      traps: [
        {
          title: "cos instead of sin in the torque",
          body: "Torque is pE sin θ: largest at 90°, zero when the dipole lies along the field. pE cos θ belongs to the potential energy.",
        },
        {
          title: "Signs in the work formula",
          body: "W = pE(cos θ₁ − cos θ₂). From 0° to 180° that is pE(1 − (−1)) = 2pE. Writing cos θ₂ − cos θ₁ gives a negative answer.",
        },
        {
          title: "No figure in the derivation",
          body: "The torque derivation earns its marks with a labelled figure: the two charges, the forces qE, the angle θ and the arm 2a sin θ. Draw it before writing the steps.",
        },
      ],
    },
  ],
};
