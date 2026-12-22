import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_WO_POLARISATION_NOTE: SubtopicNote = {
  subtopicName: "Polarisation",
  title: "Polarisation: Why Light Is a Transverse Wave",
  oneLineDefinition:
    "Only a transverse wave can be polarised, so polarisation shows that light is transverse; a polaroid passes the electric vibration along its pass-axis, halves unpolarised light, and a second polaroid at angle θ passes I = I₀ cos²θ (Malus' law).",
  whyItMatters:
    "1 question on this page, a 2025 fill in the blank: polarisation shows that light is a transverse wave. Polaroids were asked twice more as 2-mark parts of long answers, two uses of polaroids in 2024 and again in 2026 (Exam 2), so learn the uses as a ready list.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapwo-transverse",
      name: "Transverse light, polaroids and Malus' law",
      intuition:
        "Pass a skipping rope through the gap between two fence bars and shake it. Shake along the gap and the wave goes through; shake across the gap and it is stopped. A wave along the rope's length, like a push, would go through either way. Because a polaroid can stop light in this way, light must vibrate across its direction of travel: it is a transverse wave.",
      definition:
        "- **Transverse wave:** the vibration is perpendicular to the direction of travel. In light it is the **electric field** that vibrates.\n" +
        "- **Unpolarised light** (sunlight, a lamp): the electric vector takes all directions in the plane perpendicular to the beam, changing rapidly and at random.\n" +
        "- **Linearly polarised light:** the electric vector stays along one direction.\n" +
        "- **Polaroid:** a sheet that lets through only the electric vibration along its **pass-axis**. Unpolarised light comes out polarised, at **half** its intensity, whichever way the polaroid is turned.\n" +
        "- **Malus' law:** polarised light of intensity \\(I_0\\) falling on a polaroid whose pass-axis is at angle \\(\\theta\\) to its vibration comes out with \\(I = I_0\\cos^2\\theta\\).\n" +
        "- **Why it proves transverse:** a longitudinal wave such as sound in air vibrates along its direction of travel and cannot be polarised. Light can, so light is transverse.\n" +
        "- **Uses of polaroids:** to control light intensity in sunglasses and windowpanes, and in photographic cameras and 3D movie cameras.",
      formula: {
        label: "Malus' law",
        latex: "I = I_0 \\cos^2\\theta",
        symbols: [
          { symbol: "\\(I_0\\)", meaning: "intensity of the polarised light falling on the second polaroid" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the pass-axes of the two polaroids" },
        ],
      },
      authoredExample: {
        prompt:
          "Unpolarised light of intensity 80 units falls on polaroid P₁. The light from P₁ then falls on polaroid P₂, whose pass-axis is at 30° to that of P₁. Find the intensity after each polaroid.",
        steps: [
          "Given: unpolarised intensity 80 units, \\(\\theta = 30^\\circ\\).",
          "After P₁: unpolarised light is halved, \\(I_0 = \\dfrac{80}{2} = 40\\) units.",
          "Formula for P₂: \\(I = I_0\\cos^2\\theta\\).",
          "Substitution: \\(I = 40 \\times \\cos^2 30^\\circ = 40 \\times \\dfrac{3}{4} = 30\\) units.",
        ],
        answer: "40 units after P₁; 30 units after P₂",
      },
      selfCheckExample: {
        prompt:
          "Polarised light passes through a second polaroid. At what angle between the pass-axes is the intensity cut to one quarter?",
        steps: ["\\(\\cos^2\\theta = \\dfrac{1}{4}\\), so \\(\\cos\\theta = \\dfrac{1}{2}\\) and \\(\\theta = 60^\\circ\\)."],
        answer: "60°",
      },
      practiceSet: [
        {
          prompt: "Two polaroids have their pass-axes at 90° to each other. How much light comes out of the second?",
          answer: "None, since cos 90° = 0",
        },
        {
          prompt: "Polarised light of intensity 36 units falls on a polaroid whose pass-axis is at 45° to its vibration. Find the intensity that comes out.",
          answer: "36 × cos²45° = 18 units",
        },
        {
          prompt: "Write two uses of polaroids.",
          answer: "Any two: sunglasses, windowpanes (to control intensity), photographic cameras, 3D movie cameras",
        },
      ],
      pyqExampleId: "c855dbc1-a097-4b11-bc6e-135256c8eaa4",
      traps: [
        {
          title: "Longitudinal in the blank",
          body: "Polarisation shows light is TRANSVERSE. A longitudinal wave cannot be polarised, so writing longitudinal gets the logic backwards.",
        },
        {
          title: "Malus' law on unpolarised light",
          body: "Malus' law starts from POLARISED light. Unpolarised light through the first polaroid is simply halved; only the second polaroid uses cos²θ.",
        },
        {
          title: "cos θ instead of cos²θ",
          body: "Intensity goes as the square of the amplitude, so the law has cos²θ. Using cos θ gives the amplitude, not the intensity.",
        },
        {
          title: "A use that is not a use",
          body: "\"To polarise light\" is not an application. Name where a polaroid is used: sunglasses, windowpanes, photographic cameras or 3D movie cameras.",
        },
      ],
    },
  ],
};
