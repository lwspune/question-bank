import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_RO_LENS_NOTE: SubtopicNote = {
  subtopicName: "Refraction at Spherical Surfaces and by Lenses",
  title: "Thin Lens Formula, Power and the Lens Maker's Formula",
  oneLineDefinition:
    "A thin lens obeys 1/v − 1/u = 1/f with magnification m = v/u; its power P = 1/f, with f in metre, is measured in dioptre, and its focal length follows from the radii of its faces by the lens maker's formula 1/f = (n − 1)(1/R₁ − 1/R₂).",
  whyItMatters:
    "3 questions, one each from 2024, 2025 and 2026. 2024 asked what the power of a lens is and its SI unit, for 2 marks. The two 5-mark numericals asked the position and height of the image formed by a lens of given power (2025) and the focal length and power of a convex lens from the radii of its faces (April 2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapro-power-thin-lens",
      name: "Power of a lens and the thin lens formula",
      intuition:
        "A strong lens bends light sharply and brings a parallel beam to a focus close by; a weak lens bends it gently and focuses far away. Power puts one number on that strength: the shorter the focal length, the larger the power. Once you know f, the lens formula tells you where any object's image lands.",
      definition:
        "- **Power:** the degree to which a lens converges or diverges light, \\(P = \\dfrac{1}{f}\\) with **f in metre**.\n" +
        "- **SI unit: dioptre (D),** \\(1\\ \\text{D} = 1\\ \\text{m}^{-1}\\). A lens of focal length 1 m has a power of 1 D.\n" +
        "- Power is **positive** for a converging (convex) lens and **negative** for a diverging (concave) lens.\n" +
        "- **Thin lens formula:** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\), with the same Cartesian sign convention as mirrors, distances measured from the optical centre.\n" +
        "- **Magnification:** \\(m = \\dfrac{h'}{h} = \\dfrac{v}{u}\\). Negative m: real and inverted; positive m: virtual and erect.\n" +
        "- **Order of work in a numerical:** power to f (in cm if the distances are in cm), lens formula for v, then m and the image height.",
      formula: {
        label: "Power and the thin lens formula",
        latex: "P = \\frac{1}{f\\,(\\text{m})}, \\qquad \\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = \\frac{v}{u}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power of the lens, in dioptre" },
          { symbol: "\\(f\\)", meaning: "focal length" },
          { symbol: "\\(h'\\)", meaning: "height of the image" },
        ],
      },
      authoredExample: {
        prompt: "A convex lens has a power of +5 D. An object 3 cm tall stands upright on the axis 25 cm in front of it. Find the position, height and nature of the image.",
        steps: [
          "Given: \\(P = +5\\) D, so \\(f = \\dfrac{1}{5}\\) m \\(= +20\\) cm; \\(u = -25\\) cm, \\(h = +3\\) cm.",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = \\dfrac{1}{20} - \\dfrac{1}{25} = \\dfrac{5 - 4}{100} = \\dfrac{1}{100}\\), so \\(v = +100\\) cm.",
          "Magnification: \\(m = \\dfrac{v}{u} = \\dfrac{100}{-25} = -4\\), so \\(h' = m h = -4 \\times 3 = -12\\) cm.",
        ],
        answer: "100 cm on the far side of the lens; real, inverted, 12 cm tall",
      },
      selfCheckExample: {
        prompt: "A lens has a power of −1.25 D. Find its focal length and name the kind of lens.",
        steps: ["\\(f = \\dfrac{1}{P} = \\dfrac{1}{-1.25}\\) m \\(= -0.8\\) m \\(= -80\\) cm."],
        answer: "−80 cm; a concave (diverging) lens",
      },
      practiceSet: [
        { prompt: "A convex lens has a focal length of 50 cm. What is its power?", answer: "+2 D" },
        { prompt: "A thin lens gives a magnification of +3. Is the image real or virtual, erect or inverted?", answer: "Virtual and erect, three times the size of the object" },
        { prompt: "Which has the greater power: a convex lens of focal length 40 cm or one of focal length 8 cm?", answer: "The 8 cm lens (+12.5 D, against +2.5 D)" },
      ],
      pyqExampleId: "42096ca0-f085-4298-8e99-00f9c2e0c072",
      traps: [
        {
          title: "Focal length in centimetre",
          body: "P = 1/f gives dioptre only when f is in METRE. A lens of focal length 20 cm has a power of 5 D, not 0.05 D.",
        },
        {
          title: "Object distance taken as positive",
          body: "A real object is in front of the lens, against the incident light, so u is NEGATIVE. With u positive the image comes out on the wrong side.",
        },
        {
          title: "Mirror magnification used for a lens",
          body: "For a lens m = v/u, with no minus sign; m = −v/u is the mirror's. Using the mirror form makes a real image look erect.",
        },
        {
          title: "Height without its nature",
          body: "Give the image height with its sign and say what it means: a negative height is an inverted image. State real or virtual too; it is part of the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapro-lens-maker",
      name: "The lens maker's formula",
      intuition:
        "A lens bends light twice, once as the light enters its first face and again as it leaves the second. How strongly it bends depends on two things only: how curved the faces are, and how much denser the glass is than the air around it. The lens maker's formula puts both into one line.",
      definition:
        "- **Refraction at one spherical surface** (paraxial rays, from medium \\(n_1\\) into \\(n_2\\)): \\(\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}\\).\n" +
        "**Board derivation** (thin lens of index \\(n_2\\) in a medium of index \\(n_1\\), faces of radii \\(R_1\\) and \\(R_2\\)):\n" +
        "- The first face forms an image \\(I_1\\) at \\(v_1\\): \\(\\dfrac{n_2}{v_1} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R_1}\\).\n" +
        "- \\(I_1\\) acts as the object for the second face, which forms the final image at v: \\(\\dfrac{n_1}{v} - \\dfrac{n_2}{v_1} = \\dfrac{n_1 - n_2}{R_2}\\). The lens is thin, so both are measured from one point.\n" +
        "- Adding: \\(\\dfrac{n_1}{v} - \\dfrac{n_1}{u} = (n_2 - n_1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).\n" +
        "- Object at infinity, image at the focus: \\(\\dfrac{1}{f} = (n_{21} - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\), with \\(n_{21} = \\dfrac{n_2}{n_1}\\) (just n for a lens in air).\n" +
        "- **Signs of the radii:** a face bulging towards the incoming light has R positive. For a double convex lens \\(R_1 > 0\\) and \\(R_2 < 0\\); a plane face has \\(\\dfrac{1}{R} = 0\\).",
      formula: {
        label: "Lens maker's formula",
        latex: "\\frac{1}{f} = (n_{21} - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)",
        symbols: [
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of the lens material with respect to the surrounding medium" },
          { symbol: "\\(R_1, R_2\\)", meaning: "radii of curvature of the first and second faces" },
        ],
      },
      authoredExample: {
        prompt: "A plano-convex lens is made of glass of refractive index 1.55. Its curved face has a radius of curvature of 33 cm. Find its focal length and power.",
        steps: [
          "Given: \\(n = 1.55\\), \\(R_1 = +33\\) cm, \\(R_2 = \\infty\\) (plane face), so \\(\\dfrac{1}{R_2} = 0\\).",
          "Formula: \\(\\dfrac{1}{f} = (n - 1)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)\\).",
          "Substitution: \\(\\dfrac{1}{f} = 0.55 \\times \\dfrac{1}{33} = \\dfrac{1}{60}\\), so \\(f = 60\\) cm \\(= 0.60\\) m.",
          "Power: \\(P = \\dfrac{1}{0.60} \\approx +1.67\\) D.",
        ],
        answer: "Focal length 60 cm; power about +1.67 D",
      },
      selfCheckExample: {
        prompt: "A double concave lens of glass of refractive index 1.6 has both faces of radius of curvature 30 cm. Find its focal length and power.",
        steps: [
          "\\(R_1 = -30\\) cm, \\(R_2 = +30\\) cm.",
          "\\(\\dfrac{1}{f} = 0.6\\left(-\\dfrac{1}{30} - \\dfrac{1}{30}\\right) = -0.04\\), so \\(f = -25\\) cm.",
          "\\(P = \\dfrac{1}{-0.25} = -4\\) D.",
        ],
        answer: "−25 cm; −4 D",
      },
      practiceSet: [
        { prompt: "What is the value of 1/R for a plane face of a lens?", answer: "Zero, since R is infinite" },
        { prompt: "A glass lens is dipped in a liquid of the same refractive index as the glass. What is its focal length?", answer: "Infinite: \\(n_{21} = 1\\), so the lens does not bend light at all" },
        { prompt: "For a double convex lens whose first face has R₁ = +R, what is the sign of R₂?", answer: "Negative: the second face curves the other way" },
      ],
      pyqExampleId: "a2ad2c03-5fca-4618-9923-a4855d8c6a0a",
      traps: [
        {
          title: "Both radii positive",
          body: "For a double convex lens R₂ is NEGATIVE, so the bracket becomes 1/R₁ + 1/|R₂|. With both positive the two terms subtract and f comes out far too long.",
        },
        {
          title: "1/f given as the answer",
          body: "The formula gives 1/f. Turn it over before writing f, and give f with its unit.",
        },
        {
          title: "Power from f in centimetre",
          body: "Change f to metre before P = 1/f. A focal length of 25 cm is 0.25 m, so its power is 4 D.",
        },
        {
          title: "n in place of (n − 1)",
          body: "The factor is (n − 1), the amount by which the glass is denser than air, not n itself.",
        },
      ],
    },
  ],
};
