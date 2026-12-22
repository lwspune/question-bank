import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LR_MIRROR_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "Mirror Formula, Signs and Magnification",
  oneLineDefinition:
    "Measured from the pole with the New Cartesian signs, the mirror formula 1/v + 1/u = 1/f gives the image distance, and the magnification h′/h = −v/u gives its size and whether it is erect or inverted.",
  whyItMatters:
    "4 questions. One is a one-mark blank naming the ratio of image height to object height (2024). The three written ones are long multi-part answers: magnification of a lens, the principal axis and a focal length from R (2024); where to place a screen for a concave mirror, with a ray diagram for an object between P and F (2025); and magnification, both laws of reflection and a convex-mirror ray diagram (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtslr-mirror-formula",
      name: "Sign convention and the mirror formula",
      intuition:
        "Put the pole at zero on a number line and let light come in from the left. Anything in front of the mirror is on the minus side, anything behind it on the plus side. With the signs in place, one formula fits every mirror.",
      definition:
        "- Every distance is measured **from the pole P**, along the principal axis.\n" +
        "- The object is placed on the **left**, so **u is negative**.\n" +
        "- A distance measured the same way as the light travels (rightwards, into the space behind the mirror) is **positive**; one measured the opposite way, into the space in front, is **negative**.\n" +
        "- Heights **above** the axis are positive, **below** it negative.\n" +
        "- **Concave mirror: f negative. Convex mirror: f positive.**\n" +
        "- Image distance **v negative:** in front of the mirror, **real**, can be taken on a screen. **v positive:** behind it, **virtual**.\n" +
        "- Lay out a numerical as Given (with signs), Formula, Substitution, Answer with unit and the nature of the image.",
      formula: {
        label: "Mirror formula",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(f\\)", meaning: "focal length of the mirror" },
        ],
      },
      authoredExample: {
        prompt: "A candle is placed 15 cm in front of a concave mirror of focal length 10 cm. Where must a screen be kept to receive a sharp image?",
        steps: [
          "Given: \\(u = -15\\) cm, \\(f = -10\\) cm (concave).",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = -\\dfrac{1}{10} + \\dfrac{1}{15} = \\dfrac{-3 + 2}{30} = -\\dfrac{1}{30}\\).",
          "\\(v = -30\\) cm. The minus sign puts the image in front of the mirror, so it is real.",
        ],
        answer: "The screen is kept 30 cm in front of the mirror",
      },
      selfCheckExample: {
        prompt: "An object stands 40 cm in front of a concave mirror of focal length 20 cm. Find the image distance.",
        steps: [
          "Given: \\(u = -40\\) cm, \\(f = -20\\) cm.",
          "\\(\\dfrac{1}{v} = -\\dfrac{1}{20} + \\dfrac{1}{40} = \\dfrac{-2 + 1}{40} = -\\dfrac{1}{40}\\).",
          "\\(v = -40\\) cm.",
        ],
        answer: "40 cm in front of the mirror (the object is at C, so the image is also at C)",
      },
      practiceSet: [
        { prompt: "What sign does the focal length of a convex mirror carry?", answer: "Positive, because its focus lies behind the mirror" },
        { prompt: "A mirror numerical gives v = +9 cm. Is the image real or virtual?", answer: "Virtual, since it lies behind the mirror" },
        { prompt: "Where is the image when parallel rays from a far object fall on a convex mirror?", answer: "At the focus F behind the mirror: virtual, erect and highly diminished" },
      ],
      pyqExampleId: "ead40a54-2f6f-46bd-8939-543be79732de",
      traps: [
        {
          title: "u written without its minus sign",
          body: "The object is always in front of the mirror, so u is NEGATIVE. A positive u gives a wrong image distance every time.",
        },
        {
          title: "Concave focal length left positive",
          body: "A concave mirror's focus is in front of it, so f is NEGATIVE. Put the sign in the Given line before you substitute.",
        },
        {
          title: "Screen distance with a minus sign",
          body: "v = −30 cm means 30 cm IN FRONT of the mirror. Say the distance and the side in words; a screen is never placed at a negative distance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtslr-magnification",
      name: "Magnification by a mirror and by a lens",
      intuition:
        "Magnification says how many times taller the image is than the object. Its sign adds one more fact: minus means upside down and real, plus means upright and virtual.",
      definition:
        "- **Magnification (m):** the ratio of the height of the image (h′) to the height of the object (h).\n" +
        "- For a **mirror**, m = h′/h = **−v/u**. For a **lens**, m = h′/h = **v/u** (no minus sign).\n" +
        "- **m negative:** real and inverted. **m positive:** virtual and erect.\n" +
        "- **m more than 1 (ignoring the sign):** enlarged. **Equal to 1:** same size. **Less than 1:** diminished.\n" +
        "- A plane mirror has m = +1. A convex mirror always gives m positive and less than 1.\n" +
        "- **Principal axis of a lens:** the imaginary straight line through the two centres of curvature of the lens.",
      formula: {
        label: "Magnification",
        latex: "m = \\frac{h'}{h} = -\\frac{v}{u}\\ (\\text{mirror}) \\qquad m = \\frac{h'}{h} = \\frac{v}{u}\\ (\\text{lens})",
      },
      authoredExample: {
        prompt: "An object 1.5 cm tall is 10 cm in front of a concave mirror, and its image forms 30 cm in front of the mirror. Find the magnification and the height of the image.",
        steps: [
          "Given: \\(h = +1.5\\) cm, \\(u = -10\\) cm, \\(v = -30\\) cm.",
          "Formula: \\(m = -\\dfrac{v}{u}\\).",
          "Substitution: \\(m = -\\dfrac{-30}{-10} = -3\\).",
          "\\(h' = m \\times h = -3 \\times 1.5 = -4.5\\) cm.",
        ],
        answer: "m = −3; the image is 4.5 cm tall, real, inverted and three times the object",
      },
      selfCheckExample: {
        prompt: "A convex mirror forms the image of a 6 cm tall bottle with magnification +0.5. How tall is the image, and is it erect?",
        steps: [
          "\\(h' = m \\times h = 0.5 \\times 6 = 3\\) cm.",
          "m is positive, so the image is erect (and virtual).",
        ],
        answer: "3 cm tall, erect and virtual",
      },
      practiceSet: [
        { prompt: "A mirror gives m = −1. Describe the image.", answer: "Real, inverted and the same size as the object" },
        { prompt: "What is the magnification of a plane mirror?", answer: "+1" },
        { prompt: "Define the principal axis of a lens.", answer: "The imaginary straight line passing through the two centres of curvature of the lens" },
      ],
      pyqExampleId: "8a77d181-79b0-4ad3-b45e-0a12b247d21f",
      traps: [
        {
          title: "The mirror minus sign used for a lens",
          body: "Mirror: m = −v/u. Lens: m = v/u. Mixing them flips real and virtual in your answer.",
        },
        {
          title: "Sign read as size",
          body: "m = −3 is an ENLARGED image (three times), inverted. The minus sign tells the nature, not that the image is small.",
        },
        {
          title: "Magnification with a unit",
          body: "Magnification is a ratio of two heights, so it has NO unit. Write m = −3, not −3 cm.",
        },
      ],
    },
  ],
};
