import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EP_CONDUCTORS_NOTE: SubtopicNote = {
  subtopicName: "Electrostatics of Conductors and Dielectrics",
  title: "Electrostatics of Conductors and Dielectrics",
  oneLineDefinition:
    "Inside a conductor in electrostatics the field is zero, so the whole conductor is at one potential and a charge-free cavity in it is shielded; a dielectric only polarises, its dipole moment per unit volume being the polarisation P.",
  whyItMatters:
    "5 questions, two from 2024 and three from 2025. Four are one-mark parts: true or false on the field inside a conductor (2025) and inside a cavity (2024), both true, and MCQs on the name for dipole moment per unit volume (2024, polarisation) and the dielectric constant of air (2025, one). The written one asks why every point inside a hollow conductor is at the same potential (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppep-conductor",
      name: "Conductors: zero field inside, one potential throughout",
      intuition:
        "A metal is full of electrons free to move. Any field inside pushes them about until their new positions cancel that field. Once the charges stop moving, nothing inside the metal can push a charge, so the field there is zero and the potential cannot change from point to point.",
      definition:
        "The results for a conductor in electrostatics:\n" +
        "- **Inside a conductor, the electrostatic field is zero**, whether the conductor is charged or placed in an outside field.\n" +
        "- **Just outside the surface**, the field is normal to the surface: \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\), where σ is the surface charge density.\n" +
        "- **No excess charge inside:** any extra charge resides on the outer surface.\n" +
        "- **One potential:** since E = 0 inside and has no part along the surface, no work is done moving a charge inside or on the surface. The potential is constant throughout the volume and equal to its value on the surface.\n" +
        "- **Electrostatic shielding:** in a cavity with no charge inside it, the field is zero, whatever the charge and field outside. Sensitive instruments are kept inside metal boxes for this reason. Shielding does not work the other way round: a charge placed in the cavity does make a field outside.",
      formula: {
        label: "Conductor in electrostatics",
        latex: "E_{\\text{inside}} = 0, \\qquad V_{\\text{inside}} = V_{\\text{surface}}, \\qquad E_{\\text{just outside}} = \\frac{\\sigma}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A hollow metal sphere of radius 0.1 m carries a charge of \\(4 \\times 10^{-9}\\) C. Find the electric field and the potential at its centre.",
        steps: [
          "Given: \\(Q = 4 \\times 10^{-9}\\) C, \\(R = 0.1\\) m.",
          "The field inside a conductor (and its hollow) is zero, so at the centre E = 0.",
          "The potential inside equals the potential of the surface: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{R} = 9 \\times 10^9 \\times \\dfrac{4 \\times 10^{-9}}{0.1} = 360\\) V.",
        ],
        answer: "E = 0; V = 360 V",
      },
      selfCheckExample: {
        prompt: "The surface charge density on a charged metal body is \\(4.425 \\times 10^{-7}\\) C m⁻². Find the field just outside it. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: ["\\(E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{4.425 \\times 10^{-7}}{8.85 \\times 10^{-12}} = 5 \\times 10^4\\) N/C, normal to the surface."],
        answer: "5 × 10⁴ N/C",
      },
      practiceSet: [
        { prompt: "True or false: the extra charge given to a conductor spreads through its whole volume.", answer: "False. It resides on the outer surface." },
        { prompt: "Why are sensitive instruments kept inside a closed metal box?", answer: "The field inside a charge-free cavity of a conductor is zero, so outside fields cannot reach them (electrostatic shielding)." },
      ],
      pyqExampleId: "b96321f1-0aaf-4370-be9c-0516e01c3e6a",
      traps: [
        {
          title: "Zero field read as zero potential",
          body: "Inside a charged conductor E = 0 but V is NOT zero: it is constant and equal to the surface potential. Write \\(E = -\\dfrac{dV}{dr} = 0\\), so V does not change.",
        },
        {
          title: "Shielding with a charge in the cavity",
          body: "The field in a cavity is zero only when the cavity holds no charge. A charge placed inside the cavity makes a field there, and its effect also reaches outside.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppep-polarisation",
      name: "Dielectrics, polarisation and dielectric constant",
      intuition:
        "A dielectric has no free electrons, so in a field its charges can only shift a little or its molecules turn a little. Each molecule becomes a tiny dipole. Together they put a thin layer of charge on the faces, which weakens the field inside but cannot cancel it.",
      definition:
        "- In an outside field, both polar and non-polar dielectrics develop a net dipole moment.\n" +
        "- **Polarisation P:** the dipole moment per unit volume. For linear isotropic dielectrics \\(P = \\chi_e E\\), where \\(\\chi_e\\) is the electric susceptibility.\n" +
        "- **Dielectric constant:** \\(K = \\dfrac{\\varepsilon}{\\varepsilon_0} = \\dfrac{C}{C_0}\\), the factor by which a capacitor's capacitance rises when the dielectric fills the gap. It has no unit and K > 1 for a dielectric.\n" +
        "- **Permittivity of the medium:** \\(\\varepsilon = \\varepsilon_0 K\\). For vacuum K = 1.\n" +
        "- **Dielectric strength:** the largest field a dielectric can withstand without breaking down; for air about \\(3 \\times 10^6\\) V m⁻¹.",
      table: {
        columns: ["Quantity", "Meaning", "Unit"],
        rows: [
          { cells: ["Polarisation P", "Dipole moment per unit volume of the dielectric", "C m⁻²"], noteAmber: "Board 2024 asked the name of the dipole moment per unit volume: polarisation." },
          { cells: ["Dielectric constant K", "ε/ε₀, the factor by which capacitance rises", "None (a ratio)"] },
          { cells: ["K of vacuum", "The reference value", "1"] },
          { cells: ["K of air", "Air is so thin that it acts almost like vacuum", "Taken as 1"], noteAmber: "Board 2025 asked the dielectric constant of air: one." },
          { cells: ["Dielectric strength of air", "Largest field before air breaks down", "About 3 × 10⁶ V m⁻¹"] },
        ],
      },
      practiceSet: [
        { prompt: "A capacitor of 5 pF becomes 20 pF when a slab fills the gap between its plates. What is the dielectric constant of the slab?", answer: "K = 20/5 = 4" },
        { prompt: "What is the SI unit of polarisation?", answer: "C m⁻² (dipole moment C m divided by volume m³)" },
        { prompt: "Is the dielectric constant of a dielectric greater or less than 1?", answer: "Greater than 1" },
      ],
      pyqExampleId: "9b8a1d45-fec9-4fce-8c09-3e8842fd7b8f",
      traps: [
        {
          title: "Polarisation mixed up with field or capacitance",
          body: "Dipole moment PER UNIT VOLUME is polarisation. The MCQ also offers electric field, potential and capacitance: none of them is a dipole moment.",
        },
        {
          title: "K of air written as zero",
          body: "Vacuum has K = 1 and air is almost the same, so air's dielectric constant is one, never zero. K is a ratio and carries no unit.",
        },
      ],
    },
  ],
};
