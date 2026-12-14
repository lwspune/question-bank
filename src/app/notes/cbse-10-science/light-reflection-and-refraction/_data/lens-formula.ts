import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LR_LENS_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula and Power of a Lens",
  title: "Lens Formula, Magnification and Power",
  oneLineDefinition:
    "For a spherical lens, with distances measured from the optical centre and signed by the New Cartesian convention, 1/v − 1/u = 1/f and m = h'/h = v/u; the power of a lens is P = 1/f with f in metres, measured in dioptres.",
  whyItMatters:
    "38 questions, twenty-eight of them from the board papers. A lens-formula problem and a power question were each set every year from 2023 to 2026: find the image position, size and nature, or the focal length and type of a lens from its power, and the net power of lenses in contact.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctslr-lens-formula",
      name: "The lens formula and magnification",
      intuition:
        "The lens formula looks like the mirror formula with a minus sign, and the magnification loses its minus sign. Both changes come from the same fact: a real image forms on the far side of a lens, where v is positive, instead of in front as with a mirror.",
      definition:
        "- Same **New Cartesian convention**, measured from the **optical centre**: the object is on the left, so **u is negative**; a **convex** lens has **f positive**, a **concave** lens **f negative**.\n" +
        "- **v positive:** the image is on the **other side** of the lens (real, inverted). **v negative:** on the **same side** as the object (virtual, erect).\n" +
        "- **Lens formula:** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- **Magnification:** \\(m = \\dfrac{h'}{h} = \\dfrac{v}{u}\\) (no minus sign, unlike a mirror). m negative: real and inverted; m positive: virtual and erect.\n" +
        "- A concave lens always gives v negative and m positive, less than 1.\n" +
        "- m = −1 on a screen means u = −2f and v = +2f: for f = 20 cm the object is 40 cm away.",
      formula: {
        label: "Lens formula and magnification",
        latex: "\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}, \\qquad m = \\dfrac{h'}{h} = \\dfrac{v}{u}",
      },
      authoredExample: {
        prompt: "An object 5 cm tall is placed 30 cm from a converging lens of focal length 20 cm. Find the position, size and nature of the image.",
        steps: [
          "\\(f = +20\\) cm, \\(u = -30\\) cm, \\(h = +5\\) cm.",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u} = \\dfrac{1}{20} - \\dfrac{1}{30} = \\dfrac{3 - 2}{60} = \\dfrac{1}{60}\\), so \\(v = +60\\) cm.",
          "\\(m = \\dfrac{v}{u} = \\dfrac{60}{-30} = -2\\).",
          "\\(h' = m \\times h = -2 \\times 5 = -10\\) cm.",
        ],
        answer: "60 cm on the other side of the lens; 10 cm tall, real, inverted and enlarged",
      },
      selfCheckExample: {
        prompt: "An object is placed 60 cm from a concave lens of focal length 30 cm. Find the position of the image.",
        steps: [
          "\\(f = -30\\) cm, \\(u = -60\\) cm.",
          "\\(\\dfrac{1}{v} = -\\dfrac{1}{30} - \\dfrac{1}{60} = \\dfrac{-2 - 1}{60} = -\\dfrac{1}{20}\\).",
          "\\(v = -20\\) cm: on the same side as the object, virtual and erect.",
        ],
        answer: "20 cm from the lens, on the object's side (v = −20 cm)",
      },
      practiceSet: [
        { prompt: "An object is 30 cm from a convex lens of f = 15 cm. Where is the image, and how big?", answer: "v = +30 cm; same size, real and inverted" },
        { prompt: "A concave lens of f = 15 cm forms an image 10 cm from it. Where is the object?", answer: "30 cm from the lens (u = −30 cm)" },
        { prompt: "A 2.0 cm object is 15 cm from a convex lens of f = 10 cm. Find the image size.", answer: "4.0 cm, inverted (v = +30 cm, m = −2)" },
        { prompt: "To get m = −1 on a screen with a lens of f = 20 cm, what must the object distance be?", answer: "40 cm" },
      ],
      pyqExampleId: "1058a5a4-6cc6-4c99-be21-fc7a9c6ecf30",
      traps: [
        {
          title: "Using the mirror's signs in the lens formula",
          body: "For a lens it is 1/v − 1/u = 1/f and m = v/u. Writing 1/v + 1/u or m = −v/u gives the wrong answer.",
        },
        {
          title: "Taking m = −1 at the focus",
          body: "Magnification −1 needs the object at 2f; with f = 20 cm that is 40 cm (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctslr-power",
      name: "Power of a lens",
      intuition:
        "A fat lens with a short focal length bends light sharply; a thin one with a long focal length bends it gently. Power measures that bending, so it goes up as the focal length goes down.",
      definition:
        "- **Power** of a lens is the **reciprocal of its focal length in metres**: \\(P = \\dfrac{1}{f}\\). It measures the **degree of convergence or divergence** the lens produces.\n" +
        "- SI unit: the **dioptre (D)**. **1 dioptre** is the power of a lens of focal length **1 metre**.\n" +
        "- **Convex** lens: power **positive**. **Concave** lens: power **negative**. So the sign of P tells you the lens.\n" +
        "- With f in centimetres, use \\(P = \\dfrac{100}{f}\\).\n" +
        "- **Lenses in contact:** the net power is the **sum**, \\(P = P_1 + P_2 + \\ldots\\) A positive total means the combination is convergent; a negative one, divergent.\n" +
        "- Opticians prescribe by power: a **negative** power (concave lens) corrects **myopia**; a **positive** power (convex lens) corrects **hypermetropia**.",
      formula: {
        label: "Power of a lens",
        latex: "P = \\dfrac{1}{f\\,(\\text{in m})}, \\qquad P = P_1 + P_2 + P_3 + \\ldots",
      },
      authoredExample: {
        prompt: "A convex lens of focal length 30 cm is placed in contact with a concave lens of focal length 15 cm. Find the equivalent power and focal length.",
        steps: [
          "\\(P_1 = \\dfrac{1}{+0.30} = +3.33\\) D; \\(P_2 = \\dfrac{1}{-0.15} = -6.67\\) D.",
          "\\(P = P_1 + P_2 = -3.33\\) D.",
          "\\(f = \\dfrac{1}{P} = -0.30\\) m \\(= -30\\) cm: the combination is diverging.",
        ],
        answer: "−3.33 D; focal length −30 cm (diverging)",
      },
      selfCheckExample: {
        prompt: "The power of a lens is −2.5 D. Name the lens and find its focal length in cm.",
        steps: [
          "Negative power: a concave lens.",
          "\\(f = \\dfrac{100}{P} = \\dfrac{100}{-2.5} = -40\\) cm.",
        ],
        answer: "Concave lens, f = −40 cm",
      },
      practiceSet: [
        { prompt: "Define 1 dioptre.", answer: "The power of a lens whose focal length is 1 metre" },
        { prompt: "Find the power of a lens of focal length 50 cm (convex).", answer: "+2 D" },
        { prompt: "A doctor prescribes +1.5 D. Find f and say if the lens is converging or diverging.", answer: "f ≈ +0.67 m (66.7 cm); converging" },
        { prompt: "A convex lens of +4 D is placed in contact with a concave lens of −2 D. Is the combination convergent or divergent?", answer: "Convergent, net +2 D" },
      ],
      pyqExampleId: "a264d976-303c-4f69-a44e-15528e94c7b9",
      traps: [
        {
          title: "Putting f in centimetres into P = 1/f",
          body: "Power needs f in metres: 50 cm is 0.5 m, so P = 2 D, not 0.02 D.",
        },
        {
          title: "Forgetting the sign of the power",
          body: "A concave lens has a negative power and focal length; a power of −2.5 D means a concave lens of f = −40 cm (board 2025).",
        },
      ],
    },
  ],
};
