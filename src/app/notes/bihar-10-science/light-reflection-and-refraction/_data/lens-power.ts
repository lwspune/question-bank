import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_LENS_POWER_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "Power of a Lens, the Dioptre and the Lens Formula",
  oneLineDefinition:
    "The power of a lens, its ability to bend light, is the reciprocal of its focal length in metres; it is measured in dioptres and is positive for a convex lens and negative for a concave lens.",
  whyItMatters:
    "5 questions, four of them MCQs. In 2024 the paper asked what the capacity of a lens to bend rays is called and the unit of power, and set a written answer on the power of a concave lens of given focal length. In 2025 it asked the relation between f and P, and in 2026 the SI unit of power.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-dioptre",
      name: "Power of a lens and its unit, the dioptre",
      intuition:
        "A thick, strongly curved lens bends light sharply and brings it to a focus very close to itself. A thin lens bends light gently and its focus is far away. So the shorter the focal length, the stronger the lens: power is one divided by the focal length.",
      definition:
        "- The **power** of a lens is the **degree of convergence or divergence** it gives to light rays, that is, its ability to bend light.\n" +
        "- Power is the **reciprocal of the focal length**: \\(P = \\dfrac{1}{f}\\), with **f in metres**. So \\(f \\times P = 1\\).\n" +
        "- The SI unit of power is the **dioptre (D)**. **1 dioptre** is the power of a lens whose focal length is **1 metre**, and \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\).\n" +
        "- The watt, the joule and the erg are units of other quantities, never of the power of a lens.",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power of the lens, in dioptres" },
          { symbol: "\\(f\\)", meaning: "focal length, in metres" },
        ],
      },
      authoredExample: {
        prompt: "A convex lens has a focal length of 25 cm. Find its power.",
        steps: [
          "Given: \\(f = +25\\) cm \\(= +0.25\\) m (convex lens).",
          "Formula: \\(P = \\dfrac{1}{f}\\).",
          "Substitution: \\(P = \\dfrac{1}{0.25} = +4\\) D.",
        ],
        answer: "+4 D",
      },
      selfCheckExample: {
        prompt: "A lens has a power of +8 D. Find its focal length in centimetres.",
        steps: [
          "\\(f = \\dfrac{1}{P} = \\dfrac{1}{8}\\) m \\(= 0.125\\) m.",
          "\\(0.125\\) m \\(= 12.5\\) cm.",
        ],
        answer: "12.5 cm (a convex lens, since P is positive)",
      },
      practiceSet: [
        { prompt: "Define one dioptre.", answer: "The power of a lens whose focal length is one metre" },
        { prompt: "Find the power of a convex lens of focal length 50 cm.", answer: "f = 0.5 m, so P = +2 D" },
        { prompt: "Why must the focal length be in metres when finding power?", answer: "The dioptre is defined as one per metre, so f in centimetres gives a wrong number" },
      ],
      pyqExampleId: "7384db52-2bad-4e7d-b8bc-6dbf5917d228",
      traps: [
        {
          title: "Using f in centimetres",
          body: "For a 25 cm lens, 1/25 is not the power. Change 25 cm to 0.25 m first, then P = 4 D.",
        },
        {
          title: "Watt for the power of a lens",
          body: "The watt is the unit of the rate of doing work. A lens's power is measured in dioptres, and the dioptre is one per metre, never one per centimetre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-lens-sums",
      name: "The lens formula and the sign of power",
      intuition:
        "For lenses, distances are measured from the optical centre with the same sign rules as mirrors. A convex lens has its real focus on the far side, so its f and P are positive; a concave lens has a negative f and a negative power.",
      definition:
        "- All distances are measured from the **optical centre (O)**, with the object on the left and the mirror sign rules (along the incident light positive).\n" +
        "- **Convex lens:** f **positive**, so P **positive**. **Concave lens:** f **negative**, so P **negative**.\n" +
        "- The **lens formula** has a **minus** sign, where the mirror formula has a plus: \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- **Magnification of a lens:** \\(m = \\dfrac{h'}{h} = \\dfrac{v}{u}\\) (no minus sign, unlike the mirror).\n" +
        "- Board answer layout: Given (with signs and f in metres), Formula, Substitution, Answer with the unit D and its sign.",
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
        prompt: "An object is placed 25 cm in front of a convex lens of focal length 20 cm. Find the position of the image, the magnification and the power of the lens.",
        steps: [
          "Given: \\(u = -25\\) cm, \\(f = +20\\) cm (convex lens).",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{25} = \\dfrac{5 - 4}{100} = \\dfrac{1}{100}\\), so \\(v = +100\\) cm.",
          "\\(m = \\dfrac{v}{u} = \\dfrac{100}{-25} = -4\\): real, inverted and four times enlarged.",
          "\\(P = \\dfrac{1}{f} = \\dfrac{1}{0.20\\ \\text{m}} = +5\\) D.",
        ],
        answer: "Image 100 cm on the other side of the lens; m = -4 (real, inverted, enlarged); P = +5 D",
      },
      selfCheckExample: {
        prompt: "Find the power of a concave lens of focal length 40 cm.",
        steps: [
          "Concave lens, so \\(f = -40\\) cm \\(= -0.4\\) m.",
          "\\(P = \\dfrac{1}{f} = \\dfrac{1}{-0.4} = -2.5\\) D.",
        ],
        answer: "-2.5 D",
      },
      practiceSet: [
        { prompt: "A lens has a power of -1.25 D. Which kind of lens is it, and what is its focal length?", answer: "A concave lens; f = 1/(-1.25) = -0.8 m = -80 cm" },
        { prompt: "What is the sign of the power of a diverging lens?", answer: "Negative" },
        { prompt: "Write the lens formula.", answer: "\\(\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}\\)" },
      ],
      pyqExampleId: "faa5b7b0-0069-4495-8a8b-9d4134391776",
      traps: [
        {
          title: "No minus sign for a concave lens",
          body: "A concave lens has a negative focal length, so its power is negative. Leaving the minus sign off gives the power of a convex lens and loses the mark.",
        },
        {
          title: "Using the mirror formula for a lens",
          body: "The lens formula is 1/v minus 1/u; the mirror formula is 1/v plus 1/u. Mixing them up puts the image on the wrong side.",
        },
      ],
    },
  ],
};
