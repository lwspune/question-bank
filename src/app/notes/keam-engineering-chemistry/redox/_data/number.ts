import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_RD_NUMBER_NOTE: SubtopicNote = {
  subtopicName: "Oxidation Number",
  title: "Oxidation Number",
  oneLineDefinition:
    "Finding oxidation numbers and seeing which atom is oxidised or reduced.",
  whyItMatters:
    "10 questions: 5 from KEAM Pharmacy and 5 from KEAM Engineering (3 from 2026). The sum over all atoms must equal the charge.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecrd-find",
      name: "Finding the oxidation number",
      intuition:
        "Give every shared pair to the more electronegative atom. The charge that is left on an atom is its oxidation number.",
      definition:
        "- Free element: 0. Simple ion: its charge.\n" +
        "- F is always \\(-1\\). O is \\(-2\\), except \\(-1\\) in peroxides. H is \\(+1\\), except \\(-1\\) in metal hydrides.\n" +
        "- Group 1 is \\(+1\\), group 2 is \\(+2\\).\n" +
        "- The sum is 0 for a molecule and the charge for an ion.\n" +
        "- Chlorine: \\(-1\\) in \\(\\mathrm{HCl}\\), \\(+1\\) in \\(\\mathrm{HOCl}\\), \\(+3\\) in \\(\\mathrm{HClO_2}\\), \\(+5\\) in \\(\\mathrm{HClO_3}\\), \\(+7\\) in \\(\\mathrm{HClO_4}\\).\n" +
        "- An average can be a fraction, as in \\(\\mathrm{S_4O_6^{2-}}\\) and \\(\\mathrm{Fe_3O_4}\\).\n" +
        "- With fluorine oxygen is positive: +2 in \\(\\mathrm{OF_2}\\), +1 in \\(\\mathrm{O_2F_2}\\). In superoxides such as \\(\\mathrm{RbO_2}\\) it is \\(-\\dfrac12\\).\n" +
        "- Stock notation writes the number after the metal: \\(\\mathrm{MnO_2}\\) is manganese(IV) oxide, \\(\\mathrm{Tl_2O}\\) thallium(I) oxide.",
      visualizationSlug: "cet-oxidation-ladder",
      formula: {
        label: "The sum rule",
        latex: "\\sum(\\text{oxidation numbers})=\\text{charge}",
      },
      authoredExample: {
        prompt: "Find the oxidation number of Mn in \\(\\mathrm{MnO_4^-}\\).",
        steps: [
          "\\(x+4(-2)=-1\\).",
        ],
        answer: "+7",
      },
      selfCheckExample: {
        prompt: "Find the average oxidation number of iron in \\(\\mathrm{Fe_3O_4}\\).",
        steps: [
          "\\(3x-8=0\\).",
        ],
        answer: "\\(+\\dfrac83\\)",
      },
      practiceSet: [
        { prompt: "Cr in \\(\\mathrm{Cr_2O_7^{2-}}\\)?", answer: "+6" },
        { prompt: "S in \\(\\mathrm{S_2O_3^{2-}}\\), average?", answer: "+2" },
        { prompt: "O in \\(\\mathrm{H_2O_2}\\)?", answer: "−1" },
        { prompt: "N in \\(\\mathrm{NH_4^+}\\)?", answer: "−3" },
      ],
      pyqExampleId: "602db49e-d122-4ea8-8b0f-653740a5c873",
      traps: [
        {
          title: "Charge of the ion left out",
          body: "For an ion the sum is not zero. Leaving out the charge of tetrathionate would give \\(+3\\), which is an option.",
        },
        {
          title: "Sum over all atoms",
          body: "The sum over all atoms of an ion is simply its charge. No calculation is needed.",
        },
        {
          title: "Chlorides",
          body: "In a chloride such as \\(\\mathrm{SiCl_4}\\) chlorine is \\(-1\\), whatever the other atom is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecrd-change",
      name: "Change of oxidation number and disproportionation",
      intuition:
        "Compare the same element on both sides. A rise is oxidation, a fall is reduction.",
      definition:
        "- **Oxidising agent**: is itself reduced. **Reducing agent**: is itself oxidised.\n" +
        "- **Disproportionation**: one element in one state goes both up and down.\n" +
        "- Examples: \\(\\mathrm{2H_2O_2}\\rightarrow \\mathrm{2H_2O}+\\mathrm{O_2}\\) and \\(\\mathrm{Cl_2}+\\mathrm{2OH^-}\\rightarrow \\mathrm{Cl^-}+\\mathrm{ClO^-}+\\mathrm{H_2O}\\).\n" +
        "- \\(\\mathrm{2HgCl_2}+\\mathrm{SnCl_2}\\rightarrow \\mathrm{Hg_2Cl_2}+\\mathrm{SnCl_4}\\): Hg goes from \\(+2\\) to \\(+1\\), Sn from \\(+2\\) to \\(+4\\).",
      visualizationSlug: "ssc-redox-numbers",
      formula: {
        label: "Both must happen",
        latex: "\\text{electrons lost}=\\text{electrons gained}",
      },
      authoredExample: {
        prompt: "In \\(\\mathrm{3Cl_2}+\\mathrm{6OH^-}\\rightarrow \\mathrm{5Cl^-}+\\mathrm{ClO_3^-}+\\mathrm{3H_2O}\\), how does the oxidation number of chlorine change?",
        steps: [
          "It starts at 0. In \\(\\mathrm{Cl^-}\\) it is \\(-1\\). In \\(\\mathrm{ClO_3^-}\\): \\(x-6=-1\\), so \\(+5\\).",
        ],
        answer: "0 to −1 and 0 to +5",
      },
      selfCheckExample: {
        prompt: "In \\(\\mathrm{Zn}+\\mathrm{CuSO_4}\\rightarrow \\mathrm{ZnSO_4}+\\mathrm{Cu}\\), which is the oxidising agent?",
        steps: [
          "Cu goes from \\(+2\\) to 0, so it is reduced.",
        ],
        answer: "\\(\\mathrm{CuSO_4}\\)",
      },
      practiceSet: [
        { prompt: "P in \\(\\mathrm{PH_3}\\)?", answer: "−3" },
        { prompt: "Hg in \\(\\mathrm{Hg_2Cl_2}\\)?", answer: "+1" },
        { prompt: "Fe in \\(\\mathrm{K_4[Fe(CN)_6]}\\)?", answer: "+2" },
        { prompt: "Can fluorine disproportionate?", answer: "no" },
      ],
      pyqExampleId: "40facead-0a70-4607-9855-8c0173654635",
      traps: [
        {
          title: "Hydrogens in the oxyanion",
          body: "Count each H as \\(+1\\) in \\(\\mathrm{H_2PO_2^-}\\) before solving. Leaving them out changes the answer.",
        },
        {
          title: "Mercury(I) is a pair",
          body: "\\(\\mathrm{Hg_2Cl_2}\\) holds \\(\\mathrm{Hg_2^{2+}}\\), so each mercury is \\(+1\\).",
        },
        {
          title: "Agent and process",
          body: "The substance that is reduced is the oxidising agent. The words cross over.",
        },
      ],
    },
  ],
};
