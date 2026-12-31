import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_TD_FIRST_LAW_NOTE: SubtopicNote = {
  subtopicName: "First Law and Processes",
  title: "First Law and Processes",
  oneLineDefinition:
    "Heat, work and internal energy, and the special gas processes.",
  whyItMatters:
    "5 questions, 1 of them EASY. Watch the signs and the units before anything else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitptd-work",
      name: "First law and work on a p-V diagram",
      intuition:
        "Internal energy is the gas's own store. Heat adds to it, and work done by the gas takes from it. On a p against V graph, work is the area under the path.",
      definition:
        "- \\(\\Delta U=Q-W_{by}=Q+W_{on}\\).\n" +
        "- \\(1\\) cal \\(=4.2\\) J. Use one unit for all terms.\n" +
        "- Cycle: \\(\\Delta U=0\\), so net heat equals net work, the area inside the loop.\n" +
        "- Clockwise loop: positive work by the gas.\n" +
        "- Constant volume: \\(Q=nC_V\\Delta T=\\dfrac{C_V}{R}V\\Delta p\\).\n" +
        "- Constant pressure: \\(Q=nC_p\\Delta T=\\dfrac{C_p}{R}p\\,\\Delta V\\).\n" +
        "- Monoatomic: \\(C_V=\\dfrac32R\\), \\(C_p=\\dfrac52R\\).",
      visualizationSlug: "jee-pv-work-area",
      formula: {
        label: "First law",
        latex: "\\Delta U=Q-W_{by\\ gas}",
      },
      authoredExample: {
        prompt: "A monoatomic gas goes round a rectangle: at \\(V_0\\) pressure rises from \\(p_0\\) to \\(3p_0\\), then it expands to \\(2V_0\\) at \\(3p_0\\). Find the heat taken in during these two steps.",
        steps: [
          "Constant volume: \\(\\dfrac32V_0(2p_0)=3p_0V_0\\).",
          "Constant pressure: \\(\\dfrac52(3p_0)V_0=7.5p_0V_0\\).",
        ],
        answer: "\\(10.5\\,p_0V_0\\)",
      },
      selfCheckExample: {
        prompt: "A gas receives \\(200\\) J of heat and does \\(80\\) J of work. It is then compressed with \\(50\\) J of work done on it and no heat. Find the total change in \\(U\\).",
        steps: [
          "Step 1: \\(200-80=120\\) J.",
          "Step 2: \\(+50\\) J.",
        ],
        answer: "\\(+170\\) J",
      },
      practiceSet: [
        { prompt: "\\(Q=0\\), gas does \\(30\\) J. \\(\\Delta U\\)?", answer: "\\(-30\\) J" },
        { prompt: "\\(84\\) J in cal?", answer: "\\(20\\) cal" },
        { prompt: "Work in an isochoric step?", answer: "Zero" },
        { prompt: "Loop area \\(6p_0V_0\\), anticlockwise. Work by gas?", answer: "\\(-6p_0V_0\\)" },
        { prompt: "\\(\\Delta U\\) over one full cycle?", answer: "Zero" },
      ],
      pyqExampleId: "b31dfe78-235f-4735-ad97-dcb2fbd1e042",
      traps: [
        {
          title: "Work on or by",
          body: "Work done on the gas raises \\(U\\). Work done by the gas lowers it. A wrong sign gives the answer on the other side of \\(Q\\).",
        },
        {
          title: "Mixed units",
          body: "Change joules to calories, or calories to joules, before adding.",
        },
        {
          title: "Heat taken in is not net heat",
          body: "\"Heat required\" in a cycle counts only the steps that absorb heat. Net heat equals the loop area, which is smaller.",
        },
        {
          title: "Area of a triangle",
          body: "A triangular loop has half of base times height. Using the full product gives double the work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitptd-special",
      name: "Adiabatic and polytropic processes",
      intuition:
        "A relation between any two of p, V, T fixes the process. Rewrite it as \\(pV^x=\\) constant, and the heat capacity follows from \\(x\\).",
      definition:
        "- Adiabatic: \\(pV^\\gamma=\\) const and \\(TV^{\\gamma-1}=\\) const.\n" +
        "- In terms of \\(p\\) and \\(T\\): \\(p\\propto T^{\\gamma/(\\gamma-1)}\\).\n" +
        "- Polytropic \\(pV^x=\\) const: \\(C=C_V+\\dfrac{R}{1-x}\\).\n" +
        "- Use \\(pV=RT\\) to remove the variable you do not want.\n" +
        "- Diatomic: \\(C_V=\\dfrac52R\\), \\(\\gamma=\\dfrac75\\).",
      visualizationSlug: "ht-pv-process-diagram",
      formula: {
        label: "Molar heat capacity of a polytrope",
        latex: "C=C_V+\\dfrac{R}{1-x}",
      },
      authoredExample: {
        prompt: "A monoatomic gas follows \\(V\\propto T^2\\). Find its molar heat capacity.",
        steps: [
          "\\(T\\propto V^{1/2}\\), and \\(p=\\dfrac{RT}{V}\\propto V^{-1/2}\\).",
          "So \\(pV^{1/2}=\\) const, \\(x=\\dfrac12\\).",
          "\\(C=\\dfrac32R+2R\\).",
        ],
        answer: "\\(\\dfrac72R\\)",
      },
      selfCheckExample: {
        prompt: "For an adiabatic change of a monoatomic gas, \\(p\\propto T^n\\). Find \\(n\\).",
        steps: [
          "\\(n=\\dfrac{\\gamma}{\\gamma-1}=\\dfrac{5/3}{2/3}\\).",
        ],
        answer: "\\(n=\\dfrac52\\)",
      },
      practiceSet: [
        { prompt: "\\(x\\) for an isothermal process?", answer: "\\(1\\)" },
        { prompt: "\\(x\\) for an isobaric process?", answer: "\\(0\\)" },
        { prompt: "\\(pV^{\\gamma}\\) constant. Heat capacity?", answer: "Zero" },
        { prompt: "Diatomic \\(\\gamma\\)?", answer: "\\(\\dfrac75\\)" },
        { prompt: "\\(p\\propto V\\). Find \\(x\\).", answer: "\\(-1\\)" },
      ],
      pyqExampleId: "95dbb818-9abf-4141-917c-aff98b7183a3",
      traps: [
        {
          title: "Exponent is not gamma",
          body: "In \\(p\\propto T^n\\) the number \\(n\\) is \\(\\dfrac{\\gamma}{\\gamma-1}\\), not \\(\\gamma\\). Solve for \\(\\gamma\\).",
        },
        {
          title: "Sign of x",
          body: "In \\(pV^x=\\) const, if \\(p\\propto V\\) then \\(x=-1\\). Read the exponent after moving \\(V\\) to the left.",
        },
        {
          title: "Forgetting C_V",
          body: "\\(C=\\dfrac{R}{1-x}\\) alone is wrong. Add \\(C_V\\) of the gas, which depends on whether it is monoatomic or diatomic.",
        },
        {
          title: "Read the graph axes",
          body: "A straight line against \\(\\dfrac1T\\) means an inverse relation with \\(T\\). Turn it into a product such as \\(VT=\\) const before using \\(pV=RT\\).",
        },
      ],
    },
  ],
};
