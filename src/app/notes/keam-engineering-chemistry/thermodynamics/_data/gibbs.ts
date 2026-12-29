import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_CT_GIBBS_NOTE: SubtopicNote = {
  subtopicName: "Entropy and Gibbs Energy",
  title: "Entropy and Gibbs Energy",
  oneLineDefinition:
    "Sign and size of entropy changes, and when a reaction is spontaneous.",
  whyItMatters:
    "14 questions: 3 from KEAM Pharmacy and 11 from KEAM Engineering (4 from 2026). Count the moles of gas first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecct-entropy",
      name: "Entropy change",
      intuition:
        "Entropy measures disorder. Gas has far more of it than liquid or solid, so the change in gas moles usually fixes the sign.",
      definition:
        "- Solid \\(<\\) liquid \\(<\\) gas.\n" +
        "- Positive: melting, boiling, more moles of gas, breaking of molecules into atoms.\n" +
        "- Negative: condensing, freezing, precipitation, fewer moles of gas.\n" +
        "- Phase change at its own temperature: \\(\\Delta S=\\dfrac{\\Delta H}{T}\\).\n" +
        "- \\(\\Delta_rS^\\circ=\\sum S^\\circ(\\text{products})-\\sum S^\\circ(\\text{reactants})\\). The entropy of an element is not zero.",
      formula: {
        label: "Phase change",
        latex: "\\Delta S=\\dfrac{\\Delta_{vap}H}{T_b}",
      },
      authoredExample: {
        prompt: "Ice melts at 273 K with \\(\\Delta_{fus}H=6.0\\) kJ/mol. Find \\(\\Delta S\\).",
        steps: [
          "\\(\\dfrac{6000}{273}\\).",
        ],
        answer: "about +22 J/(K mol)",
      },
      selfCheckExample: {
        prompt: "Sign of \\(\\Delta S\\) for \\(\\mathrm{2CO(g)}+\\mathrm{O_2(g)}\\rightarrow \\mathrm{2CO_2(g)}\\)?",
        steps: [
          "3 mol of gas become 2 mol.",
        ],
        answer: "Negative",
      },
      practiceSet: [
        { prompt: "Sublimation of iodine: sign?", answer: "positive" },
        { prompt: "A salt forms as a precipitate from ions: sign?", answer: "negative" },
        { prompt: "Highest entropy: ice, water or steam?", answer: "steam" },
        { prompt: "Unit of molar entropy?", answer: "J/(K mol)" },
      ],
      pyqExampleId: "1b25e6b7-e133-43f7-af77-6db0b1490abb",
      traps: [
        {
          title: "Celsius in the formula",
          body: "Dividing by the temperature in Celsius gives a value about ten times too large, and it is printed.",
        },
        {
          title: "Elements have entropy",
          body: "For enthalpy of formation, elements count as zero. For entropy they do not, so include \\(\\mathrm{O_2}\\).",
        },
        {
          title: "A gas that stays a gas",
          body: "In \\(\\mathrm{C}+\\mathrm{O_2}\\rightarrow \\mathrm{CO_2}\\) the moles of gas do not change, so \\(\\Delta S\\) is close to zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecct-free",
      name: "Gibbs energy and spontaneity",
      intuition:
        "A reaction goes by itself when its Gibbs energy falls. Heat and disorder both have a say, and temperature decides how much disorder counts.",
      definition:
        "- \\(\\Delta G=\\Delta H-T\\Delta S\\). Spontaneous when \\(\\Delta G<0\\).\n" +
        "- \\(\\Delta H<0,\\Delta S>0\\): at all temperatures.\n" +
        "- \\(\\Delta H>0,\\Delta S>0\\): only at high temperature.\n" +
        "- \\(\\Delta H<0,\\Delta S<0\\): only at low temperature.\n" +
        "- \\(\\Delta H>0,\\Delta S<0\\): never.\n" +
        "- \\(\\Delta G^\\circ=-2.303RT\\log K\\). For \\(K<1\\) it is positive.",
      visualizationSlug: "cet-gibbs-sign",
      formula: {
        label: "Gibbs energy",
        latex: "\\Delta G=\\Delta H-T\\Delta S,\\qquad \\Delta G^\\circ=-2.303RT\\log K",
      },
      authoredExample: {
        prompt: "\\(\\Delta H=+30\\) kJ/mol and \\(\\Delta S=+100\\) J/(K mol). Above which temperature is the reaction spontaneous?",
        steps: [
          "\\(\\Delta G=0\\) at \\(T=\\dfrac{30000}{100}\\).",
        ],
        answer: "Above 300 K",
      },
      selfCheckExample: {
        prompt: "Find \\(\\Delta G\\) at 400 K for \\(\\Delta H=-20\\) kJ and \\(\\Delta S=-40\\) J/K.",
        steps: [
          "\\(-20+16\\).",
        ],
        answer: "−4 kJ",
      },
      practiceSet: [
        { prompt: "\\(\\Delta G\\) at equilibrium?", answer: "0" },
        { prompt: "\\(K=1\\): \\(\\Delta G^\\circ\\)?", answer: "0" },
        { prompt: "\\(K=10^3\\): sign of \\(\\Delta G^\\circ\\)?", answer: "negative" },
        { prompt: "\\(\\Delta H>0,\\ \\Delta S<0\\): spontaneous?", answer: "never" },
      ],
      pyqExampleId: "eb31ec37-9021-483d-a847-0a721202072e",
      traps: [
        {
          title: "Joule and kilojoule",
          body: "Change \\(\\Delta S\\) into kJ/K before you multiply. A small error in the product also changes the sign when the two terms are close.",
        },
        {
          title: "\\(K\\) below one",
          body: "\\(\\log K\\) is negative, so \\(\\Delta G^\\circ\\) is positive. The same number with a minus sign is printed.",
        },
        {
          title: "High temperature only",
          body: "\"Only at high temperature\" means that both \\(\\Delta H\\) and \\(\\Delta S\\) are positive, and \\(\\Delta G\\) is negative when it happens.",
        },
      ],
    },
  ],
};
