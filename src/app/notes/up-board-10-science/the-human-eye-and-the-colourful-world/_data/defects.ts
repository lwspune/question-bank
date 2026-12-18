import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Defects of Vision and Their Correction",
  oneLineDefinition:
    "Myopia focuses distant objects in front of the retina and is corrected by a concave lens; hypermetropia focuses near objects behind it and is corrected by a convex lens; presbyopia is the weakening of accommodation with age.",
  whyItMatters:
    "14 questions, the biggest page in the chapter. Hypermetropia alone has four long answers (causes, diagram and correction). The MCQs pair a defect with its cause or its lens, and one numerical finds the lens a near-sighted reader needs.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsey-myopia",
      name: "Myopia (near-sightedness)",
      intuition:
        "A myopic eye bends light too strongly, so rays from far away meet before they reach the retina. A concave lens weakens the bending a little, pushing the focus back onto the retina.",
      definition:
        "- **Myopia:** near objects are seen clearly but **distant objects are blurred**. The far point comes nearer than infinity.\n" +
        "- The image of a distant object forms **in front of the retina**.\n" +
        "- **Causes:** (1) **excessive curvature** of the eye lens (focal length too short); (2) **elongation of the eyeball**.\n" +
        "- **Correction:** a **concave (diverging) lens** of suitable power. It forms an image of a distant object at the person's far point, from where the eye can focus it.\n" +
        "- The corrective lens has **negative power**.",
      formula: {
        label: "Corrective lens (object at the wanted distance, image at the distance the eye can see)",
        latex: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}",
      },
      authoredExample: {
        prompt: "The far point of a myopic eye is 2 m. Find the focal length and power of the lens that lets him see distant objects.",
        steps: [
          "The lens must form an image of an object at infinity at his far point: \\(u = -\\infty\\), \\(v = -2\\) m.",
          "\\(\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = -\\frac{1}{2} - 0\\), so \\(f = -2\\) m.",
          "\\(P = \\frac{1}{f} = -0.5\\) D.",
        ],
        answer: "A concave lens of focal length 2 m, power -0.5 D",
      },
      practiceSet: [
        { prompt: "Where is the image of a distant object formed in a myopic eye?", answer: "In front of the retina" },
        { prompt: "Give the two causes of myopia.", answer: "Excessive curvature of the eye lens; elongation of the eyeball" },
        { prompt: "Is the power of a lens for myopia positive or negative?", answer: "Negative (concave lens)" },
      ],
      pyqExampleId: "6bacc178-7a7d-469e-b868-356fb6dd44a1",
      traps: [
        {
          title: "Near-sighted needs a lens for near objects",
          body: "Near-sighted means the person already sees near objects. The trouble is distant ones, and the fix is a concave lens.",
        },
        {
          title: "Eyeball too short",
          body: "An elongated eyeball causes myopia. A shortened eyeball causes hypermetropia.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsey-hypermetropia",
      name: "Hypermetropia (far-sightedness)",
      intuition:
        "A hypermetropic eye bends light too weakly, so rays from a near book would meet behind the retina. A convex lens adds the missing bending so that they meet on the retina.",
      definition:
        "- **Hypermetropia:** distant objects are seen clearly but **near objects are blurred**. The **near point moves farther** than 25 cm.\n" +
        "- Light from a near object is focused **behind the retina**.\n" +
        "- **Causes:** (1) the **focal length of the eye lens is too long**; (2) the **eyeball is too small**.\n" +
        "- **Correction:** a **convex (converging) lens** of suitable power. It forms an image of an object at 25 cm at the person's defective near point.\n" +
        "- **Diagram, in three parts:** (a) the near point N′ farther than the normal N; (b) rays from an object at N focused behind the retina; (c) a convex lens in front of the eye bringing them onto the retina.",
      formula: {
        label: "Corrective lens for hypermetropia",
        latex: "u = -25\\ \\text{cm}, \\quad v = -(\\text{defective near point}), \\quad \\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}",
      },
      authoredExample: {
        prompt: "The near point of a hypermetropic eye is 75 cm. Find the focal length of the lens he needs to read at 25 cm.",
        steps: [
          "The lens must form an image of the book (\\(u = -25\\) cm) at his near point (\\(v = -75\\) cm).",
          "\\(\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = -\\frac{1}{75} + \\frac{1}{25} = \\frac{-1 + 3}{75} = \\frac{2}{75}\\).",
          "\\(f = +37.5\\) cm, a convex lens.",
        ],
        answer: "A convex lens of focal length 37.5 cm",
      },
      practiceSet: [
        { prompt: "Where is the image of a near object formed in a hypermetropic eye?", answer: "Behind the retina" },
        { prompt: "Give the two causes of hypermetropia.", answer: "Focal length of the eye lens too long; eyeball too small" },
        { prompt: "Which lens corrects far-sightedness?", answer: "A convex lens" },
      ],
      pyqExampleId: "6db440c8-f7ef-4aac-a73b-d0bc8a682819",
      traps: [
        {
          title: "Far-sighted needs a concave lens",
          body: "Far-sighted people see far objects already. Their trouble is near objects, and the fix is a convex lens.",
        },
        {
          title: "Diagram in one part",
          body: "A full diagram shows the moved near point, the image behind the retina, and the corrected eye with a convex lens. Each part carries marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsey-presbyopia",
      name: "Presbyopia, cataract and the defects compared",
      intuition:
        "As we grow old, the lens stiffens and the ciliary muscles tire, so the eye can no longer squeeze the lens for close work. That is presbyopia. A cloudy lens is a different problem altogether: cataract.",
      definition:
        "- **Presbyopia:** with age the **power of accommodation decreases**; the near point recedes and near objects look blurred.\n" +
        "- **Cause:** gradual **weakening of the ciliary muscles** and **reduced flexibility** of the eye lens.\n" +
        "- **Correction:** a **convex lens**. A person with both myopia and hypermetropia uses a **bifocal lens**: concave in the upper part for distant vision, convex in the lower part for reading.\n" +
        "- **Cataract:** in some older people the crystalline lens becomes **milky and cloudy**, causing loss of vision. It is treated by surgery, not spectacles.\n" +
        "- The three common **refractive defects** are myopia, hypermetropia and presbyopia.",
      table: {
        columns: ["Defect", "Cannot see clearly", "Image forms", "Corrected by"],
        rows: [
          { cells: ["Myopia", "Distant objects", "In front of the retina", "Concave lens"] },
          { cells: ["Hypermetropia", "Near objects", "Behind the retina", "Convex lens"] },
          { cells: ["Presbyopia", "Near objects (with age)", "Behind the retina", "Convex lens; bifocal if both defects"] },
          { cells: ["Cataract", "Blurred, cloudy vision", "Lens becomes opaque", "Surgery"] },
        ],
      },
      practiceSet: [
        { prompt: "What makes up a bifocal lens?", answer: "A concave upper part for distant vision and a convex lower part for near vision" },
        { prompt: "Why does presbyopia develop?", answer: "The ciliary muscles weaken and the eye lens loses flexibility with age" },
        { prompt: "How is cataract treated?", answer: "By surgery" },
      ],
      pyqExampleId: "71b30003-2bc2-4f95-a677-0289231dbb7b",
      traps: [
        {
          title: "Presbyopia and cataract mixed",
          body: "Presbyopia is a weakened ability to focus. Cataract is a cloudy lens. One is fixed by spectacles, the other by surgery.",
        },
        {
          title: "Bifocal for every presbyope",
          body: "Presbyopia alone is corrected by a convex lens. A bifocal is needed when the person also has myopia.",
        },
      ],
    },
  ],
};
