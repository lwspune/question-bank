import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_TRIPLE_NOTE: SubtopicNote = {
  subtopicName: "Scalar Triple Product",
  title: "Scalar Triple Product",
  oneLineDefinition:
    "The dot product of one vector with the cross product of two others is a single number, written [a b c]; it changes sign when two vectors swap and is zero when a vector repeats.",
  whyItMatters:
    "2 questions. A 2023 MCQ asked for i · (j × k) + j · (i × k) + k · (i × j), which needs only a cross product followed by a dot product. The 2020 paper, set on the old RBSE syllabus, asked a 6-mark proof of two identities of the scalar triple product; the present NCERT book has dropped the topic, so give the proofs less time.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjmva-boxvalue",
      name: "Working out a dot of a cross",
      intuition:
        "Read a term like i · (j × k) from the inside out. The bracket is a cross product, which gives a vector; the dot outside turns that vector into a number. With i, j and k the bracket is always plus or minus one of the three, or the zero vector, so each term is 1, minus 1 or 0.",
      definition:
        "- \\(\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})\\) is a **number**. The old syllabus wrote it as \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\) and called it the scalar triple product.\n" +
        "- Always work the bracket first. A dot product inside, as in \\((\\vec{a} \\cdot \\vec{b}) \\times \\vec{c}\\), has no meaning.\n" +
        "- In components it is the determinant with rows \\((a_1, a_2, a_3)\\), \\((b_1, b_2, b_3)\\), \\((c_1, c_2, c_3)\\).\n" +
        "- \\([\\hat{i}\\;\\hat{j}\\;\\hat{k}] = 1\\). Keeping the cyclic order keeps the value; swapping two vectors changes its sign, so \\([\\hat{j}\\;\\hat{i}\\;\\hat{k}] = -1\\).\n" +
        "- If a vector appears twice, the value is 0, because \\(\\vec{b} \\times \\vec{c}\\) is perpendicular to both \\(\\vec{b}\\) and \\(\\vec{c}\\).",
      formula: {
        label: "Dot of a cross as a determinant",
        latex: "\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}",
      },
      authoredExample: {
        prompt: "Find \\((\\hat{i} + 2\\hat{j}) \\cdot [(\\hat{j} - \\hat{k}) \\times (3\\hat{i} + \\hat{k})]\\).",
        steps: [
          "Bracket first, rows \\((0, 1, -1)\\) and \\((3, 0, 1)\\): i term \\((1)(1) - (-1)(0) = 1\\); j term \\(-[(0)(1) - (-1)(3)] = -3\\); k term \\((0)(0) - (1)(3) = -3\\).",
          "So the bracket is \\(\\hat{i} - 3\\hat{j} - 3\\hat{k}\\).",
          "Dot with \\(\\hat{i} + 2\\hat{j}\\): \\(1 - 6 + 0 = -5\\).",
          "Check by the determinant of rows \\((1, 2, 0)\\), \\((0, 1, -1)\\), \\((3, 0, 1)\\): \\(1(1 - 0) - 2(0 + 3) + 0 = -5\\).",
        ],
        answer: "\\(-5\\)",
      },
      selfCheckExample: {
        prompt: "Find \\(\\hat{k} \\cdot (\\hat{j} \\times \\hat{i}) + \\hat{i} \\cdot (\\hat{j} \\times \\hat{j})\\).",
        steps: ["\\(\\hat{j} \\times \\hat{i} = -\\hat{k}\\), giving \\(-1\\); \\(\\hat{j} \\times \\hat{j} = \\vec{0}\\), giving 0."],
        answer: "\\(-1\\)",
      },
      practiceSet: [
        { prompt: "Find \\([\\hat{k}\\;\\hat{j}\\;\\hat{i}]\\).", answer: "\\(-1\\): it is \\([\\hat{i}\\;\\hat{j}\\;\\hat{k}]\\) with i and k swapped" },
        { prompt: "Find \\(\\hat{i} \\cdot (\\hat{i} \\times \\hat{j})\\).", answer: "0, since \\(\\hat{i} \\times \\hat{j} = \\hat{k}\\) and \\(\\hat{i} \\cdot \\hat{k} = 0\\)" },
      ],
      pyqExampleId: "9de729e2-bc88-4ffc-99cf-1e62a1116420",
      traps: [
        {
          title: "Reading the bracket in the wrong order",
          body: "\\(\\hat{i} \\times \\hat{k}\\) and \\(\\hat{k} \\times \\hat{i}\\) differ in sign. Copy each bracket exactly as printed; one term read the other way round changes the total by 2.",
        },
        {
          title: "A vector as the final answer",
          body: "The bracket gives a vector, but the dot outside makes the whole term a number. An answer such as \\(\\hat{k}\\) for a term like \\(\\hat{k} \\cdot (\\hat{i} \\times \\hat{j})\\) has stopped halfway.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-boxrules",
      name: "Old-syllabus proofs with the triple product",
      intuition:
        "These proofs are bookkeeping. Open every bracket so each term holds three single vectors, strike out every term in which a vector repeats, and turn what is left into the same order by cyclic moves. Most of the work is saying clearly why each term vanishes.",
      definition:
        "- This is the 2020 paper's old RBSE syllabus. The present NCERT book does not teach the scalar triple product.\n" +
        "- **Cyclic rule**: \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}] = [\\vec{c}\\;\\vec{a}\\;\\vec{b}]\\); a swap of two vectors changes the sign.\n" +
        "- **Repeats**: any triple product with a repeated vector is 0.\n" +
        "- **Spreading**: each place opens over addition, \\([\\vec{a} + \\vec{d}\\;\\;\\vec{b}\\;\\;\\vec{c}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}] + [\\vec{d}\\;\\vec{b}\\;\\vec{c}]\\), and numbers come out in front.\n" +
        "- **Outline for \\([\\vec{a} + \\vec{b}\\;\\;\\vec{b} + \\vec{c}\\;\\;\\vec{c} + \\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\)**, one step a line:\n" +
        "- \\((\\vec{b} + \\vec{c}) \\times (\\vec{c} + \\vec{a}) = \\vec{b} \\times \\vec{c} + \\vec{b} \\times \\vec{a} + \\vec{c} \\times \\vec{a}\\), since \\(\\vec{c} \\times \\vec{c} = \\vec{0}\\).\n" +
        "- Dot this with \\(\\vec{a} + \\vec{b}\\) to get six terms.\n" +
        "- Four of them repeat a vector and are 0; the two left are \\(\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})\\) and \\(\\vec{b} \\cdot (\\vec{c} \\times \\vec{a})\\).\n" +
        "- By the cyclic rule both equal \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\), so the total is twice it.\n" +
        "- The second 2020 identity, \\([\\vec{a} \\times \\vec{b}\\;\\;\\vec{b} \\times \\vec{c}\\;\\;\\vec{c} \\times \\vec{a}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2\\), also needs the old rule \\(\\vec{u} \\times (\\vec{v} \\times \\vec{w}) = (\\vec{u} \\cdot \\vec{w})\\vec{v} - (\\vec{u} \\cdot \\vec{v})\\vec{w}\\).",
      formula: {
        label: "Cyclic rule and repeated vectors",
        latex: "[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}] = [\\vec{c}\\;\\vec{a}\\;\\vec{b}], \\quad [\\vec{a}\\;\\vec{a}\\;\\vec{b}] = 0",
      },
      authoredExample: {
        prompt: "Prove that \\([\\vec{a}\\;\\;\\vec{b}\\;\\;\\vec{a} + \\vec{b} + \\vec{c}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\).",
        steps: [
          "Open the third place over addition: \\([\\vec{a}\\;\\vec{b}\\;\\vec{a}] + [\\vec{a}\\;\\vec{b}\\;\\vec{b}] + [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\).",
          "\\([\\vec{a}\\;\\vec{b}\\;\\vec{a}] = 0\\), because \\(\\vec{a}\\) is repeated.",
          "\\([\\vec{a}\\;\\vec{b}\\;\\vec{b}] = 0\\), because \\(\\vec{b}\\) is repeated.",
          "Only \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\) is left.",
        ],
        answer: "\\([\\vec{a}\\;\\;\\vec{b}\\;\\;\\vec{a} + \\vec{b} + \\vec{c}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\), as required",
      },
      selfCheckExample: {
        prompt: "Show that \\([\\vec{a} - \\vec{b}\\;\\;\\vec{b}\\;\\;\\vec{c}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\).",
        steps: ["Open the first place: \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] - [\\vec{b}\\;\\vec{b}\\;\\vec{c}]\\), and the second term repeats \\(\\vec{b}\\)."],
        answer: "The second term is 0, so the value is \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\)",
      },
      practiceSet: [
        { prompt: "If \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 5\\), find \\([\\vec{c}\\;\\vec{a}\\;\\vec{b}]\\) and \\([\\vec{b}\\;\\vec{a}\\;\\vec{c}]\\).", answer: "5 (a cyclic move) and \\(-5\\) (a swap)" },
        { prompt: "If \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 3\\), find \\([2\\vec{a}\\;\\;\\vec{b}\\;\\;\\vec{c}]\\).", answer: "6, since the number 2 comes out in front" },
      ],
      pyqExampleId: "f8ba077a-dd21-41f4-9e46-20d593f55f93",
      traps: [
        {
          title: "Striking terms without a reason",
          body: "In a long proof each vanishing term needs its reason on the line: a repeated vector, or \\(\\vec{c} \\times \\vec{c} = \\vec{0}\\). Crossing terms out silently leaves the examiner nothing to mark.",
        },
        {
          title: "A cyclic term counted as a swap",
          body: "\\(\\vec{b} \\cdot (\\vec{c} \\times \\vec{a})\\) is \\([\\vec{b}\\;\\vec{c}\\;\\vec{a}]\\), a cyclic move of \\([\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\), so it is plus, not minus. Getting this sign wrong turns 2 into 0.",
        },
      ],
    },
  ],
};
