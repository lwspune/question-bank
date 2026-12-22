import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MM_INTENSITY_NOTE: SubtopicNote = {
  subtopicName: "Magnetisation and Magnetic Intensity",
  title: "Magnetisation and Magnetic Intensity",
  oneLineDefinition:
    "Magnetisation M is the net magnetic moment per unit volume of a sample, magnetic intensity H is the part of the field set up by outside currents, and susceptibility χ = M/H and permeability μ = B/H measure how strongly the material responds.",
  whyItMatters:
    "3 questions, and every one asks for definitions: magnetisation and susceptibility (2 marks, 2024), magnetisation, magnetic permeability and magnetic susceptibility (3 marks, 2025), and a blank naming the net magnetic moment per unit volume, magnetisation (2026 Exam 2). Learn each definition with its formula and its unit, word for word.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmm-moment-density",
      name: "Magnetisation and magnetic intensity",
      intuition:
        "Put a rod of some material inside a long solenoid. The coil's current makes a field you can set by turning the current up or down: that part is described by H. The atoms of the rod line up a little, or a lot, and add a field of their own: that part comes from M, the rod's magnetic moment packed into each cubic metre.",
      definition:
        "- **Magnetisation** \\(\\vec{M}\\): the net magnetic moment per unit volume of the sample, \\(\\vec{M} = \\dfrac{\\vec{m}_{net}}{V}\\). It is a vector. Unit A m⁻¹, dimensions \\([\\text{L}^{-1}\\text{A}]\\).\n" +
        "- Field in an empty long solenoid: \\(B_0 = \\mu_0 nI\\). A core adds \\(B_m = \\mu_0 M\\), so \\(B = B_0 + B_m\\).\n" +
        "- **Magnetic intensity** \\(\\vec{H}\\): defined by \\(\\vec{H} = \\dfrac{\\vec{B}}{\\mu_0} - \\vec{M}\\). Unit A m⁻¹, the same as M.\n" +
        "- So \\(\\vec{B} = \\mu_0(\\vec{H} + \\vec{M})\\): H is the part set by outside currents, M the part the material adds.\n" +
        "- Inside a long solenoid \\(H = nI\\), whatever the core is made of.",
      formula: {
        label: "Magnetisation and the total field",
        latex: "M = \\dfrac{m_{net}}{V}, \\qquad B = \\mu_0(H + M)",
        symbols: [
          { symbol: "\\(m_{net}\\)", meaning: "net magnetic moment of the sample" },
          { symbol: "\\(V\\)", meaning: "volume of the sample" },
          { symbol: "\\(H\\)", meaning: "magnetic intensity, set by outside currents" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m A⁻¹" },
        ],
      },
      authoredExample: {
        prompt:
          "An iron rod of volume 4 cm³ has a net magnetic moment of 3.2 A m² when it is fully magnetised. Find its magnetisation.",
        steps: [
          "Given: \\(m_{net} = 3.2\\) A m², \\(V = 4\\ \\text{cm}^3 = 4 \\times 10^{-6}\\) m³.",
          "Formula: \\(M = \\dfrac{m_{net}}{V}\\).",
          "Substitution: \\(M = \\dfrac{3.2}{4 \\times 10^{-6}} = 8 \\times 10^{5}\\) A m⁻¹.",
        ],
        answer: "M = 8 × 10⁵ A m⁻¹",
      },
      selfCheckExample: {
        prompt: "A small cube of side 2 cm is magnetised to 1.5 × 10⁵ A m⁻¹. Find its net magnetic moment.",
        steps: [
          "Volume \\(V = (0.02)^3 = 8 \\times 10^{-6}\\) m³.",
          "\\(m_{net} = MV = 1.5 \\times 10^{5} \\times 8 \\times 10^{-6} = 1.2\\) A m².",
        ],
        answer: "1.2 A m²",
      },
      practiceSet: [
        { prompt: "Write the relation between B, H and M.", answer: "\\(B = \\mu_0(H + M)\\)" },
        { prompt: "What is the SI unit of magnetic intensity H?", answer: "A m⁻¹, the same as magnetisation." },
        { prompt: "A long solenoid has 900 turns per metre and carries 0.4 A. Find H inside it.", answer: "\\(H = nI = 900 \\times 0.4 = 360\\) A m⁻¹, whatever the core." },
      ],
      pyqExampleId: "d4739d27-648a-4b5d-9012-7b5aa3f8246f",
      traps: [
        {
          title: "Per unit mass in place of per unit volume",
          body: "Magnetisation is the magnetic moment per unit VOLUME, which is why its unit is A m² ÷ m³ = A m⁻¹. \"Per unit mass\" or \"per unit area\" loses the mark.",
        },
        {
          title: "Giving H the unit of B",
          body: "B is in tesla. H and M are both in A m⁻¹. Writing tesla for H, or A m⁻¹ for B, is a common one-mark slip.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapmm-chi-mu",
      name: "Susceptibility, relative permeability and permeability",
      intuition:
        "Two rods sit in the same H. One gains a large M, the other almost none. Susceptibility is the number that says how much M a material gives you for each unit of H. Permeability says the same thing from the side of B: how much field you get inside for each unit of H.",
      definition:
        "- **Magnetic susceptibility** χ: the ratio of the magnetisation to the magnetic intensity, \\(\\chi = \\dfrac{M}{H}\\). A pure number: no unit.\n" +
        "- Putting \\(M = \\chi H\\) into \\(B = \\mu_0(H + M)\\) gives \\(B = \\mu_0(1 + \\chi)H\\).\n" +
        "- **Relative permeability:** \\(\\mu_r = 1 + \\chi\\), also a pure number.\n" +
        "- **Magnetic permeability** μ: the ratio of the field B in the material to the magnetic intensity H, \\(\\mu = \\dfrac{B}{H} = \\mu_0\\mu_r\\). Unit T m A⁻¹ (N A⁻²), the same as μ₀.\n" +
        "- Only one of χ, μᵣ and μ is independent: know one and you can find the other two.\n" +
        "- For a definitions answer write each as a sentence, then its formula, then its unit (or \"no unit\").",
      formula: {
        label: "Susceptibility and permeability",
        latex: "\\chi = \\dfrac{M}{H}, \\qquad \\mu_r = 1 + \\chi, \\qquad \\mu = \\dfrac{B}{H} = \\mu_0\\mu_r",
        symbols: [
          { symbol: "\\(\\chi\\)", meaning: "magnetic susceptibility, a pure number" },
          { symbol: "\\(\\mu_r\\)", meaning: "relative permeability, a pure number" },
          { symbol: "\\(\\mu\\)", meaning: "magnetic permeability of the material, in T m A⁻¹" },
        ],
      },
      authoredExample: {
        prompt:
          "A solenoid with 1200 turns per metre carries 0.5 A. Its core has susceptibility 249. Find H, M, the permeability of the core and B inside it.",
        steps: [
          "Given: \\(n = 1200\\) m⁻¹, \\(I = 0.5\\) A, \\(\\chi = 249\\).",
          "\\(H = nI = 1200 \\times 0.5 = 600\\) A m⁻¹.",
          "\\(M = \\chi H = 249 \\times 600 = 1.49 \\times 10^{5}\\) A m⁻¹.",
          "\\(\\mu_r = 1 + \\chi = 250\\), so \\(\\mu = \\mu_0\\mu_r = 4\\pi \\times 10^{-7} \\times 250 = 3.14 \\times 10^{-4}\\) T m A⁻¹.",
          "\\(B = \\mu H = 3.14 \\times 10^{-4} \\times 600 = 0.188\\) T.",
        ],
        answer: "H = 600 A m⁻¹; M = 1.49 × 10⁵ A m⁻¹; μ = 3.14 × 10⁻⁴ T m A⁻¹; B = 0.188 T",
      },
      selfCheckExample: {
        prompt:
          "In a magnetic intensity of 4000 A m⁻¹ a sample gains a magnetisation of −0.08 A m⁻¹. Find its susceptibility and relative permeability, and name its class.",
        steps: [
          "\\(\\chi = \\dfrac{M}{H} = \\dfrac{-0.08}{4000} = -2 \\times 10^{-5}\\).",
          "\\(\\mu_r = 1 + \\chi = 0.99998\\).",
          "χ is small and negative, so the sample is diamagnetic.",
        ],
        answer: "χ = −2 × 10⁻⁵; μᵣ = 0.99998; diamagnetic",
      },
      practiceSet: [
        { prompt: "Which of susceptibility, relative permeability and permeability has a unit? Name it.", answer: "Only permeability μ, in T m A⁻¹ (N A⁻²). The other two are pure numbers." },
        { prompt: "A material has relative permeability 1.00007. Find its susceptibility.", answer: "\\(\\chi = \\mu_r - 1 = 7 \\times 10^{-5}\\)" },
        { prompt: "Write the value of the permeability of free space with its unit.", answer: "\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹" },
      ],
      pyqExampleId: "512b8279-2975-4bdd-8acf-ee5247c4c21e",
      traps: [
        {
          title: "χ written as M/B or B/H",
          body: "Susceptibility is M divided by H. B/H is the permeability μ, and M/B has no name in this chapter. Mixing them up costs the whole definition.",
        },
        {
          title: "Relative permeability given a unit",
          body: "\\(\\mu_r = \\mu/\\mu_0\\) is a ratio of two permeabilities, so it has no unit. Only μ and μ₀ carry T m A⁻¹.",
        },
      ],
    },
  ],
};
