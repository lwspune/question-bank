import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_RD_NUMBER_NOTE: SubtopicNote = {
  subtopicName: "Oxidation Number",
  title: "Oxidation Number",
  oneLineDefinition:
    "Rules for the oxidation number, and the compounds that need care.",
  whyItMatters:
    "3 questions, from 2022, 2023 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccrd-rules",
      name: "Rules, peroxides and superoxides",
      intuition:
        "Give both electrons of each bond to the more electronegative atom. The charge left on an atom is its oxidation number.",
      definition:
        "- Element: 0. F: \\(-1\\) always. Group 1: \\(+1\\). Group 2: \\(+2\\).\n" +
        "- H: \\(+1\\), but \\(-1\\) in metal hydrides.\n" +
        "- O: \\(-2\\). **Peroxide** (\\(\\mathrm{H_2O_2}\\), \\(\\mathrm{Na_2O_2}\\)): \\(-1\\). **Superoxide** (\\(\\mathrm{KO_2}\\), \\(\\mathrm{RbO_2}\\)): \\(-\\dfrac12\\). In \\(\\mathrm{OF_2}\\): \\(+2\\).\n" +
        "- The sum is 0 for a molecule, and the charge for an ion.\n" +
        "- **Stock notation**: the number in Roman figures, as in \\(\\mathrm{MnO_2}\\) = Mn(IV) oxide.\n" +
        "- Sulphur cannot go above \\(+6\\), nitrogen above \\(+5\\).",
      visualizationSlug: "cet-oxidation-ladder",
      formula: {
        label: "Sum rule",
        latex: "\\sum(\\text{oxidation numbers})=\\text{charge on the species}",
      },
      authoredExample: {
        prompt: "Find the oxidation number of S in \\(\\mathrm{H_2SO_5}\\), which has one peroxide link.",
        steps: [
          "Two oxygens at \\(-1\\), three at \\(-2\\).",
          "\\(2+x-2-6=0\\).",
        ],
        answer: "+6",
      },
      selfCheckExample: {
        prompt: "Find the oxidation number of Cr in \\(\\mathrm{K_2Cr_2O_7}\\).",
        steps: [
          "\\(2+2x-14=0\\).",
        ],
        answer: "+6",
      },
      practiceSet: [
        { prompt: "Mn in \\(\\mathrm{KMnO_4}\\)?", answer: "+7" },
        { prompt: "O in \\(\\mathrm{Na_2O_2}\\)?", answer: "−1" },
        { prompt: "Au in \\(\\mathrm{HAuCl_4}\\)?", answer: "+3" },
        { prompt: "H in \\(\\mathrm{NaH}\\)?", answer: "−1" },
      ],
      pyqExampleId: "2a59820e-f590-43f9-a58a-56edb59906e0",
      traps: [
        {
          title: "+7 for sulphur",
          body: "If all eight oxygens in \\(\\mathrm{H_2S_2O_8}\\) are taken as \\(-2\\), S comes out as \\(+7\\). That is above its group limit, so look for a peroxide link.",
        },
        {
          title: "Manganese in the wrong state",
          body: "\\(\\mathrm{MnO_2}\\) was written with Mn(II). The oxygen here is an ordinary oxide, so Mn is \\(+4\\).",
        },
        {
          title: "Peroxide or superoxide",
          body: "\\(\\mathrm{RbO_2}\\) has one metal ion at \\(+1\\) and two oxygens, so each is \\(-\\dfrac12\\). In a peroxide such as \\(\\mathrm{Rb_2O_2}\\) each is \\(-1\\).",
        },
        {
          title: "Fractions are allowed",
          body: "An oxidation number is an average, so a value of \\(-\\dfrac12\\) is not an error.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccrd-two",
      name: "One element in two oxidation states",
      intuition:
        "An average can hide two different values. If the compound is made of two ions, work out each ion by itself.",
      definition:
        "- \\(\\mathrm{NH_4NO_3}\\): N is \\(-3\\) in \\(\\mathrm{NH_4^+}\\) and \\(+5\\) in \\(\\mathrm{NO_3^-}\\).\n" +
        "- \\(\\mathrm{Fe_3O_4}\\): Fe is \\(+2\\) and \\(+3\\), average \\(\\dfrac83\\).\n" +
        "- \\(\\mathrm{S_4O_6^{2-}}\\): two S at \\(+5\\) and two at 0, average 2.5.\n" +
        "- \\(\\mathrm{CaOCl_2}\\): Cl is \\(-1\\) and \\(+1\\).\n" +
        "- \\(\\mathrm{N_2H_4}\\): both N are \\(-2\\). \\(\\mathrm{N_3H}\\): average \\(-\\dfrac13\\). Urea: both N are \\(-3\\).",
      formula: {
        label: "Split the salt",
        latex: "\\mathrm{NH_4NO_3\\to NH_4^+\\,(-3)\\ \\text{and}\\ NO_3^-\\,(+5)}",
      },
      authoredExample: {
        prompt: "Find the oxidation numbers of N in \\(\\mathrm{NH_4NO_2}\\).",
        steps: [
          "\\(\\mathrm{NH_4^+}\\): \\(x+4=1\\), so \\(-3\\).",
          "\\(\\mathrm{NO_2^-}\\): \\(x-4=-1\\), so \\(+3\\).",
        ],
        answer: "−3 and +3",
      },
      selfCheckExample: {
        prompt: "Find the average oxidation number of S in \\(\\mathrm{Na_2S_4O_6}\\).",
        steps: [
          "\\(2+4x-12=0\\).",
        ],
        answer: "+2.5",
      },
      practiceSet: [
        { prompt: "N in \\(\\mathrm{NH_4^+}\\)?", answer: "−3" },
        { prompt: "N in \\(\\mathrm{N_2H_4}\\)?", answer: "−2" },
        { prompt: "Average for Fe in \\(\\mathrm{Fe_3O_4}\\)?", answer: "\\(+\\dfrac83\\)" },
        { prompt: "N in \\(\\mathrm{NO_3^-}\\)?", answer: "+5" },
      ],
      pyqExampleId: "d2f05a17-48e8-401b-ba0e-55c1255ddc53",
      traps: [
        {
          title: "Average for ammonium nitrate",
          body: "Taken as a whole, \\(\\mathrm{N_2H_4O_3}\\) gives \\(+1\\) for N. No nitrogen in it has that value.",
        },
        {
          title: "Two atoms are not two states",
          body: "Hydrazine and urea both have two nitrogen atoms, but the two are alike, so there is one oxidation state.",
        },
        {
          title: "Formula written twice",
          body: "If one element is written in two places in a formula, that is a hint to check the parts apart. In urea, though, both parts are the same group.",
        },
      ],
    },
  ],
};
