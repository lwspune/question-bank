import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_RO_LENS_NOTE: SubtopicNote = {
  subtopicName: "Lenses and Optical Instruments",
  title: "Lenses and Optical Instruments",
  oneLineDefinition:
    "Lens formula, power, effect of the medium, and magnifying instruments.",
  whyItMatters:
    "15 questions: 6 from KEAM Pharmacy and 9 from KEAM Engineering (all EASY). Power in dioptre needs the focal length in metres.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepro-formula",
      name: "Lens formula and power",
      intuition:
        "A lens bends light more when its focal length is short. So power is defined as the inverse of the focal length.",
      definition:
        "- \\(\\dfrac1v-\\dfrac1u=\\dfrac1f\\) and \\(m=\\dfrac vu\\).\n" +
        "- \\(P=\\dfrac1f\\) with \\(f\\) in metres, unit dioptre (D). Convex: positive. Concave: negative.\n" +
        "- In contact: \\(P=P_1+P_2\\).\n" +
        "- Object inside the focus of a convex lens: virtual image on the same side, so \\(v\\) is negative.",
      visualizationSlug: "opt-convex-lens-rays",
      formula: {
        label: "Lens formula",
        latex: "\\dfrac1v-\\dfrac1u=\\dfrac1f",
      },
      authoredExample: {
        prompt: "An object is 15 cm from a lens of power 4 D. Find the image distance.",
        steps: [
          "\\(f=25\\) cm, \\(u=-15\\) cm.",
          "\\(\\dfrac1v=\\dfrac{1}{25}-\\dfrac{1}{15}=-\\dfrac{2}{75}\\).",
        ],
        answer: "−37.5 cm (virtual, on the same side)",
      },
      selfCheckExample: {
        prompt: "Lenses of +6 D and −2 D are in contact. Find the focal length of the pair.",
        steps: [
          "\\(P=4\\) D.",
        ],
        answer: "25 cm, converging",
      },
      practiceSet: [
        { prompt: "P = −5 D: type and f?", answer: "concave, 20 cm" },
        { prompt: "f = 40 cm convex: power?", answer: "+2.5 D" },
        { prompt: "All focal lengths halved: power of a pair?", answer: "doubled" },
        { prompt: "Object at 2f of a convex lens: size of the image?", answer: "same as the object" },
      ],
      pyqExampleId: "cac781d3-03bf-48b2-9fa1-065d158a4e35",
      traps: [
        {
          title: "Mirror and lens signs",
          body: "The lens formula has a minus sign, the mirror formula a plus sign. With \\(u\\) negative the lens formula becomes \\(\\dfrac1v=\\dfrac1f-\\dfrac{1}{|u|}\\).",
        },
        {
          title: "Keep the sign in the answer",
          body: "When the stem says \"with proper sign\", the image distance of a virtual image is negative.",
        },
        {
          title: "Convex or concave",
          body: "The sign of the power decides. One option can have the right number with the wrong type.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepro-maker",
      name: "Lens maker's formula and medium",
      intuition:
        "A lens bends light because it differs from what is around it. In water the difference is smaller, so the lens is weaker.",
      definition:
        "- \\(\\dfrac1f=\\left(\\dfrac{n_l}{n_m}-1\\right)\\left(\\dfrac{1}{R_1}-\\dfrac{1}{R_2}\\right)\\).\n" +
        "- Equal biconvex lens in air: \\(\\dfrac1f=\\dfrac{2(n-1)}{R}\\). For \\(n=1.5\\), \\(f=R\\).\n" +
        "- Medium to air: \\(\\dfrac{f_m}{f_a}=\\dfrac{n_l-1}{\\dfrac{n_l}{n_m}-1}\\).\n" +
        "- If \\(n_m>n_l\\), a convex lens diverges. If they are equal, the lens has no effect.\n" +
        "- Biconvex lens cut into two along the plane of its rim: each half has power \\(\\dfrac P2\\).",
      formula: {
        label: "Lens in a medium",
        latex: "\\dfrac{f_m}{f_a}=\\dfrac{n_l-1}{\\dfrac{n_l}{n_m}-1}",
      },
      authoredExample: {
        prompt: "A lens with \\(n=1.5\\) has \\(f=20\\) cm in air. Find \\(f\\) in a liquid with \\(n=1.25\\).",
        steps: [
          "\\(\\dfrac{1.5}{1.25}-1=0.2\\).",
          "\\(20\\times\\dfrac{0.5}{0.2}\\).",
        ],
        answer: "50 cm",
      },
      selfCheckExample: {
        prompt: "An equal biconvex lens has \\(R=24\\) cm and \\(n=1.6\\). Find \\(f\\).",
        steps: [
          "\\(\\dfrac1f=\\dfrac{2\\times0.6}{24}\\).",
        ],
        answer: "20 cm",
      },
      practiceSet: [
        { prompt: "Glass lens (1.5) in water: f compared with air?", answer: "4 times" },
        { prompt: "Lens and liquid with equal n: focal length?", answer: "infinite" },
        { prompt: "Plano-convex lens, n = 1.5, radius R?", answer: "\\(f=2R\\)" },
        { prompt: "Larger n of the lens: f?", answer: "shorter" },
      ],
      pyqExampleId: "43b8e4fd-5c65-4071-bcef-0999bf1190e4",
      traps: [
        {
          title: "Ratio, not difference",
          body: "Use \\(\\dfrac{n_l}{n_m}-1\\), not \\(n_l-n_m\\). The two give different numbers.",
        },
        {
          title: "Longer in water",
          body: "The focal length grows. An answer below the value in air has the fraction upside down.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepro-instruments",
      name: "Instruments and aberration",
      intuition:
        "A magnifier lets the eye see a near object under a large angle. A telescope does this for an object that is far away.",
      definition:
        "- Simple microscope: \\(m=1+\\dfrac Df\\) (image at \\(D=25\\) cm). Small \\(f\\) gives large \\(m\\).\n" +
        "- Astronomical telescope, normal adjustment: \\(m=\\dfrac{f_o}{f_e}\\), length \\(f_o+f_e\\).\n" +
        "- Compound microscope: both focal lengths are small.\n" +
        "- Chromatic aberration: each colour has its own focus, because of dispersion.\n" +
        "- Eye defects: short sight needs a concave lens, long sight a convex lens, astigmatism a cylindrical lens.",
      formula: {
        label: "Telescope",
        latex: "m=\\dfrac{f_o}{f_e},\\qquad L=f_o+f_e",
      },
      authoredExample: {
        prompt: "A telescope has a length of 105 cm and a magnifying power of 20. Find the focal lengths.",
        steps: [
          "\\(f_o=20f_e\\), so \\(21f_e=105\\).",
        ],
        answer: "\\(f_o=100\\) cm, \\(f_e=5\\) cm",
      },
      selfCheckExample: {
        prompt: "Find the greatest magnifying power of a simple microscope with \\(f=5\\) cm.",
        steps: [
          "\\(1+\\dfrac{25}{5}\\).",
        ],
        answer: "6",
      },
      practiceSet: [
        { prompt: "Which lens of a telescope has the long focal length?", answer: "the objective" },
        { prompt: "Lens in a simple microscope?", answer: "convex, short focal length" },
        { prompt: "Do mirrors have chromatic aberration?", answer: "no" },
        { prompt: "Eyepiece with half the focal length: telescope power?", answer: "doubled" },
      ],
      pyqExampleId: "68478cda-ed96-4bd5-bde9-a49b17a27042",
      traps: [
        {
          title: "Both conditions",
          body: "Several pairs have the right sum of 76 or a large ratio. Only one pair fits both the length and the power.",
        },
        {
          title: "Dispersion, not refraction alone",
          body: "Refraction would bend all colours equally if \\(n\\) were the same. The spread of colours is dispersion.",
        },
      ],
    },
  ],
};
