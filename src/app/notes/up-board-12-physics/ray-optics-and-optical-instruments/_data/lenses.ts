import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_RO_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Refraction at Spherical Surfaces and by Lenses",
  title: "Refraction at Spherical Surfaces and by Lenses",
  oneLineDefinition:
    "Refraction at one curved surface gives n₂/v − n₁/u = (n₂ − n₁)/R; two such surfaces make a lens, with 1/f = (n − 1)(1/R₁ − 1/R₂), 1/v − 1/u = 1/f, and powers that simply add for lenses in contact.",
  whyItMatters:
    "45 questions, from every year from 2023 to 2026, the biggest page of the chapter. The lens maker's formula is written or derived in 2023, three times in 2025 and twice in 2026, and the radii of an equiconcave crown-glass lens of power −2.5 D were asked in 2023, 2024 and 2026. A lens put in a liquid comes up ten times, five of them in 2026. Lenses in contact give twelve questions, from deriving the formula (2024, 2025) to the convex-plus-concave MCQs of 2026. Refraction at one spherical surface was derived in 2026, its limits stated in 2023, and used for a glass rod (2025) and a plastic hemisphere (2023). The rest use the lens formula: converging rays on a convex lens (2025), the Sun's image (2025), f = mx/(m + 1)² (2025), two sources imaged at one point (2026), and the optical centre (2023, 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppro-spherical-surface",
      name: "Refraction at a single spherical surface",
      intuition:
        "A lens is just two curved surfaces of glass. Before handling both, look at one: light from a point crosses a curved boundary between two media and bends by an amount that depends on the curvature and on how different the two media are. One formula covers every case.",
      definition:
        "- Light going from index \\(n_1\\) to \\(n_2\\) across a surface of radius R: \\(\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}\\).\n" +
        "- Signs: distances from the pole, positive along the incident light. R is positive if the centre of curvature is on the side the light goes to.\n" +
        "- From air (n₁ = 1) into glass n: \\(\\dfrac{n}{v} - \\dfrac{1}{u} = \\dfrac{n - 1}{R}\\).\n" +
        "- **Derivation** uses Snell's law with small angles (sin θ ≈ θ) and the triangle exterior-angle rule.\n" +
        "- **Limits:** only for paraxial rays (close to the axis), a small aperture, and a point object on the axis.",
      formula: {
        label: "Single spherical surface",
        latex: "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}",
      },
      authoredExample: {
        prompt: "A point object in air is 30 cm in front of a convex glass surface (n = 1.5) of radius 10 cm. Find the image.",
        steps: [
          "\\(n_1 = 1\\), \\(n_2 = 1.5\\), \\(u = -30\\) cm, \\(R = +10\\) cm.",
          "\\(\\dfrac{1.5}{v} = \\dfrac{0.5}{10} + \\dfrac{1}{-30} = 0.05 - 0.0333 = 0.0167\\).",
          "\\(v = 90\\) cm, inside the glass: a real image.",
        ],
        answer: "90 cm inside the glass, real",
      },
      selfCheckExample: {
        prompt: "Give two limitations of the formula for refraction at a spherical surface.",
        steps: ["It assumes small angles in the derivation."],
        answer: "Only paraxial rays; only a small aperture (thin surface) and a point object on the axis",
      },
      practiceSet: [
        { prompt: "What does the formula become for a plane surface (R infinite)?", answer: "n₂/v = n₁/u, the apparent-depth relation" },
      ],
      pyqExampleId: "774484fd-b29e-469d-9b27-fae4aa466aa2",
      traps: [
        {
          title: "Light leaving the glass",
          body: "When the object is inside the glass, n₁ is the glass and n₂ is air. Swap them, and take R's sign from where the centre lies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-lens-maker",
      name: "The lens maker's formula",
      intuition:
        "Apply the single-surface formula twice, once for each face, and the glass in the middle cancels out. What remains links the focal length to just two things: how strongly the glass bends light and how curved its faces are.",
      definition:
        "- \\(\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\), for a thin lens in air. Derived by using the first surface's image as the second surface's object.\n" +
        "- Either focal length can be used: in air they are equal.\n" +
        "- **Effects:** higher n gives a shorter f (stronger lens); more curved faces (smaller R) give a shorter f.\n" +
        "- Equiconvex (R₁ = R, R₂ = −R): \\(\\dfrac{1}{f} = \\dfrac{2(n - 1)}{R}\\); with n = 1.5, f = R. Equiconcave: \\(\\dfrac{1}{f} = -\\dfrac{2(n - 1)}{R}\\).\n" +
        "- **Power** \\(P = \\dfrac{1}{f}\\) in dioptres with f in metres (P = 100/f with f in cm).\n" +
        "- Red light has the smallest n, so a convex lens has its longest focal length for red.",
      formula: {
        label: "Lens maker's formula and power",
        latex: "\\frac{1}{f} = (n - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad P = \\frac{1}{f}",
      },
      authoredExample: {
        prompt: "A biconvex lens has both radii 20 cm and refractive index 1.6. Find its focal length and power.",
        steps: [
          "\\(\\dfrac{1}{f} = 0.6\\left(\\dfrac{1}{20} + \\dfrac{1}{20}\\right) = 0.6 \\times 0.1 = 0.06\\) cm⁻¹.",
          "\\(f = 16.7\\) cm; \\(P = \\dfrac{100}{16.7} = +6\\) D.",
        ],
        answer: "16.7 cm; +6 D",
      },
      selfCheckExample: {
        prompt: "An equiconvex lens of refractive index 1.5 has faces of radius R. What is its focal length?",
        steps: ["\\(\\dfrac{1}{f} = 0.5 \\times \\dfrac{2}{R} = \\dfrac{1}{R}\\)."],
        answer: "f = R",
      },
      practiceSet: [
        { prompt: "A concave lens has both radii 30 cm and n = 1.5. Find its focal length.", answer: "−30 cm" },
        { prompt: "For which colour does a convex lens have the greatest focal length?", answer: "Red" },
      ],
      pyqExampleId: "657049dc-d4c7-4f81-b38d-7d71f4cb15d3",
      traps: [
        {
          title: "Signs of R for a concave lens",
          body: "For a biconcave lens R₁ is negative and R₂ positive, so the bracket is negative and f comes out negative. Do not drop the signs.",
        },
        {
          title: "Power with f in cm",
          body: "P = 1/f needs f in METRES. With f in cm, use P = 100/f.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-lens-liquid",
      name: "A lens in a liquid",
      intuition:
        "A lens bends light because glass is denser than what surrounds it. Put it in water and the difference shrinks, so it bends less and its focal length grows. Put it in a liquid denser than glass and the bending reverses: a convex lens starts to spread light like a concave one.",
      definition:
        "- In a medium of index \\(n_m\\): \\(\\dfrac{1}{f_m} = \\left(\\dfrac{n_g}{n_m} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).\n" +
        "- **Ratio:** \\(\\dfrac{f_m}{f_{\\text{air}}} = \\dfrac{n_g - 1}{\\dfrac{n_g}{n_m} - 1}\\).\n" +
        "- \\(n_m < n_g\\): same nature, longer focal length, smaller power (a lens is stronger in air than in water).\n" +
        "- \\(n_m = n_g\\): f infinite; the lens vanishes optically.\n" +
        "- \\(n_m > n_g\\): the nature reverses (convex diverges, concave converges). An air bubble shaped like a convex lens inside glass therefore diverges.",
      formula: {
        label: "Lens in a medium",
        latex: "\\frac{1}{f_m} = \\left(\\frac{n_g}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\qquad \\frac{f_m}{f_a} = \\frac{n_g - 1}{n_g/n_m - 1}",
      },
      authoredExample: {
        prompt: "A glass convex lens (n = 1.5) has focal length 20 cm in air. Find its focal length in water (n = 4/3).",
        steps: [
          "\\(\\dfrac{n_g}{n_m} = \\dfrac{1.5}{4/3} = 1.125\\).",
          "\\(\\dfrac{f_m}{20} = \\dfrac{0.5}{0.125} = 4\\), so \\(f_m = 80\\) cm, still converging.",
        ],
        answer: "80 cm, still convex",
      },
      selfCheckExample: {
        prompt: "A glass lens of n = 1.5 is dipped in a liquid of n = 1.5. What happens to its focal length?",
        steps: ["\\(\\dfrac{n_g}{n_m} - 1 = 0\\), so 1/f = 0."],
        answer: "It becomes infinite; the lens acts like a plane sheet",
      },
      practiceSet: [
        { prompt: "Where is a lens's power larger, in air or in water?", answer: "In air" },
        { prompt: "A convex lens of n = 1.2 is put in water (n = 1.33). How does it behave?", answer: "As a diverging (concave) lens" },
      ],
      pyqExampleId: "c9a36092-b015-4ebf-be59-fc71d425be7e",
      traps: [
        {
          title: "Using n − 1 in the liquid",
          body: "In a liquid the factor is (n_g/n_m − 1), not (n_g − 1). Forgetting this is the commonest slip in these sums.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-lens-formula",
      name: "The lens formula, magnification and the optical centre",
      intuition:
        "Once you know a lens's focal length, one equation tells where any object's image lands, with the same sign convention as mirrors. A ray through the very middle of a thin lens goes straight through: that point is the optical centre.",
      definition:
        "- **Lens formula:** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\) (convex f positive, concave f negative).\n" +
        "- **Magnification:** \\(m = \\dfrac{v}{u}\\). Negative: real and inverted.\n" +
        "- **Optical centre:** the point on the axis of a lens through which a ray passes without deviation.\n" +
        "- **Converging rays** (a virtual object) falling on a lens: the point they head for is the object, with u positive.\n" +
        "- **Object and screen x apart:** a real image needs x ≥ 4f; with magnification m, \\(f = \\dfrac{mx}{(m + 1)^2}\\).\n" +
        "- **Image of the Sun:** diameter = f × (angle in radians).",
      formula: {
        label: "Lens formula",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object is 15 cm in front of a convex lens of focal length 10 cm. Find the image position and magnification.",
        steps: [
          "\\(\\dfrac{1}{v} = \\dfrac{1}{10} + \\dfrac{1}{-15} = \\dfrac{1}{30}\\), so \\(v = +30\\) cm.",
          "\\(m = \\dfrac{30}{-15} = -2\\): real, inverted, twice the size.",
        ],
        answer: "30 cm on the other side; m = −2",
      },
      selfCheckExample: {
        prompt: "What is the optical centre of a lens?",
        steps: ["Think of the ray that goes straight through."],
        answer: "The point on the principal axis through which a ray passes undeviated",
      },
      practiceSet: [
        { prompt: "A lens of focal length 100 cm forms an image of the Sun, which subtends 0.5° (0.0087 rad). Find the image diameter.", answer: "About 0.87 cm" },
      ],
      pyqExampleId: "fe45509a-9738-4c5f-973f-a9b35347d6f9",
      traps: [
        {
          title: "Mirror formula for a lens",
          body: "The lens formula has a MINUS: 1/v − 1/u = 1/f. The mirror formula has a plus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-combination",
      name: "Lenses in contact and lenses apart",
      intuition:
        "Put two thin lenses together and the first one's image becomes the second one's object. Work it through and the result is beautifully simple: the powers just add. A convex and a concave lens of equal focal length cancel completely.",
      definition:
        "- **In contact:** \\(\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\), \\(P = P_1 + P_2\\). Derived by applying the lens formula to each lens in turn.\n" +
        "- Convex f₁ with concave of size f₂: \\(\\dfrac{1}{F} = \\dfrac{1}{f_1} - \\dfrac{1}{f_2}\\). If f₁ < f₂ (convex stronger) the pair converges; if f₁ > f₂ it diverges; if equal, F is infinite (a plane glass plate).\n" +
        "- **Separated by d:** \\(\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} - \\dfrac{d}{f_1 f_2}\\), or trace the image through one lens at a time.\n" +
        "- A liquid filling the gap between two lenses is itself a lens: add its power.",
      formula: {
        label: "Combination of lenses",
        latex: "\\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2}, \\qquad P = P_1 + P_2, \\qquad \\frac{1}{F} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}",
      },
      authoredExample: {
        prompt: "Lenses of power +4 D and −1.5 D are placed in contact. Find the power and focal length of the pair.",
        steps: [
          "\\(P = 4 - 1.5 = +2.5\\) D.",
          "\\(F = \\dfrac{1}{2.5} = 0.4\\) m = 40 cm, converging.",
        ],
        answer: "+2.5 D; 40 cm",
      },
      selfCheckExample: {
        prompt: "A convex and a concave lens of the same focal length are put in contact. How does the pair behave?",
        steps: ["\\(\\dfrac{1}{F} = \\dfrac{1}{f} - \\dfrac{1}{f} = 0\\)."],
        answer: "Like a plane glass plate (power zero)",
      },
      practiceSet: [
        { prompt: "A concave lens of focal length 18 cm touches a convex lens of 12 cm. Find the focal length of the pair.", answer: "+36 cm" },
        { prompt: "Convex f₁ in contact with concave f₂, with f₁ > f₂. Converging or diverging?", answer: "Diverging" },
      ],
      pyqExampleId: "92346456-4960-4eed-88c7-4e2a8b16180e",
      traps: [
        {
          title: "Adding focal lengths",
          body: "It is the POWERS (1/f) that add, not the focal lengths.",
        },
      ],
    },
  ],
};
