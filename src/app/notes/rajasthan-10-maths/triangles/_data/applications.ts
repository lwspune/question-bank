import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_TR_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Similarity",
  title: "Pythagoras Theorem and Its Converse",
  oneLineDefinition:
    "In a right triangle, hypotenuse squared is the sum of the squares of the two shorter sides; when a triangle's sides obey this, the angle facing its longest side is 90°.",
  whyItMatters:
    "1 question: a 2024 one-mark MCQ that gave a relation between the squares of a triangle's sides and asked which angle is the right angle. The present NCERT book leaves the Pythagoras theorem out of this chapter, so learn the statement and its converse and how to name the right angle.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmtr-pythagoras",
      name: "Naming the right angle from the squares of the sides",
      intuition:
        "The longest side of a right triangle is always the one facing the right angle. So when one side's square equals the sum of the other two squares, that side is the hypotenuse, and the right angle sits at the vertex not on it.",
      definition:
        "- **Pythagoras theorem:** in a right triangle, (hypotenuse)\\(^2\\) = (one side)\\(^2\\) + (other side)\\(^2\\).\n" +
        "- **Converse:** when one side squared equals the sum of the squares of the other two sides, the triangle has a right angle, and it **faces that side**.\n" +
        "- To name that angle, find the vertex **not** in the name of the longest side: in \\(\\triangle XYZ\\) with \\(XZ\\) longest, the right angle is \\(\\angle Y\\).\n" +
        "- The older NCERT book proved the theorem with similar triangles: the perpendicular from the right angle to the hypotenuse splits the triangle into two triangles similar to the whole. That is why it sits in this chapter.\n" +
        "- **Syllabus:** the present NCERT book drops this section; the Rajasthan Board paper of 2024 asked it.",
      formula: {
        label: "Right angle at B in triangle ABC",
        latex: "AC^2 = AB^2 + BC^2",
      },
      authoredExample: {
        prompt: "The sides of \\(\\triangle ABC\\) are \\(AB = 24\\) cm, \\(BC = 25\\) cm and \\(CA = 7\\) cm. Check whether the triangle has a right angle, and name it if it does.",
        steps: [
          "The longest side is \\(BC = 25\\), and \\(BC^2 = 625\\).",
          "\\(AB^2 + CA^2 = 576 + 49 = 625\\), which equals \\(BC^2\\).",
          "By the converse, the angle opposite BC is a right angle. The vertex not on BC is A.",
        ],
        answer: "Yes, \\(\\angle A = 90^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "A 13 m ladder leans against a wall with its foot 5 m from the wall. How high up the wall does it reach?",
        steps: [
          "The ladder is the hypotenuse: \\(13^2 = 5^2 + h^2\\).",
          "\\(h^2 = 169 - 25 = 144\\), so \\(h = 12\\) m.",
        ],
        answer: "12 m",
      },
      practiceSet: [
        { prompt: "Find the diagonal of a rectangle 6 cm long and 8 cm wide.", answer: "\\(\\sqrt{36 + 64} = 10\\) cm" },
        { prompt: "Can 6 cm, 7 cm and 9 cm be the sides of a right triangle?", answer: "No: \\(36 + 49 = 85\\), but \\(9^2 = 81\\)" },
      ],
      pyqExampleId: "df264caf-e861-4cc8-9d7c-74037b47d90a",
      traps: [
        {
          title: "The right angle put on the longest side",
          body: "The right angle is opposite the hypotenuse, not at one of its ends. For hypotenuse XZ the right angle is at Y, the letter missing from XZ.",
        },
        {
          title: "The wrong side treated as the hypotenuse",
          body: "Only the longest side can be the hypotenuse. Adding the squares of the longest side and one other never gives the third square.",
        },
      ],
    },
  ],
};
