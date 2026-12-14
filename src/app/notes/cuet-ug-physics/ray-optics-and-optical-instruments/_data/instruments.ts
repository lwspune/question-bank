import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Prisms and Optical Instruments",
  title: "Prisms and Optical Instruments",
  oneLineDefinition:
    "Deviation through a prism and the minimum-deviation formula for refractive index, then the astronomical telescope's magnification, tube length and resolving power.",
  whyItMatters:
    "This page has 4 questions, all EASY, from 2023 and 2024. Two use the prism at minimum deviation, once to find n and once to find the deviation. Two are on the telescope: its magnification and tube length, and what raises its resolving power.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpro-prism",
      name: "Refraction through a prism",
      intuition:
        "A prism bends light twice, at two faces tilted towards each other, so the ray comes out turned away from the apex. The total turn has a smallest value when the ray passes through symmetrically, and that minimum fixes the prism's refractive index.",
      definition:
        "- Angles: \\(r_1 + r_2 = A\\); deviation \\(\\delta = i + e - A\\).\n" +
        "- At **minimum deviation** \\(\\delta_m\\): \\(i = e\\), \\(r_1 = r_2 = \\dfrac{A}{2}\\), and the ray inside runs parallel to the base.\n" +
        "- \\(n = \\dfrac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}\\).\n" +
        "- Thin prism (small A): \\(\\delta = (n - 1)A\\).\n" +
        "- Violet has a larger n than red, so it deviates more: the prism splits white light into a spectrum (**dispersion**).",
      formula: {
        label: "Prism",
        latex: "n = \\frac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}, \\qquad \\delta_{\\text{thin}} = (n - 1)A",
      },
      authoredExample: {
        prompt: "An equilateral prism has n = √3. Find its angle of minimum deviation.",
        steps: [
          "\\(\\sin\\dfrac{60° + \\delta_m}{2} = \\sqrt3 \\times \\sin 30° = \\dfrac{\\sqrt3}{2}\\).",
          "So \\(\\dfrac{60° + \\delta_m}{2} = 60°\\) and \\(\\delta_m = 60°\\).",
        ],
        answer: "60°",
      },
      selfCheckExample: {
        prompt: "A thin prism of angle 5° has n = 1.5. Find its deviation.",
        steps: ["\\(\\delta = (n - 1)A = 0.5 \\times 5° = 2.5°\\)."],
        answer: "2.5°",
      },
      practiceSet: [
        { prompt: "At minimum deviation, how does the ray inside the prism run?", answer: "Parallel to the base" },
        { prompt: "Which colour is deviated most by a glass prism?", answer: "Violet" },
        { prompt: "At minimum deviation, what is r₁ for a prism of angle A?", answer: "A/2" },
      ],
      pyqExampleId: "f1cdec98-d3c0-4c47-b460-a01f52a090fe",
      traps: [
        {
          title: "Halve both angles",
          body: "The formula uses \\((A + \\delta_m)/2\\) on top and \\(A/2\\) below. Forgetting to halve the top gives a sine of more than 1 or a wrong n.",
        },
        {
          title: "The thin-prism formula needs a small angle",
          body: "\\(\\delta = (n - 1)A\\) holds only for a small apex angle. For a 60° prism use the full minimum-deviation formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpro-telescope",
      name: "The astronomical telescope and resolving power",
      intuition:
        "A telescope's objective, a long-focus lens, forms a small real image of a distant object at its focus; the eyepiece, a short-focus lens, magnifies that image. A wider objective gathers more light and separates finer detail.",
      definition:
        "- Normal adjustment (final image at infinity): magnification \\(m = \\dfrac{f_o}{f_e}\\), tube length \\(L = f_o + f_e\\).\n" +
        "- For high magnification the objective has a LONG focal length and the eyepiece a SHORT one.\n" +
        "- **Resolving power** \\(= \\dfrac{D}{1.22\\lambda}\\): larger with a wider objective D and shorter wavelength; focal length does not enter.\n" +
        "- Compound microscope: both lenses short focus; \\(m \\approx \\dfrac{L}{f_o} \\cdot \\dfrac{25\\ \\text{cm}}{f_e}\\).",
      formula: {
        label: "Telescope",
        latex: "m = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e, \\qquad \\text{RP} = \\frac{D}{1.22\\lambda}",
      },
      authoredExample: {
        prompt: "A telescope has an objective of focal length 100 cm and an eyepiece of 5 cm. Find its magnification and tube length in normal adjustment.",
        steps: ["\\(m = \\dfrac{100}{5} = 20\\); \\(L = 100 + 5 = 105\\) cm."],
        answer: "20 times, 105 cm",
      },
      selfCheckExample: {
        prompt: "Will a telescope resolve finer detail in red light or in blue light?",
        steps: ["Resolving power is \\(D/1.22\\lambda\\); blue has the shorter wavelength."],
        answer: "Blue light",
      },
      practiceSet: [
        { prompt: "Which lens of a telescope has the longer focal length?", answer: "The objective" },
        { prompt: "How can the resolving power of a telescope be increased?", answer: "By a wider objective (or a shorter wavelength)" },
        { prompt: "A telescope's objective has f = 150 cm and the magnification is 30. Find f of the eyepiece.", answer: "5 cm" },
      ],
      pyqExampleId: "8a7c5bb2-e5a0-4aa1-b96c-7396151afc07",
      traps: [
        {
          title: "Resolving power depends on diameter, not focal length",
          body: "\\(D/1.22\\lambda\\) has no focal length in it. A long-focus objective raises magnification, not resolution.",
        },
        {
          title: "Put both focal lengths in the same unit",
          body: "With 2 m and 4 cm, convert first: 200 cm and 4 cm give m = 50 and L = 204 cm.",
        },
      ],
    },
  ],
};
