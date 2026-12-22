import type { SubtopicNote } from "@/app/notes/_types";

export const C2_MA_PM_REMEDIAL_NOTE: SubtopicNote = {
  subtopicName: "Remedial Teaching",
  title: "Remedial Teaching",
  oneLineDefinition:
    "Remedial teaching starts by reading the child's error to find its kind (a slip, a wrong step in a procedure, or a misconception), then rebuilds the idea with concrete material, another method and discussion, not with more drill.",
  whyItMatters:
    "7 questions: one from January 2024, two from December 2024 and four from the 2026 papers. Each shows a child's working (a percentage, an equation, ordering decimals or integers, the edges of a solid, an error in mensuration) and asks what the error shows or what the teacher should do next.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2mpmre-errors",
      name: "Reading a child's error",
      intuition:
        "An error repeated the same way every time is a pattern, and a pattern means a wrong idea, not carelessness.",
      definition:
        "- A **careless slip**: the child knows the idea but makes a one-off mistake, such as copying 47 as 74 or writing ascending order when descending was asked. The rest of the work is right, and she can correct it when asked to look again.\n" +
        "- A **procedural (algorithm-based) error**: a step of a method is done wrongly, such as subtracting where the method needs adding when solving an equation.\n" +
        "- A **conceptual error** or **misconception**: the idea itself is wrong, and the child repeats the error in the same way. Example: believing that a decimal with more digits after the point is bigger, so that 0.125 seems larger than 0.5.\n" +
        "- Read the **whole** working before deciding, and ask what the child did right. A correct method used on the wrong quantity (a percentage of the wrong number) shows the concept is there and one part is missing.\n" +
        "- A list in perfect **ascending** order when **descending** was asked shows the child can compare the numbers; the slip is only in the order word.",
      authoredExample: {
        prompt:
          "Asked to add \\(\\frac{1}{2} + \\frac{1}{3}\\), a Class 6 child writes \\(\\frac{2}{5}\\). She does the same in three other sums. What does this show, and what should the teacher do?",
        options: [
          "A careless slip; tell her to be more careful",
          "A misconception: she adds numerators and denominators; rebuild the idea with fraction strips",
          "She does not know what a fraction is",
          "Give her fifty more sums of the same kind",
        ],
        steps: [
          "The same error appears in every sum, so it is a pattern, not a slip. Drop (A).",
          "She adds the tops and the bottoms as if they were whole numbers. She does write and read fractions, so (C) goes too far.",
          "Fraction strips show that \\(\\frac{1}{2} + \\frac{1}{3}\\) must be more than \\(\\frac{1}{2}\\), while \\(\\frac{2}{5}\\) is less than \\(\\frac{1}{2}\\). With equal parts, \\(\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}\\).",
          "More sums of the same kind (D) would only practise the misconception.",
        ],
        answer: "(B) A misconception; the sum is \\(\\frac{5}{6}\\)",
      },
      selfCheckExample: {
        prompt:
          "A child solves twelve sums correctly, but in one writes 46 + 27 = 63. Asked to look again, she corrects it to 73 at once. What kind of error was it?",
        steps: [
          "The other eleven sums with carrying are right, so she knows the method.",
          "She found and fixed the error at once, and it happened only once.",
        ],
        answer: "A careless slip",
      },
      practiceSet: [
        { prompt: "A child solves \\(x + 5 = 12\\) as \\(x = 12 + 5 = 17\\). Name the kind of error.", answer: "A procedural (algorithm-based) error: the inverse operation is wrong. \\(x = 7\\)." },
        { prompt: "A child says 0.8 is smaller than 0.75 because 8 is smaller than 75. What is the misconception?", answer: "She reads the digits after the point as a whole number. 0.8 = 0.80, which is bigger than 0.75." },
        { prompt: "A child makes the same wrong step in every sum. Is it more likely a slip or a misconception?", answer: "A misconception (a systematic error)." },
        { prompt: "Asked by what percent a price fell from ₹ 200 to ₹ 150, a child writes 150 ÷ 200 × 100 = 75%. What is right and what is wrong?", answer: "She can work out a percentage, but compared the wrong quantity: the fall of ₹ 50 is 25% of ₹ 200." },
      ],
      pyqExampleId: "3b6fa871-fbe3-4fc1-b5de-7f85ae59a12c",
      traps: [
        {
          title: "Systematic is not careless",
          body: "When the child's wrong answer follows a rule of her own every time, 'a careless mistake' is the wrong option. Name the misconception.",
        },
        {
          title: "Right method, wrong quantity",
          body: "Do not pick 'does not know the concept' when most of the working is right. Say exactly what is understood and what is not.",
        },
        {
          title: "A reversed order can still be correct thinking",
          body: "Numbers in a correct ascending order, when descending was asked, show the comparison is understood. The slip is in the order asked for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2mpmre-remedy",
      name: "Choosing the remedy",
      intuition:
        "If the idea is missing, more sums only practise the mistake. Rebuild the idea first, then practise.",
      definition:
        "- **Remedial teaching** follows **diagnosis**: find the kind of error, then teach that idea again in a **different way**.\n" +
        "- For a **misconception**, use **concrete objects**, pictures and models: a pan balance for equations, unit squares and cubes for area and volume, a real solid for faces and edges. Then discuss **open-ended questions**, so the child says her idea aloud and tests it with the teacher and classmates.\n" +
        "- An **equation is a balance**: whatever is done to one side must be done to the other. A child who takes a number away from one side only has not grasped equality.\n" +
        "- Put the **real object** in the child's hands so she can check her own answer before anyone judges it.\n" +
        "- Wrong remedies: punishment, praise without checking, many more problems of the same kind, re-solving the same sum, 'recall the rules', and avoiding such problems altogether.",
      authoredExample: {
        prompt:
          "A child solves \\(2x = 10\\) by writing \\(2x - 2 = 10 - 2\\), so \\(x = 8\\). What is the best remedial strategy?",
        options: [
          "Give him twenty more equations to solve",
          "Show \\(2x\\) as two equal bags of marbles balanced against 10 marbles on a pan balance, and ask how many marbles are in one bag",
          "Tell him to recall the rules of transposition",
          "Ask him to solve the same equation on the board again",
        ],
        steps: [
          "Read the error: he took away 2, so he treats \\(2x\\) as \\(x + 2\\). The idea that \\(2x\\) means 2 times x is missing.",
          "More equations (A), recalling rules (C) and repeating the same sum (D) do not touch that idea.",
          "On the balance, two equal bags match 10 marbles, so one bag holds 10 ÷ 2 = 5. That is \\(x = 5\\), and \\(2 \\times 5 = 10\\) checks it.",
        ],
        answer: "(B) Rebuild the idea with a balance model; \\(x = 5\\)",
      },
      selfCheckExample: {
        prompt:
          "A Class 6 child says a cube has 4 faces. What should the teacher do first?",
        steps: [
          "The child's picture of a cube is incomplete; she may be counting only the faces she can see in a drawing.",
          "Give her a real cube (a die or a small box) to turn over and count: top, bottom and four sides.",
        ],
        answer: "Give her a real cube to count; she will find 6 faces",
      },
      practiceSet: [
        { prompt: "A child finds the area of a rectangle by adding its sides. Which hands-on work helps?", answer: "Covering the rectangle with unit squares and counting them." },
        { prompt: "Is giving many more problems of the same type a good remedy for a misconception?", answer: "No. It repeats the error; rebuild the concept first." },
        { prompt: "What should be done to both sides of \\(x + 4 = 9\\), and what is x?", answer: "Take away 4 from both sides; \\(x = 5\\)." },
        { prompt: "Name two actions that help a child with a conceptual error in mensuration.", answer: "Hands-on and visual work, and discussion of open-ended questions." },
      ],
      pyqExampleId: "4b9090df-c1e8-4c09-9ade-b52d85ba71bd",
      traps: [
        {
          title: "Drill repeats the error",
          body: "'Give a lot of problems' or 'solve the same equation again' practises the wrong idea. The remedy explains the concept in another way.",
        },
        {
          title: "Punishment and unchecked praise are both wrong",
          body: "Never punish a wrong answer. Do not simply praise either: let the child test her answer against the real thing.",
        },
        {
          title: "The object beats the picture",
          body: "For a solid shape, a real object in the child's hands is more concrete than a drawing on the board. Pick the option that lets her handle it.",
        },
      ],
    },
  ],
};
