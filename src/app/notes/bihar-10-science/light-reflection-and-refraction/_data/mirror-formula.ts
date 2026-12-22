import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_MIRROR_FORMULA_NOTE: SubtopicNote = {
  subtopicName: "Mirror Formula and Magnification",
  title: "Sign Convention, the Mirror Formula and Magnification",
  oneLineDefinition:
    "Measure every distance from the pole with its sign, link object, image and focus by 1/v + 1/u = 1/f, and read the size and nature of the image from the magnification m = h'/h = -v/u.",
  whyItMatters:
    "5 questions. Four are MCQs: the radius of curvature of a concave mirror from its focal length and the largest magnification a convex mirror gives (2024), the sign of a concave mirror's focal length (2025), and the magnification of the moon's image in a convex mirror (2026). The fifth, in 2024, was a written answer: prove the mirror formula for a concave mirror.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-cartesian-signs",
      name: "New Cartesian sign convention and R = 2f",
      intuition:
        "Think of the pole as zero on a number ruler, with light always arriving from the left. In front of the mirror is the minus side, behind it the plus side. Once each distance has its sign, one formula works for both mirrors.",
      definition:
        "- The object is placed on the **left** of the mirror, and every distance is measured **from the pole (P)**.\n" +
        "- Distances measured **in the direction of the incident light** (to the right) are **positive**; distances **against it** (to the left) are **negative**. So the object distance **u is always negative**.\n" +
        "- Heights **above** the principal axis are **positive**; heights below it are **negative**.\n" +
        "- The focus of a **concave** mirror is in front of it, so its **f is negative**. The focus of a **convex** mirror is behind it, so its **f is positive**.\n" +
        "- **v negative:** the image is in front of the mirror and real. **v positive:** the image is behind the mirror and virtual.\n" +
        "- For a mirror of small aperture, the **radius of curvature is twice the focal length**.",
      formula: {
        label: "Radius of curvature and focal length",
        latex: "R = 2f",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of curvature, the distance from P to C" },
          { symbol: "\\(f\\)", meaning: "focal length, the distance from P to F" },
        ],
      },
      authoredExample: {
        prompt: "The radius of curvature of a convex mirror is 36 cm. Find its focal length and write it with its sign.",
        steps: [
          "Given: \\(R = 36\\) cm, convex mirror.",
          "Formula: \\(f = \\dfrac{R}{2}\\).",
          "Substitution: \\(f = \\dfrac{36}{2} = 18\\) cm.",
          "The focus of a convex mirror is behind it, in the direction of the incident light, so the sign is positive.",
        ],
        answer: "f = +18 cm",
      },
      selfCheckExample: {
        prompt: "A concave mirror has a focal length of 15 cm. Find its radius of curvature and write it with its sign.",
        steps: [
          "\\(R = 2f = 2 \\times 15 = 30\\) cm.",
          "C of a concave mirror is in front of it, against the incident light, so the sign is negative.",
        ],
        answer: "R = -30 cm",
      },
      practiceSet: [
        { prompt: "A concave mirror has a focal length of 12 cm. Find its radius of curvature.", answer: "24 cm" },
        { prompt: "What is the sign of the focal length of a convex mirror?", answer: "Positive" },
        { prompt: "A mirror numerical gives v = +8 cm. Where is the image, and is it real or virtual?", answer: "8 cm behind the mirror; virtual" },
      ],
      pyqExampleId: "c710b0b5-4f25-497f-85b9-cad248c9cc61",
      traps: [
        {
          title: "Halving when you should double",
          body: "R is twice f. Going from f to R multiply by 2; going from R to f divide by 2. Check which one the question gives first.",
        },
        {
          title: "Giving u a plus sign",
          body: "The object stands in front of the mirror, against the direction of the incident light, so u is negative in every mirror numerical.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-mirror-equation",
      name: "The mirror formula: using it and proving it",
      intuition:
        "The mirror formula is a three-way link: know any two of object distance, image distance and focal length, and you get the third. Its proof uses only two pairs of similar triangles from the ray diagram.",
      definition:
        "- The **mirror formula** links u, v and f for **every** spherical mirror. Put the signs in **before** you substitute.\n" +
        "- The present NCERT book gives the formula without a proof, but **Bihar Board 2024** asked for the proof. It runs in these steps:\n" +
        "- **Step 1:** Draw object AB beyond C of a concave mirror (pole P, focus F). A ray from B parallel to the axis meets the mirror at D and reflects through F; a ray from B to P reflects symmetrically. They meet at B', and A'B' is the real, inverted image. Drop DE perpendicular to the axis.\n" +
        "- **Step 2:** For a small aperture E is almost at P, so \\(FE \\approx PF\\), and \\(DE = AB\\).\n" +
        "- **Step 3:** Triangles A'B'F and EDF are similar: \\(\\dfrac{A'B'}{AB} = \\dfrac{A'F}{PF}\\).\n" +
        "- **Step 4:** Triangles A'B'P and ABP are similar (equal angles at P): \\(\\dfrac{A'B'}{AB} = \\dfrac{A'P}{AP}\\).\n" +
        "- **Step 5:** Equate the two and write \\(A'F = A'P - PF\\): \\(\\dfrac{A'P - PF}{PF} = \\dfrac{A'P}{AP}\\).\n" +
        "- **Step 6:** Put in the signs \\(A'P = -v\\), \\(PF = -f\\), \\(AP = -u\\), simplify and divide by v to get \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\).",
      formula: {
        label: "Mirror formula",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(f\\)", meaning: "focal length" },
        ],
      },
      authoredExample: {
        prompt: "An object is placed 24 cm in front of a concave mirror of focal length 16 cm. Find the position and nature of the image.",
        steps: [
          "Given: \\(u = -24\\) cm, \\(f = -16\\) cm (concave mirror).",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = -\\dfrac{1}{16} + \\dfrac{1}{24} = \\dfrac{-3 + 2}{48} = -\\dfrac{1}{48}\\), so \\(v = -48\\) cm.",
          "v is negative, so the image is 48 cm in front of the mirror: real and inverted.",
        ],
        answer: "48 cm in front of the mirror; real and inverted",
      },
      selfCheckExample: {
        prompt: "An object is placed 10 cm in front of a convex mirror of focal length 15 cm. Find the position of the image.",
        steps: [
          "Given: \\(u = -10\\) cm, \\(f = +15\\) cm (convex mirror).",
          "\\(\\dfrac{1}{v} = \\dfrac{1}{15} + \\dfrac{1}{10} = \\dfrac{2 + 3}{30} = \\dfrac{1}{6}\\).",
          "\\(v = +6\\) cm: behind the mirror.",
        ],
        answer: "6 cm behind the mirror; virtual and erect",
      },
      practiceSet: [
        { prompt: "An object 28 cm in front of a concave mirror has its image 28 cm in front of the mirror. Find the focal length.", answer: "\\(\\frac{1}{f} = -\\frac{1}{28} - \\frac{1}{28} = -\\frac{1}{14}\\), so f = -14 cm (object and image are both at C)" },
        { prompt: "Write the mirror formula and say what each letter stands for.", answer: "\\(\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}\\): v image distance, u object distance, f focal length, all measured from the pole" },
        { prompt: "In the proof of the mirror formula, why can we take FE equal to PF?", answer: "For a mirror of small aperture the point E lies very close to the pole P" },
      ],
      pyqExampleId: "60e39228-57c7-4230-989d-578e24f1c8af",
      traps: [
        {
          title: "Signs added at the end",
          body: "Put the signs into u, v and f before you substitute. Solving with plain numbers and adding a sign at the end gives a wrong position.",
        },
        {
          title: "A proof with no ray diagram",
          body: "The proof rests on the triangles in the diagram. Draw the object, the two rays, the image and the points D and E, label P, F and C, then write the triangle steps.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-image-size",
      name: "Magnification: size and nature in one number",
      intuition:
        "One number answers two questions about an image. Its size (ignoring the sign) says how much bigger or smaller the image is; its sign says whether the image is upside down and real, or upright and virtual.",
      definition:
        "- **Magnification (m)** is the height of the image divided by the height of the object. For a mirror it also equals \\(-\\dfrac{v}{u}\\).\n" +
        "- The object's height is taken **positive**. A **real** image is inverted, so its height and m are **negative**; a **virtual** image is erect, so m is **positive**.\n" +
        "- Size: m greater than 1 (ignoring the sign) means **enlarged**, equal to 1 the **same size**, less than 1 **diminished**.\n" +
        "- **Plane mirror:** m = +1. **Convex mirror:** m is positive and always less than 1, coming close to 1 only when the object is very near the mirror; for a very far object it is almost zero. **Concave mirror:** any value, decided by the object's position.",
      formula: {
        label: "Magnification of a mirror",
        latex: "m = \\frac{h'}{h} = -\\frac{v}{u}",
        symbols: [
          { symbol: "\\(h'\\)", meaning: "height of the image" },
          { symbol: "\\(h\\)", meaning: "height of the object" },
        ],
      },
      authoredExample: {
        prompt: "A 4 cm tall object is placed 30 cm in front of a convex mirror, and its image forms 12 cm behind the mirror. Find the magnification and the height of the image.",
        steps: [
          "Given: \\(h = +4\\) cm, \\(u = -30\\) cm, \\(v = +12\\) cm.",
          "Formula: \\(m = -\\dfrac{v}{u}\\), and \\(h' = m \\times h\\).",
          "Substitution: \\(m = -\\dfrac{12}{-30} = +0.4\\).",
          "\\(h' = 0.4 \\times 4 = +1.6\\) cm.",
          "m is positive and less than 1, so the image is erect, virtual and diminished.",
        ],
        answer: "m = +0.4; image 1.6 cm tall, erect, virtual and diminished",
      },
      selfCheckExample: {
        prompt: "A concave mirror gives a magnification of -3 for an object 5 cm tall. Find the height of the image and its nature.",
        steps: [
          "\\(h' = m \\times h = -3 \\times 5 = -15\\) cm.",
          "The minus sign means the image is inverted, so it is real; it is three times the object's size.",
        ],
        answer: "15 cm tall (h' = -15 cm), real, inverted and enlarged",
      },
      practiceSet: [
        { prompt: "What does a negative value of magnification tell you about the image?", answer: "The image is real and inverted" },
        { prompt: "A mirror gives m = +2.5. Is the image real or virtual, and which mirror can give it?", answer: "Virtual, erect and enlarged; only a concave mirror (object between P and F)" },
        { prompt: "Can a convex mirror give a magnification of -0.5? Why?", answer: "No: its image is always virtual and erect, so m is always positive" },
      ],
      pyqExampleId: "958c2646-0d1e-4929-acba-a6f32ec89665",
      traps: [
        {
          title: "A convex mirror's m above 1",
          body: "A convex mirror's image is always smaller, so m stays below one. It comes close to the size of the object only when the object nearly touches the mirror, so the largest value an MCQ can offer is one.",
        },
        {
          title: "Dropping the sign of m",
          body: "The sign is half the answer: a negative m says real and inverted, a positive m says virtual and erect. Write the nature of the image beside the number.",
        },
      ],
    },
  ],
};
