import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_LN_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Lens Formula, Magnification and Power",
  title: "Sign Convention, Lens Formula, Magnification and Power",
  oneLineDefinition:
    "With the optical centre as origin and the object always on the left, the lens formula 1/v − 1/u = 1/f gives the image position, M = h2/h1 = v/u gives its size, and the power P = 1/f (f in metre, unit dioptre) adds up for lenses kept touching.",
  whyItMatters:
    "11 questions, seven of them from board papers. The board asked the focal length from the power (2016, 2018), the power of a convex lens of focal length 25 cm (2022), 20 cm (2023, 2024) and 40 cm (2026), and the Cartesian sign convention for lenses (2025). The textbook adds lens formula problems and lenses kept touching.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ln-sign",
      name: "The Cartesian sign convention for lenses",
      intuition:
        "Put the lens at the origin of a graph, with light coming from the left. Distances to the right are positive, to the left negative, up is positive and down is negative.",
      definition:
        "- The **optical centre (O)** is the origin and the **principal axis** is the X-axis.\n" +
        "- **1.** The object is always placed on the **left** of the lens. All distances parallel to the principal axis are measured from O.\n" +
        "- **2.** Distances measured to the **right** of O are **positive**; those to the **left** are **negative**.\n" +
        "- **3.** Distances perpendicular to the principal axis and **above** it are **positive**.\n" +
        "- **4.** Distances perpendicular to the principal axis and **below** it are **negative**.\n" +
        "- **5.** The focal length of a **convex** lens is **positive**; that of a **concave** lens is **negative**.",
      table: {
        columns: ["Quantity", "Sign", "Why"],
        rows: [
          { cells: ["Object distance u", "Always negative", "The object is always on the left of O"] },
          { cells: ["Image distance v of a real image", "Positive", "It forms on the right, the other side of the lens"] },
          { cells: ["Image distance v of a virtual image", "Negative", "It forms on the left, the object's side"] },
          { cells: ["Height of an erect object or image", "Positive", "Above the principal axis"] },
          { cells: ["Height of an inverted image", "Negative", "Below the principal axis"] },
          {
            cells: ["Focal length f", "Convex positive, concave negative", "Rule 5 of the convention"],
            noteAmber: "Board 2025 asked you to write the whole convention.",
            pyqExampleId: "ca422fed-5a74-432d-bc03-0912c6a6caf6",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A lens forms a virtual image 15 cm from it, on the same side as the object. What value of v goes into the lens formula?",
        steps: [
          "The object is on the left, so the image on the same side is also on the left of O.",
          "Distances to the left of O are negative.",
        ],
        answer: "v = −15 cm",
      },
      practiceSet: [
        { prompt: "Which point is the origin in the sign convention for lenses?", answer: "The optical centre O" },
        { prompt: "What is the sign of the focal length of a concave lens?", answer: "Negative" },
        { prompt: "An image lies below the principal axis. What is the sign of its height?", answer: "Negative" },
      ],
      pyqExampleId: "ca422fed-5a74-432d-bc03-0912c6a6caf6",
      traps: [
        {
          title: "Writing only three rules",
          body: "The convention has five points: the origin and the left-side object, right positive and left negative, above positive, below negative, and the signs of f. A 3-mark answer needs all of them.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ln-lensformula",
      name: "Lens formula and magnification",
      intuition:
        "One formula links three distances: where the object is, where the image is and the focal length. Know two and the third follows. The ratio of image distance to object distance then tells you how big the image is and whether it is upside down.",
      definition:
        "- **Lens formula:** \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\). It holds for any spherical lens and any object distance, if the sign convention is used properly.\n" +
        "- **Magnification:** \\(M = \\dfrac{h_2}{h_1} = \\dfrac{v}{u}\\), so \\(h_2 = \\dfrac{v}{u} \\times h_1\\).\n" +
        "- **Reading the answer:** v positive means a real image on the other side; v negative means a virtual image on the object's side. M or \\(h_2\\) negative means inverted and real; positive means erect and virtual.\n" +
        "- If the size of M is more than 1 the image is bigger; less than 1, smaller.\n" +
        "- **Board layout:** Given (with signs), Formula, Substitution, Answer with unit and the nature of the image.",
      formula: {
        label: "Lens formula and magnification",
        latex: "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\qquad M = \\frac{h_2}{h_1} = \\frac{v}{u}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "distance of the object from the optical centre (negative)" },
          { symbol: "\\(v\\)", meaning: "distance of the image from the optical centre" },
          { symbol: "\\(f\\)", meaning: "focal length (convex positive, concave negative)" },
          { symbol: "\\(h_1, h_2\\)", meaning: "heights of the object and the image" },
        ],
      },
      authoredExample: {
        prompt: "An object 4 cm high is kept 12 cm from a convex lens of focal length 8 cm. Find the position, size and nature of the image.",
        steps: [
          "Given: \\(h_1 = 4\\) cm, \\(u = -12\\) cm, \\(f = +8\\) cm.",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} + \\dfrac{1}{u}\\).",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{8} + \\dfrac{1}{-12} = \\dfrac{3 - 2}{24} = \\dfrac{1}{24}\\), so \\(v = +24\\) cm.",
          "\\(M = \\dfrac{v}{u} = \\dfrac{24}{-12} = -2\\).",
          "\\(h_2 = M \\times h_1 = -2 \\times 4 = -8\\) cm.",
        ],
        answer: "Image 24 cm on the other side of the lens, 8 cm high, real and inverted, twice the size of the object",
      },
      selfCheckExample: {
        prompt: "An object is kept 40 cm from a concave lens of focal length 10 cm. Where is the image, and what is the magnification?",
        steps: [
          "Given: \\(u = -40\\) cm, \\(f = -10\\) cm (concave).",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{-10} + \\dfrac{1}{-40} = \\dfrac{-4 - 1}{40} = -\\dfrac{1}{8}\\), so \\(v = -8\\) cm.",
          "\\(M = \\dfrac{v}{u} = \\dfrac{-8}{-40} = +0.2\\).",
        ],
        answer: "8 cm from the lens on the object's side; M = +0.2, so virtual, erect and smaller",
      },
      practiceSet: [
        { prompt: "An object 18 cm from a lens gives a real image 36 cm on the other side. Find the focal length.", answer: "\\(f = +12\\) cm, a convex lens", method: "\\(\\frac{1}{f} = \\frac{1}{36} - \\frac{1}{-18} = \\frac{3}{36}\\)" },
        { prompt: "Find the magnification when \\(v = +45\\) cm and \\(u = -15\\) cm.", answer: "\\(M = -3\\): real, inverted, three times bigger" },
        { prompt: "An object 4 cm high gives a magnification of \\(-1.5\\). Find the height of the image.", answer: "\\(h_2 = -6\\) cm (inverted)" },
        { prompt: "In the lens formula, what sign does u always carry?", answer: "Negative, because the object is always on the left of the lens" },
      ],
      pyqExampleId: "970704cc-8c10-4b8c-a928-6b0b924f1d9e",
      traps: [
        {
          title: "Putting u in as positive",
          body: "u is always negative. Writing \\(u = +12\\) cm instead of \\(-12\\) cm gives a wrong v and a wrong nature of image.",
        },
        {
          title: "Stopping at 1/v",
          body: "\\(\\dfrac{1}{v} = \\dfrac{1}{24}\\) is not the answer. Turn it over to get \\(v = 24\\) cm, and write the unit.",
        },
        {
          title: "Dropping the sign of M",
          body: "The minus sign of M or \\(h_2\\) is what shows the image is inverted and real. Keep it and say what it means.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ln-power",
      name: "Power of a lens",
      intuition:
        "A lens that bends light more sharply brings rays to a focus closer to it. So the shorter the focal length, the greater the power, and power is simply one over the focal length in metres.",
      definition:
        "- **Power (P):** the capacity of a lens to converge or diverge incident rays. It depends on the focal length.\n" +
        "- \\(P = \\dfrac{1}{f\\,(\\text{m})}\\): power is the inverse of the focal length, with **f in metre**.\n" +
        "- **Unit:** dioptre (D). \\(1\\ \\text{D} = \\dfrac{1}{1\\ \\text{m}}\\).\n" +
        "- A **convex** lens has **positive** power, a **concave** lens **negative** power, because their focal lengths carry those signs.\n" +
        "- Going back: \\(f = \\dfrac{1}{P}\\) gives f in metre; multiply by 100 for cm.",
      formula: {
        label: "Power of a lens",
        latex: "P = \\frac{1}{f\\,(\\text{in m})}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power in dioptre (D)" },
          { symbol: "\\(f\\)", meaning: "focal length in metre, with its sign" },
        ],
      },
      authoredExample: {
        prompt: "Find the power of a concave lens of focal length 50 cm.",
        steps: [
          "Given: concave lens, so \\(f = -50\\) cm \\(= -0.5\\) m.",
          "Formula: \\(P = \\dfrac{1}{f\\,(\\text{m})}\\).",
          "\\(P = \\dfrac{1}{-0.5} = -2\\) D.",
        ],
        answer: "P = −2 D (negative, as the lens is concave)",
      },
      selfCheckExample: {
        prompt: "A lens has a power of −5 D. Find its focal length and name the lens.",
        steps: [
          "\\(f = \\dfrac{1}{P} = \\dfrac{1}{-5} = -0.2\\) m \\(= -20\\) cm.",
          "A negative focal length belongs to a concave lens.",
        ],
        answer: "f = −0.2 m = −20 cm; a concave lens",
      },
      practiceSet: [
        { prompt: "Find the power of a convex lens of focal length 10 cm.", answer: "+10 D", method: "f = 0.1 m, P = 1/0.1" },
        { prompt: "Find the focal length of a lens of power +4 D.", answer: "+0.25 m = 25 cm (convex)" },
        { prompt: "Find the power of a convex lens of focal length 80 cm.", answer: "+1.25 D" },
        { prompt: "What is the SI unit of the power of a lens?", answer: "Dioptre (D); 1 D is the power of a lens of focal length 1 m" },
      ],
      pyqExampleId: "6ebb16d1-78c2-487a-9d46-ada3e1f02a4d",
      traps: [
        {
          title: "Using f in centimetre",
          body: "\\(P = \\dfrac{1}{f}\\) needs f in metre. A focal length of 50 cm is 0.5 m; using 50 gives 0.02 D, which is wrong.",
        },
        {
          title: "Losing the minus sign of a concave lens",
          body: "A concave lens has negative f and negative P. A power of −4 D gives f = −0.25 m, not 0.25 m. Board 2018 asked the focal length of a concave spectacle lens.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ln-combination",
      name: "Lenses kept touching each other",
      intuition:
        "Put two lenses together and the light is bent by both, one after the other. Their powers simply add.",
      definition:
        "- Two lenses of focal lengths \\(f_1\\) and \\(f_2\\) kept in contact act as one lens of focal length f, where \\(\\dfrac{1}{f} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}\\).\n" +
        "- In powers: \\(P = P_1 + P_2\\). When lenses are kept touching, the power of the combination is the **sum of their individual powers**.\n" +
        "- The same addition works for three lenses kept touching in a row.\n" +
        "- Add with signs: a concave lens subtracts. A positive total means the combination converges, a negative total that it diverges.",
      formula: {
        label: "Lenses in contact",
        latex: "P = P_1 + P_2, \\qquad \\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2}",
        symbols: [
          { symbol: "\\(P_1, P_2\\)", meaning: "powers of the two lenses in dioptre" },
          { symbol: "\\(P\\)", meaning: "power of the combination" },
        ],
      },
      authoredExample: {
        prompt: "A convex lens of focal length 20 cm and a concave lens of focal length 50 cm are kept touching. Find the power and focal length of the combination.",
        steps: [
          "\\(P_1 = \\dfrac{1}{0.2} = +5\\) D; \\(P_2 = \\dfrac{1}{-0.5} = -2\\) D.",
          "\\(P = P_1 + P_2 = 5 + (-2) = +3\\) D.",
          "\\(f = \\dfrac{1}{P} = \\dfrac{1}{3} \\approx 0.33\\) m \\(\\approx 33.3\\) cm.",
        ],
        answer: "P = +3 D, f ≈ 0.33 m; the combination is converging",
      },
      selfCheckExample: {
        prompt: "Two convex lenses, each of focal length 10 cm, are kept touching. Find the focal length and power of the combination.",
        steps: [
          "\\(\\dfrac{1}{f} = \\dfrac{1}{10} + \\dfrac{1}{10} = \\dfrac{1}{5}\\), so \\(f = 5\\) cm \\(= 0.05\\) m.",
          "\\(P = \\dfrac{1}{0.05} = 20\\) D (each lens is 10 D, and 10 + 10 = 20).",
        ],
        answer: "f = 5 cm, P = +20 D",
      },
      practiceSet: [
        { prompt: "Lenses of power +3 D and +1.5 D are kept touching. Find the total power.", answer: "+4.5 D" },
        { prompt: "Lenses of power −4 D and +1 D are kept touching. Find the total power and say whether the combination converges.", answer: "−3 D; it diverges" },
        { prompt: "State the rule for the power of two lenses kept touching.", answer: "The power of the combination equals the sum of the individual powers" },
      ],
      pyqExampleId: "009878bc-c666-47ff-988e-95b7366096a6",
      traps: [
        {
          title: "Adding focal lengths",
          body: "Powers add, focal lengths do not. Two 10 cm lenses together have f = 5 cm, not 20 cm.",
        },
      ],
    },
  ],
};
