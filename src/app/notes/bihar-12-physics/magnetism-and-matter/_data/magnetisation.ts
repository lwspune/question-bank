import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MM_MAGNETISATION_NOTE: SubtopicNote = {
  subtopicName: "Magnetisation and Magnetic Intensity",
  title: "Magnetisation and Magnetic Intensity",
  oneLineDefinition:
    "Magnetic intensity H = B₀/μ₀ measures the applied field, magnetisation M is the magnetic moment per unit volume it produces in a material, and susceptibility χ = M/H and relative permeability μᵣ = μ/μ₀ = 1 + χ say how strongly the material responds.",
  whyItMatters:
    "4 questions, all MCQs: two from 2022 and one each from 2025 and 2026. Bihar asked H in terms of B₀ (2022), the relative permeability μ/μ₀ (2022 and 2026, nearly the same question), and the dimensional formula of permeability (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmm-intensity",
      name: "H, M, susceptibility and permeability",
      intuition:
        "Put a material inside a solenoid. The coil's own field, the one you control, is described by H. The material adds a field of its own by lining up its atomic magnets, described by M. The total B is the sum, and the ratios tell you what kind of material it is.",
      definition:
        "- **Magnetic intensity:** \\(H = \\dfrac{B_0}{\\mu_0}\\), B₀ being the applied field in vacuum. Unit A m⁻¹.\n" +
        "- **Magnetisation:** M = net magnetic moment per unit volume. Unit A m⁻¹.\n" +
        "- **Total field:** \\(B = \\mu_0(H + M)\\).\n" +
        "- **Susceptibility:** \\(\\chi = \\dfrac{M}{H}\\), no unit.\n" +
        "- **Permeability:** \\(B = \\mu H\\), with \\(\\mu = \\mu_0(1 + \\chi)\\). **Relative permeability** \\(\\mu_r = \\dfrac{\\mu}{\\mu_0} = 1 + \\chi\\), no unit.\n" +
        "- **μ₀** \\(= 4\\pi \\times 10^{-7}\\) T m A⁻¹ = N A⁻². **Dimensions:** \\([\\text{MLT}^{-2}\\text{A}^{-2}]\\), from \\(\\dfrac{F}{l} = \\dfrac{\\mu_0 I_1I_2}{2\\pi d}\\).",
      formula: {
        label: "Magnetic intensity and permeability",
        latex: "H = \\frac{B_0}{\\mu_0}, \\qquad \\chi = \\frac{M}{H}, \\qquad \\mu_r = \\frac{\\mu}{\\mu_0} = 1 + \\chi",
      },
      authoredExample: {
        prompt: "A solenoid gives H = 2000 A/m inside it. An iron rod placed in it gets magnetisation \\(8 \\times 10^5\\) A/m. Find χ and μᵣ for the iron.",
        steps: [
          "\\(\\chi = \\dfrac{M}{H} = \\dfrac{8 \\times 10^5}{2000} = 400\\).",
          "\\(\\mu_r = 1 + \\chi = 401\\).",
        ],
        answer: "χ = 400; μᵣ = 401",
      },
      selfCheckExample: {
        prompt: "A material has susceptibility \\(-2 \\times 10^{-5}\\). Find its relative permeability. What kind of material is it?",
        steps: ["\\(\\mu_r = 1 + \\chi = 0.99998\\), slightly less than 1, so it is diamagnetic."],
        answer: "0.99998; diamagnetic",
      },
      practiceSet: [
        { prompt: "Does relative permeability have a unit?", answer: "No. It is a ratio." },
        { prompt: "Write the SI unit of magnetic intensity H.", answer: "A m⁻¹" },
        { prompt: "Write the relation between μᵣ and χ.", answer: "μᵣ = 1 + χ" },
      ],
      pyqExampleId: "df4bcd9e-3aa1-491d-9966-94b631714cd9",
      traps: [
        {
          title: "μ₀/μ for relative permeability",
          body: "μᵣ = μ/μ₀: the material over free space. The inverted ratio is the trap in both the 2022 and 2026 MCQs.",
        },
        {
          title: "Charge in place of current in the dimensions",
          body: "μ₀ has [MLT⁻²A⁻²]: force times length over length times current squared. A T² or a positive power of A means a slip.",
        },
      ],
    },
  ],
};
