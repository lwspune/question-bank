import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Defects of Vision: Myopia, Hypermetropia, Presbyopia",
  oneLineDefinition:
    "A myopic eye focuses distant objects in front of the retina and needs a concave lens; a hypermetropic eye focuses near objects behind the retina and needs a convex lens; presbyopia, the loss of accommodation with age, often needs a bifocal lens.",
  whyItMatters:
    "42 questions, thirty-seven of them from the board papers, the most of any page in this chapter. Myopia, hypermetropia and presbyopia were each asked every year from 2023 to 2026: name the defect from a diagram, a symptom or a lens power, give two causes, and draw the defective and the corrected eye.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsey-myopia",
      name: "Myopia (near-sightedness) and its correction",
      intuition:
        "A myopic eye is too strong for distance: it brings the rays from a far object to a focus too early, in front of the retina. A concave lens spreads the rays a little first, so they meet on the retina.",
      definition:
        "- **Myopia** (near-sightedness): a person **can see nearby objects clearly but not distant ones**. The **far point is nearer than infinity**, a few metres away.\n" +
        "- The image of a distant object forms **in front of the retina**.\n" +
        "- **Two causes:** (1) **excessive curvature of the eye lens** (focal length too short); (2) **elongation of the eyeball**.\n" +
        "- **Correction:** a **concave (diverging) lens** of suitable power. It makes the parallel rays from a distant object diverge so that they **appear to come from the far point**; the eye lens then focuses them on the retina.\n" +
        "- The corrective lens has **negative power**. Its focal length equals the far-point distance: \\(f = -(\\text{far point})\\).\n" +
        "- Ray diagrams: (a) the far point of the myopic eye, (b) the myopic eye with the image in front of the retina, (c) the correction with a concave lens.",
      formula: {
        label: "Lens to correct myopia",
        latex: "f = -(\\text{far point}), \\qquad P = \\dfrac{1}{f} < 0",
      },
      authoredExample: {
        prompt: "The far point of a myopic person is 2 m in front of the eye. Find the nature and power of the corrective lens.",
        steps: [
          "The lens must form an image of an object at infinity at the far point: \\(u = \\infty\\), \\(v = -2\\) m.",
          "\\(\\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u} = -\\dfrac{1}{2} - 0\\), so \\(f = -2\\) m.",
          "\\(P = \\dfrac{1}{f} = -0.5\\) D.",
        ],
        answer: "Concave lens of power −0.5 D",
      },
      selfCheckExample: {
        prompt: "A person uses spectacles of power −1 D. Name the defect and the nature of the lens.",
        steps: [
          "Negative power means a diverging (concave) lens.",
          "A concave lens corrects near-sightedness.",
        ],
        answer: "Myopia; a diverging (concave) lens",
      },
      practiceSet: [
        { prompt: "The far point of a myopic person is 80 cm. Find the power of the corrective lens.", answer: "−1.25 D, a concave lens" },
        { prompt: "List two causes of myopia.", answer: "Excessive curvature of the eye lens; elongation of the eyeball" },
        { prompt: "A student cannot read the blackboard from the last row. Name the defect and how it is corrected.", answer: "Myopia; a concave lens of suitable power" },
        { prompt: "Why is a concave lens used for a myopic eye?", answer: "It diverges the rays so they appear to come from the far point, and the eye focuses them on the retina" },
      ],
      pyqExampleId: "a401adf1-7aad-4ad8-8e5b-391814b54f4a",
      traps: [
        {
          title: "A converging lens for myopia",
          body: "Myopia needs a diverging (concave) lens; the assertion-reason items that offer a converging lens have a false reason (board 2023 and 2024).",
        },
        {
          title: "Image behind the retina",
          body: "In myopia the image forms in front of the retina; behind it is hypermetropia.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsey-hypermetropia",
      name: "Hypermetropia (far-sightedness) and its correction",
      intuition:
        "A hypermetropic eye is too weak for close work: rays from a book cannot be bent enough, so they would meet behind the retina. A convex lens adds the missing bending.",
      definition:
        "- **Hypermetropia** (far-sightedness): a person **can see distant objects clearly but not nearby ones**. The **near point is farther than 25 cm**, say 1 m; reading matter has to be held much beyond 25 cm.\n" +
        "- Light from a close object is focused at a point **behind the retina**.\n" +
        "- **Two causes:** (1) the **focal length of the eye lens is too long**; (2) the **eyeball has become too small**.\n" +
        "- **Correction:** a **convex (converging) lens** of suitable power. For an object at 25 cm it forms a virtual image **at the person's near point**, which the eye can then see.\n" +
        "- The corrective lens has **positive power**. Use \\(u = -25\\) cm and \\(v = -(\\text{near point})\\) in the lens formula.\n" +
        "- Far-sightedness is found in **hypermetropia and presbyopia**.",
      formula: {
        label: "Lens to correct hypermetropia",
        latex: "u = -25\\ \\text{cm}, \\quad v = -(\\text{near point}), \\quad \\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}",
      },
      authoredExample: {
        prompt: "The near point of a hypermetropic eye is 50 cm. Find the power of the lens needed to read at 25 cm.",
        steps: [
          "\\(u = -25\\) cm, \\(v = -50\\) cm.",
          "\\(\\dfrac{1}{f} = -\\dfrac{1}{50} + \\dfrac{1}{25} = \\dfrac{-1 + 2}{50} = \\dfrac{1}{50}\\), so \\(f = +50\\) cm \\(= 0.5\\) m.",
          "\\(P = \\dfrac{1}{0.5} = +2\\) D.",
        ],
        answer: "A convex lens of power +2 D",
      },
      selfCheckExample: {
        prompt: "A person uses spectacles of power +2.0 D. Name the defect and give two causes.",
        steps: [
          "Positive power means a convex (converging) lens.",
          "A convex lens corrects far-sightedness.",
        ],
        answer: "Hypermetropia; focal length of the eye lens too long, eyeball too small",
      },
      practiceSet: [
        { prompt: "The near point of a hypermetropic eye is 1 m. Find the power of the corrective lens (normal near point 25 cm).", answer: "+3 D" },
        { prompt: "A student cannot read the textbook but reads the blackboard clearly. Name the defect.", answer: "Hypermetropia" },
        { prompt: "Where is the image of a nearby object formed in a hypermetropic eye?", answer: "Behind the retina" },
        { prompt: "What lens restores vision when the eyeball has become too small?", answer: "A converging (convex) lens" },
      ],
      pyqExampleId: "4487981e-55c1-49eb-81ce-d47c555e3e67",
      traps: [
        {
          title: "An elongated eyeball causing hypermetropia",
          body: "An elongated eyeball causes myopia. Hypermetropia comes from a too-small eyeball or a too-long focal length (board 2025).",
        },
        {
          title: "Far-sightedness only in hypermetropia",
          body: "Presbyopia also leaves a person unable to see near objects; far-sightedness is found in presbyopia and hypermetropia (board 2026).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsey-presbyopia",
      name: "Presbyopia and bifocal lenses",
      intuition:
        "With age the lens stiffens and the ciliary muscles tire, so the eye loses its zoom. Many older people then need one lens for the newspaper and another for the road, and a bifocal puts both in one frame.",
      definition:
        "- **Presbyopia**: the power of accommodation **decreases with age**, the **near point recedes**, and the person cannot see nearby objects comfortably.\n" +
        "- **Cause:** **gradual weakening of the ciliary muscles** and **diminishing flexibility of the eye lens**.\n" +
        "- It is corrected with a **convex lens**. When a person has **both myopia and hypermetropia**, they need a **bifocal lens**.\n" +
        "- A common **bifocal lens**: the **upper part is a concave lens** for **distant vision**; the **lower part is a convex lens** for **near vision** (reading).\n" +
        "- So of two powers in a bifocal, the **negative** one is for distant vision and the **positive** one for near vision.\n" +
        "- Today many refractive defects can also be corrected with **contact lenses** or by surgery.",
      formula: {
        label: "Bifocal lens",
        latex: "\\text{upper: concave } (P < 0) \\to \\text{distance}, \\qquad \\text{lower: convex } (P > 0) \\to \\text{near}",
      },
      authoredExample: {
        prompt: "A person needs a lens of power −5.5 D for distant vision and +1.5 D for near vision. Find the focal length of each.",
        steps: [
          "\\(f = \\dfrac{1}{P}\\) with f in metres.",
          "Distant vision: \\(f = \\dfrac{1}{-5.5} = -0.18\\) m \\(= -18\\) cm, a concave lens.",
          "Near vision: \\(f = \\dfrac{1}{1.5} = +0.67\\) m \\(= +67\\) cm, a convex lens.",
        ],
        answer: "−18 cm (concave, distance) and +67 cm (convex, near)",
      },
      selfCheckExample: {
        prompt: "A bifocal has parts of power −4.0 D and +2.0 D. Which part is for distant vision and what is its focal length?",
        steps: [
          "Distant vision needs the diverging (negative) lens.",
          "\\(f = \\dfrac{1}{-4.0} = -0.25\\) m.",
        ],
        answer: "The −4.0 D part; focal length −25 cm",
      },
      practiceSet: [
        { prompt: "What causes presbyopia?", answer: "Weakening of the ciliary muscles and diminishing flexibility of the eye lens" },
        { prompt: "In a bifocal lens, what is the upper part and what is it for?", answer: "A concave lens, for distant vision" },
        { prompt: "Why does the power of accommodation of the eye diminish with age?", answer: "The ciliary muscles weaken and the eye lens loses flexibility" },
        { prompt: "An old man cannot see objects closer than 1 m. Which lens corrects this?", answer: "A convex lens" },
      ],
      pyqExampleId: "38aa14db-2be3-4b7c-ae2a-009648a2fc3c",
      traps: [
        {
          title: "Convex lens at the top of a bifocal",
          body: "The upper part is concave, for distant vision; the lower part is convex, for reading (board 2024).",
        },
        {
          title: "Naming weak ciliary muscles as myopia",
          body: "Weakening ciliary muscles and a stiffening lens is presbyopia (board 2025 and 2026).",
        },
      ],
    },
  ],
};
