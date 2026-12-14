import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_QA_ALGEBRA_NOTE: SubtopicNote = {
  subtopicName: "Algebra, Indices and Surds",
  title: "Algebra, Indices and Surds",
  oneLineDefinition:
    "Let an algebraic identity do the arithmetic, simplify powers and roots with the laws of indices, and handle short equations, proportion, telescoping sums and swapped signs.",
  whyItMatters:
    "Twenty-three questions in the bank: six are built on an identity, seven on indices and surds, and ten are short equations, proportions, series and sign swaps.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgqaal-ident",
      name: "Identities that do the arithmetic",
      intuition:
        "Numbers like 3.42 and 1.22, or 469 and 174, are chosen so that an identity collapses them. Look for the shape before you multiply anything.",
      definition:
        "- **(a + b)² − (a − b)² = 4ab.**\n" +
        "- **a² − 2ab + b² = (a − b)²**, and a² + 2ab + b² = (a + b)².\n" +
        "- **a³ + 1 = (a + 1)(a² − a + 1)**, so (a³ + 1) ÷ (a² − a + 1) = a + 1.\n" +
        "- **Product from sum and squares:** ab = ((a + b)² − (a² + b²)) ÷ 2.\n" +
        "- **Consecutive whole numbers:** (n + 1)² − n² = 2n + 1.\n" +
        "- **A 'proof' that goes wrong:** look for a step that divides both sides by something equal to zero, such as (x − y) when x = y.",
      authoredExample: {
        prompt: "Find (5.67)² − 2 × 5.67 × 2.17 + (2.17)².",
        steps: [
          "This is a² − 2ab + b² with a = 5.67 and b = 2.17.",
          "It equals (a − b)² = (3.5)².",
          "= 12.25.",
        ],
        answer: "12.25",
      },
      selfCheckExample: {
        prompt: "Two numbers add up to 15 and the sum of their squares is 113. What is their product?",
        steps: ["(a + b)² = 225.", "ab = (225 − 113) ÷ 2 = 56."],
        answer: "56",
      },
      practiceSet: [
        { prompt: "Find ((250 + 40)² − (250 − 40)²) ÷ (250 × 40).", answer: "4", method: "The numerator is 4 × 250 × 40." },
        { prompt: "The squares of two consecutive whole numbers differ by 51. Find the numbers.", answer: "25 and 26", method: "2n + 1 = 51." },
      ],
      pyqExampleId: "c4ccc226-d296-4696-a2cc-cb445a4959ed",
      traps: [
        {
          title: "Expanding instead of spotting",
          body: "Squaring 3-digit decimals by hand wastes a minute and invites slips. If the expression has the shape of an identity, use it.",
        },
        {
          title: "Dividing by zero hidden in a letter",
          body: "Once x = y, the factor (x − y) is zero. A step that cancels it from both sides is the one that breaks the argument.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgqaal-index",
      name: "Indices and surds",
      intuition:
        "Write every number as a power of the same base, then only the powers need to be added, subtracted or multiplied.",
      definition:
        "- **aᵐ × aⁿ = aᵐ⁺ⁿ**, **aᵐ ÷ aⁿ = aᵐ⁻ⁿ**, **(aᵐ)ⁿ = aᵐⁿ**.\n" +
        "- **a⁻ⁿ = 1 ÷ aⁿ**, and a⁰ = 1.\n" +
        "- **Roots as powers:** the n-th root of aᵐ is a^(m/n). So 8^(2/3) = (cube root of 8)² = 4.\n" +
        "- **A sum of powers over a sum of powers:** take the smallest power out of each; often the brackets match and cancel.\n" +
        "- **Rationalising:** multiply top and bottom by the conjugate, (p√2 + q√3) for (p√2 − q√3), so the bottom has no root.\n" +
        "- (−1) to an odd power is −1, to an even power +1.",
      authoredExample: {
        prompt: "Find 27^(2/3) + 16^(−3/4).",
        steps: [
          "27^(2/3) = (cube root of 27)² = 3² = 9.",
          "16^(−3/4) = 1 ÷ (fourth root of 16)³ = 1 ÷ 2³ = 1/8.",
          "9 + 1/8 = 9⅛.",
        ],
        answer: "9⅛",
      },
      selfCheckExample: {
        prompt: "If 3ˣ = the fourth root of 243, find x.",
        steps: ["243 = 3⁵.", "Its fourth root is 3^(5/4).", "x = 5/4."],
        answer: "5/4",
      },
      practiceSet: [
        { prompt: "Find (2⁶ + 2⁷ + 2⁸) ÷ (2 + 2² + 2³).", answer: "32", method: "Take 2⁵ out of the top: the brackets match." },
        { prompt: "Write 1 ÷ (√5 − √3) without a root below.", answer: "(√5 + √3) ÷ 2", method: "Multiply by √5 + √3; the bottom becomes 5 − 3." },
      ],
      pyqExampleId: "d402e1e1-4626-418d-9c81-e4c3ec6f366c",
      traps: [
        {
          title: "A negative power as a negative number",
          body: "4⁻² is 1/16, a small positive number, not −16. The minus sign in the power means 'one over'.",
        },
        {
          title: "Adding the powers of a sum",
          body: "3⁴ + 3⁵ is not 3⁹. Powers add only when the terms are multiplied; for a sum, take out a common factor.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgqaal-misc",
      name: "Equations, proportion, telescoping sums and swapped signs",
      intuition:
        "These are short, separate tools: add two equations to remove a letter, keep a product fixed in inverse proportion, split a fraction so a long sum cancels, and test each option when signs are swapped.",
      definition:
        "- **Two equations:** add or subtract them so one letter cancels.\n" +
        "- **Inverse proportion:** x × y stays the same. Triple x and y becomes a third.\n" +
        "- **Telescoping:** 1 ÷ (n(n + 1)) = 1/n − 1/(n + 1). A run of these leaves first minus last.\n" +
        "- **Inequalities:** multiplying both sides by a negative number turns the sign round.\n" +
        "- **Swapped signs:** rewrite each option with the true signs and work it out in the right order; the one that balances is the answer.\n" +
        "- **Trigonometry from one ratio:** draw the right triangle, find the third side by Pythagoras, then read any ratio off it.",
      authoredExample: {
        prompt: "Find 1/(3 × 4) + 1/(4 × 5) + … + 1/(11 × 12).",
        steps: [
          "Each term splits: 1/(3 × 4) = 1/3 − 1/4, and so on.",
          "Everything cancels except 1/3 − 1/12.",
          "1/3 − 1/12 = 4/12 − 1/12 = 1/4.",
        ],
        answer: "1/4",
      },
      selfCheckExample: {
        prompt: "If 3x + 2y = 50 and 3x − 2y = 10, find y.",
        steps: ["Subtract the second from the first: 4y = 40.", "y = 10."],
        answer: "10",
      },
      practiceSet: [
        { prompt: "a and b are inversely proportional. When a = 4, b = 15. Find b when a = 10.", answer: "6", method: "a × b = 60." },
        { prompt: "If cos θ = 3/5 with θ below 90°, find tan θ.", answer: "4/3", method: "Sides 3, 4, 5." },
        { prompt: "If m < n and k is negative, which is true: mk < nk or mk > nk?", answer: "mk > nk", method: "Multiplying by a negative reverses the sign." },
      ],
      pyqExampleId: "efe5f488-0ff4-4e23-beb5-825fe2c6ac84",
      traps: [
        {
          title: "Inverse treated as direct",
          body: "In inverse proportion, when one goes up the other goes down. Scaling both the same way is direct proportion.",
        },
        {
          title: "Telescoping to the wrong end",
          body: "The last term left is 1/(n + 1) of the LAST fraction. Count the terms carefully: the 10th term of a sum starting at 1/(3 × 4) is 1/(12 × 13).",
        },
      ],
    },
  ],
};
