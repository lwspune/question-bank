import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_LENS_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "Lens Formula, Power and Convex Lens Ray Diagrams",
  oneLineDefinition:
    "With the same sign convention as mirrors, the lens formula 1/v − 1/u = 1/f locates the image, power P = 1/f with f in metres is measured in dioptres, and a convex lens's image depends on where the object stands.",
  whyItMatters:
    "6 questions, asked every year. Two are one-mark parts: the lens formula (2024) and the definition of power (2026). The written ones find a focal length from a given power, in 2023, 2024 and 2025, joined to a convex-lens ray diagram for an object between F₁ and 2F₁ (2023 and 2025) or to the pole of a mirror (2024); in 2026 one asks the lens formula, Snell's law and the ray diagram for an object at infinity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslr-lens-formula",
      name: "The lens formula",
      intuition:
        "The lens formula looks like the mirror formula with a minus sign in place of the plus. Everything is still measured from the optical centre, with u negative because the object sits on the left.",
      definition:
        "- For a lens the zero point is the **optical centre O**. The object stands to its left, which makes **u negative**.\n" +
        "- **Convex lens: f positive. Concave lens: f negative.**\n" +
        "- **v positive:** the image is on the other side of the lens, **real** and inverted. **v negative:** on the same side as the object, **virtual** and erect.\n" +
        "- Magnification for a lens: m = h′/h = v/u.\n" +
        "- Lay out the answer as Given (with signs), Formula, Substitution, Answer with unit and the nature of the image.",
      formula: {
        label: "Lens formula",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the optical centre" },
          { symbol: "\\(v\\)", meaning: "image distance from the optical centre" },
          { symbol: "\\(f\\)", meaning: "focal length of the lens" },
        ],
      },
      authoredExample: {
        prompt: "An object is placed 30 cm in front of a convex lens of focal length 20 cm. Find the position of the image and the magnification.",
        steps: [
          "Given: \\(u = -30\\) cm, \\(f = +20\\) cm (convex).",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{3 - 2}{60} = \\dfrac{1}{60}\\), so \\(v = +60\\) cm.",
          "\\(m = \\dfrac{v}{u} = \\dfrac{60}{-30} = -2\\).",
        ],
        answer: "60 cm on the other side of the lens; m = −2, real, inverted and twice the size",
      },
      selfCheckExample: {
        prompt: "An object is 30 cm from a concave lens of focal length 15 cm. Find the image distance.",
        steps: [
          "Given: \\(u = -30\\) cm, \\(f = -15\\) cm.",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u} = -\\dfrac{1}{15} - \\dfrac{1}{30} = -\\dfrac{3}{30} = -\\dfrac{1}{10}\\).",
          "\\(v = -10\\) cm.",
        ],
        answer: "10 cm from the lens on the same side as the object; virtual and erect",
      },
      practiceSet: [
        { prompt: "Write the lens formula.", answer: "\\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\)" },
        { prompt: "What sign does the focal length of a concave lens carry?", answer: "Negative" },
        { prompt: "A lens numerical gives v = +25 cm. Which side of the lens is the image on?", answer: "The side opposite to the object; the image is real" },
      ],
      pyqExampleId: "46d48705-a7d1-41f1-84ad-12ba0445b659",
      traps: [
        {
          title: "Mirror formula used for a lens",
          body: "Mirror: 1/v + 1/u = 1/f. Lens: 1/v − 1/u = 1/f. Write the right one first; a wrong sign there spoils every step after it.",
        },
        {
          title: "Concave lens f taken positive",
          body: "A concave lens diverges light, so its focal length is NEGATIVE. Only a convex lens has a positive f.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtslr-lens-power",
      name: "Power of a lens and the dioptre",
      intuition:
        "A fat convex lens bends light sharply and focuses it close by; a thin one focuses it far away. Power measures that bending: the shorter the focal length, the greater the power.",
      definition:
        "- **Power (P):** the degree of convergence or divergence of light by a lens. It is the **reciprocal of the focal length**.\n" +
        "- The focal length must be in **metres**. The SI unit of power is the **dioptre (D)**.\n" +
        "- **1 dioptre** is the power of a lens whose focal length is **1 metre**: 1 D = 1 m⁻¹.\n" +
        "- **Convex lens: power positive. Concave lens: power negative.** So the sign of a prescribed power tells the nature of the lens.\n" +
        "- To go back from power to focal length: f = 1/P in metres, then multiply by 100 for centimetres.",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f\\ (\\text{in m})}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power of the lens, in dioptres" },
          { symbol: "\\(f\\)", meaning: "focal length, in metres" },
        ],
      },
      authoredExample: {
        prompt: "A concave lens has a focal length of 20 cm. Find its power.",
        steps: [
          "Given: \\(f = -20\\) cm \\(= -0.2\\) m (concave).",
          "Formula: \\(P = \\dfrac{1}{f}\\).",
          "Substitution: \\(P = \\dfrac{1}{-0.2} = -5\\) D.",
        ],
        answer: "−5 D",
      },
      selfCheckExample: {
        prompt: "A lens has a power of +1.25 D. Find its focal length and say what kind of lens it is.",
        steps: [
          "\\(f = \\dfrac{1}{P} = \\dfrac{1}{1.25} = 0.8\\) m \\(= 80\\) cm.",
          "The power is positive, so the lens is convex.",
        ],
        answer: "80 cm, a convex lens",
      },
      practiceSet: [
        { prompt: "Find the power of a convex lens of focal length 10 cm.", answer: "+10 D" },
        { prompt: "A lens has a power of −8 D. Find its focal length.", answer: "−0.125 m, that is −12.5 cm (a concave lens)" },
        { prompt: "Define 1 dioptre.", answer: "The power of a lens whose focal length is 1 metre" },
      ],
      pyqExampleId: "37ee9789-fc8a-4e85-9722-46377e1084e8",
      traps: [
        {
          title: "Focal length left in centimetres",
          body: "P = 1/f needs f in METRES. Putting 20 cm in as 20 gives 0.05 D instead of 5 D.",
        },
        {
          title: "Nature of the lens not stated",
          body: "When a question asks the nature too, read it from the sign: positive power, convex (converging); negative power, concave (diverging).",
        },
        {
          title: "Power with no unit",
          body: "Write the unit D (dioptre) after every power, and cm or m after every focal length. A bare number loses the unit mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslr-convex-rays",
      name: "Convex lens: positions of the image and ray diagrams",
      intuition:
        "Move a candle towards a convex lens from far away and watch the screen. The flame's image starts tiny at the focus, grows as the candle comes closer, and once the candle passes F the image can no longer be caught.",
      definition:
        "- **Rays for a diagram** (any two): a ray parallel to the axis passes through **F₂** after refraction; a ray through the **optical centre** goes straight on; a ray through **F₁** comes out parallel to the axis.\n" +
        "- **Object at infinity:** parallel rays meet at F₂. The image is at F₂, real, inverted and highly diminished (point-sized).\n" +
        "- **Object between F₁ and 2F₁:** the image is beyond 2F₂, real, inverted and enlarged.\n" +
        "- Draw with a ruler, put arrows on the rays, and label O, F₁, F₂, 2F₁, 2F₂, the object and the image.",
      table: {
        columns: ["Object at", "Image at", "Size", "Nature"],
        rows: [
          { cells: ["Infinity", "F₂", "Highly diminished, point-sized", "Real, inverted"] },
          { cells: ["Beyond 2F₁", "Between F₂ and 2F₂", "Diminished", "Real, inverted"] },
          { cells: ["2F₁", "2F₂", "Same size", "Real, inverted"] },
          { cells: ["Between F₁ and 2F₁", "Beyond 2F₂", "Enlarged", "Real, inverted"] },
          { cells: ["F₁", "Infinity", "Highly enlarged", "Real, inverted"] },
          { cells: ["Between F₁ and O", "Same side as the object", "Enlarged", "Virtual, erect"] },
        ],
      },
      practiceSet: [
        { prompt: "Where must an object be placed before a convex lens to get a real image of the same size?", answer: "At 2F₁" },
        { prompt: "When does a convex lens act as a magnifying glass?", answer: "When the object is between F₁ and the optical centre: the image is virtual, erect and enlarged" },
        { prompt: "How does a ray through the optical centre of a lens travel?", answer: "Straight on, without bending" },
      ],
      pyqExampleId: "ac84a910-cfa8-48f1-8eec-f96241608e13",
      traps: [
        {
          title: "Image placed at 2F₂",
          body: "For an object BETWEEN F₁ and 2F₁ the image is BEYOND 2F₂ and enlarged. Only an object AT 2F₁ gives an image at 2F₂.",
        },
        {
          title: "No labels on the diagram",
          body: "Marks are given for labelling F₁, F₂, 2F₁, 2F₂ and the image. Write the image's nature under the diagram too: real, inverted, enlarged.",
        },
      ],
    },
  ],
};
