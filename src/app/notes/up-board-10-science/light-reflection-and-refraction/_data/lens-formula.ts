import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LR_LENS_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "The Lens Formula, Magnification and Power",
  oneLineDefinition:
    "With signed distances from the optical centre, the lens formula (1/v minus 1/u equals 1/f) gives the image position, m = v/u its size and nature, and P = 1/f (f in metres) the power in dioptres.",
  whyItMatters:
    "16 questions, the most numericals of any page. Half are power questions: a power from a focal length, a focal length and nature from a power, or the unit of power. The other half use the lens formula to find an image, an object distance, a magnification or a focal length.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utslr-lens-formula",
      name: "The lens formula and magnification",
      intuition:
        "The lens formula is the mirror formula's cousin with one sign changed. Measure everything from the optical centre, put the object on the left so u is negative, and the formula tells you which side the image lands and how big it is.",
      definition:
        "- Distances are measured from the **optical centre O**. The object is on the left, so **u is negative**.\n" +
        "- **Convex lens: f positive. Concave lens: f negative.**\n" +
        "- **v positive:** image on the other side of the lens, **real and inverted**. **v negative:** image on the object's side, **virtual and erect**.\n" +
        "- **Magnification** for a lens: \\(m = \\frac{h'}{h} = \\frac{v}{u}\\), with **no minus sign** (unlike a mirror).\n" +
        "- m negative: real and inverted. m positive: virtual and erect. Size above 1: enlarged; below 1: diminished.\n" +
        "- Image height \\(h' = m \\times h\\).",
      formula: {
        label: "Lens formula and magnification",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f} \\qquad m = \\frac{h'}{h} = \\frac{v}{u}",
      },
      authoredExample: {
        prompt: "An object 2 cm tall is 20 cm from a convex lens of focal length 12 cm. Find the position and size of the image.",
        steps: [
          "Signs: \\(u = -20\\) cm, \\(f = +12\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = \\frac{1}{12} - \\frac{1}{20} = \\frac{5 - 3}{60} = \\frac{1}{30}\\), so \\(v = +30\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{30}{-20} = -1.5\\), so \\(h' = -1.5 \\times 2 = -3\\) cm.",
          "v positive and m negative: real, inverted, on the other side, 1.5 times enlarged.",
        ],
        answer: "30 cm on the other side; 3 cm tall, real and inverted",
      },
      selfCheckExample: {
        prompt: "An object is 12 cm from a concave lens of focal length 12 cm. Find the image distance and the magnification.",
        steps: [
          "Signs: \\(u = -12\\) cm, \\(f = -12\\) cm.",
          "\\(\\frac{1}{v} = \\frac{1}{f} + \\frac{1}{u} = -\\frac{1}{12} - \\frac{1}{12} = -\\frac{1}{6}\\), so \\(v = -6\\) cm.",
          "\\(m = \\frac{v}{u} = \\frac{-6}{-12} = +0.5\\).",
        ],
        answer: "6 cm on the object's side; m = +0.5, virtual, erect and half the size",
      },
      practiceSet: [
        { prompt: "A lens gives v = -15 cm. Is the image real or virtual?", answer: "Virtual, on the object's side" },
        { prompt: "Write the magnification formula for a lens in terms of v and u.", answer: "m = v/u" },
        { prompt: "An object at 2F1 of a convex lens of focal length 10 cm: where is the image?", answer: "At v = +20 cm, real, inverted, same size" },
      ],
      pyqExampleId: "ab916632-1e43-4f71-916e-e8804424d1e5",
      traps: [
        {
          title: "Plus sign from the mirror formula",
          body: "For a lens it is 1/v minus 1/u. Using the mirror's plus sign gives a wrong image distance in every case.",
        },
        {
          title: "m = -v/u for a lens",
          body: "The minus sign belongs to the mirror. For a lens m = v/u; an inverted image comes out negative on its own because v and u then have opposite signs.",
        },
        {
          title: "Positive f for a concave lens",
          body: "A concave lens has f negative. Leave it positive and a virtual image turns real on paper.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utslr-power",
      name: "Power of a lens",
      intuition:
        "Power measures how strongly a lens bends light. A lens with a short focal length bends light sharply, so its power is high. A concave lens bends light outwards, so its power gets a minus sign.",
      definition:
        "- **Power (P):** the reciprocal of the focal length, with the focal length **in metres**.\n" +
        "- SI unit: the **dioptre (D)**: \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\), the power of a lens of focal length 1 m.\n" +
        "- **Convex lens: power positive. Concave lens: power negative.**\n" +
        "- From power to focal length: \\(f = \\frac{1}{P}\\) metres, then multiply by 100 for centimetres.\n" +
        "- The power of lenses in contact adds up: \\(P = P_1 + P_2 + \\ldots\\)",
      formula: {
        label: "Power",
        latex: "P = \\frac{1}{f\\,(\\text{in m})} \\qquad 1\\,\\text{D} = 1\\,\\text{m}^{-1}",
      },
      authoredExample: {
        prompt: "An optician prescribes a lens of power -4 D. Find its focal length and say what kind of lens it is.",
        steps: [
          "\\(f = \\frac{1}{P} = \\frac{1}{-4} = -0.25\\) m.",
          "\\(-0.25\\) m \\(= -25\\) cm.",
          "The negative sign means a diverging lens.",
        ],
        answer: "25 cm, concave lens",
      },
      practiceSet: [
        { prompt: "Find the power of a convex lens of focal length 25 cm.", answer: "+4 D" },
        { prompt: "A lens has power +10 D. What is its focal length?", answer: "+0.1 m = 10 cm, convex" },
        { prompt: "Two lenses of power +3 D and -1 D are in contact. What is the total power?", answer: "+2 D" },
      ],
      pyqExampleId: "4a25d4b0-e98f-4512-ba5c-1aa3660ae5ca",
      traps: [
        {
          title: "Focal length left in centimetres",
          body: "P = 1/f only works with f in metres. A 50 cm lens has power 1/0.5 = 2 D, not 1/50.",
        },
        {
          title: "Dropping the sign",
          body: "The sign of the power names the lens: plus is convex, minus is concave. An answer without it loses the nature mark.",
        },
      ],
    },
  ],
};
