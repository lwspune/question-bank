import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_DINITROGEN_NOTE: SubtopicNote = {
  subtopicName: "Dinitrogen",
  title: "Dinitrogen: Preparation and Reactions",
  oneLineDefinition:
    "How dinitrogen is made in the laboratory and from ammonium compounds and azides, why it is unreactive, and its reactions with oxygen and with active metals.",
  whyItMatters:
    "7 questions, all from the 2023 UP Board paper, most of them one-line \"what happens when\" equations: ammonium chloride with sodium nitrite, sodium azide or ammonium chromate heated, lithium heated in nitrogen, and nitrogen heated with oxygen. One long answer asked the laboratory preparation with its reactions, and an MCQ asked which gas fills food packets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-dinitrogen",
      name: "Preparation and reactions of dinitrogen",
      intuition:
        "Every preparation of nitrogen breaks a compound that has nitrogen in two different oxidation states, or in a weak bond, and lets the nitrogen atoms pair up into N≡N, the most stable thing they can be. That same triple bond is why the gas, once made, hardly reacts: only very high temperatures or very reactive metals can break it.",
      definition:
        "- **Laboratory method:** an aqueous solution of ammonium chloride is warmed with sodium nitrite; the ammonium nitrite formed decomposes: \\(\\text{NH}_4\\text{Cl(aq)} + \\text{NaNO}_2(aq) \\rightarrow \\text{N}_2(g) + 2\\text{H}_2\\text{O(l)} + \\text{NaCl(aq)}\\). Traces of NO and HNO₃ are removed by passing the gas through aqueous H₂SO₄ with K₂Cr₂O₇.\n" +
        "- **From ammonium dichromate** on heating: \\((\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\Delta} \\text{N}_2 + 4\\text{H}_2\\text{O} + \\text{Cr}_2\\text{O}_3\\).\n" +
        "- **Very pure N₂** by heating sodium or barium azide: \\(\\text{Ba(N}_3)_2 \\rightarrow \\text{Ba} + 3\\text{N}_2\\).\n" +
        "- **Unreactive** at room temperature because of the high N≡N bond enthalpy (946 kJ mol⁻¹); so it is used to fill food packets and keep food from going rancid.\n" +
        "- **With active metals at high temperature** it forms ionic nitrides: \\(6\\text{Li} + \\text{N}_2 \\rightarrow 2\\text{Li}_3\\text{N}\\), \\(3\\text{Mg} + \\text{N}_2 \\rightarrow \\text{Mg}_3\\text{N}_2\\).\n" +
        "- **With oxygen** only at about 2000 K (electric arc): \\(\\text{N}_2 + \\text{O}_2 \\rightleftharpoons 2\\text{NO}\\). With H₂ at 773 K and a catalyst it gives ammonia (Haber process).",
      formula: {
        label: "Laboratory preparation",
        latex: "\\text{NH}_4\\text{Cl} + \\text{NaNO}_2 \\rightarrow \\text{N}_2 + 2\\text{H}_2\\text{O} + \\text{NaCl}",
      },
      authoredExample: {
        prompt: "What happens when ammonium dichromate is heated? Give the equation.",
        steps: [
          "Ammonium dichromate holds nitrogen at −3 and chromium at +6; on heating the ammonium is oxidised and the dichromate reduced.",
          "\\((\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\Delta} \\text{N}_2 + 4\\text{H}_2\\text{O} + \\text{Cr}_2\\text{O}_3\\).",
        ],
        answer: "Nitrogen gas, water vapour and green chromium(III) oxide are formed",
      },
      selfCheckExample: {
        prompt: "What is formed when magnesium burns in nitrogen?",
        steps: ["Magnesium is an active metal and forms an ionic nitride at high temperature.", "\\(3\\text{Mg} + \\text{N}_2 \\rightarrow \\text{Mg}_3\\text{N}_2\\)."],
        answer: "Magnesium nitride, Mg₃N₂",
      },
      practiceSet: [
        { prompt: "Why is dinitrogen so unreactive at room temperature?", answer: "Its N≡N triple bond has a very high bond enthalpy (946 kJ mol⁻¹)" },
        { prompt: "How is very pure nitrogen obtained?", answer: "By heating sodium or barium azide" },
        { prompt: "Under what condition does nitrogen combine with oxygen?", answer: "Only at about 2000 K, in an electric arc, giving NO" },
      ],
      pyqExampleId: "a6365775-3e7d-4956-8c1e-0043d659ce6c",
      traps: [
        {
          title: "Unbalanced nitride equations",
          body: "Lithium nitride is Li₃N, so six lithium atoms take one N₂: 6Li + N₂ → 2Li₃N. Check both sides before moving on.",
        },
        {
          title: "Nitrogen and oxygen at room temperature",
          body: "They do not react in air under ordinary conditions; NO forms only at very high temperature, as in lightning or an electric arc.",
        },
      ],
    },
  ],
};
