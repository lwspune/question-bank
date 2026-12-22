import type { SubtopicNote } from "@/app/notes/_types";

export const KA_CH_CC_POSTULATES_NOTE: SubtopicNote = {
  subtopicName: "Werner’s Theory of Coordination Compounds",
  title: "Werner's Postulates: Two Kinds of Valence",
  oneLineDefinition:
    "Werner's theory (1898) says a metal in a coordination compound shows a primary valence, which ionises and is met by negative ions, and a secondary valence, which does not ionise, equals the coordination number and points the ligands in fixed directions in space.",
  whyItMatters:
    "1 question: a 2025 written answer asking for any three postulates of Werner's theory. Learn the four postulates as four numbered lines; three correct lines earn the marks, and the silver chloride count shows you can use them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kaccc-werner-postulates",
      name: "Werner's four postulates and the silver chloride count",
      intuition:
        "Werner treated cobalt chloride ammonia compounds with silver nitrate and counted how much chloride came down as AgCl. Some chloride was free in the solution and some was held tight by the cobalt. He drew a line between the two: the loosely held part is the primary valence, the tightly held part is the secondary valence. Every postulate grows out of that one line.",
      definition:
        "**The four postulates (write any three when asked):**\n" +
        "- **1.** In coordination compounds metals show two types of linkage (valence): **primary** and **secondary**.\n" +
        "- **2.** The primary valences are normally **ionisable** and are satisfied by **negative ions**.\n" +
        "- **3.** The secondary valences are **non-ionisable**. They are satisfied by **neutral molecules or negative ions**. The secondary valence equals the **coordination number** and is fixed for a metal.\n" +
        "- **4.** The ions or groups bound by the secondary linkages have **characteristic spatial arrangements** for each coordination number. Today these arrangements are called coordination polyhedra (octahedral, tetrahedral, square planar).\n" +
        "**In today's words:** the groups inside the square bracket are the coordination entity, and the ions outside it are the counter ions. Only counter ions react in water, so 1 mol of a compound with n chloride counter ions gives n mol of AgCl with excess AgNO₃.",
      formula: {
        label: "Moles of AgCl from 1 mol of a complex chloride",
        latex: "n(\\text{AgCl}) = \\text{number of Cl}^- \\text{ outside the square bracket}",
      },
      authoredExample: {
        prompt:
          "The purple compound \\(\\text{CoCl}_3\\cdot 5\\text{NH}_3\\) gives 2 mol of AgCl per mole with excess silver nitrate. Write its formula in Werner's way, state the primary and secondary valence of cobalt, and say how many ions one formula unit gives in water.",
        steps: [
          "Two chloride ions are precipitated, so two \\(\\text{Cl}^-\\) are counter ions outside the bracket.",
          "The third \\(\\text{Cl}^-\\) and the five \\(\\text{NH}_3\\) stay on the cobalt: \\([\\text{CoCl}(\\text{NH}_3)_5]\\text{Cl}_2\\).",
          "Primary valence = oxidation state: \\(x + 5(0) + 3(-1) = 0\\), so \\(x = 3\\).",
          "Secondary valence = groups bound inside the bracket = \\(5 + 1 = 6\\).",
          "Ions in water: one complex ion \\([\\text{CoCl}(\\text{NH}_3)_5]^{2+}\\) plus two \\(\\text{Cl}^-\\), that is \\(1 + 2 = 3\\).",
        ],
        answer: "\\([\\text{CoCl}(\\text{NH}_3)_5]\\text{Cl}_2\\); primary valence 3, secondary valence 6; 3 ions",
      },
      selfCheckExample: {
        prompt:
          "Platinum(IV) has a secondary valence of 6. How many moles of AgCl does 1 mol of \\(\\text{PtCl}_4\\cdot 3\\text{NH}_3\\) give with excess silver nitrate?",
        steps: [
          "Six groups sit inside the bracket: the three \\(\\text{NH}_3\\) and three of the four \\(\\text{Cl}^-\\).",
          "Formula: \\([\\text{PtCl}_3(\\text{NH}_3)_3]\\text{Cl}\\), with one chloride outside.",
        ],
        answer: "1 mol of AgCl",
      },
      practiceSet: [
        {
          prompt: "How many moles of AgCl does 1 mol of \\(\\text{CoCl}_3\\cdot 3\\text{NH}_3\\) give with excess silver nitrate?",
          answer: "None: all three chlorides sit inside the bracket, \\([\\text{CoCl}_3(\\text{NH}_3)_3]\\)",
          method: "Cobalt(III) needs six groups inside: three NH₃ and three Cl⁻.",
        },
        { prompt: "What do we call Werner's primary valence today?", answer: "The oxidation state (oxidation number) of the metal" },
        { prompt: "What is the modern name for Werner's spatial arrangement of the secondary valences?", answer: "The coordination polyhedron" },
      ],
      pyqExampleId: "5500f70e-b133-4666-929c-5c0ebe8ab1cd",
      traps: [
        {
          title: "Saying the secondary valence ionises",
          body: "It is the other way round. The primary valence is ionisable and is met only by negative ions. The secondary valence is non-ionisable and can be met by neutral molecules (NH₃, H₂O) as well as by negative ions.",
        },
        {
          title: "Writing two postulates as three",
          body: "\"Primary valence is ionisable\" and \"primary valence is met by negative ions\" are one postulate. Number three different ideas: two kinds of valence, what satisfies each, and the fixed spatial arrangement.",
        },
      ],
    },
  ],
};
