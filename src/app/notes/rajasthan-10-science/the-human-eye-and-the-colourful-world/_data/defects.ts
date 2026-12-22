import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Defects of Vision and their Correction",
  oneLineDefinition:
    "In myopia distant objects look blurred and a concave lens corrects it; in hypermetropia near objects look blurred and a convex lens corrects it; presbyopia is the loss of focusing power with age.",
  whyItMatters:
    "2 questions, both one mark. The 2024 paper asked, as a fill in the blank, the lens that corrects far-sightedness, and the 2025 paper asked what myopia means. Learn each defect as four facts: what is blurred, where the image forms, the two causes and the correcting lens.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsey-short-sight",
      name: "Myopia (near-sightedness)",
      intuition:
        "A myopic student reads the book easily but cannot read the blackboard. The eye bends light too strongly, or the eyeball is too long, so the image of a far object comes to a focus before it reaches the retina. A concave lens spreads the rays a little first, and the image moves back onto the retina.",
      definition:
        "- **Myopia:** a person can see nearby objects clearly but cannot see distant objects distinctly. The far point is nearer than infinity.\n" +
        "- The image of a distant object is formed **in front of the retina**.\n" +
        "- **Causes:** (i) excessive curvature of the eye lens, or (ii) elongation of the eyeball.\n" +
        "- **Correction:** a **concave lens** of suitable power brings the image back onto the retina.",
      formula: {
        label: "Myopia in one line",
        latex: "\\text{image before the retina} \\Rightarrow \\text{concave (diverging) lens}",
      },
      authoredExample: {
        prompt: "A boy cannot read the number on a bus coming towards him until it is quite close, though he reads his book easily. Name the defect, give one cause and the lens he needs.",
        steps: [
          "He sees near objects clearly but not distant ones: this is myopia.",
          "Cause: the eye lens is too curved, or the eyeball is too long.",
          "The image of the far object forms in front of the retina, so a concave lens is needed.",
        ],
        answer: "Myopia; excessive curvature of the eye lens (or an elongated eyeball); a concave lens",
      },
      selfCheckExample: {
        prompt: "Where is the image of a distant object formed in a myopic eye, and how does a concave lens help?",
        steps: [
          "The image forms in front of the retina.",
          "The concave lens diverges the rays a little, so the eye focuses them farther back, on the retina.",
        ],
        answer: "In front of the retina; the concave lens moves the image back onto the retina",
      },
      practiceSet: [
        { prompt: "Give the two causes of myopia.", answer: "Excessive curvature of the eye lens, or elongation of the eyeball" },
        { prompt: "Which lens corrects near-sightedness?", answer: "A concave (diverging) lens" },
        { prompt: "Is the far point of a myopic eye at infinity?", answer: "No. It is nearer than infinity" },
      ],
      pyqExampleId: "fa97488d-0e5e-4215-b782-75d3e3e7591a",
      traps: [
        {
          title: "The name tells what is clear, not what is blurred",
          body: "Near-sighted means near things are seen clearly. The trouble is with FAR objects.",
        },
        {
          title: "A meaning with no reason",
          body: "For a full mark add where the image forms: in front of the retina. 'Cannot see far' alone is thin.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtsey-long-sight",
      name: "Hypermetropia and presbyopia",
      intuition:
        "Far-sighted is the mirror case. The eye bends light too weakly, or the eyeball is too short, so the image of a near object would form behind the retina. A convex lens adds the missing bending. With age the eye lens also gets stiff, and many older people need reading glasses for the same reason.",
      definition:
        "- **Hypermetropia (far-sightedness):** a person can see distant objects clearly but cannot see nearby objects distinctly. The near point is farther away than 25 cm.\n" +
        "- The image of a near object would be formed **behind the retina**.\n" +
        "- **Causes:** (i) the focal length of the eye lens is too long, or (ii) the eyeball has become too small.\n" +
        "- **Correction:** a **convex lens** of suitable power.\n" +
        "- **Presbyopia:** with age the power of accommodation decreases and the near point moves away. It is caused by weakening of the ciliary muscles and less flexibility of the eye lens. A person with both myopia and hypermetropia uses **bi-focal lenses**: concave in the upper part, convex in the lower part.",
      table: {
        columns: ["Point", "Myopia", "Hypermetropia"],
        rows: [
          { cells: ["Seen clearly", "Near objects", "Distant objects"] },
          { cells: ["Image forms", "In front of the retina", "Behind the retina"] },
          { cells: ["Causes", "Lens too curved, or eyeball too long", "Focal length too long, or eyeball too small"] },
          {
            cells: ["Correcting lens", "Concave", "Convex"],
            noteAmber: "Board 2024 asked the lens that corrects far-sightedness: convex.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Give the two causes of hypermetropia.", answer: "The focal length of the eye lens is too long, or the eyeball has become too small" },
        { prompt: "What is presbyopia, and what causes it?", answer: "Loss of the power of accommodation with age; weakening ciliary muscles and a less flexible eye lens" },
        { prompt: "What does the lower part of a bi-focal lens contain?", answer: "A convex lens, for reading" },
      ],
      pyqExampleId: "481008af-f621-444b-8d3c-d02f21e33fd7",
      traps: [
        {
          title: "Swapping the two lenses",
          body: "Myopia takes a concave lens; hypermetropia takes a convex lens. Remember: far-sighted people need a converging (convex) lens to read.",
        },
        {
          title: "Calling presbyopia the same as hypermetropia",
          body: "Both blur near objects, but presbyopia comes with age from weak ciliary muscles and a stiff lens, not from a small eyeball.",
        },
      ],
    },
  ],
};
