import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_LENS_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "Lens Formula and the Power of a Lens",
  oneLineDefinition:
    "Taking every distance from the optical centre, the lens formula 1/v minus 1/u = 1/f locates the image, and the power of a lens is the reciprocal of its focal length in metres, measured in dioptres.",
  whyItMatters:
    "4 questions, one in every year from 2023 to 2026, and all on power: the power of a lens of focal length 1 m (2023), the definition of 1 dioptre (2024), the power of a lens of focal length +0.50 m (2025), and what power is with its SI unit (2026). The lens formula has not been asked in these papers, but it is in the book.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-lens-formula",
      name: "The lens formula and magnification by a lens",
      intuition:
        "The lens formula is the mirror formula with one sign changed. Measure every distance from the optical centre, keep the object on the left so u is negative, and the answer tells you which side the image falls on.",
      definition:
        "- Every distance starts at the **optical centre (O)**. Light comes from the left, where the object stands, so **u always carries a minus sign**.\n" +
        "- **Convex lens: f positive. Concave lens: f negative.**\n" +
        "- If v comes out **positive**, the image lies beyond the lens, opposite the object: **real and inverted**. If v is **negative**, the image is on the same side as the object: **virtual and erect**.\n" +
        "- **Magnification** by a lens is the image height divided by the object height, which also equals **v divided by u** (no minus sign, unlike a mirror).\n" +
        "- A negative m means real and inverted; a positive m means virtual and erect.",
      formula: {
        label: "Lens formula and magnification",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\qquad m = \\frac{h'}{h} = \\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object is placed 15 cm from a convex lens of focal length 10 cm. Find the position of the image and the magnification.",
        steps: [
          "Given: \\(u = -15\\) cm, \\(f = +10\\) cm (convex).",
          "Formula: \\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}\\).",
          "Substitution: \\(\\frac{1}{v} = \\frac{1}{10} - \\frac{1}{15} = \\frac{3 - 2}{30} = \\frac{1}{30}\\), so \\(v = +30\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{30}{-15} = -2\\).",
          "v positive and m negative: on the other side, real, inverted and twice the size.",
        ],
        answer: "30 cm on the other side of the lens; m = -2, real, inverted and enlarged",
      },
      selfCheckExample: {
        prompt: "An object is 20 cm from a concave lens of focal length 20 cm. Find the image distance and the magnification.",
        steps: [
          "Given: \\(u = -20\\) cm, \\(f = -20\\) cm (concave).",
          "\\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = -\\frac{1}{20} - \\frac{1}{20} = -\\frac{1}{10}\\), so \\(v = -10\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{-10}{-20} = +0.5\\).",
        ],
        answer: "10 cm from the lens, on the same side as the object; m = +0.5, so virtual, erect and half as tall",
      },
      practiceSet: [
        { prompt: "Write the lens formula.", answer: "1/v minus 1/u = 1/f" },
        { prompt: "A lens gives v = -12 cm. Is the image real or virtual?", answer: "Virtual, on the same side as the object" },
        { prompt: "Write the magnification of a lens in terms of v and u.", answer: "m = v/u" },
      ],
      traps: [
        {
          title: "The mirror's plus sign in the lens formula",
          body: "The mirror formula adds 1/v and 1/u; the lens formula subtracts. Mixing them gives a wrong image distance every time.",
        },
        {
          title: "Putting the mirror's minus into m",
          body: "For a mirror m = -v/u, but for a lens m = v/u. A real image still comes out negative, because v and u then have opposite signs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslr-lens-power",
      name: "Power of a lens and the dioptre",
      intuition:
        "Power is a measure of the bending a lens gives to light. The shorter the focal length, the harder the lens bends the rays, and the bigger its power. A concave lens spreads rays out, so its power carries a minus sign.",
      definition:
        "- **Power (P):** the degree of convergence or divergence a lens gives to light. It is the **reciprocal of the focal length**.\n" +
        "- The focal length must be **in metres**; the power then comes out **in dioptres**.\n" +
        "- **SI unit:** the **dioptre (D)**. **1 dioptre** is the power of a lens whose focal length is **1 metre**: \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\).\n" +
        "- The power of a **convex** lens is **positive**; that of a **concave** lens is **negative**.\n" +
        "- Going backwards: \\(f = \\frac{1}{P}\\) gives the focal length in metres; multiply by 100 to get centimetres.\n" +
        "- For lenses placed in contact, the powers add: \\(P = P_1 + P_2 + P_3 + \\ldots\\)",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f\\ (\\text{in m})} \\qquad 1\\ \\text{D} = 1\\ \\text{m}^{-1}",
      },
      authoredExample: {
        prompt: "A concave lens has a focal length of 40 cm. Find its power.",
        steps: [
          "Given: concave lens, so \\(f = -40\\) cm \\(= -0.40\\) m.",
          "Formula: \\(P = \\frac{1}{f}\\) with f in metres.",
          "Substitution: \\(P = \\frac{1}{-0.40} = -2.5\\) D.",
        ],
        answer: "-2.5 D",
      },
      selfCheckExample: {
        prompt: "An optician prescribes a lens of power +5 D. Find its focal length and name the lens.",
        steps: [
          "\\(f = \\frac{1}{P} = \\frac{1}{+5} = +0.2\\) m.",
          "\\(0.2\\) m \\(= 20\\) cm.",
          "The power is positive, so the lens is convex.",
        ],
        answer: "+20 cm, a convex lens",
      },
      practiceSet: [
        { prompt: "Find the power of a convex lens of focal length 0.25 m.", answer: "+4 D" },
        { prompt: "A lens has power -1 D. Find its focal length and name the lens.", answer: "-1 m (100 cm), a concave lens" },
        { prompt: "Lenses of power +2 D and +3 D are placed in contact. What is the total power?", answer: "+5 D" },
      ],
      pyqExampleId: "95e257fa-f8c0-4f07-b929-65dc32db7569",
      traps: [
        {
          title: "Focal length left in centimetres",
          body: "P = 1/f gives dioptres only when f is in metres. A lens of focal length 20 cm has power 1/0.2 = 5 D, not 1/20.",
        },
        {
          title: "Dropping the sign of the power",
          body: "The sign names the lens: plus is convex, minus is concave. Write it, and write the unit D after the number.",
        },
      ],
    },
  ],
};
