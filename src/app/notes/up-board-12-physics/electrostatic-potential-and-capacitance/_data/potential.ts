import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential due to Charges and Dipoles",
  title: "Electrostatic Potential due to Charges and Dipoles",
  oneLineDefinition:
    "Potential is the work done per unit charge in bringing a test charge from infinity; it is kq/r for a point charge, adds as plain numbers, and falls as 1/r² for a dipole.",
  whyItMatters:
    "5 questions, from the 2023, 2024 and 2025 papers. The 2023 paper asked twice for the potential on the axial line of a dipole, once to write it and once to derive it. The other three are about charged spheres: the ratio of surface charge densities on two spheres at the same potential (2023), and the potential at the common centre of two concentric shells sharing a charge Q with equal surface densities (2024, and again in 2025 as a five-marker).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppep-point",
      name: "Potential of a point charge, a sphere and concentric shells",
      intuition:
        "Potential tells you how much work it takes to bring a unit positive charge from far away to a point. Near a positive charge you push against repulsion, so the potential is high. Being a number, not a vector, potentials of several charges simply add.",
      definition:
        "- **Electric potential** at a point: the work done by an external force in bringing a unit positive charge from infinity to that point without acceleration, \\(V = \\dfrac{W}{q_0}\\). Unit volt (J/C). It is a scalar.\n" +
        "- **Point charge:** \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r}\\), with the sign of q.\n" +
        "- **Several charges:** \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\sum \\dfrac{q_i}{r_i}\\), an ordinary sum with signs.\n" +
        "- **Charged sphere or shell of radius R:** outside, as if the charge were at the centre; on and inside the shell, \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R}\\) everywhere (constant).\n" +
        "- **Two spheres at the same potential:** \\(\\dfrac{q_1}{R_1} = \\dfrac{q_2}{R_2}\\), so \\(\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{R_2}{R_1}\\): the smaller sphere has the denser charge.\n" +
        "- **Concentric shells:** the potential at the centre is the sum of \\(\\dfrac{kq}{R}\\) for each shell.",
      formula: {
        label: "Potential of a point charge and of a shell",
        latex: "V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}, \\qquad V_{\\text{centre}} = \\frac{1}{4\\pi\\varepsilon_0}\\left(\\frac{q_1}{R_1} + \\frac{q_2}{R_2}\\right)",
      },
      authoredExample: {
        prompt:
          "Two concentric shells of radii 10 cm and 20 cm carry charges of \\(+2\\ \\text{nC}\\) and \\(+6\\ \\text{nC}\\). Find the potential at their common centre.",
        steps: [
          "Each shell gives \\(\\dfrac{kq}{R}\\) at its centre.",
          "Inner: \\(9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-9}}{0.1} = 180\\) V. Outer: \\(9 \\times 10^9 \\times \\dfrac{6 \\times 10^{-9}}{0.2} = 270\\) V.",
          "Total: \\(V = 180 + 270 = 450\\) V.",
        ],
        answer: "450 V",
      },
      selfCheckExample: {
        prompt: "Two metal spheres of radii 2 cm and 6 cm are at the same potential. Find the ratio of their surface charge densities.",
        steps: ["\\(\\dfrac{\\sigma_1}{\\sigma_2} = \\dfrac{R_2}{R_1} = \\dfrac{6}{2}\\)."],
        answer: "3 : 1 (the smaller sphere is denser)",
      },
      practiceSet: [
        { prompt: "Is electric potential a scalar or a vector?", answer: "A scalar" },
        { prompt: "What is the potential inside a charged hollow sphere?", answer: "Constant, equal to its value on the surface" },
        { prompt: "What is 1 volt?", answer: "1 joule per coulomb" },
      ],
      pyqExampleId: "a0442591-26de-4d7a-89c5-cacb2f6867bd",
      traps: [
        {
          title: "Taking the potential inside a shell as zero",
          body: "The FIELD inside a charged shell is zero; the POTENTIAL is not. It stays at kq/R, the same as on the surface.",
        },
        {
          title: "Diameters used as radii",
          body: "Spheres of diameter 6 cm and 4 cm have radii 3 cm and 2 cm. For a ratio it does not matter, but for a potential it doubles the error.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-dipole",
      name: "Potential due to an electric dipole",
      intuition:
        "Close to the +q end the potential is positive, close to the −q end it is negative, and halfway between, on the equatorial line, the two cancel exactly. Far away the two nearly cancel everywhere, so the dipole's potential falls as 1/r², faster than a single charge's.",
      definition:
        "- **Axial point** at distance r from the centre, on the side of +q: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\left[\\dfrac{q}{r - a} - \\dfrac{q}{r + a}\\right] = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^2 - a^2}\\).\n" +
        "- For a short dipole (\\(r \\gg a\\)): \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p}{r^2}\\).\n" +
        "- **General point** at angle θ to the axis (short dipole): \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\).\n" +
        "- **Equatorial line** (θ = 90°): V = 0, although the field there is not zero.",
      formula: {
        label: "Potential due to a dipole",
        latex: "V_{\\text{axial}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^{2} - a^{2}} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^{2}}, \\qquad V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^{2}}",
      },
      authoredExample: {
        prompt: "A short dipole has moment \\(5 \\times 10^{-9}\\) C m. Find the potential 30 cm from it on its axis and at the same distance on its equatorial line.",
        steps: [
          "Axis: \\(V = 9 \\times 10^9 \\times \\dfrac{5 \\times 10^{-9}}{(0.3)^2} = \\dfrac{45}{0.09} = 500\\) V.",
          "Equatorial line: θ = 90°, cos θ = 0, so V = 0.",
        ],
        answer: "500 V on the axis; 0 on the equatorial line",
      },
      selfCheckExample: {
        prompt: "How does the potential of a short dipole change when the distance is doubled?",
        steps: ["\\(V \\propto \\dfrac{1}{r^2}\\), so it becomes a quarter."],
        answer: "It falls to one quarter",
      },
      practiceSet: [
        { prompt: "What is the potential at any point on the equatorial line of a dipole?", answer: "Zero" },
        { prompt: "How does a dipole's potential vary with distance?", answer: "As 1/r²" },
      ],
      pyqExampleId: "5a40376d-83b0-4d2b-9216-1738ac9614e0",
      traps: [
        {
          title: "Equatorial field taken as zero",
          body: "On the equatorial line the POTENTIAL is zero but the FIELD is p/(4πε₀r³). The two answers are often confused in one-markers.",
        },
        {
          title: "1/r³ for the potential",
          body: "The dipole's FIELD goes as 1/r³; its POTENTIAL goes as 1/r².",
        },
      ],
    },
  ],
};
