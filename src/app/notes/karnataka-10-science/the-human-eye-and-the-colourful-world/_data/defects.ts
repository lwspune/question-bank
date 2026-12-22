import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Defects of Vision and their Correction",
  oneLineDefinition:
    "Myopia (images in front of the retina) is corrected by a concave lens, hypermetropia (images behind the retina) by a convex lens, and presbyopia, the loss of accommodation with age, by a convex or bifocal lens.",
  whyItMatters:
    "5 questions, the most of any page here, asked every year. An MCQ named the defect in a ray figure (2023), and in 2024 a figure of a defect was paired with a lens of stated power to judge. Then two differences between myopic and hypermetropic eyes (2025), and in 2026 the meaning, causes and correction of short-sightedness and of presbyopia.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsey-short-sight",
      name: "Myopia: short-sightedness",
      intuition:
        "A short-sighted student reads her book easily but sees the blackboard as a blur. Her eye bends light too strongly, so rays from far away meet before they reach the retina. A lens that spreads the rays a little fixes it.",
      definition:
        "- **Myopia (near-sightedness):** a person sees **nearby** objects clearly but **cannot see distant** objects distinctly.\n" +
        "- The **far point** is nearer than infinity; the person may see clearly only up to a few metres.\n" +
        "- The image of a distant object forms **in front of the retina**.\n" +
        "- **Causes:** an eye lens with **excessive curvature**, or an eyeball that is **elongated** (too long).\n" +
        "- **Correction:** a **concave** (diverging) lens of suitable power, which brings the image back on to the retina.",
      table: {
        columns: ["Question part", "Answer to write"],
        rows: [
          { cells: ["What it is", "Near objects clear, distant objects blurred"] },
          { cells: ["Where the image forms", "In front of the retina"], pyqExampleId: "bea292d7-c44f-4309-a44a-f99c1e443ebb", noteAmber: "A 2023 MCQ showed this in a ray figure" },
          { cells: ["Causes", "Lens too curved, or eyeball too long"] },
          { cells: ["Correction", "Concave lens of suitable power"] },
        ],
      },
      practiceSet: [
        { prompt: "In which eye defect is the far point nearer than infinity?", answer: "Myopia" },
        { prompt: "Which kind of lens corrects near-sightedness?", answer: "A concave (diverging) lens" },
        { prompt: "Give one change in the eyeball that can cause myopia.", answer: "Elongation of the eyeball" },
      ],
      pyqExampleId: "62c27d65-246d-4a75-8839-26631fb500b6",
      traps: [
        {
          title: "Short-sighted read as far-sighted",
          body: "SHORT-sighted means the person sees only SHORT distances clearly: that is myopia. Far-sighted (hypermetropia) is the opposite.",
        },
        {
          title: "One cause only",
          body: "\"What are the reasons?\" wants both: too much curvature of the eye lens AND elongation of the eyeball.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsey-lens-power",
      name: "Hypermetropia and the sign of a lens's power",
      intuition:
        "A far-sighted grandfather holds the newspaper at arm's length. His eye does not bend light enough, so rays from a near page meet behind the retina. He needs a lens that bends rays inward before they enter the eye, and that lens always has a plus sign on its power.",
      definition:
        "- **Hypermetropia (far-sightedness):** a person sees **distant** objects clearly but **not nearby** ones. The **near point** is farther than 25 cm.\n" +
        "- Light from a near object is focused **behind the retina**.\n" +
        "- **Causes:** an eye lens whose focal length is **too long**, or an eyeball that is **too small**.\n" +
        "- **Correction:** a **convex** (converging) lens of suitable power.\n" +
        "- **Power** P = 1/f with f in metres; the unit is the **dioptre (D)**. A **convex** lens has **positive** power and corrects hypermetropia; a **concave** lens has **negative** power and corrects myopia.",
      formula: {
        label: "Power of a lens",
        latex: "P = \\dfrac{1}{f\\,(\\text{in m})}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power in dioptres (D)" },
          { symbol: "\\(f\\)", meaning: "focal length in metres; positive for a convex lens, negative for a concave lens" },
        ],
      },
      authoredExample: {
        prompt: "A doctor prescribes spectacles of power +0.5 D. Find the focal length of the lens, name the lens and name the defect it corrects.",
        steps: [
          "Given: \\(P = +0.5\\ \\text{D}\\).",
          "Formula: \\(f = \\dfrac{1}{P}\\).",
          "Substitution: \\(f = \\dfrac{1}{0.5} = 2\\ \\text{m} = 200\\ \\text{cm}\\).",
          "The power is positive, so the lens is convex. A convex lens corrects hypermetropia (far-sightedness).",
        ],
        answer: "f = +2 m (200 cm); convex lens; corrects hypermetropia",
      },
      selfCheckExample: {
        prompt: "A spectacle lens has a focal length of −40 cm. Find its power and say which defect it corrects.",
        steps: [
          "Given: \\(f = -40\\ \\text{cm} = -0.4\\ \\text{m}\\).",
          "\\(P = \\dfrac{1}{f} = \\dfrac{1}{-0.4} = -2.5\\ \\text{D}\\).",
          "Negative power means a concave lens, which corrects myopia.",
        ],
        answer: "P = −2.5 D; concave lens; corrects myopia",
      },
      practiceSet: [
        { prompt: "Find the power of a convex lens of focal length 25 cm.", answer: "\\(P = 1/0.25 = +4\\ \\text{D}\\)" },
        { prompt: "A lens has a power of −0.5 D. Is it convex or concave?", answer: "Concave (its power is negative)" },
        { prompt: "Give the two causes of hypermetropia.", answer: "A lens with too long a focal length, or an eyeball that is too small" },
      ],
      pyqExampleId: "6996b6ac-4653-4c40-b47e-590aa3bc3dce",
      traps: [
        {
          title: "Reading the sign the wrong way",
          body: "A MINUS power means a concave lens (for myopia); a PLUS power means a convex lens (for hypermetropia). Judge a given lens by its sign first.",
        },
        {
          title: "Focal length left in centimetres",
          body: "P = 1/f works only with f in METRES. A focal length of 25 cm is 0.25 m, which gives 4 D, not 0.04 D.",
        },
        {
          title: "Image placed in front for hypermetropia",
          body: "In a far-sighted eye the image of a NEAR object falls BEHIND the retina. In front of the retina is myopia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsey-two-defects",
      name: "Myopia and hypermetropia compared",
      intuition:
        "The two defects are mirror images of each other. Learn one column well and the other is just its opposite in every row.",
      definition:
        "- Write each difference as a **pair**: what the myopic eye does, then what the hypermetropic eye does on the same point.\n" +
        "- Useful points: what the person can see, where the image forms, the cause, and the lens that corrects it.",
      table: {
        columns: ["Point", "Myopic eye", "Hypermetropic eye"],
        rows: [
          { cells: ["Sees clearly", "Near objects", "Distant objects"] },
          { cells: ["Cannot see clearly", "Distant objects", "Near objects"] },
          { cells: ["Image forms", "In front of the retina (distant object)", "Behind the retina (near object)"] },
          { cells: ["Cause", "Lens too curved or eyeball too long", "Focal length too long or eyeball too small"] },
          { cells: ["Corrected by", "Concave lens (negative power)", "Convex lens (positive power)"] },
        ],
      },
      practiceSet: [
        { prompt: "In which defect does the near point move beyond 25 cm?", answer: "Hypermetropia" },
        { prompt: "For which defect is a diverging lens prescribed?", answer: "Myopia" },
        { prompt: "Which defect can be caused by an eyeball that is too small?", answer: "Hypermetropia" },
      ],
      pyqExampleId: "a990a975-e974-40c1-9e1f-1ae726b179c8",
      traps: [
        {
          title: "A difference that names one eye",
          body: "\"Myopic eyes use a concave lens\" is half a difference. Finish it: hypermetropic eyes use a convex lens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsey-old-eye",
      name: "Presbyopia and bifocal lenses",
      intuition:
        "Many older people start holding their phone farther away to read it. Their eye was fine before; with age the focusing muscles and the lens itself have stiffened, so the eye can no longer thicken its lens enough for near work.",
      definition:
        "- **Presbyopia:** with age the **power of accommodation** decreases. The **near point recedes**, and nearby objects cannot be seen comfortably without spectacles.\n" +
        "- **Causes:** gradual **weakening of the ciliary muscles** and **diminishing flexibility** of the eye lens.\n" +
        "- **Remedy:** spectacles with a **convex lens** of suitable power.\n" +
        "- If a person has **both myopia and hypermetropia**, **bifocal lenses** are used: the **upper** part is **concave** (for distant vision) and the **lower** part is **convex** (for near vision).\n" +
        "- Defects can also be corrected with contact lenses or surgery.",
      table: {
        columns: ["Part of a bifocal lens", "Lens", "Used for"],
        rows: [
          { cells: ["Upper portion", "Concave", "Seeing distant objects"] },
          { cells: ["Lower portion", "Convex", "Reading and near work"] },
        ],
      },
      practiceSet: [
        { prompt: "What happens to the near point of the eye in presbyopia?", answer: "It moves farther away (recedes)" },
        { prompt: "Which part of a bifocal lens is used for reading?", answer: "The lower part, a convex lens" },
        { prompt: "Name one cause of presbyopia.", answer: "Weakening of the ciliary muscles (or the eye lens becoming less flexible)" },
      ],
      pyqExampleId: "72605c03-a065-4aa4-ae36-9a8a57cff150",
      traps: [
        {
          title: "Presbyopia blamed on eyeball shape",
          body: "Presbyopia comes with AGE: weak ciliary muscles and a less flexible lens. Eyeball length belongs to myopia and hypermetropia.",
        },
        {
          title: "Bifocal halves reversed",
          body: "You look DOWN to read, so the convex reading part is at the BOTTOM. The concave part for distance is at the top.",
        },
      ],
    },
  ],
};
