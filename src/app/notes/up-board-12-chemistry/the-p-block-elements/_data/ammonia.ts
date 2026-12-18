import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_PB_AMMONIA_NOTE: SubtopicNote = {
  subtopicName: "Ammonia",
  title: "Ammonia: Haber Process and Properties",
  oneLineDefinition:
    "Ammonia in the laboratory and by the Haber process, why it is basic, and its complexes with copper and silver ions.",
  whyItMatters:
    "3 questions, all from the 2023 UP Board paper: the Haber process with a flow diagram and the reactions of ammonia with Cu²⁺ and Ag⁺ ions, the equation for ammonium chloride with calcium hydroxide, and why ammonia is basic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "upcpb-ammonia",
      name: "Haber process and the basic nature of ammonia",
      intuition:
        "Nitrogen and hydrogen join to make ammonia with a release of heat and a drop from four gas molecules to two. So high pressure helps, and a low temperature would help too, except that the reaction would then crawl; a moderate temperature with an iron catalyst is the compromise. Once made, ammonia keeps a lone pair on its nitrogen, which it gives to a proton or a metal ion.",
      definition:
        "- **Laboratory:** an ammonium salt is heated with a base: \\(2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\rightarrow 2\\text{NH}_3 + 2\\text{H}_2\\text{O} + \\text{CaCl}_2\\).\n" +
        "- **Haber process:** \\(\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)\\), ΔfH° = −46.1 kJ mol⁻¹. Conditions: about 200 atm, about 700 K, iron oxide catalyst with K₂O and Al₂O₃ as promoters.\n" +
        "- **Flow diagram, in order:** N₂ and H₂ (1 : 3) → compressor → catalyst chamber → cooler, where NH₃ liquefies → unreacted gases pumped back.\n" +
        "- **Basic nature:** the lone pair on nitrogen accepts a proton: \\(\\text{NH}_3 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{NH}_4^{+} + \\text{OH}^{-}\\). It turns red litmus blue and forms salts with acids.\n" +
        "- **As a ligand:** \\(\\text{Cu}^{2+} + 4\\text{NH}_3 \\rightarrow [\\text{Cu(NH}_3)_4]^{2+}\\) (deep blue); \\(\\text{AgCl(s)} + 2\\text{NH}_3 \\rightarrow [\\text{Ag(NH}_3)_2]\\text{Cl}\\) (dissolves).",
      formula: {
        label: "Haber process",
        latex: "\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g),\\ \\ \\Delta_f H^\\circ = -46.1\\,\\text{kJ mol}^{-1}",
      },
      authoredExample: {
        prompt: "Why are high pressure and a moderate temperature used in the Haber process?",
        steps: [
          "Four moles of gas give two moles, so high pressure shifts the equilibrium toward ammonia (Le Chatelier).",
          "The forward reaction is exothermic, so a low temperature favours ammonia, but it makes the reaction too slow.",
          "About 700 K with an iron catalyst gives a good yield at a useful rate.",
        ],
        answer: "Pressure: fewer gas molecules on the product side; temperature: a compromise between yield and rate",
      },
      selfCheckExample: {
        prompt: "What do you see when ammonia solution is added to copper sulphate solution in excess?",
        steps: ["Ammonia gives its lone pair to Cu²⁺ ions.", "\\(\\text{Cu}^{2+} + 4\\text{NH}_3 \\rightarrow [\\text{Cu(NH}_3)_4]^{2+}\\)."],
        answer: "A deep blue solution of the tetraamminecopper(II) ion",
      },
      practiceSet: [
        { prompt: "Name the catalyst and the promoters in the Haber process.", answer: "Iron oxide; K₂O and Al₂O₃" },
        { prompt: "Why does silver chloride dissolve in ammonia solution?", answer: "It forms the soluble complex [Ag(NH₃)₂]Cl" },
        { prompt: "Why is ammonia a Lewis base?", answer: "The lone pair on its nitrogen can be donated" },
      ],
      pyqExampleId: "a9723a4b-0739-472f-b77d-700c6a8e80fd",
      traps: [
        {
          title: "High temperature for more ammonia",
          body: "The reaction is exothermic, so heating lowers the yield. The temperature is kept only high enough for a useful rate.",
        },
        {
          title: "Ammonia as an Arrhenius base",
          body: "NH₃ has no OH group of its own; it is basic because its lone pair takes a proton from water, leaving OH⁻.",
        },
      ],
    },
  ],
};
