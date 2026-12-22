import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EW_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement Current",
  title: "Displacement Current",
  oneLineDefinition:
    "Displacement current is the current due to an electric field that changes with time, id = ε₀ × (rate of change of electric flux); Maxwell added it to Ampere's law, and like a conduction current it produces a magnetic field.",
  whyItMatters:
    "4 questions, all from Karnataka board papers. Three are Part A MCQs: pick the correct form of the Ampere-Maxwell law from four (2024 and 2025) and say what produces a displacement current (2026, March). The fourth is a 2-mark answer from 2026 (April): define displacement current and write the Ampere-Maxwell law. One equation and one sentence cover all four.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapew-changing-flux",
      name: "Displacement current comes from a changing electric field",
      intuition:
        "Picture a capacitor being charged through a resistor. Charges pour along the wire onto one plate, yet not a single charge jumps the gap. Even so, a magnetic field curls round the gap just as it curls round the wire. What lives in the gap is an electric field that keeps growing as the plates fill. Maxwell said that a growing electric field acts as a current. He called it the displacement current.",
      definition:
        "- **Displacement current** is the current due to a **time-varying electric field** (a changing electric flux), even where no charge flows.\n" +
        "- \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\). For a field \\(E\\) spread over plates of area \\(A\\), \\(\\phi_E = EA\\), so \\(i_d = \\varepsilon_0 A\\dfrac{dE}{dt}\\).\n" +
        "- A **steady** electric field gives no displacement current: \\(\\dfrac{d\\phi_E}{dt} = 0\\), so \\(i_d = 0\\).\n" +
        "- Its unit is the **ampere**, like any current.\n" +
        "- In a charging capacitor circuit the wires carry only conduction current (\\(i_c = i\\), \\(i_d = 0\\)); the gap carries only displacement current (\\(i_c = 0\\), \\(i_d = i\\)). So the total current is the same all round the circuit.\n" +
        "- In all respects it has the **same physical effects** as a conduction current: it is a source of magnetic field.\n" +
        "- A **changing magnetic field** gives an induced emf (Faraday's law). That is a different effect, not a displacement current.",
      formula: {
        label: "Displacement current",
        latex: "i_d = \\varepsilon_0 \\frac{d\\phi_E}{dt}",
        symbols: [
          { symbol: "\\(i_d\\)", meaning: "displacement current, in ampere" },
          { symbol: "\\(\\varepsilon_0\\)", meaning: "permittivity of free space, 8.85 × 10⁻¹² C² N⁻¹ m⁻²" },
          { symbol: "\\(\\dfrac{d\\phi_E}{dt}\\)", meaning: "rate of change of electric flux, in V m s⁻¹" },
        ],
      },
      authoredExample: {
        prompt:
          "While a capacitor charges, the electric flux between its plates grows at \\(5.65 \\times 10^{10}\\) V m s⁻¹. Find the displacement current in the gap. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: \\(\\dfrac{d\\phi_E}{dt} = 5.65 \\times 10^{10}\\) V m s⁻¹, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻².",
          "Formula: \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).",
          "Substitution: \\(i_d = 8.85 \\times 10^{-12} \\times 5.65 \\times 10^{10} = 50.0 \\times 10^{-2}\\) A.",
          "Answer: \\(i_d = 0.50\\) A.",
        ],
        answer: "0.50 A",
      },
      selfCheckExample: {
        prompt:
          "A steady current of 1.5 A charges a parallel plate capacitor. Find the displacement current between the plates and the rate at which the electric flux there is changing.",
        steps: [
          "In the gap only displacement current flows, and it equals the current in the leads: \\(i_d = 1.5\\) A.",
          "\\(\\dfrac{d\\phi_E}{dt} = \\dfrac{i_d}{\\varepsilon_0} = \\dfrac{1.5}{8.85 \\times 10^{-12}} \\approx 1.69 \\times 10^{11}\\) V m s⁻¹.",
        ],
        answer: "1.5 A; about 1.69 × 10¹¹ V m s⁻¹",
      },
      practiceSet: [
        {
          prompt: "The electric flux through a surface stays at 400 V m for a whole minute. What is the displacement current through the surface?",
          answer: "Zero. The flux does not change with time, so \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt} = 0\\).",
        },
        {
          prompt: "Write the displacement current between two plates of area \\(A\\) in terms of the rate of change of the field \\(E\\) between them.",
          answer: "\\(i_d = \\varepsilon_0 A\\dfrac{dE}{dt}\\), since \\(\\phi_E = EA\\).",
        },
        {
          prompt: "Who proposed the displacement current, and what does it have in common with a conduction current?",
          answer: "James Clerk Maxwell. Like a conduction current, it produces a magnetic field.",
        },
      ],
      pyqExampleId: "605320b9-8116-4c19-bd9e-02cf458c12e2",
      traps: [
        {
          title: "Picking a changing magnetic field",
          body: "A changing magnetic field induces an emf (Faraday's law). The displacement current needs a CHANGING ELECTRIC field. In an MCQ, read the word \"electric\" before you tick.",
        },
        {
          title: "Any electric field will do",
          body: "A constant electric field gives \\(i_d = 0\\). Only a field that changes with time, as between the plates of a capacitor while it charges, gives a displacement current.",
        },
        {
          title: "A definition with no equation",
          body: "A 2-mark \"what is displacement current\" answer wants the sentence (current due to a changing electric field) AND \\(i_d = \\varepsilon_0\\dfrac{d\\phi_E}{dt}\\). Writing only one of them costs a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapew-ampere-maxwell",
      name: "The Ampere-Maxwell law",
      intuition:
        "Ampere's law said that the magnetic field round a closed loop is set by the current through it. Around a charging capacitor that gave two answers, depending on whether the surface cut the wire or passed through the gap. Maxwell fixed it by adding the displacement current to the conduction current. Now every surface gives the same total current and the same magnetic field.",
      definition:
        "- **Ampere's circuital law (old):** \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c\\). It fails where an electric field changes, as in the gap of a charging capacitor.\n" +
        "- **Ampere-Maxwell law:** \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 (i_c + i_d) = \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).\n" +
        "- **Both terms carry \\(\\mu_0\\).** The second term is \\(\\mu_0\\) times the displacement current \\(\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).\n" +
        "- The left side is the line integral of the **magnetic** field \\(\\vec{B}\\) round the loop.\n" +
        "- **Faraday's law** is its partner, with the fields swapped: \\(\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\phi_B}{dt}\\). A changing magnetic field makes an electric field; a changing electric field makes a magnetic field.\n" +
        "- That pair is why an electromagnetic wave can keep itself going through empty space.",
      formula: {
        label: "Ampere-Maxwell law",
        latex: "\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0 \\varepsilon_0 \\frac{d\\phi_E}{dt}",
        symbols: [
          { symbol: "\\(\\vec{B}\\)", meaning: "magnetic field along the closed loop, in tesla" },
          { symbol: "\\(i_c\\)", meaning: "conduction current through the loop, in ampere" },
          { symbol: "\\(\\mu_0\\)", meaning: "permeability of free space, 4π × 10⁻⁷ T m A⁻¹" },
          { symbol: "\\(\\phi_E\\)", meaning: "electric flux through the surface bounded by the loop" },
        ],
      },
      authoredExample: {
        prompt:
          "A closed loop lies in the gap between two capacitor plates, where no charge flows. The electric flux through the loop changes at \\(3.39 \\times 10^{12}\\) V m s⁻¹. Find \\(\\oint \\vec{B}\\cdot d\\vec{l}\\) round the loop. (\\(\\mu_0 = 4\\pi \\times 10^{-7}\\) T m A⁻¹, \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "Given: \\(i_c = 0\\), \\(\\dfrac{d\\phi_E}{dt} = 3.39 \\times 10^{12}\\) V m s⁻¹.",
          "Formula: \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c + \\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\).",
          "Displacement current: \\(i_d = 8.85 \\times 10^{-12} \\times 3.39 \\times 10^{12} = 30.0\\) A.",
          "Substitution: \\(\\oint \\vec{B}\\cdot d\\vec{l} = 4\\pi \\times 10^{-7} \\times 30.0\\).",
          "Answer: \\(\\oint \\vec{B}\\cdot d\\vec{l} \\approx 3.77 \\times 10^{-5}\\) T m.",
        ],
        answer: "About 3.77 × 10⁻⁵ T m",
      },
      selfCheckExample: {
        prompt:
          "A loop surrounds a wire carrying a steady current of 2 A, and no electric field changes anywhere near it. Find \\(\\oint \\vec{B}\\cdot d\\vec{l}\\) round the loop.",
        steps: [
          "No electric field changes, so the second term is zero and the law becomes \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c\\).",
          "\\(\\oint \\vec{B}\\cdot d\\vec{l} = 4\\pi \\times 10^{-7} \\times 2 \\approx 2.51 \\times 10^{-6}\\) T m.",
        ],
        answer: "About 2.51 × 10⁻⁶ T m",
      },
      practiceSet: [
        {
          prompt: "In the Ampere-Maxwell law, which term was already in Ampere's law and which term did Maxwell add?",
          answer: "\\(\\mu_0 i_c\\) was Ampere's. Maxwell added \\(\\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\), the displacement current term.",
        },
        {
          prompt: "To what does the Ampere-Maxwell law reduce in a circuit with steady currents and no changing electric field?",
          answer: "Ampere's circuital law, \\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c\\).",
        },
        {
          prompt: "Write Faraday's law in the line-integral form that pairs with the Ampere-Maxwell law.",
          answer: "\\(\\oint \\vec{E}\\cdot d\\vec{l} = -\\dfrac{d\\phi_B}{dt}\\).",
        },
      ],
      pyqExampleId: "61baab22-334c-4f06-8a8e-892e68411918",
      traps: [
        {
          title: "Dropping μ₀ from the second term",
          body: "The added term is \\(\\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\), not \\(\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\). The whole current, conduction plus displacement, is multiplied by \\(\\mu_0\\).",
        },
        {
          title: "Ticking Ampere's old law",
          body: "\\(\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 i_c\\) has no displacement current term, so it is not the Ampere-Maxwell law. The correct option has BOTH terms.",
        },
        {
          title: "Ticking Faraday's law",
          body: "An option with \\(\\oint \\vec{E}\\cdot d\\vec{l}\\) and \\(\\dfrac{d\\phi_B}{dt}\\) is Faraday's law. The Ampere-Maxwell law integrates the MAGNETIC field and has the ELECTRIC flux on the right.",
        },
        {
          title: "Only the second term",
          body: "\\(\\mu_0\\varepsilon_0\\dfrac{d\\phi_E}{dt}\\) alone holds only where no conduction current flows. The general law, and the one to write in a 2-mark answer, has \\(\\mu_0 i_c\\) as well.",
        },
      ],
    },
  ],
};
