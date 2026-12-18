import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Some Important Compounds of Transition Elements",
  title: "Potassium Dichromate and Potassium Permanganate for the UP Paper",
  oneLineDefinition:
    "Making K₂Cr₂O₇ from chromite ore and KMnO₄ from pyrolusite with the structures of their ions, what heat and acid do to them, the balanced ionic equations of acidified permanganate and dichromate, and the oxidation number of the metal.",
  whyItMatters:
    "18 questions from the 2024, 2025 and 2026 papers, nearly all written answers. UP Board asked the preparation of potassium dichromate from chromite ore (2024, 2025, 2026) and of potassium permanganate from pyrolusite (2024, 2025, 2026), each with the structure of its ion. It asked how acidified KMnO₄ reacts with ferrous sulphate, SO₂, oxalic acid and thiosulphate (2024) and with H₂S and iron (2025), what heating KMnO₄ to 513 K gives and how dichromate reacts with ferrous sulphate (2025), and the oxidation number of manganese as a one-mark MCQ (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcdf-dichromate",
      name: "Potassium dichromate: preparation, structure and oxidising action",
      intuition:
        "Chromite ore holds chromium at +3. Roasting it with sodium carbonate in air pushes chromium up to +6 as yellow chromate. Acid turns the chromate into orange dichromate, and potassium chloride swaps sodium for potassium, because the potassium salt is less soluble and crystallises out.",
      definition:
        "- **Step 1 (roasting):** chromite ore, FeCr₂O₄, is fused with sodium carbonate in free access of air, giving yellow sodium chromate (equation in the box). With potassium carbonate the product is potassium chromate in the same way.\n" +
        "- **Step 2 (acidifying):** the filtered yellow solution is treated with sulphuric acid, giving orange sodium dichromate: \\(2\\text{Na}_2\\text{CrO}_4 + 2\\text{H}^+ \\longrightarrow \\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{Na}^+ + \\text{H}_2\\text{O}\\).\n" +
        "- **Step 3 (conversion):** potassium chloride is added: \\(\\text{Na}_2\\text{Cr}_2\\text{O}_7 + 2\\text{KCl} \\longrightarrow \\text{K}_2\\text{Cr}_2\\text{O}_7 + 2\\text{NaCl}\\). Orange crystals of K₂Cr₂O₇ separate.\n" +
        "- **Structures (describe in words):** chromate, CrO₄²⁻, is tetrahedral. Dichromate, Cr₂O₇²⁻, is two CrO₄ tetrahedra sharing one corner oxygen, written O₃Cr-O-CrO₃, with a Cr-O-Cr angle of 126°.\n" +
        "- **pH:** acid turns yellow chromate into orange dichromate; alkali turns it back: \\(\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\longrightarrow 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}\\). Chromium is +6 in both.\n" +
        "- **Oxidising action in acid:** \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\longrightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\) (orange to green). With iron(II): \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6\\text{Fe}^{2+} \\longrightarrow 2\\text{Cr}^{3+} + 6\\text{Fe}^{3+} + 7\\text{H}_2\\text{O}\\). K₂Cr₂O₇ is a primary standard in volumetric analysis.",
      formula: {
        label: "Step 1: chromite ore to sodium chromate",
        latex: "4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\longrightarrow 8\\text{Na}_2\\text{CrO}_4 + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2",
      },
      authoredExample: {
        prompt: "Acidified potassium dichromate is added to potassium iodide solution. Write the balanced ionic equation and state what is seen.",
        steps: [
          "Dichromate half: \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\longrightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\) (gains 6 electrons).",
          "Iodide half: \\(2\\text{I}^- \\longrightarrow \\text{I}_2 + 2e^-\\); three times gives 6 electrons.",
          "Add: \\(\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{I}^- + 14\\text{H}^+ \\longrightarrow 2\\text{Cr}^{3+} + 3\\text{I}_2 + 7\\text{H}_2\\text{O}\\).",
          "Charge check: left \\(-2 - 6 + 14 = +6\\); right \\(2 \\times (+3) = +6\\).",
          "Iodine is set free (brown) and the orange colour turns green as Cr³⁺ forms.",
        ],
        answer: "Cr₂O₇²⁻ + 6I⁻ + 14H⁺ → 2Cr³⁺ + 3I₂ + 7H₂O; iodine is liberated",
      },
      selfCheckExample: {
        prompt: "What is seen when sodium hydroxide solution is added to orange potassium dichromate solution? Write the ionic equation.",
        steps: [
          "Alkali converts dichromate into chromate.",
          "\\(\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\longrightarrow 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}\\)",
        ],
        answer: "The orange solution turns yellow as chromate forms",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of chromium in K₂Cr₂O₇?", answer: "+6" },
        { prompt: "What is the Cr-O-Cr bond angle in the dichromate ion?", answer: "126°" },
        { prompt: "Why is potassium chloride added to sodium dichromate solution?", answer: "Potassium dichromate is less soluble, so it crystallises out" },
      ],
      pyqExampleId: "c627c0c1-af42-4819-bee3-bab725b288db",
      traps: [
        {
          title: "Leaving out air in step 1",
          body: "The fusion needs free access of air: the O₂ in the equation oxidises chromium from +3 to +6. Without it the step is incomplete.",
        },
        {
          title: "Balancing chromite with the wrong counts",
          body: "Check the step 1 equation: 4 FeCr₂O₄ need 8 Na₂CO₃ and 7 O₂, and give 8 Na₂CrO₄, 2 Fe₂O₃ and 8 CO₂. Count the oxygen atoms: 54 on each side.",
        },
        {
          title: "No structure where one is asked",
          body: "\"Draw the structure of the dichromate ion\" carries marks of its own. Show two tetrahedra joined through one oxygen and write the 126° angle.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-permanganate",
      name: "Potassium permanganate: preparation, heating and structure",
      intuition:
        "Pyrolusite is MnO₂ with manganese at +4. Fusing it with potash and an oxidising agent lifts manganese to +6, the green manganate. A second oxidation, by electrolysis or by acid, takes it to +7, the purple permanganate.",
      definition:
        "- **Step 1 (fusion):** MnO₂ is fused with KOH and an oxidising agent such as air or KNO₃, giving dark green potassium manganate (equation in the box).\n" +
        "- **Step 2:** manganate disproportionates in a neutral or acidic solution: \\(3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\longrightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}\\). Commercially it is oxidised electrolytically in alkaline solution: \\(\\text{MnO}_4^{2-} \\longrightarrow \\text{MnO}_4^- + e^-\\).\n" +
        "- **Laboratory method:** a manganese(II) salt is oxidised by peroxodisulphate.\n" +
        "- KMnO₄ forms dark purple, almost black, crystals. **On heating to 513 K:** \\(2\\text{KMnO}_4 \\xrightarrow{513\\ \\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\).\n" +
        "- **Structure (in words):** the permanganate ion is tetrahedral, Mn at the centre and four oxygen atoms at the corners; the π bonds come from overlap of oxygen p orbitals with manganese d orbitals. Manganate is tetrahedral too.\n" +
        "- Green manganate is paramagnetic (one unpaired electron); permanganate is diamagnetic.",
      formula: {
        label: "Step 1: pyrolusite to potassium manganate",
        latex: "2\\text{MnO}_2 + 4\\text{KOH} + \\text{O}_2 \\longrightarrow 2\\text{K}_2\\text{MnO}_4 + 2\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "What happens when potassium permanganate is heated to 513 K? Write the equation and the oxidation state of manganese in each product.",
        steps: [
          "\\(2\\text{KMnO}_4 \\xrightarrow{513\\ \\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\)",
          "Check atoms: K 2 = 2, Mn 2 = 1 + 1, O 8 = 4 + 2 + 2.",
          "K₂MnO₄: \\(2(+1) + x + 4(-2) = 0\\), so \\(x = +6\\).",
          "MnO₂: \\(x + 2(-2) = 0\\), so \\(x = +4\\).",
        ],
        answer: "Potassium manganate (Mn +6), manganese dioxide (Mn +4) and oxygen gas",
      },
      selfCheckExample: {
        prompt: "Potassium manganate disproportionates in acid. Name the two manganese products and give the oxidation state of manganese in each.",
        steps: [
          "\\(3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\longrightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}\\)",
          "Mn goes up from +6 to +7 in MnO₄⁻ and down from +6 to +4 in MnO₂.",
        ],
        answer: "Permanganate (Mn +7) and manganese dioxide (Mn +4)",
      },
      practiceSet: [
        { prompt: "What is the colour of potassium manganate?", answer: "Dark green" },
        { prompt: "What is the shape of the permanganate ion?", answer: "Tetrahedral" },
        { prompt: "Which reagent oxidises a manganese(II) salt to permanganate in the laboratory?", answer: "Peroxodisulphate (S₂O₈²⁻)" },
        { prompt: "Why is potassium permanganate diamagnetic?", answer: "Mn is +7, 3d⁰, so it has no unpaired electron" },
      ],
      pyqExampleId: "ee394632-9e45-4cc2-ada2-bf753c0f8fb2",
      traps: [
        {
          title: "Stopping at manganate",
          body: "Fusing MnO₂ with KOH in air gives green K₂MnO₄, not KMnO₄. The second step, disproportionation or electrolytic oxidation, is needed and carries its own mark.",
        },
        {
          title: "Dropping oxygen from the heating equation",
          body: "Heating KMnO₄ gives three products. Without O₂ the equation does not balance in oxygen.",
        },
        {
          title: "Writing °K",
          body: "The kelvin takes no degree sign. Write 513 K.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-mnreactions",
      name: "Reactions of acidified potassium permanganate",
      intuition:
        "In acid, each permanganate ion takes five electrons and ends up as colourless Mn²⁺, so the purple colour vanishes. Every reaction the paper asks is this half-reaction added to the half-reaction of the reducing agent, with the electrons made equal.",
      definition:
        "- **Permanganate in acid:** see the box. In neutral or faintly alkaline solution it takes three electrons and gives MnO₂: \\(\\text{MnO}_4^- + 2\\text{H}_2\\text{O} + 3e^- \\longrightarrow \\text{MnO}_2 + 4\\text{OH}^-\\).\n" +
        "- **Reducing agents and what they become:** \\(\\text{Fe}^{2+} \\to \\text{Fe}^{3+}\\) (1 electron); \\(\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2\\) (2); \\(2\\text{I}^- \\to \\text{I}_2\\) (2); \\(\\text{H}_2\\text{S} \\to \\text{S}\\) (2); \\(\\text{SO}_2\\) or \\(\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}\\) (2); \\(\\text{NO}_2^- \\to \\text{NO}_3^-\\) (2). Oxalate is oxidised on warming (333 K).\n" +
        "- **Method:** multiply each half so the electrons match, add, cancel, then check atoms and total charge.\n" +
        "- HCl is not used to acidify permanganate: permanganate oxidises HCl to chlorine.\n" +
        "- **Equivalent mass** (asked in 2025; the present NCERT book does not teach it): molar mass of KMnO₄ (158 g mol⁻¹) divided by the electrons gained. Acid: 158 ÷ 5 = 31.6; neutral: 158 ÷ 3 = 52.7; strongly alkaline (to manganate): 158 ÷ 1 = 158.\n" +
        "- **Asked in 2025, not in the present NCERT chapter:** MnO₂ heated with HCl gives chlorine, \\(\\text{MnO}_2 + 4\\text{HCl} \\longrightarrow \\text{MnCl}_2 + \\text{Cl}_2 + 2\\text{H}_2\\text{O}\\); and SnCl₂ reduces HgCl₂ to Hg₂Cl₂ and then to mercury, so the two solutions cannot exist together. Learn these two briefly.",
      formula: {
        label: "Permanganate in acid solution",
        latex: "\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\longrightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Write the balanced ionic equation for the reaction of acidified KMnO₄ with nitrite ions.",
        steps: [
          "Permanganate half: \\(\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\longrightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}\\) (5 electrons).",
          "Nitrite half: \\(\\text{NO}_2^- + \\text{H}_2\\text{O} \\longrightarrow \\text{NO}_3^- + 2\\text{H}^+ + 2e^-\\) (2 electrons).",
          "To make 10 electrons each, take the first twice and the second five times.",
          "Add and cancel 10 H⁺ and 5 H₂O: \\(2\\text{MnO}_4^- + 5\\text{NO}_2^- + 6\\text{H}^+ \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{NO}_3^- + 3\\text{H}_2\\text{O}\\).",
          "Charge check: left \\(-2 - 5 + 6 = -1\\); right \\(+4 - 5 = -1\\).",
        ],
        answer: "2MnO₄⁻ + 5NO₂⁻ + 6H⁺ → 2Mn²⁺ + 5NO₃⁻ + 3H₂O",
      },
      selfCheckExample: {
        prompt: "Write the balanced ionic equation for acidified KMnO₄ reacting with iodide ions.",
        steps: [
          "Permanganate takes 5 electrons; \\(2\\text{I}^- \\to \\text{I}_2\\) gives 2. Take 2 MnO₄⁻ and 10 I⁻.",
          "\\(2\\text{MnO}_4^- + 10\\text{I}^- + 16\\text{H}^+ \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}\\)",
          "Charge: left \\(-2 - 10 + 16 = +4\\); right \\(+4\\).",
        ],
        answer: "2MnO₄⁻ + 10I⁻ + 16H⁺ → 2Mn²⁺ + 5I₂ + 8H₂O",
      },
      practiceSet: [
        { prompt: "Complete and balance: MnO₄⁻ + H₂S + H⁺ (acid).", answer: "\\(2\\text{MnO}_4^- + 5\\text{H}_2\\text{S} + 6\\text{H}^+ \\longrightarrow 2\\text{Mn}^{2+} + 5\\text{S} + 8\\text{H}_2\\text{O}\\)" },
        { prompt: "Into what is oxalate oxidised by acidified permanganate?", answer: "Carbon dioxide" },
        { prompt: "Why is the equivalent mass of KMnO₄ larger in neutral solution than in acid?", answer: "It gains only 3 electrons in neutral solution against 5 in acid, so 158 is divided by a smaller number" },
      ],
      pyqExampleId: "c4f770c0-cf98-405a-a5a7-f888e4bc1505",
      traps: [
        {
          title: "Balancing atoms but not charge",
          body: "Add the charges on each side before you finish. A wrong number of H⁺ ions shows up at once as a charge that does not match.",
        },
        {
          title: "Using the acid product in neutral solution",
          body: "Mn²⁺ is the product only in acid. In neutral or faintly alkaline solution permanganate gives MnO₂, and OH⁻ appears on the right.",
        },
        {
          title: "Giving O₂ as the product from oxalate",
          body: "Oxalate is oxidised to carbon dioxide: one C₂O₄²⁻ gives two CO₂ and two electrons.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "upcdf-oxnumber",
      name: "Oxidation number of the metal in a compound",
      intuition:
        "Every atom in a compound is given an oxidation number, and they must add up to the charge on the whole species: zero for a neutral compound, the ion's charge for an ion. Oxygen is −2 and potassium +1, so the metal's number is whatever is left over.",
      definition:
        "- Oxygen is −2 (in oxides and oxoanions), alkali metals +1, hydrogen +1 with non-metals.\n" +
        "- The sum of all oxidation numbers equals the charge on the species.\n" +
        "- For a formula with two metal atoms, divide the metal's total by two.\n" +
        "- **Manganese ladder to know:** MnO₂ +4, K₂MnO₄ +6, KMnO₄ +7, Mn²⁺ +2. **Chromium:** CrO₄²⁻ and Cr₂O₇²⁻ both +6, Cr³⁺ +3.",
      formula: {
        label: "Sum of oxidation numbers",
        latex: "\\sum (\\text{oxidation numbers of all atoms}) = \\text{charge on the species}",
      },
      authoredExample: {
        prompt: "Find the oxidation number of chromium in K₂Cr₂O₇ and of manganese in Mn₂O₇.",
        steps: [
          "K₂Cr₂O₇: \\(2(+1) + 2x + 7(-2) = 0\\), so \\(2x = 12\\) and \\(x = +6\\).",
          "Mn₂O₇: \\(2x + 7(-2) = 0\\), so \\(2x = 14\\) and \\(x = +7\\).",
        ],
        answer: "Cr is +6 in K₂Cr₂O₇; Mn is +7 in Mn₂O₇",
      },
      selfCheckExample: {
        prompt: "Find the oxidation number of vanadium in the ion VO₄³⁻.",
        steps: ["\\(x + 4(-2) = -3\\), so \\(x = +5\\)."],
        answer: "+5",
      },
      practiceSet: [
        { prompt: "Find the oxidation number of iron in FeCr₂O₄, taking chromium as +3.", answer: "+2, since \\(x + 2(+3) + 4(-2) = 0\\)" },
        { prompt: "Find the oxidation number of manganese in MnSO₄.", answer: "+2 (sulphate is −2)" },
        { prompt: "Find the oxidation number of chromium in CrO₃.", answer: "+6" },
      ],
      pyqExampleId: "a78b9389-66f7-4934-a33e-78532c113e03",
      traps: [
        {
          title: "Forgetting the potassium",
          body: "Count every atom of the formula. In potassium dichromate the two potassium atoms add +2; leave them out and chromium comes out as +7, which is wrong.",
        },
        {
          title: "Ignoring the charge of an ion",
          body: "For an ion the sum is the ion's charge, not zero. In CrO₄²⁻, \\(x - 8 = -2\\), so chromium is +6.",
        },
      ],
    },
  ],
};
