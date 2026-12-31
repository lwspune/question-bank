import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Configuration, Oxidation States and Compounds",
  title: "Configuration, Oxidation States and Compounds",
  oneLineDefinition:
    "Write ion configurations, find magnetic moments and recall reactions of permanganate.",
  whyItMatters:
    "5 questions, 3 of them EASY. Counting unpaired electrons answers most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcdf-moment",
      name: "Unpaired electrons and magnetic moment",
      intuition:
        "Each unpaired electron behaves like a small magnet. The count of them fixes the moment.",
      definition:
        "- To form an ion, remove **4s** electrons **before** 3d.\n" +
        "- Fill the five d orbitals singly first, then pair (Hund).\n" +
        "- Unpaired for \\(d^n\\): \\(n\\) when \\(n\\le5\\), and \\(10-n\\) when \\(n>5\\).\n" +
        "- \\(\\mu=\\sqrt{n(n+2)}\\) BM: 0, 1.73, 2.83, 3.87, 4.90, 5.92 for 0 to 5.\n" +
        "- Equal unpaired numbers give equal spin only moments.",
      visualizationSlug: "neet-spin-only-moment",
      formula: {
        label: "Spin only magnetic moment",
        latex: "\\mu=\\sqrt{n(n+2)}\\ \\text{BM}",
      },
      authoredExample: {
        prompt: "Find the magnetic moment of \\(\\mathrm{Ti^{2+}}\\).",
        steps: [
          "Ti is \\(3d^24s^2\\), so the ion is \\(3d^2\\).",
          "\\(n=2\\).",
        ],
        answer: "2.83 BM",
      },
      selfCheckExample: {
        prompt: "Which has a larger moment, \\(\\mathrm{Cu^{2+}}\\) or \\(\\mathrm{Co^{3+}}\\) (high spin)?",
        steps: [
          "\\(\\mathrm{Cu^{2+}}\\) is \\(d^9\\), 1 unpaired.",
          "High spin \\(\\mathrm{Co^{3+}}\\) is \\(d^6\\), 4 unpaired.",
        ],
        answer: "\\(\\mathrm{Co^{3+}}\\)",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in \\(\\mathrm{Cr^{3+}}\\)?", answer: "3" },
        { prompt: "d count of \\(\\mathrm{Cu^+}\\)?", answer: "10" },
        { prompt: "Moment of \\(\\mathrm{Sc^{3+}}\\)?", answer: "zero" },
        { prompt: "Which leaves first in Ni, 4s or 3d?", answer: "4s" },
      ],
      pyqExampleId: "59f86bc6-ff18-452a-8be2-f7720084dd80",
      traps: [
        {
          title: "3d removed first",
          body: "In a positive ion the 4s electrons leave first, even though 4s filled first.",
        },
        {
          title: "Pairing from the start",
          body: "Do not pair electrons while there is an empty d orbital.",
        },
        {
          title: "Lower charge ion",
          body: "A \\(+1\\) ion may still keep one 4s electron. It adds to the unpaired count.",
        },
        {
          title: "Rounding",
          body: "Options are often rounded. Choose the nearest whole number.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcdf-compare",
      name: "Comparing moments of several ions",
      intuition:
        "Write the unpaired number under each ion. Then group the equal ones.",
      definition:
        "- Ions with the same number of unpaired electrons have about the same moment.\n" +
        "- \\(d^n\\) and \\(d^{10-n}\\) have the same number of unpaired electrons.\n" +
        "- Read what is counted: **pairs**, **groups** or **species** that have a partner.\n" +
        "- Ions with no partner are not counted.",
      formula: {
        label: "Matching d counts",
        latex: "n_{unpaired}(d^x)=n_{unpaired}(d^{10-x})",
      },
      authoredExample: {
        prompt: "How many of \\(\\mathrm{Ti^{3+}}\\), \\(\\mathrm{Cu^{2+}}\\), \\(\\mathrm{V^{3+}}\\), \\(\\mathrm{Ni^{2+}}\\) and \\(\\mathrm{Zn^{2+}}\\) share their moment with another?",
        steps: [
          "Unpaired: 1, 1, 2, 2, 0.",
          "\\(\\mathrm{Ti^{3+}}\\) with \\(\\mathrm{Cu^{2+}}\\), \\(\\mathrm{V^{3+}}\\) with \\(\\mathrm{Ni^{2+}}\\).",
        ],
        answer: "4",
      },
      selfCheckExample: {
        prompt: "Do \\(\\mathrm{Mn^{2+}}\\) and \\(\\mathrm{Cr^{+}}\\) have the same moment?",
        steps: [
          "Both are \\(d^5\\).",
        ],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in \\(d^3\\) and \\(d^7\\)?", answer: "3 each" },
        { prompt: "Same moment as \\(d^1\\): which other count?", answer: "\\(d^9\\)" },
        { prompt: "Unpaired in \\(d^0\\)?", answer: "0" },
        { prompt: "Unpaired in \\(d^6\\) (high spin)?", answer: "4" },
      ],
      pyqExampleId: "bc1b036d-bdf2-49e2-9cc2-4af16c1c845b",
      traps: [
        {
          title: "Counting pairs instead of species",
          body: "Two matching pairs hold four species. Answer what is asked.",
        },
        {
          title: "Lone ion included",
          body: "An ion with a unique count does not belong to any matched group.",
        },
        {
          title: "Charge ignored",
          body: "The same metal with a different charge has a different d count.",
        },
        {
          title: "Diamagnetic ions",
          body: "Ions with no unpaired electrons have zero moment. They match only each other.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcdf-permanganate",
      name: "Potassium permanganate on heating",
      intuition:
        "Strong heat makes permanganate lose oxygen. Manganese comes down from +7.",
      definition:
        "- \\(\\mathrm{KMnO_4}\\) is dark purple; Mn is in the \\(+7\\) state.\n" +
        "- Heated strongly, it gives oxygen and two manganese compounds: one with Mn \\(+6\\) and one with Mn \\(+4\\).\n" +
        "- \\(\\mathrm{K_2MnO_4}\\) (manganate) is **green**.\n" +
        "- \\(\\mathrm{MnO_2}\\) is a black solid.\n" +
        "- In acid it oxidises and becomes colourless \\(\\mathrm{Mn^{2+}}\\).",
      formula: {
        label: "Oxidation states of manganese in its compounds",
        latex: "\\begin{aligned}KMnO_4&:+7\\\\K_2MnO_4&:+6\\\\MnO_2&:+4\\end{aligned}",
      },
      authoredExample: {
        prompt: "Find the change in oxidation number of Mn when \\(\\mathrm{KMnO_4}\\) forms \\(\\mathrm{MnO_2}\\).",
        steps: [
          "\\(+7\\) to \\(+4\\).",
        ],
        answer: "3 units",
      },
      selfCheckExample: {
        prompt: "What colour is manganate and what is the state of Mn in it?",
        steps: [
          "\\(\\mathrm{K_2MnO_4}\\) has \\(2+x-8=0\\).",
        ],
        answer: "Green, \\(+6\\)",
      },
      practiceSet: [
        { prompt: "Oxidation state of Mn in \\(\\mathrm{MnO_4^-}\\)?", answer: "\\(+7\\)" },
        { prompt: "Colour of \\(\\mathrm{KMnO_4}\\)?", answer: "purple" },
        { prompt: "Ore used to make \\(\\mathrm{KMnO_4}\\)?", answer: "pyrolusite, \\(\\mathrm{MnO_2}\\)" },
        { prompt: "Gas given off on heating?", answer: "oxygen" },
      ],
      pyqExampleId: "eb28e864-1f42-4590-a4d3-fd35b2218613",
      traps: [
        {
          title: "Wrong manganese product",
          body: "Two manganese compounds form. Check that the states make sense with the oxygen released.",
        },
        {
          title: "Ozone",
          body: "Thermal decomposition gives ordinary oxygen, not ozone.",
        },
        {
          title: "Potassium oxide",
          body: "Potassium stays in the manganate. It does not split off as an oxide.",
        },
        {
          title: "Colour mix up",
          body: "Manganate is green and permanganate is purple.",
        },
      ],
    },
  ],
};
