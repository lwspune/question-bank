import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MM_INTENSITY_NOTE: SubtopicNote = {
  subtopicName: "Magnetisation and Magnetic Intensity",
  title: "Magnetisation and Magnetic Intensity",
  oneLineDefinition:
    "Inside a magnetised sample the field is B = μ₀(H + M): H, the magnetic intensity, comes from the outside current, M, the magnetisation, is the moment per unit volume the sample adds, and M = χH with μ = μ₀(1 + χ).",
  whyItMatters:
    "1 question, from the 2026 Rajasthan Board paper: the relation between magnetisation, magnetic intensity and magnetic field, a one-line answer. The same few relations answer any one-mark part here, so learn each quantity with its unit.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmm-b-h-m",
      name: "Linking B, H and M",
      intuition:
        "Slide a rod into a current-carrying coil. The field inside now has two shares. One share comes from the coil's current and you control it with a switch and a rheostat: that is H. The other share comes from the atoms of the rod lining up: that is M. Add the two shares and multiply by μ₀ to get the full field B.",
      definition:
        "- **Magnetisation:** \\(M = \\dfrac{m_{net}}{V}\\), net magnetic moment per unit volume. A vector, unit A m⁻¹, dimensions \\([\\text{L}^{-1}\\text{A}]\\).\n" +
        "- Long solenoid, no core: \\(B_0 = \\mu_0 nI\\). With a core the material adds \\(B_m = \\mu_0 M\\).\n" +
        "- **Magnetic intensity:** \\(H = \\dfrac{B}{\\mu_0} - M\\), unit A m⁻¹. In a solenoid \\(H = nI\\), whatever the core is.\n" +
        "- **The relation:** \\(\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})\\).\n" +
        "- **Susceptibility:** for most materials \\(M = \\chi H\\); χ has no unit.\n" +
        "- **Permeability:** then \\(B = \\mu_0(1 + \\chi)H = \\mu H\\), where \\(\\mu_r = 1 + \\chi\\) (no unit) and \\(\\mu = \\mu_0\\mu_r\\) (unit T m A⁻¹, like \\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹).",
      formula: {
        label: "Field inside a magnetised material",
        latex: "\\vec{B} = \\mu_0(\\vec{H} + \\vec{M}), \\qquad M = \\chi H, \\qquad \\mu_r = 1 + \\chi",
        symbols: [
          { symbol: "\\(B\\)", meaning: "magnetic field inside the material, in tesla" },
          { symbol: "\\(H\\)", meaning: "magnetic intensity, in A per metre" },
          { symbol: "\\(M\\)", meaning: "magnetisation, in A per metre" },
          { symbol: "\\(\\chi\\)", meaning: "magnetic susceptibility, a pure number" },
        ],
      },
      authoredExample: {
        prompt:
          "A long solenoid with 800 turns per metre carries a current of 2.5 A. Its core has susceptibility 399. Find H, M and B in the core.",
        steps: [
          "Given: \\(n = 800\\) m⁻¹, \\(I = 2.5\\) A, \\(\\chi = 399\\).",
          "\\(H = nI = 800 \\times 2.5 = 2000\\) A m⁻¹.",
          "\\(M = \\chi H = 399 \\times 2000 = 7.98 \\times 10^{5}\\) A m⁻¹.",
          "\\(B = \\mu_0(H + M) = 4\\pi \\times 10^{-7} \\times (2000 + 798000) = 4\\pi \\times 10^{-7} \\times 8.0 \\times 10^{5} = 1.01\\) T.",
        ],
        answer: "H = 2000 A m⁻¹; M = 7.98 × 10⁵ A m⁻¹; B = 1.01 T",
      },
      selfCheckExample: {
        prompt:
          "In a magnetic intensity of 1200 A m⁻¹ a sample gets a magnetisation of 0.06 A m⁻¹ along H. Find its susceptibility and its relative permeability.",
        steps: [
          "\\(\\chi = \\dfrac{M}{H} = \\dfrac{0.06}{1200} = 5 \\times 10^{-5}\\).",
          "\\(\\mu_r = 1 + \\chi = 1.00005\\).",
        ],
        answer: "χ = 5 × 10⁻⁵; μᵣ = 1.00005",
      },
      practiceSet: [
        { prompt: "Define magnetisation and give its SI unit.", answer: "Net magnetic moment per unit volume of the sample; A m⁻¹." },
        { prompt: "What is the magnetic intensity inside a solenoid of n turns per metre carrying current I?", answer: "H = nI, whatever material fills it." },
        { prompt: "Which of χ, μᵣ and μ carries a unit?", answer: "Only μ, in T m A⁻¹; χ and μᵣ are pure numbers." },
      ],
      pyqExampleId: "3f637e5c-aec4-437e-a2ae-413ad826c38a",
      traps: [
        {
          title: "Writing B = μ₀H + M",
          body: "μ₀ multiplies BOTH terms: \\(B = \\mu_0(H + M)\\). Leaving out the bracket mixes a field in tesla with a magnetisation in A m⁻¹.",
        },
        {
          title: "Taking H and B as the same thing",
          body: "H is in A m⁻¹ and depends only on the outside current; B is in tesla and includes the material's share. They differ by the factor μ₀ and by M.",
        },
      ],
    },
  ],
};
