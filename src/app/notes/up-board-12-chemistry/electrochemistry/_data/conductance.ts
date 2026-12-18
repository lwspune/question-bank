import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_EC_CONDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Conductance of Electrolytic Solutions",
  title: "Conductivity, Molar Conductivity and Kohlrausch's Law",
  oneLineDefinition:
    "Resistance, resistivity, conductance, conductivity and the cell constant with their units; molar conductivity and how to calculate it; why conductivity falls and molar conductivity rises on dilution; and Kohlrausch's law with its uses.",
  whyItMatters:
    "32 questions, the biggest share of this chapter, from every UP Board paper from 2023 to 2026. Kohlrausch's law alone has come ten times: state it and give its uses, with Λ°m of acetic acid from NaCl, HCl and sodium acetate (2026, twice) or of CaCl₂ from its ions (2025). Molar conductivity is calculated from a conductivity (2023, 2024) or from a column of solution with its length and diameter (2023, 2024, 2025). The cell constant is found from a KCl solution (2023, 2026). Definitions, the change on dilution, and MCQs on units fill the rest.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcec-conductivity",
      name: "Conductance, conductivity and the cell constant",
      intuition:
        "A solution resists current like a wire does. A longer column resists more and a wider column less, so resistance alone depends on the shape of the cell. Conductivity removes the shape: it is the conductance of a standard cube of solution, 1 unit long and 1 unit across. The cell constant, length over area, carries the shape, and it is found once by filling the cell with a KCl solution of known conductivity.",
      definition:
        "- **Resistance** \\(R = \\rho\\dfrac{l}{A}\\). **Resistivity (specific resistance)** ρ is the resistance of a column of unit length and unit area of cross-section; SI unit Ω m (often Ω cm).\n" +
        "- **Conductance** \\(G = \\dfrac{1}{R}\\), unit siemens S (= Ω⁻¹, ohm⁻¹).\n" +
        "- **Conductivity (specific conductance)** \\(\\kappa = \\dfrac{1}{\\rho}\\): the conductance of a solution of unit length and unit area of cross-section. Unit S m⁻¹ (SI), commonly S cm⁻¹ or ohm⁻¹ cm⁻¹; 1 S m⁻¹ = 0.01 S cm⁻¹.\n" +
        "- **Cell constant** \\(G^* = \\dfrac{l}{A} = R\\kappa\\), unit m⁻¹ or cm⁻¹. Found by measuring R of a KCl solution whose κ is known.\n" +
        "- So \\(\\kappa = \\dfrac{G^*}{R}\\).\n" +
        "- **Electrolyte:** a substance whose solution conducts by the movement of ions (NaCl, HNO₃, NH₄NO₃). A **non-electrolyte** dissolves as molecules and does not conduct (urea, glucose, sugar).",
      formula: {
        label: "Conductivity from the cell constant",
        latex: "\\kappa = \\frac{1}{\\rho} = \\frac{G^*}{R}, \\qquad G^* = \\frac{l}{A}",
      },
      authoredExample: {
        prompt:
          "A conductivity cell has electrodes 2 cm apart, each of area 4 cm². Filled with a solution its resistance is 50 Ω. Find the cell constant and the conductivity of the solution.",
        steps: [
          "\\(G^* = \\dfrac{l}{A} = \\dfrac{2\\,\\text{cm}}{4\\,\\text{cm}^2} = 0.5\\,\\text{cm}^{-1}\\).",
          "\\(\\kappa = \\dfrac{G^*}{R} = \\dfrac{0.5\\,\\text{cm}^{-1}}{50\\,\\Omega} = 0.01\\,\\text{S cm}^{-1}\\).",
        ],
        answer: "G* = 0.5 cm⁻¹; κ = 0.01 S cm⁻¹ (1 S m⁻¹)",
      },
      selfCheckExample: {
        prompt:
          "A cell filled with a KCl solution of conductivity 0.0141 S cm⁻¹ has resistance 80 Ω. Filled with another solution its resistance is 400 Ω. Find the conductivity of the second solution.",
        steps: [
          "\\(G^* = R\\kappa = 80 \\times 0.0141 = 1.128\\,\\text{cm}^{-1}\\).",
          "\\(\\kappa = \\dfrac{1.128}{400} = 0.00282\\,\\text{S cm}^{-1}\\).",
        ],
        answer: "2.82 × 10⁻³ S cm⁻¹",
      },
      practiceSet: [
        { prompt: "What is the SI unit of resistivity?", answer: "Ω m (ohm metre)" },
        { prompt: "What is the unit of conductivity in the CGS form used in most board answers?", answer: "S cm⁻¹, the same as ohm⁻¹ cm⁻¹" },
        { prompt: "Which of these is a non-electrolyte: KNO₃, glucose, acetic acid?", answer: "Glucose" },
      ],
      pyqExampleId: "d7c78bb2-7c45-4faa-97bb-0c82be2127c1",
      traps: [
        {
          title: "Mixing metres and centimetres",
          body: "If κ is given in S m⁻¹ the cell constant comes in m⁻¹. Keep one unit system through the whole calculation and convert only at the end: 1 S m⁻¹ = 0.01 S cm⁻¹.",
        },
        {
          title: "Unit of conductivity versus unit of molar conductivity",
          body: "Conductivity is ohm⁻¹ cm⁻¹. Molar conductivity is ohm⁻¹ cm² mol⁻¹. MCQs put both among the options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcec-molar",
      name: "Molar conductivity",
      intuition:
        "Conductivity tells you how well a cube of solution conducts, but a stronger solution simply has more ions in that cube. To compare electrolytes fairly, divide by the concentration: molar conductivity is the conducting power of all the ions from one mole of the electrolyte.",
      definition:
        "- **Molar conductivity** Λm: the conductivity of a solution divided by its molar concentration; the conducting power of all the ions produced by one mole of electrolyte. It equals the conductance of a volume of solution containing one mole of electrolyte placed between electrodes of unit area and unit distance apart.\n" +
        "- \\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c}\\) with κ in S cm⁻¹ and c in mol L⁻¹; the answer is in S cm² mol⁻¹.\n" +
        "- In SI units \\(\\Lambda_m = \\dfrac{\\kappa}{c}\\) with κ in S m⁻¹ and c in mol m⁻³ (1 mol L⁻¹ = 1000 mol m⁻³); the answer is in S m² mol⁻¹. 1 S m² mol⁻¹ = 10⁴ S cm² mol⁻¹.\n" +
        "- **From a column of solution:** \\(A = \\pi r^2\\) (radius = half the diameter), \\(\\rho = \\dfrac{RA}{l}\\), \\(\\kappa = \\dfrac{1}{\\rho}\\), then Λm.",
      formula: {
        label: "Molar conductivity",
        latex: "\\Lambda_m = \\frac{\\kappa \\times 1000}{c}\\ \\ (\\text{S cm}^2\\,\\text{mol}^{-1})",
      },
      authoredExample: {
        prompt: "The conductivity of a 0.05 mol L⁻¹ solution of an electrolyte is 0.0060 S cm⁻¹. Find its molar conductivity.",
        steps: [
          "\\(\\Lambda_m = \\dfrac{\\kappa \\times 1000}{c} = \\dfrac{0.0060 \\times 1000}{0.05}\\).",
          "\\(\\Lambda_m = \\dfrac{6.0}{0.05} = 120\\,\\text{S cm}^2\\,\\text{mol}^{-1}\\).",
        ],
        answer: "120 S cm² mol⁻¹ (0.012 S m² mol⁻¹)",
      },
      selfCheckExample: {
        prompt:
          "A column of 0.05 mol L⁻¹ solution is 20 cm long with a cross-section of 2 cm², and its resistance is 1000 Ω. Find its resistivity, conductivity and molar conductivity.",
        steps: [
          "\\(\\rho = \\dfrac{RA}{l} = \\dfrac{1000 \\times 2}{20} = 100\\,\\Omega\\,\\text{cm}\\).",
          "\\(\\kappa = \\dfrac{1}{\\rho} = 0.01\\,\\text{S cm}^{-1}\\).",
          "\\(\\Lambda_m = \\dfrac{0.01 \\times 1000}{0.05} = 200\\,\\text{S cm}^2\\,\\text{mol}^{-1}\\).",
        ],
        answer: "ρ = 100 Ω cm, κ = 0.01 S cm⁻¹, Λm = 200 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "Find Λm of a 0.025 mol L⁻¹ solution whose conductivity is 0.0035 S cm⁻¹.", answer: "140 S cm² mol⁻¹" },
        { prompt: "Write 150 S cm² mol⁻¹ in S m² mol⁻¹.", answer: "0.015 S m² mol⁻¹" },
        { prompt: "A column of solution has a diameter of 2 cm. What area of cross-section do you use?", answer: "π × (1 cm)² = 3.14 cm²; the radius is half the diameter" },
      ],
      pyqExampleId: "794db25f-3fc5-4f92-b255-1e7b0cf1f420",
      traps: [
        {
          title: "Forgetting the 1000",
          body: "With κ in S cm⁻¹ and c in mol L⁻¹, the factor 1000 turns litres into cm³. Without it the answer is a thousand times too small.",
        },
        {
          title: "Using the diameter as the radius",
          body: "A column \"1 cm in diameter\" has r = 0.5 cm and A = 0.785 cm². Taking r = 1 cm makes the area four times too big.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upcec-dilution",
      name: "Change of conductivity and molar conductivity with dilution",
      intuition:
        "Add water and two things happen. A cube of the solution now holds fewer ions, so conductivity falls. But the ions from one mole are now spread through a larger volume, farther apart and pulling on each other less, and a weak electrolyte splits into more ions, so the conducting power of that one mole rises. Conductivity falls, molar conductivity rises: the two move opposite ways.",
      definition:
        "- **Conductivity κ decreases on dilution:** the number of ions per unit volume (per cm³) decreases.\n" +
        "- **Molar conductivity Λm increases on dilution:** the volume containing one mole of electrolyte increases, the interionic attractions weaken and ions move more freely; for a weak electrolyte the degree of dissociation also increases.\n" +
        "- **Strong electrolyte (KCl, NaCl):** Λm rises slowly and almost linearly with \\(\\sqrt{c}\\): \\(\\Lambda_m = \\Lambda^\\circ_m - A\\sqrt{c}\\). Extrapolating the line to c = 0 gives Λ°m.\n" +
        "- **Weak electrolyte (CH₃COOH):** Λm rises steeply at low concentration because dissociation increases sharply; Λ°m cannot be found by extrapolation, so Kohlrausch's law is used.\n" +
        "- **Limiting molar conductivity Λ°m:** the molar conductivity when the concentration approaches zero (infinite dilution).",
      table: {
        columns: ["Quantity", "On dilution", "Reason"],
        rows: [
          {
            cells: ["Conductivity κ", "Decreases", "Fewer ions in each unit volume of solution"],
            pyqExampleId: "dd6f90cd-2409-4c9f-aadb-43279963c9d6",
            noteAmber: "UP Board 2023 and 2025 asked why conductivity decreases with dilution.",
          },
          {
            cells: ["Λm of a strong electrolyte", "Increases slowly, linear in √c", "Interionic attraction weakens; Λm = Λ°m − A√c"],
            pyqExampleId: "b862dfe6-9df4-4820-b101-fab1a33a5971",
          },
          {
            cells: ["Λm of a weak electrolyte", "Increases steeply near infinite dilution", "Degree of dissociation increases a great deal"],
            pyqExampleId: "2264dc5b-99de-43d2-b205-3c5a2457649e",
          },
          {
            cells: ["Λ°m", "Value as c approaches zero", "Strong electrolyte: by extrapolation; weak electrolyte: by Kohlrausch's law"],
          },
        ],
      },
      practiceSet: [
        { prompt: "A KCl solution is diluted from 0.1 M to 0.01 M. What happens to κ and to Λm?", answer: "κ decreases and Λm increases" },
        { prompt: "Why can Λ°m of acetic acid not be found by extrapolating a graph of Λm against √c?", answer: "Its graph rises steeply near zero concentration and is not a straight line, so it cannot be extended to c = 0" },
        { prompt: "What is limiting molar conductivity?", answer: "Molar conductivity at infinite dilution, when the concentration approaches zero" },
      ],
      pyqExampleId: "04900fc1-9a9f-4041-a63e-a853ddd293c6",
      traps: [
        {
          title: "Saying both decrease",
          body: "Conductivity decreases but molar conductivity increases on dilution. The board asks for both in one answer; give the reason for each.",
        },
        {
          title: "No reason given",
          body: "For κ the reason is fewer ions per unit volume. For Λm it is a larger volume holding one mole, weaker interionic attraction, and more dissociation for a weak electrolyte.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcec-kohlrausch",
      name: "Kohlrausch's law of independent migration of ions",
      intuition:
        "At infinite dilution the ions are so far apart that each one moves on its own, ignoring its partner. So every ion brings a fixed share of conductivity, whatever salt it came from, and the limiting molar conductivity of a salt is just the sum of its ions' shares. That lets you build the value for a weak acid, which you cannot measure directly, from strong electrolytes you can.",
      definition:
        "- **Kohlrausch's law:** the limiting molar conductivity of an electrolyte is the sum of the limiting molar conductivities of its cation and anion: \\(\\Lambda^\\circ_m = \\nu_+\\lambda^\\circ_+ + \\nu_-\\lambda^\\circ_-\\), where ν₊ and ν₋ are the numbers of cations and anions from one formula unit.\n" +
        "- **Use 1, Λ°m of a weak electrolyte** from strong ones: \\(\\Lambda^\\circ_m(\\text{CH}_3\\text{COOH}) = \\Lambda^\\circ_m(\\text{CH}_3\\text{COONa}) + \\Lambda^\\circ_m(\\text{HCl}) - \\Lambda^\\circ_m(\\text{NaCl})\\).\n" +
        "- **Use 2, degree of dissociation** of a weak electrolyte: \\(\\alpha = \\dfrac{\\Lambda_m}{\\Lambda^\\circ_m}\\).\n" +
        "- **Use 3, dissociation constant** of a weak acid: \\(K_a = \\dfrac{c\\alpha^2}{1-\\alpha}\\).",
      formula: {
        label: "Kohlrausch's law",
        latex: "\\Lambda^\\circ_m = \\nu_+\\lambda^\\circ_+ + \\nu_-\\lambda^\\circ_-",
      },
      authoredExample: {
        prompt:
          "The limiting molar conductivities of Mg²⁺ and Cl⁻ are 106.0 and 76.3 S cm² mol⁻¹. Find Λ°m of MgCl₂.",
        steps: [
          "One MgCl₂ gives one Mg²⁺ and two Cl⁻, so ν₊ = 1 and ν₋ = 2.",
          "\\(\\Lambda^\\circ_m = 1 \\times 106.0 + 2 \\times 76.3 = 106.0 + 152.6\\).",
        ],
        answer: "258.6 S cm² mol⁻¹",
      },
      selfCheckExample: {
        prompt:
          "Λ°m of NH₄Cl, NaOH and NaCl are 129.8, 248.1 and 126.4 S cm² mol⁻¹. Find Λ°m of NH₄OH.",
        steps: [
          "Pick the combination that leaves NH₄⁺ and OH⁻: NH₄Cl + NaOH − NaCl.",
          "\\(\\Lambda^\\circ_m = 129.8 + 248.1 - 126.4 = 251.5\\,\\text{S cm}^2\\,\\text{mol}^{-1}\\).",
        ],
        answer: "251.5 S cm² mol⁻¹",
      },
      practiceSet: [
        { prompt: "λ° of Na⁺ is 50.1 and of SO₄²⁻ is 160.0 S cm² mol⁻¹. Find Λ°m of Na₂SO₄.", answer: "2 × 50.1 + 160.0 = 260.2 S cm² mol⁻¹" },
        { prompt: "A weak acid has Λm = 39.05 S cm² mol⁻¹ and Λ°m = 390.5 S cm² mol⁻¹. Find its degree of dissociation.", answer: "α = 0.1" },
        { prompt: "Give two uses of Kohlrausch's law.", answer: "Finding Λ°m of a weak electrolyte, and finding its degree of dissociation (and from it the dissociation constant)" },
      ],
      pyqExampleId: "191d83e7-ee9c-4602-9956-40a86d3f7d2b",
      traps: [
        {
          title: "Forgetting ν",
          body: "For CaCl₂ or MgCl₂ the chloride value is counted twice. Adding one Cl⁻ only is the usual lost mark.",
        },
        {
          title: "Adding all three",
          body: "For acetic acid, add sodium acetate and HCl and SUBTRACT NaCl, so that Na⁺ and Cl⁻ cancel. Check the answer contains only H⁺ and CH₃COO⁻.",
        },
        {
          title: "A law without its words",
          body: "State the law in a sentence (each ion makes its own fixed contribution at infinite dilution) before writing the formula; the board gives a mark for the statement.",
        },
      ],
    },
  ],
};
