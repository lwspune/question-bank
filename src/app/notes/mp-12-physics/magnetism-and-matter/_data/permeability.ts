import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MM_PERMEABILITY_NOTE: SubtopicNote = {
  subtopicName: "Magnetisation and Magnetic Intensity",
  title: "Magnetisation and Magnetic Intensity",
  oneLineDefinition:
    "Magnetisation M is a material's magnetic moment per unit volume, magnetic intensity H is the part of the field set by outside currents, B = μ₀(H + M), and susceptibility χ = M/H and permeability μ = μ₀(1 + χ) tell how strongly a material responds.",
  whyItMatters:
    "1 question, from the 2026 MP Board paper: the dimensional formula of magnetic permeability, a one-mark part. Learn the unit and dimensions of each of M, H, χ, μᵣ and μ, since a one-mark part can ask any of them, and how B, H and M are linked inside a solenoid with a core.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmm-h-and-m",
      name: "M, H, susceptibility and permeability",
      intuition:
        "Fill a long solenoid with a material. The coil's current makes a field of its own, and you can set it by changing the current: that part is H. The atoms of the material line up and add a field, or take some away: that part is M. The material's nature decides how much M you get for a given H.",
      definition:
        "- **Magnetisation:** \\(M = \\dfrac{m_{net}}{V}\\), the net magnetic moment per unit volume. Unit A m⁻¹.\n" +
        "- Field inside an empty long solenoid: \\(B_0 = \\mu_0 nI\\); a core adds \\(B_m = \\mu_0 M\\).\n" +
        "- **Magnetic intensity:** \\(H = \\dfrac{B}{\\mu_0} - M\\), same unit as M, A m⁻¹. For a solenoid \\(H = nI\\), whatever the core.\n" +
        "- **Total field:** \\(B = \\mu_0(H + M)\\).\n" +
        "- **Susceptibility:** \\(M = \\chi H\\); χ is a pure number.\n" +
        "- **Permeability:** \\(B = \\mu_0(1 + \\chi)H = \\mu_0\\mu_r H = \\mu H\\), with \\(\\mu_r = 1 + \\chi\\) (a pure number) and \\(\\mu = \\mu_0\\mu_r\\).\n" +
        "- μ has the same unit and dimensions as \\(\\mu_0\\): unit T m A⁻¹ = N A⁻², dimensions \\([\\text{MLT}^{-2}\\text{A}^{-2}]\\); \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹.\n" +
        "- Only one of χ, μᵣ and μ is independent: given one, you can find the other two.",
      formula: {
        label: "B, H and M",
        latex: "B = \\mu_0(H + M), \\qquad M = \\chi H, \\qquad \\mu = \\mu_0\\mu_r = \\mu_0(1 + \\chi)",
      },
      authoredExample: {
        prompt:
          "A solenoid has 500 turns per metre and carries 3 A. Its core has relative permeability 600. Find H, B and M inside the core.",
        steps: [
          "Given: \\(n = 500\\) m⁻¹, \\(I = 3\\) A, \\(\\mu_r = 600\\).",
          "\\(H = nI = 500 \\times 3 = 1500\\) A m⁻¹.",
          "\\(B = \\mu_r\\mu_0 H = 600 \\times 4\\pi \\times 10^{-7} \\times 1500 = 1.13\\) T.",
          "\\(\\chi = \\mu_r - 1 = 599\\), so \\(M = \\chi H = 599 \\times 1500 = 8.99 \\times 10^{5}\\) A m⁻¹.",
        ],
        answer: "H = 1500 A m⁻¹; B = 1.13 T; M = 8.99 × 10⁵ A m⁻¹",
      },
      selfCheckExample: {
        prompt: "A material has susceptibility 3 × 10⁻⁵. Find its relative permeability and say whether it is diamagnetic or paramagnetic.",
        steps: ["\\(\\mu_r = 1 + \\chi = 1 + 0.00003 = 1.00003\\).", "χ is small and positive, so the material is paramagnetic."],
        answer: "μᵣ = 1.00003; paramagnetic",
      },
      practiceSet: [
        { prompt: "What is the SI unit of magnetisation?", answer: "A m⁻¹" },
        { prompt: "Which of susceptibility, relative permeability and permeability has a unit?", answer: "Only permeability μ, in T m A⁻¹ (N A⁻²). The other two are pure numbers." },
        { prompt: "Write the dimensional formula of the magnetic field B.", answer: "\\([\\text{MT}^{-2}\\text{A}^{-1}]\\)" },
      ],
      pyqExampleId: "cbb6cfd0-da8c-4a4d-a637-58ed94dca1a4",
      traps: [
        {
          title: "The dimensions of B written for μ",
          body: "B (the tesla) has \\([\\text{MT}^{-2}\\text{A}^{-1}]\\). Permeability has one more length and one more \\(\\text{A}^{-1}\\): \\([\\text{MLT}^{-2}\\text{A}^{-2}]\\).",
        },
        {
          title: "Giving χ or μᵣ a unit",
          body: "Susceptibility and relative permeability are ratios, so they have no unit and no dimensions. Only μ and μ₀ carry T m A⁻¹.",
        },
        {
          title: "H changed by the core",
          body: "In a solenoid H = nI depends only on the turns and the current. The core changes M and B, not H.",
        },
      ],
    },
  ],
};
