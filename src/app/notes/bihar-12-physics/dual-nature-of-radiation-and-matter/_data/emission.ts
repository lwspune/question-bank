import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_DN_EMISSION_NOTE: SubtopicNote = {
  subtopicName: "Electron Emission",
  title: "Electron Emission and Cathode Rays",
  oneLineDefinition:
    "An electron leaves a metal only if it gets at least the work function φ₀; cathode rays are streams of electrons, whose specific charge e/m is about 1.76 × 10¹¹ C/kg, and an electron accelerated through V gains speed v = √(2eV/m) ∝ √V.",
  whyItMatters:
    "4 questions, all MCQs: one from 2024, two from 2025 and one from 2026. Bihar asked what cathode rays are (2024 and 2026, the same question), the specific charge of the electron (2025) and how an electron's speed depends on the accelerating voltage (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpdn-emission",
      name: "Work function, electron emission and e/m",
      intuition:
        "Free electrons roam inside a metal but are held back at its surface, like water in a well. Lifting one out takes a minimum energy: heat, light or a strong field can supply it.",
      definition:
        "- **Work function φ₀:** the least energy needed to free an electron from a metal surface, usually in eV (1 eV = \\(1.6 \\times 10^{-19}\\) J).\n" +
        "- **Ways of emission:** thermionic (heat), photoelectric (light), field (strong electric field).\n" +
        "- **Cathode rays:** streams of fast **electrons** from the cathode of a discharge tube; deflected by electric and magnetic fields as negative charges.\n" +
        "- **Specific charge:** \\(\\dfrac{e}{m} = \\dfrac{1.6 \\times 10^{-19}}{9.1 \\times 10^{-31}} \\approx 1.76 \\times 10^{11}\\) C/kg (J. J. Thomson).\n" +
        "- **Accelerated electron:** \\(eV = \\dfrac{1}{2}mv^2\\), so \\(v = \\sqrt{\\dfrac{2eV}{m}} \\propto \\sqrt{V}\\).",
      formula: { label: "Speed of an accelerated electron", latex: "eV = \\frac{1}{2}mv^2, \\qquad v = \\sqrt{\\frac{2eV}{m}}" },
      authoredExample: {
        prompt: "An electron is accelerated from rest through 100 V. Find its speed.",
        steps: [
          "\\(v = \\sqrt{2 \\times 1.76 \\times 10^{11} \\times 100} = \\sqrt{3.52 \\times 10^{13}}\\).",
          "\\(v \\approx 5.9 \\times 10^6\\) m/s.",
        ],
        answer: "About 5.9 × 10⁶ m/s",
      },
      selfCheckExample: {
        prompt: "The accelerating voltage on an electron is made nine times. By what factor does its speed change?",
        steps: ["\\(v \\propto \\sqrt{V}\\), so it becomes 3 times."],
        answer: "3 times",
      },
      practiceSet: [
        { prompt: "What are cathode rays made of?", answer: "Electrons" },
        { prompt: "Name three ways of getting electrons out of a metal.", answer: "Thermionic, photoelectric and field emission" },
      ],
      pyqExampleId: "20396860-3534-48bc-9835-addff7c6c734",
      traps: [
        {
          title: "Specific charge with 10⁻¹⁹",
          body: "e/m divides a tiny charge by an even tinier mass: about 1.8 × 10¹¹ C/kg, a large number.",
        },
        {
          title: "Speed proportional to V",
          body: "The kinetic ENERGY is proportional to V; the speed goes as √V.",
        },
      ],
    },
  ],
};
