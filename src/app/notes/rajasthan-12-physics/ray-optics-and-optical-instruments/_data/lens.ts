import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_LENS_NOTE: SubtopicNote = {
  subtopicName: "Refraction at Spherical Surfaces and by Lenses",
  title: "The Lens Maker's Formula, Power and Lenses in Contact",
  oneLineDefinition:
    "A thin lens has 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂), where n₂₁ is the lens's refractive index relative to the medium around it; its power P = 1/f is in dioptre when f is in metres, and thin lenses in contact add their powers.",
  whyItMatters:
    "4 questions: one each from 2020, 2023, 2025 and 2026. The written one (2020) asks how the focal length of a glass lens changes when it is put in water. The rest are Section A parts: the focal length of a lens from its power (2023 MCQ), the focal length of two thin lenses in contact (2025 MCQ) and the refractive index of a liquid in which a glass lens cannot be seen (2026 blank).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-lens-maker",
      name: "The lens maker's formula, in air and in a liquid",
      intuition:
        "A lens bends light because light changes speed at its two curved faces. What matters is how different the lens is from what surrounds it. Put the lens in water and the gap between glass and surroundings shrinks, so the bending weakens and the focal length gets longer; in a liquid exactly as dense as the glass, it does not bend light at all.",
      definition:
        "**Outline of the derivation** (thin lens of refractive index \\(n_2\\) in a medium \\(n_1\\), faces of radii \\(R_1\\) and \\(R_2\\)):\n" +
        "- Refraction at the first face alone forms an image I₁: \\(\\dfrac{n_2}{v_1} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R_1}\\).\n" +
        "- I₁ acts as the object for the second face: \\(\\dfrac{n_1}{v} - \\dfrac{n_2}{v_1} = \\dfrac{n_1 - n_2}{R_2}\\).\n" +
        "- Adding, and putting \\(u = \\infty\\), \\(v = f\\): \\(\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\) with \\(n_{21} = \\dfrac{n_2}{n_1}\\). The same addition gives the thin lens formula \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- **Sign convention:** for a biconvex lens \\(R_1\\) is positive and \\(R_2\\) negative, so both terms add.\n" +
        "- **Lens in a liquid:** the radii do not change, so \\(\\dfrac{f_{\\text{liquid}}}{f_{\\text{air}}} = \\dfrac{n_g - 1}{\\dfrac{n_g}{n_l} - 1}\\). The focal length grows.\n" +
        "- If \\(n_l = n_g\\), then \\(n_{21} = 1\\) and \\(\\dfrac{1}{f} = 0\\): the lens does not bend light and **cannot be seen**. If \\(n_l > n_g\\), a convex lens **diverges** light.",
      formula: {
        label: "Lens maker's formula",
        latex: "\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad n_{21} = \\frac{n_{\\text{lens}}}{n_{\\text{medium}}}",
        symbols: [
          { symbol: "\\(R_1, R_2\\)", meaning: "radii of curvature of the first and second faces, with signs" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of the lens material relative to the surrounding medium" },
        ],
      },
      authoredExample: {
        prompt: "A biconvex lens is made of glass of refractive index 1.6. Its faces have radii of curvature 20 cm and 30 cm. Find its focal length in air.",
        steps: [
          "Given: \\(n = 1.6\\), \\(R_1 = +20\\) cm, \\(R_2 = -30\\) cm.",
          "Formula: \\(\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).",
          "Substitution: \\(\\dfrac{1}{f} = 0.6\\left(\\dfrac{1}{20} + \\dfrac{1}{30}\\right) = 0.6 \\times \\dfrac{5}{60} = \\dfrac{1}{20}\\).",
        ],
        answer: "f = 20 cm (a converging lens)",
      },
      selfCheckExample: {
        prompt: "An equiconvex lens has both radii of curvature 16 cm and a focal length of 20 cm in air. Find the refractive index of its material.",
        steps: [
          "\\(\\dfrac{1}{20} = (n - 1)\\left(\\dfrac{1}{16} + \\dfrac{1}{16}\\right) = (n - 1)\\dfrac{1}{8}\\).",
          "\\(n - 1 = \\dfrac{8}{20} = 0.4\\), so \\(n = 1.4\\).",
        ],
        answer: "1.4",
      },
      practiceSet: [
        { prompt: "A convex lens of glass (n = 1.5) is placed in a liquid of refractive index 1.7. Does it now converge or diverge light?", answer: "It diverges light, because \\(n_{21} = \\dfrac{1.5}{1.7} < 1\\) makes \\(\\dfrac{1}{f}\\) negative" },
        { prompt: "What happens to the focal length of a glass lens placed in a liquid of the same refractive index as the glass?", answer: "It becomes infinite: the lens does not bend light, so it cannot be seen" },
      ],
      pyqExampleId: "bd27389b-b154-45ad-9e65-75f34f78fbde",
      traps: [
        {
          title: "A lens gets stronger in water",
          body: "Water is denser than air, so the glass differs LESS from its surroundings. The lens bends light less and its focal length INCREASES.",
        },
        {
          title: "Using n of glass in a liquid",
          body: "In a liquid put the relative index n(glass) ÷ n(liquid) in the formula, not n(glass) alone.",
        },
        {
          title: "Both radii positive",
          body: "For a biconvex lens R₁ is positive and R₂ negative, so 1/R₁ − 1/R₂ becomes a sum. Taking both positive turns it into a difference, far too small (zero for equal radii).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-power-contact",
      name: "Power of a lens and thin lenses in contact",
      intuition:
        "A lens that bends light sharply brings it to a focus close by, so a short focal length means a strong lens. Power measures that strength. Put two thin lenses together and each adds its own bending, so their powers simply add.",
      definition:
        "- **Power of a lens:** its ability to converge or diverge light, \\(P = \\dfrac{1}{f}\\) with f in **metres**. SI unit: **dioptre (D)**, \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\).\n" +
        "- A converging (convex) lens has **positive** power; a diverging (concave) lens has **negative** power.\n" +
        "- **Thin lenses in contact:** the image formed by the first lens is the object for the second, and adding their lens equations gives \\(\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\), so \\(f = \\dfrac{f_1 f_2}{f_1 + f_2}\\).\n" +
        "- In powers: \\(P = P_1 + P_2 + \\dots\\); the total magnification is the product \\(m = m_1 m_2 \\dots\\)",
      formula: {
        label: "Power and lenses in contact",
        latex: "P = \\frac{1}{f\\ (\\text{in m})}, \\qquad \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}, \\qquad P = P_1 + P_2",
      },
      authoredExample: {
        prompt: "Two thin lenses touch: a convex one with f = 20 cm and a concave one with f = 50 cm. Work out the power and the focal length of the pair, and say whether the pair converges or diverges light.",
        steps: [
          "Given: \\(f_1 = +0.20\\) m, \\(f_2 = -0.50\\) m.",
          "Powers: \\(P_1 = \\dfrac{1}{0.20} = +5\\) D, \\(P_2 = \\dfrac{1}{-0.50} = -2\\) D.",
          "Combination: \\(P = P_1 + P_2 = +3\\) D.",
          "Focal length: \\(f = \\dfrac{1}{3}\\) m \\(\\approx 33.3\\) cm.",
        ],
        answer: "+3 D; f ≈ 33.3 cm; converging, since the power is positive",
      },
      selfCheckExample: {
        prompt: "A concave lens has a power of −4 D. Find its focal length.",
        steps: ["\\(f = \\dfrac{1}{P} = \\dfrac{1}{-4}\\) m \\(= -0.25\\) m \\(= -25\\) cm."],
        answer: "−25 cm",
      },
      practiceSet: [
        { prompt: "Name the SI unit of the power of a lens.", answer: "Dioptre (D), equal to 1 m⁻¹" },
        { prompt: "Lenses of power +6 D and −2 D are placed in contact. Find the focal length of the combination.", answer: "P = +4 D, so f = 0.25 m = 25 cm" },
      ],
      pyqExampleId: "9d7b6be2-8982-4352-9fa4-4b45c876f454",
      traps: [
        {
          title: "Focal length in centimetre",
          body: "P = 1/f gives dioptre only when f is in METRES. A lens of focal length 50 cm has power 1/0.50 = 2 D, not 1/50.",
        },
        {
          title: "Focal lengths added",
          body: "For lenses in contact the POWERS add, and the reciprocals of the focal lengths add. Adding the focal lengths themselves is the usual wrong option.",
        },
        {
          title: "Sign of a concave lens dropped",
          body: "A concave lens has negative focal length and negative power. Drop the sign and a converging-plus-diverging pair looks stronger than either lens.",
        },
      ],
    },
  ],
};
