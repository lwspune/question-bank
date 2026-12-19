import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CE_TEMPERATURE_NOTE: SubtopicNote = {
  subtopicName: "Temperature Dependence of Resistivity",
  title: "Temperature Dependence of Resistivity",
  oneLineDefinition:
    "Heating a metal makes its ions vibrate harder, so electrons collide more often and its resistance rises; heating a semiconductor frees many more charge carriers, so its resistance falls.",
  whyItMatters:
    "2 questions, one from 2025 and one from 2026. The 2025 MCQ asked what happens to a semiconductor's resistance as the temperature rises (it decreases); the 2026 short answer asked the effect of temperature on a metal and on a semiconductor, with reasons.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpce-temp-coefficient",
      name: "Metals and semiconductors on heating",
      intuition:
        "In a metal the number of free electrons is fixed. Heat only makes the ions shake more, so the electrons are knocked about more often and flow less easily. In a semiconductor heat breaks bonds and sets free many new electrons and holes, and that gain in carriers wins over the extra collisions.",
      definition:
        "- \\(\\rho = \\dfrac{m}{ne^2\\tau}\\): resistivity depends on the number of carriers n and the relaxation time τ.\n" +
        "- **Metal:** n stays the same; τ falls as T rises, so ρ rises. \\(\\rho_T = \\rho_0[1 + \\alpha(T - T_0)]\\) with α positive.\n" +
        "- **Semiconductor:** n rises sharply with T and outweighs the fall in τ, so ρ falls. α is negative.\n" +
        "- **Alloys** such as nichrome and manganin change very little with temperature, so they are used for standard resistors.\n" +
        "- For a short answer give the effect AND the reason for each material.",
      formula: {
        label: "Resistivity with temperature (metals)",
        latex: "\\rho_T = \\rho_0[1 + \\alpha(T - T_0)], \\qquad R_T = R_0[1 + \\alpha(T - T_0)]",
      },
      authoredExample: {
        prompt: "A copper coil has resistance 20 Ω at 20 °C. Find its resistance at 70 °C, given \\(\\alpha = 4 \\times 10^{-3}\\) per °C.",
        steps: [
          "\\(R_T = R_0[1 + \\alpha(T - T_0)] = 20[1 + 4 \\times 10^{-3} \\times 50]\\).",
          "\\(R_T = 20 \\times 1.2 = 24\\ \\Omega\\).",
        ],
        answer: "24 Ω",
      },
      selfCheckExample: {
        prompt: "A wire's resistance goes from 10 Ω to 11 Ω when it is heated by 25 °C. Find α.",
        steps: ["\\(\\alpha = \\dfrac{R_T - R_0}{R_0(T - T_0)} = \\dfrac{1}{10 \\times 25} = 4 \\times 10^{-3}\\) per °C."],
        answer: "4 × 10⁻³ per °C",
      },
      practiceSet: [
        { prompt: "Why are standard resistors made of manganin?", answer: "Its resistance changes very little with temperature" },
        { prompt: "What is the sign of the temperature coefficient of a semiconductor?", answer: "Negative" },
      ],
      pyqExampleId: "d5b170b2-0761-4153-9174-c5f334c18a45",
      traps: [
        {
          title: "Same behaviour for both",
          body: "A metal's resistance RISES with temperature; a semiconductor's FALLS. The MCQ on semiconductors puts \"increases\" first to catch the metal answer.",
        },
        {
          title: "Reason given for one only",
          body: "In \"explain with reasons\", say what happens to n and τ for EACH material. A reason for the metal alone earns half the marks.",
        },
      ],
    },
  ],
};
