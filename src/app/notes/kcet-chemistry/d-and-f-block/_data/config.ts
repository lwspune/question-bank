import type { SubtopicNote } from "@/app/notes/_types";

export const KCC_DF_CONFIG_NOTE: SubtopicNote = {
  subtopicName: "Configuration, Oxidation States and Magnetism",
  title: "Configuration, Oxidation States and Magnetism",
  oneLineDefinition:
    "What the number of d electrons tells about an atom or ion.",
  whyItMatters:
    "10 questions: 5 EASY and 5 MODERATE.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kccdf-electrons",
      name: "Electronic configuration and melting points",
      intuition:
        "Half-filled and full d sets are a little more stable, so chromium and copper move one electron from 4s to 3d.",
      definition:
        "- General: \\((n-1)d^{1-10}ns^{1-2}\\).\n" +
        "- **Exceptions**: Cr \\(3d^54s^1\\), Cu \\(3d^{10}4s^1\\), Ag \\(4d^{10}5s^1\\), Au \\(5d^{10}6s^1\\), Pd \\(4d^{10}\\).\n" +
        "- **Group 12** (Zn, Cd, Hg, Cn): \\((n-1)d^{10}ns^2\\). Not counted as transition elements, as the d set is full in atom and ions.\n" +
        "- More unpaired d electrons give stronger metallic bonds and a higher **melting point**.\n" +
        "- In 3d: rises to V and Cr, dips at **Mn**, rises at Fe, and is lowest at Zn. Tungsten has the highest of all metals.",
      formula: {
        label: "Group 12",
        latex: "(n-1)d^{10}\\,ns^2",
      },
      authoredExample: {
        prompt: "Write the configurations of Cr and \\(\\mathrm{Cr^{3+}}\\).",
        steps: [
          "Cr: \\([Ar]3d^54s^1\\).",
          "Take away the 4s electron, then two of 3d.",
        ],
        answer: "\\([Ar]3d^54s^1\\) and \\([Ar]3d^3\\)",
      },
      selfCheckExample: {
        prompt: "Why is zinc soft and low melting?",
        steps: [
          "Its d electrons are all paired, so they take no part in the metallic bond.",
        ],
        answer: "Full 3d set",
      },
      practiceSet: [
        { prompt: "Configuration of gold: 6s electrons?", answer: "1" },
        { prompt: "Unpaired electrons in Cr atom?", answer: "6" },
        { prompt: "Higher melting: Mn or Fe?", answer: "Fe" },
        { prompt: "Is mercury a transition element by the definition?", answer: "no" },
      ],
      pyqExampleId: "3c40bd20-8380-4aa2-9264-6661285f5eaf",
      traps: [
        {
          title: "One or both",
          body: "\"Both do not have\" can be read in two ways. In 2023 the pair Cu, Zn was the answer, as only one of them has the configuration. In 2025 it was Ag, Cu, where neither has it.",
        },
        {
          title: "V and Cr are almost equal",
          body: "Their melting points differ by about 3 K, and V is a little higher. So the safe true statement in the 2023 question is Cr > Mn, which is KEA's answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccdf-states",
      name: "Oxidation states",
      intuition:
        "The 4s and 3d electrons have close energies, so a metal can lose different numbers of them.",
      definition:
        "- Highest state in 3d: rises to **Mn (+7)**, then falls.\n" +
        "- In its highest state a metal can only be reduced, so it is an **oxidising agent**: \\(\\mathrm{KMnO_4}\\), \\(\\mathrm{K_2Cr_2O_7}\\).\n" +
        "- In low states it is reducing: \\(\\mathrm{Cr^{2+}}\\), \\(\\mathrm{Fe^{2+}}\\).\n" +
        "- **Oxygen** can form double bonds, so it brings out higher states than fluorine: \\(\\mathrm{Mn_2O_7}\\) but \\(\\mathrm{MnF_4}\\).\n" +
        "- **Down a group the high state gets more stable**: Cr(VI) oxidises, Mo(VI) and W(VI) do not.\n" +
        "- Sc shows only \\(+3\\), Zn only \\(+2\\).",
      visualizationSlug: "jee-3d-oxidation-states",
      formula: {
        label: "Down group 6",
        latex: "\\mathrm{\\text{stability: }Cr(VI)<Mo(VI)<W(VI)}",
      },
      authoredExample: {
        prompt: "Which is the stronger oxidising agent, \\(\\mathrm{CrO_3}\\) or \\(\\mathrm{WO_3}\\)?",
        steps: [
          "The +6 state is less stable for chromium.",
        ],
        answer: "\\(\\mathrm{CrO_3}\\)",
      },
      selfCheckExample: {
        prompt: "\\(\\mathrm{Mn^{3+}}\\) is a strong oxidising agent. Which ion does it want to become?",
        steps: [
          "\\(\\mathrm{Mn^{2+}}\\) has the stable \\(3d^5\\) set.",
        ],
        answer: "\\(\\mathrm{Mn^{2+}}\\)",
      },
      practiceSet: [
        { prompt: "Highest state of chromium?", answer: "+6" },
        { prompt: "Only state of scandium in compounds?", answer: "+3" },
        { prompt: "Is permanganate oxidising or reducing?", answer: "oxidising" },
        { prompt: "State of Mn in \\(\\mathrm{Mn_2O_7}\\)?", answer: "+7" },
      ],
      pyqExampleId: "0868754c-0c4d-4617-aba8-f3e5bf3901ba",
      traps: [
        {
          title: "More electronegative, so higher",
          body: "Fluorine is more electronegative than oxygen, which is true but not the reason. The number of bonds that each atom can form is.",
        },
        {
          title: "Molybdenum hidden among chromium",
          body: "Three options are Cr(VI). The one with another metal from the same group is the odd one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kccdf-magnet",
      name: "Magnetic moment and colour",
      intuition:
        "Each unpaired electron is a tiny magnet. Unpaired d electrons can also jump inside the d set and take in light.",
      definition:
        "- \\(\\mu=\\sqrt{n(n+2)}\\) BM, \\(n\\) = unpaired electrons.\n" +
        "- \\(n=1\\): 1.73. 2: 2.84. 3: 3.87. 4: 4.90. 5: 5.92.\n" +
        "- **Ions**: \\(\\mathrm{Ti^{3+}}\\) \\(d^1\\), \\(\\mathrm{V^{3+}}\\) \\(d^2\\), \\(\\mathrm{Cr^{3+}}\\) \\(d^3\\), \\(\\mathrm{Cr^{2+}}\\) and \\(\\mathrm{Mn^{3+}}\\) \\(d^4\\), \\(\\mathrm{Mn^{2+}}\\) and \\(\\mathrm{Fe^{3+}}\\) \\(d^5\\), \\(\\mathrm{Fe^{2+}}\\) \\(d^6\\), \\(\\mathrm{Co^{2+}}\\) \\(d^7\\), \\(\\mathrm{Ni^{2+}}\\) \\(d^8\\), \\(\\mathrm{Cu^{2+}}\\) \\(d^9\\).\n" +
        "- **Colourless**: \\(d^0\\) (\\(\\mathrm{Sc^{3+}}\\), \\(\\mathrm{Ti^{4+}}\\)) and \\(d^{10}\\) (\\(\\mathrm{Zn^{2+}}\\), \\(\\mathrm{Cu^+}\\)).\n" +
        "- Colour is due to a **d-d transition**.",
      visualizationSlug: "jee-spin-only-moment",
      formula: {
        label: "Spin-only moment",
        latex: "\\mu=\\sqrt{n(n+2)}\\ \\text{BM}",
      },
      authoredExample: {
        prompt: "Find the spin-only moment of \\(\\mathrm{Co^{2+}}\\).",
        steps: [
          "\\(3d^7\\): 3 unpaired.",
          "\\(\\sqrt{3\\times5}\\).",
        ],
        answer: "3.87 BM",
      },
      selfCheckExample: {
        prompt: "An ion of the 3d series with charge +2 has moment 5.92 BM. Name the metal.",
        steps: [
          "5 unpaired electrons, so 3d⁵.",
          "Two more electrons were lost: 25 in all.",
        ],
        answer: "Manganese",
      },
      practiceSet: [
        { prompt: "Unpaired electrons in \\(\\mathrm{Ni^{2+}}\\)?", answer: "2" },
        { prompt: "Is \\(\\mathrm{Cu^+}\\) coloured in solution?", answer: "no" },
        { prompt: "Moment of \\(\\mathrm{Zn^{2+}}\\)?", answer: "0" },
        { prompt: "Unpaired electrons in \\(\\mathrm{Fe^{3+}}\\)?", answer: "5" },
      ],
      pyqExampleId: "b83126fd-ffa6-4184-8eb5-2252cc4f6ce7",
      traps: [
        {
          title: "Taking 3d electrons first",
          body: "For \\(\\mathrm{Cr^{2+}}\\) remove the 4s electron and one 3d electron: \\(3d^4\\). For \\(\\mathrm{Fe^{2+}}\\) the two 4s electrons go: \\(3d^6\\).",
        },
        {
          title: "More electrons, fewer unpaired",
          body: "\\(\\mathrm{Fe^{2+}}\\) has six d electrons but only four unpaired ones. After \\(d^5\\) pairing starts.",
        },
        {
          title: "Both must be colourless",
          body: "\\(\\mathrm{Ti^{4+}}\\) and \\(\\mathrm{Zn^{2+}}\\) are colourless, but each was paired with a coloured ion. Check the two ions of the option.",
        },
      ],
    },
  ],
};
