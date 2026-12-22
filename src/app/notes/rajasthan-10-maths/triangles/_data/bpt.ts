import type { SubtopicNote } from "@/app/notes/_types";

export const RT_MA_TR_BPT_NOTE: SubtopicNote = {
  subtopicName: "Basic Proportionality Theorem",
  title: "Basic Proportionality Theorem: A Parallel Line Cuts Sides in One Ratio",
  oneLineDefinition:
    "Draw a line through a triangle parallel to its base, and it splits both slanting sides in one and the same ratio.",
  whyItMatters:
    "4 questions, one every year, each with a figure in which DE is parallel to BC. A 2024 one-mark item asked for EC. The 2-mark answers asked for x in 2024 and 2025, with the lengths written in terms of x, and for AD in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtmtr-bpt-length",
      name: "Finding a missing length with the theorem",
      intuition:
        "Slide a line across a triangle, keeping it parallel to the base. Wherever you stop, it cuts the two slanting sides at the same fraction of the way down. So the top part over the bottom part is the same on both sides.",
      definition:
        "- **Theorem (Basic Proportionality Theorem):** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, the other two sides are divided in the same ratio.\n" +
        "- Take \\(DE \\parallel BC\\) in \\(\\triangle ABC\\), where D is a point of side AB and E a point of side AC. Then \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\).\n" +
        "- Write the reason in the answer: \"by the Basic Proportionality Theorem\" (or Thales theorem).\n" +
        "- If the question gives a **whole side** such as AB, first find the part: \\(DB = AB - AD\\).\n" +
        "- **Converse:** when a line cuts two sides of a triangle in equal ratios, that line runs parallel to the third side.",
      formula: {
        label: "DE parallel to BC",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC}",
      },
      authoredExample: {
        prompt: "Points S and T are taken on sides PQ and PR of \\(\\triangle PQR\\) so that \\(ST \\parallel QR\\). Given \\(PS = 3\\) cm, \\(SQ = 5\\) cm and \\(PT = 4.5\\) cm, find TR.",
        steps: [
          "Since \\(ST \\parallel QR\\), by the Basic Proportionality Theorem \\(\\dfrac{PS}{SQ} = \\dfrac{PT}{TR}\\).",
          "\\(\\dfrac{3}{5} = \\dfrac{4.5}{TR}\\), so \\(TR = \\dfrac{5 \\times 4.5}{3}\\).",
          "\\(TR = 7.5\\) cm.",
        ],
        answer: "7.5 cm",
      },
      selfCheckExample: {
        prompt: "D is a point of AB and E a point of AC in \\(\\triangle ABC\\), and \\(DE \\parallel BC\\). Given \\(AD = 4\\) cm, \\(AB = 10\\) cm and \\(AE = 6\\) cm, find EC.",
        steps: [
          "AB is the whole side, so \\(DB = 10 - 4 = 6\\) cm.",
          "\\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\): \\(\\dfrac{4}{6} = \\dfrac{6}{EC}\\), so \\(EC = 9\\) cm.",
        ],
        answer: "9 cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\), \\(\\dfrac{AD}{DB} = \\dfrac{2}{3}\\) and \\(AC = 15\\) cm. Find AE.", answer: "\\(AE : EC = 2 : 3\\), so \\(AE = \\dfrac{2}{5} \\times 15 = 6\\) cm" },
        { prompt: "D and E lie on sides AB and AC of \\(\\triangle ABC\\), with \\(AD = 2\\) cm, \\(DB = 3\\) cm, \\(AE = 4\\) cm and \\(EC = 6\\) cm. Is DE parallel to BC?", answer: "Yes: \\(\\dfrac{2}{3} = \\dfrac{4}{6}\\), so by the converse DE is parallel to BC" },
      ],
      pyqExampleId: "1fa3b701-4a05-4be3-a420-18d955fda965",
      traps: [
        {
          title: "A whole side used as a part",
          body: "The theorem compares the two parts of each side. If AB is given, subtract to get DB before putting it in the ratio.",
        },
        {
          title: "The pairs crossed over",
          body: "Keep the same order on both sides: top part over bottom part, \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\). Writing \\(\\dfrac{AD}{DB} = \\dfrac{EC}{AE}\\) gives a wrong length.",
        },
        {
          title: "No reason written",
          body: "A 2-mark answer expects the step \"since \\(DE \\parallel BC\\), by the Basic Proportionality Theorem\". The bare ratio can lose the mark for the reason.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtmtr-bpt-algebra",
      name: "Lengths given in terms of x",
      intuition:
        "When the four lengths are written with x, the theorem still gives one equation. Cross-multiply, and the equation in x is usually linear, because any x squared terms cancel.",
      definition:
        "- Write \\(\\dfrac{AD}{DB} = \\dfrac{AE}{EC}\\) with the expressions in **brackets**.\n" +
        "- **Cross-multiply:** \\(AD \\times EC = AE \\times DB\\). Expand both sides.\n" +
        "- When both sides have an \\(x^2\\) term with the same coefficient, they cancel; solve the linear equation left.\n" +
        "- Put \\(x\\) back to see that every length is **positive**, and that the two ratios really are equal.",
      formula: {
        label: "Cross-multiplying the theorem",
        latex: "\\frac{AD}{DB} = \\frac{AE}{EC} \\;\\Rightarrow\\; AD \\times EC = AE \\times DB",
      },
      authoredExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\), \\(AD = x + 1\\), \\(DB = 3x - 1\\), \\(AE = x + 3\\) and \\(EC = 3x + 4\\). Find \\(x\\).",
        steps: [
          "By the Basic Proportionality Theorem, \\(\\dfrac{x + 1}{3x - 1} = \\dfrac{x + 3}{3x + 4}\\).",
          "Cross-multiply: \\((x + 1)(3x + 4) = (x + 3)(3x - 1)\\).",
          "\\(3x^2 + 7x + 4 = 3x^2 + 8x - 3\\). The \\(3x^2\\) terms cancel, so \\(x = 7\\).",
          "Check: \\(\\dfrac{8}{20} = \\dfrac{10}{25} = \\dfrac{2}{5}\\).",
        ],
        answer: "\\(x = 7\\)",
      },
      selfCheckExample: {
        prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\), \\(AD = 3x\\) cm, \\(DB = 10\\) cm, \\(AE = (x + 4)\\) cm and \\(EC = 5\\) cm. Find \\(x\\) and AD.",
        steps: [
          "\\(\\dfrac{3x}{10} = \\dfrac{x + 4}{5}\\), so \\(15x = 10x + 40\\).",
          "\\(5x = 40\\), so \\(x = 8\\) and \\(AD = 24\\) cm.",
          "Check: \\(\\dfrac{24}{10} = \\dfrac{12}{5}\\).",
        ],
        answer: "\\(x = 8\\), \\(AD = 24\\) cm",
      },
      practiceSet: [
        { prompt: "In \\(\\triangle ABC\\), \\(DE \\parallel BC\\), \\(AD = 6\\), \\(DB = x + 1\\), \\(AE = 9\\) and \\(EC = 2x - 3\\). Find \\(x\\).", answer: "\\(6(2x - 3) = 9(x + 1)\\), so \\(3x = 27\\) and \\(x = 9\\)" },
      ],
      pyqExampleId: "f9adedf5-cb70-411c-8d82-95b46185a0dc",
      traps: [
        {
          title: "Brackets left out when cross-multiplying",
          body: "\\(\\dfrac{x + 1}{3x - 1}\\) cross-multiplied with \\(3x + 4\\) is \\((x + 1)(3x + 4)\\). Multiplying only the \\(x\\) drops terms.",
        },
        {
          title: "Dividing both sides by x",
          body: "Cancelling an \\(x\\) from both sides can throw away a solution. Expand, collect the terms and solve instead.",
        },
        {
          title: "A value that makes a length negative",
          body: "A side cannot be zero or negative. After finding \\(x\\), work out each length; reject a value that makes any of them zero or less.",
        },
      ],
    },
  ],
};
