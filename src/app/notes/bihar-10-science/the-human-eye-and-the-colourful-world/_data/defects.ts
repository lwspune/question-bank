import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Defects of Vision: Myopia, Hypermetropia, Presbyopia and Cataract",
  oneLineDefinition:
    "Myopia blurs far objects and is corrected with a concave lens, hypermetropia blurs near objects and needs a convex lens, presbyopia is weak focusing with age, and cataract is a cloudy lens treated by surgery.",
  whyItMatters:
    "5 questions, every year from 2024 to 2026. MCQs in 2024 and 2026 asked the lens that corrects short sight, and one in 2025 named presbyopia from its cause. In 2025 two written answers came: what farsightedness is, and a long answer on the defects of vision, their types and how each is corrected.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btsey-myopia",
      name: "Myopia and hypermetropia: cause and correcting lens",
      intuition:
        "Ask one question: where do the rays meet? Too early, in front of the retina, and the eye needs a lens that spreads them a little, a concave lens. Too late, behind the retina, and it needs a lens that brings them together sooner, a convex lens.",
      definition:
        "- **Myopia (near-sightedness, short sight):** near objects are clear, **distant objects are blurred**. The far point comes closer than infinity.\n" +
        "- The image of a distant object forms **in front of the retina**. Causes: the eye lens is **too curved**, or the **eyeball is too long**.\n" +
        "- Corrected with a **concave lens** of suitable power (negative power).\n" +
        "- **Hypermetropia (far-sightedness, long sight):** distant objects are clear, **near objects are blurred**. The near point moves **farther than 25 cm**.\n" +
        "- Light from a near object would focus **behind the retina**. Causes: the focal length of the eye lens is **too long**, or the **eyeball is too short**.\n" +
        "- Corrected with a **convex lens** of suitable power (positive power).\n" +
        "- Power in dioptres is \\(P = \\frac{1}{f}\\) with \\(f\\) in **metres**.",
      formula: {
        label: "Lens formula and power of the correcting lens",
        latex: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}, \\qquad P = \\frac{1}{f\\,(\\text{in m})}",
      },
      authoredExample: {
        prompt: "A man cannot see clearly beyond 2 m. Name his defect and find the power of the lens he needs to see distant objects clearly.",
        steps: [
          "Far things are blurred, so he has myopia. He needs a concave lens.",
          "The lens must form the image of a very distant object at his far point: \\(u = -\\infty\\), \\(v = -2\\) m.",
          "\\(\\frac{1}{f} = \\frac{1}{-2} - 0\\), so \\(f = -2\\) m.",
          "\\(P = \\frac{1}{f} = \\frac{1}{-2} = -0.5\\) D.",
        ],
        answer: "Myopia; a concave lens of power \\(-0.5\\) D",
      },
      selfCheckExample: {
        prompt: "A woman's near point is 75 cm. What lens, and of what power, lets her read a book at 25 cm?",
        steps: [
          "Near things are blurred: hypermetropia, so a convex lens.",
          "The lens must form the image of the book (\\(u = -25\\) cm) at her near point (\\(v = -75\\) cm).",
          "\\(\\frac{1}{f} = -\\frac{1}{75} + \\frac{1}{25} = \\frac{-1 + 3}{75} = \\frac{2}{75}\\), so \\(f = 37.5\\) cm \\(= 0.375\\) m.",
          "\\(P = \\frac{1}{0.375} \\approx +2.67\\) D.",
        ],
        answer: "A convex lens of about +2.67 D",
      },
      practiceSet: [
        { prompt: "Where does the image of a nearby object tend to form in a far-sighted eye?", answer: "Behind the retina" },
        { prompt: "A lens has a focal length of \\(-50\\) cm. Find its power and say which defect it corrects.", answer: "\\(-2\\) D; a concave lens, for myopia" },
        { prompt: "Give the two causes of myopia.", answer: "The eye lens is too curved; the eyeball is too long" },
      ],
      pyqExampleId: "4664784a-8b1c-47e4-8149-d3047a8edca5",
      traps: [
        {
          title: "Near-sighted taken to mean poor near vision",
          body: "A NEAR-sighted person sees NEAR things well and far things poorly. The name tells you what still works, not what is wrong.",
        },
        {
          title: "Power worked out in centimetres",
          body: "Change the focal length to metres first. A focal length of 50 cm is 0.5 m, so the power is 2 D, not 0.02 D.",
        },
        {
          title: "Eyeball length swapped",
          body: "A too LONG eyeball causes myopia; a too SHORT one causes hypermetropia. Remember that a longer eyeball puts the retina beyond the meeting point of the rays.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsey-defects",
      name: "The defects of vision side by side",
      intuition:
        "Three defects are about focusing and one is about clearness. Myopia, hypermetropia and presbyopia bend light to the wrong place, so a lens fixes them. Cataract makes the lens itself cloudy, so no spectacle lens can help and the lens has to be replaced.",
      definition:
        "- **Defect of vision:** the eye cannot focus the image of an object clearly on the retina.\n" +
        "- **Presbyopia:** as a person grows old, the eye slowly loses its **power of accommodation**. The near point recedes, so small print held close looks blurred. Causes: the **ciliary muscles weaken** and the **eye lens loses its flexibility**. Corrected with a **convex lens**.\n" +
        "- A person with both myopia and hypermetropia uses a **bifocal lens**: the upper part concave (for distant vision), the lower part convex (for reading).\n" +
        "- **Cataract:** in old age the eye lens can turn **milky and cloudy**, causing partial or complete loss of vision. Sight is restored by **cataract surgery**.\n" +
        "- A long answer on \"defects of vision, their types and their correction\" takes each defect in turn: what is blurred, the cause, and the remedy.",
      table: {
        columns: ["Defect", "What is blurred", "Cause", "Remedy"],
        rows: [
          { cells: ["Myopia", "Distant objects", "Lens too curved or eyeball too long", "Concave lens"] },
          { cells: ["Hypermetropia", "Near objects", "Focal length too long or eyeball too short", "Convex lens"] },
          {
            cells: ["Presbyopia", "Near objects, in old age", "Weak ciliary muscles, stiff eye lens", "Convex lens, or bifocal"],
            noteAmber: "Board 2025 MCQ: decreased power of accommodation causes presbyopia.",
            pyqExampleId: "52c23d92-98b0-4744-8ae6-6f961b47cc08",
          },
          { cells: ["Cataract", "All objects, as sight grows dim", "Eye lens turns milky and cloudy", "Surgery"] },
        ],
      },
      practiceSet: [
        { prompt: "In a bifocal lens, which part is convex?", answer: "The lower part, used for reading" },
        { prompt: "How is cataract treated?", answer: "By surgery" },
        { prompt: "Which defect comes from the weakening of the ciliary muscles with age?", answer: "Presbyopia" },
      ],
      pyqExampleId: "cd4424ca-6f6e-486c-bc8e-5c9c1ca38128",
      traps: [
        {
          title: "Presbyopia called hypermetropia",
          body: "Both blur near objects and both use a convex lens, but presbyopia comes with AGE from weak ciliary muscles. Hypermetropia comes from the eyeball's shape or the lens's focal length.",
        },
        {
          title: "Cataract corrected with spectacles",
          body: "Spectacles cannot clear a cloudy lens. Cataract is treated by surgery.",
        },
        {
          title: "A long answer with remedies missing",
          body: "The question asks how each defect is resolved. Every defect in your answer needs its lens or its treatment beside it.",
        },
      ],
    },
  ],
};
