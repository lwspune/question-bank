import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_CT_FIRSTLAW_NOTE: SubtopicNote = {
  subtopicName: "First Law, Work and State Functions",
  title: "First Law, Work and State Functions",
  oneLineDefinition:
    "Find work and heat in a process and connect ΔH with ΔU.",
  whyItMatters:
    "5 questions, 3 of them EASY. They test the meaning of the terms more than long arithmetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcct-cycle",
      name: "Cycles and free expansion",
      intuition:
        "Internal energy depends only on the state. Go round a loop and it returns to where it began, so all the net heat becomes work.",
      definition:
        "- **First law**: \\(\\Delta U=q+w\\), where \\(w\\) is work done **on** the gas.\n" +
        "- **Cycle**: \\(\\Delta U=0\\), so \\(q_{absorbed}\\) = work done **by** the gas.\n" +
        "- Work by the gas = **area inside the loop** on a \\(p\\) against \\(V\\) graph.\n" +
        "- **Clockwise** loop: positive work by the gas. Anticlockwise: negative.\n" +
        "- If the axes are swapped, the direction reverses.\n" +
        "- **Free expansion**: \\(p_{ext}=0\\), so \\(w=0\\).",
      formula: {
        label: "Area of common loops",
        latex: "\\begin{aligned}W_{rect}&=\\Delta p\\,\\Delta V\\\\W_{ellipse}&=\\tfrac{\\pi}{4}\\,\\Delta p\\,\\Delta V\\end{aligned}",
      },
      authoredExample: {
        prompt: "A gas goes clockwise round a triangle on a \\(pV\\) graph with base \\(\\Delta V=4\\) L and height \\(\\Delta p=3\\) atm. Find the net heat absorbed.",
        steps: [
          "\\(\\Delta U=0\\), so heat = area.",
          "Area \\(=\\dfrac12\\times4\\times3\\).",
        ],
        answer: "6 L atm",
      },
      selfCheckExample: {
        prompt: "A gas does 30 J of work while taking in 50 J of heat. Find \\(\\Delta U\\).",
        steps: [
          "\\(w=-30\\) J.",
          "\\(\\Delta U=50-30\\).",
        ],
        answer: "\\(+20\\) J",
      },
      practiceSet: [
        { prompt: "\\(\\Delta U\\) over a full cycle?", answer: "zero" },
        { prompt: "\\(q\\) in an adiabatic process?", answer: "zero" },
        { prompt: "\\(\\Delta U\\) of an ideal gas at constant temperature?", answer: "zero" },
        { prompt: "1 L atm in joules?", answer: "about 101 J" },
      ],
      pyqExampleId: "ffa1d557-aa7c-4668-a57d-a315f1f72f24",
      traps: [
        {
          title: "Diameter for radius",
          body: "The area of a circle uses the radius, which is half the spread on the axis.",
        },
        {
          title: "Check the axes",
          body: "A loop that looks anticlockwise may be clockwise when \\(p\\) and \\(V\\) are drawn the usual way round.",
        },
        {
          title: "Area under one side",
          body: "Net work is the area enclosed by the loop, not the whole area below the upper path.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcct-dhdu",
      name: "Relation between ΔH and ΔU",
      intuition:
        "Enthalpy includes the pressure volume term. Only a change in the number of gas moles changes that term much.",
      definition:
        "- \\(\\Delta H=\\Delta U+\\Delta n_gRT\\).\n" +
        "- \\(\\Delta n_g\\) counts **gases only**.\n" +
        "- \\(\\Delta n_g<0\\) gives \\(\\Delta H<\\Delta U\\). \\(\\Delta n_g=0\\) gives \\(\\Delta H=\\Delta U\\).\n" +
        "- \\(R=8.314\\) J per K per mol, so \\(RT\\approx2.5\\) kJ/mol at 300 K.",
      formula: {
        label: "Enthalpy and internal energy",
        latex: "\\Delta H=\\Delta U+\\Delta n_gRT",
      },
      authoredExample: {
        prompt: "For \\(\\mathrm{N_2(g)}+\\mathrm{3H_2(g)}\\rightarrow \\mathrm{2NH_3(g)}\\), \\(\\Delta U=-87\\) kJ at 300 K. Find \\(\\Delta H\\).",
        steps: [
          "\\(\\Delta n_g=-2\\), so \\(\\Delta n_gRT=-5.0\\) kJ.",
          "\\(\\Delta H=-87-5\\).",
        ],
        answer: "\\(-92\\) kJ",
      },
      selfCheckExample: {
        prompt: "Which is larger for \\(\\mathrm{C(s)}+\\mathrm{CO_2(g)}\\rightarrow \\mathrm{2CO(g)}\\), \\(\\Delta H\\) or \\(\\Delta U\\)?",
        steps: [
          "\\(\\Delta n_g=2-1=1\\).",
        ],
        answer: "\\(\\Delta H\\)",
      },
      practiceSet: [
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{H_2(g)}+\\mathrm{Cl_2(g)}\\rightarrow \\mathrm{2HCl(g)}\\)?", answer: "0" },
        { prompt: "\\(\\Delta n_g\\) for \\(\\mathrm{CH_4(g)}+\\mathrm{2O_2(g)}\\rightarrow \\mathrm{CO_2(g)}+\\mathrm{2H_2O(l)}\\)?", answer: "\\(-2\\)" },
        { prompt: "Value of \\(RT\\) at 400 K?", answer: "about 3.3 kJ/mol" },
        { prompt: "Heat at constant volume equals?", answer: "\\(\\Delta U\\)" },
      ],
      pyqExampleId: "d417955e-1725-4382-b7b0-a7b0d28bbbb4",
      traps: [
        {
          title: "Liquid water counted",
          body: "Liquids do not enter \\(\\Delta n_g\\). Counting them gives a wrong value and often a listed option.",
        },
        {
          title: "Sign of the correction",
          body: "To get \\(\\Delta U\\), subtract \\(\\Delta n_gRT\\) from \\(\\Delta H\\). With a negative \\(\\Delta n_g\\) this adds.",
        },
        {
          title: "Joules against kilojoules",
          body: "\\(RT\\) from \\(R=8.314\\) comes in joules. Divide by 1000 before adding it to kilojoules.",
        },
      ],
    },
  ],
};
