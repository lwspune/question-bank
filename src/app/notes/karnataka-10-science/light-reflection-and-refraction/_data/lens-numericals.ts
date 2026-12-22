import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LR_LENS_NUMERICALS_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "Lens Formula, Magnification and Power",
  oneLineDefinition:
    "For a lens, 1/v − 1/u = 1/f and m = h′/h = v/u, with distances measured from the optical centre; the power of a lens is P = 1/f with f in metres, measured in dioptres, positive for a convex lens and negative for a concave one.",
  whyItMatters:
    "3 questions. In 2023 a numerical asked where to place an object before a concave lens to get an image at a given distance. In 2026 the paper asked the meaning and formula of magnification for a lens (with the laws of reflection), and an MCQ asked the focal length of a lens of given power.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktslr-lens-formula",
      name: "Lens formula and magnification",
      intuition:
        "The lens formula looks like the mirror formula with one sign changed: a minus between 1/v and 1/u. The signs follow the same number line, now with the optical centre at zero.",
      definition:
        "- Measure every distance **from the optical centre O**. The object is on the left, so **u is negative**.\n" +
        "- **Convex lens: f positive. Concave lens: f negative.**\n" +
        "- **v positive:** real image on the other side of the lens. **v negative:** virtual image on the object's side.\n" +
        "- **Magnification** is the ratio of the height of the image to the height of the object. For a lens it also equals v/u (no minus sign, unlike a mirror).\n" +
        "- m negative: real and inverted. m positive: virtual and erect.",
      formula: {
        label: "Lens formula and magnification",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = \\frac{v}{u}",
        symbols: [
          { symbol: "\\(u, v\\)", meaning: "object and image distances from the optical centre" },
          { symbol: "\\(f\\)", meaning: "focal length of the lens" },
        ],
      },
      authoredExample: {
        prompt: "A convex lens has a focal length of 20 cm. A candle is placed 30 cm in front of it. Where does a sharp image form, and how large is it compared with the candle?",
        steps: [
          "Given: \\(u = -30\\) cm, \\(f = +20\\) cm.",
          "Formula: \\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u}\\).",
          "Substitution: \\(\\frac{1}{v} = \\frac{1}{20} - \\frac{1}{30} = \\frac{3 - 2}{60} = \\frac{1}{60}\\), so \\(v = +60\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{60}{-30} = -2\\).",
        ],
        answer: "60 cm on the other side of the lens; m = −2, so the image is real, inverted and twice as tall as the candle",
      },
      selfCheckExample: {
        prompt: "An object is 20 cm in front of a concave lens of focal length 20 cm. Find the image distance and the magnification.",
        steps: [
          "Given: \\(u = -20\\) cm, \\(f = -20\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = -\\frac{1}{20} - \\frac{1}{20} = -\\frac{1}{10}\\), so \\(v = -10\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{-10}{-20} = +0.5\\).",
        ],
        answer: "10 cm on the object's side; m = +0.5, virtual, erect, half the size",
      },
      practiceSet: [
        { prompt: "Write the formula for the magnification produced by a lens in terms of u and v.", answer: "m = v/u" },
        { prompt: "A lens numerical gives v = +25 cm. Is the image real or virtual?", answer: "Real, on the other side of the lens" },
        { prompt: "What is the sign of the focal length of a concave lens?", answer: "Negative" },
      ],
      pyqExampleId: "47306589-c4cc-4409-bc63-c747eb192ece",
      traps: [
        {
          title: "The mirror formula used for a lens",
          body: "The mirror formula has a plus: 1/v + 1/u = 1/f. The lens formula has a minus: 1/v − 1/u = 1/f. Mixing them gives the wrong image distance.",
        },
        {
          title: "Concave lens f left positive",
          body: "A concave lens diverges light, so its f is negative. Its image is always virtual, on the object's side, so v must also come out negative. A positive v means a sign slipped.",
        },
        {
          title: "Mirror magnification sign carried over",
          body: "For a mirror m = −v/u, for a lens m = v/u. Write the lens one without the minus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktslr-power",
      name: "Power of a lens",
      intuition:
        "Think of a lens that brings parallel light to a point very close to itself: it is a strong lens. The nearer the focus, the stronger the lens, so power goes up as the focal length goes down.",
      definition:
        "- **Power** of a lens is the reciprocal of its focal length: \\(P = 1/f\\), with **f in metres**.\n" +
        "- The SI unit is the **dioptre (D)**. 1 D is the power of a lens of focal length 1 m.\n" +
        "- **Convex lens:** power **positive**. **Concave lens:** power **negative**.\n" +
        "- For lenses placed in contact, the powers add: \\(P = P_1 + P_2 + \\dots\\)",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f\\ (\\text{in m})}, \\qquad P = P_1 + P_2",
      },
      authoredExample: {
        prompt: "A lens has a focal length of −25 cm. Find its power and say what kind of lens it is.",
        steps: [
          "Change to metres: \\(f = -25\\) cm \\(= -0.25\\) m.",
          "\\(P = \\frac{1}{f} = \\frac{1}{-0.25} = -4\\) D.",
          "The power is negative, so the lens is concave.",
        ],
        answer: "−4 D; a concave lens",
      },
      selfCheckExample: {
        prompt: "A convex lens of power +4 D is placed in contact with a concave lens of power −1.5 D. Find the power and focal length of the pair.",
        steps: [
          "\\(P = P_1 + P_2 = +4 + (-1.5) = +2.5\\) D.",
          "\\(f = \\frac{1}{P} = \\frac{1}{2.5} = 0.4\\) m \\(= 40\\) cm.",
        ],
        answer: "+2.5 D; f = +40 cm, a converging pair",
      },
      practiceSet: [
        { prompt: "What is the power of a convex lens of focal length 80 cm?", answer: "+1.25 D" },
        { prompt: "A lens has a power of −8 D. Find its focal length and its kind.", answer: "−0.125 m (−12.5 cm); concave" },
        { prompt: "What is the SI unit of the power of a lens?", answer: "The dioptre (D)" },
      ],
      pyqExampleId: "e6360ce5-cfd5-48a9-897c-748105b712ed",
      traps: [
        {
          title: "f left in centimetres",
          body: "Power in dioptres needs f in metres. A 25 cm lens has f = 0.25 m and P = 4 D, not 1/25 D.",
        },
        {
          title: "Sign of the power dropped",
          body: "The sign tells the kind of lens: plus for convex, minus for concave. An optician's prescription of −3.0 D is a concave lens.",
        },
      ],
    },
  ],
};
