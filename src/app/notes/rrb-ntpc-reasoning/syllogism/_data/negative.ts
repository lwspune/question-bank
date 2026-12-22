import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSY_NEGATIVE_NOTE: SubtopicNote = {
  subtopicName: "Chains with a No Statement",
  title: "Chains with a No Statement",
  oneLineDefinition:
    "A No statement keeps one whole group out of another; find which group it names, and it reaches only the groups that sit wholly inside that one.",
  whyItMatters:
    "Twenty questions in the bank, 17 EASY and 3 MODERATE, each with at least one No statement among its three. All three MODERATE ones turn on the same question: does the No reach the group in the conclusion, or only a smaller group inside it?",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsyng-reach",
      name: "A No that reaches an inside group",
      intuition:
        "If a whole group is kept out of C, everything inside that group is kept out of C too. An All statement that leads into the kept-out group carries the No with it.",
      definition:
        "- **No A is B** turns round as it stands: **No B is A**.\n" +
        "- **All A are B + No B is C**: A sits inside B, and B never touches C, so **No A is C** (and No C is A).\n" +
        "- **Some A are B + No B is C**: only the A's that are B are sure to be outside C, so **Some A are not C**. No A is C does not follow.\n" +
        "- **A longer chain**: All A are B, All B are C and No C is D give No A is D and No B is D.\n" +
        "- **A No settles a Some conclusion**: once No A is C follows, the conclusion Some A are C is false, so it does not follow.",
      formula: {
        label: "A No carried through All",
        latex:
          "\\text{All A are B} + \\text{No B is C} \\Rightarrow \\text{No A is C} \\qquad \\text{Some A are B} + \\text{No B is C} \\Rightarrow \\text{Some A are not C}",
      },
      authoredExample: {
        prompt:
          "Statements: Some poems are songs. All songs are hymns. No hymn is a riddle. Conclusions: (I) Some poems are not riddles. (II) No song is a riddle.",
        steps: [
          "(II) Songs sit inside hymns, and no hymn is a riddle, so No song is a riddle. It follows.",
          "(I) The poems that are songs are hymns, so they are not riddles. That makes Some poems are not riddles. It follows.",
          "Note what does not follow: No poem is a riddle. The poems that are not songs may be riddles.",
        ],
        answer: "Both conclusions follow",
      },
      selfCheckExample: {
        prompt:
          "Statements: All bricks are tiles. No tile is a slab. Some slabs are beams. Conclusions: (I) No brick is a slab. (II) Some beams are tiles.",
        steps: [
          "(I) Bricks sit inside tiles, and tiles never touch slabs, so No brick is a slab. It follows.",
          "(II) The beams that are slabs are not tiles. The other beams may or may not be tiles, so it is not certain. It does not follow.",
        ],
        answer: "Only conclusion (I) follows",
      },
      practiceSet: [
        {
          prompt: "Turn the statement \"No fork is a knife\" round.",
          answer: "No knife is a fork",
          method: "A No statement turns round as it stands.",
        },
        {
          prompt: "Statements: All moths are bugs. No bug is a bird. Does the conclusion \"No moth is a bird\" follow?",
          answer: "Yes",
          method: "Moths sit inside bugs, and bugs never touch birds.",
        },
        {
          prompt: "Statements: Some seeds are nuts. No nut is a fruit. What must be true of seeds and fruits?",
          answer: "Some seeds are not fruits",
          method: "Only the seeds that are nuts are sure to be outside fruits.",
        },
        {
          prompt:
            "Statements: All gems are stones. All stones are rocks. No rock is a metal. Does the conclusion \"Some metals are gems\" follow?",
          answer: "No",
          method: "Gems sit inside rocks, which never touch metals, so no gem is a metal.",
        },
      ],
      pyqExampleId: "e1dea7ab-dc6b-466b-b715-415277dbf828",
      traps: [
        {
          title: "Reading Some A are B and No B is C as No A is C",
          body:
            "Only the A's that are B are sure to be outside C. The right conclusion is Some A are not C; the A's outside B may still be C.",
        },
        {
          title: "Rejecting a No conclusion written the other way round",
          body:
            "No A is B and No B is A say the same thing. If the statements give No hymn is a riddle, the conclusion No riddle is a hymn follows too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsyng-guard",
      name: "A No guards only the group it names",
      intuition:
        "A No statement keeps one group out. It says nothing about the bigger groups that group sits inside, because those bigger groups have room outside it.",
      definition:
        "- **All A are B + No A is C**: you know No A is C, and so **Some B are not C** (the A's). But **No B is C does not follow**: the part of B outside A may meet C.\n" +
        "- **Some A are B + No A is C**: the A's that are B are outside C, so Some B are not C. No B is C does not follow.\n" +
        "- **Inner or outer?** Find the group the No names. It reaches a group that sits wholly inside it (previous concept). It does not reach a group that is bigger than it, or that only partly overlaps it.\n" +
        "- **Quick check**: a No conclusion follows only if the group in the conclusion sits wholly inside a group that a No statement keeps out.",
      formula: {
        label: "A No on the inner group",
        latex:
          "\\text{All A are B} + \\text{No A is C} \\Rightarrow \\text{Some B are not C} \\qquad \\text{(not No B is C)}",
      },
      authoredExample: {
        prompt:
          "Statements: Some coats are jackets. All jackets are shirts. No coat is a scarf. Conclusions: (I) No jacket is a scarf. (II) Some shirts are not scarves.",
        steps: [
          "The No names coats. Jackets do not sit wholly inside coats (only some coats are jackets), so the No does not reach every jacket. (I) does not follow.",
          "(II) The coats that are jackets are shirts (all jackets are shirts), and being coats they are not scarves. So Some shirts are not scarves. It follows.",
        ],
        answer: "Only conclusion (II) follows",
      },
      selfCheckExample: {
        prompt:
          "Statements: All melons are gourds. No gourd is a berry. All berries are fruits. Conclusions: (I) No fruit is a melon. (II) No berry is a melon.",
        steps: [
          "(II) Melons sit inside gourds, and gourds never touch berries, so No berry is a melon. It follows.",
          "(I) Berries sit inside fruits, but fruits are bigger than berries. The fruits that are not berries may meet gourds and melons, so it does not follow.",
        ],
        answer: "Only conclusion (II) follows",
      },
      practiceSet: [
        {
          prompt: "Statements: All taps are pipes. No tap is a valve. Does the conclusion \"No pipe is a valve\" follow?",
          answer: "No",
          method: "The pipes that are not taps may be valves.",
        },
        {
          prompt: "Statements: All owls are birds. No owl is a hen. Does the conclusion \"Some birds are not hens\" follow?",
          answer: "Yes",
          method: "The owls are birds, and no owl is a hen.",
        },
        {
          prompt: "Statements: Some chairs are stools. No stool is a bench. Does the conclusion \"No chair is a bench\" follow?",
          answer: "No",
          method: "Only the chairs that are stools are sure to be outside benches.",
        },
        {
          prompt:
            "Statements: All maples are trees. No tree is a weed. No maple is a vine. Which of these follows: \"No tree is a vine\" or \"No maple is a weed\"?",
          answer: "No maple is a weed",
          method: "The No on trees reaches maples, which sit inside trees. The No on maples does not reach the bigger group, trees.",
        },
      ],
      pyqExampleId: "53db066f-0da0-4d76-acfc-7043de862f26",
      traps: [
        {
          title: "Spreading a No outwards",
          body:
            "All tents are huts with No tent is a palace does not give No hut is a palace. The huts that are not tents may be palaces.",
        },
        {
          title: "Reading Some are not as None are",
          body:
            "Some shirts are not scarves says only that a few shirts lie outside scarves. It does not say that no shirt is a scarf.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsyng-apart",
      name: "When the only link is a No",
      intuition:
        "Knowing that two groups both stay away from a third group tells you nothing about the two of them together. They may overlap, or they may be far apart.",
      definition:
        "- **No A is B + No B is C**: nothing about A and C. Two negatives never give a conclusion.\n" +
        "- **No A is B + No C is B**: A and C are both outside B. They may share a patch or be apart, so neither a Some nor a No conclusion follows between them.\n" +
        "- **A No joined to a group outside the chain**: All A are B with No A is C and All C are D says nothing about B and D, or about A and D.\n" +
        "- **The one exception to check first**: if an All statement leads into the kept-out group (All A are B, No B is C), the No is carried (first concept). Two No statements are never carried.",
      formula: {
        label: "Two negatives",
        latex: "\\text{No A is B} + \\text{No B is C} \\Rightarrow \\text{nothing about A and C}",
      },
      authoredExample: {
        prompt:
          "Statements: No pencil is a crayon. No crayon is a marker. All markers are pens. Conclusions: (I) No pencil is a marker. (II) No pen is a crayon.",
        steps: [
          "(I) Pencils and markers are linked only through crayons, by two No statements. Pencils and markers may overlap, so it does not follow.",
          "(II) Markers sit inside pens, and only markers are kept away from crayons. The pens that are not markers may be crayons, so it does not follow.",
        ],
        answer: "Neither conclusion follows",
      },
      selfCheckExample: {
        prompt:
          "Statements: No ruby is a pearl. No opal is a pearl. Some opals are jades. Conclusions: (I) Some rubies are opals. (II) Some jades are not pearls.",
        steps: [
          "(I) Rubies and opals are both outside pearls, and nothing else joins them. They may be apart, so it does not follow.",
          "(II) The opals that are jades are not pearls, so Some jades are not pearls. It follows.",
        ],
        answer: "Only conclusion (II) follows",
      },
      practiceSet: [
        {
          prompt: "Statements: No goat is a sheep. No sheep is a cow. Does the conclusion \"No goat is a cow\" follow?",
          answer: "No",
          method: "Two No statements give nothing about goats and cows.",
        },
        {
          prompt: "Statements: No hawk is a crow. No dove is a crow. Does the conclusion \"Some hawks are doves\" follow?",
          answer: "No",
          method: "Hawks and doves are both outside crows, and nothing joins them.",
        },
        {
          prompt: "How many sure conclusions about A and C do the statements \"No A is B\" and \"No B is C\" give?",
          answer: "None",
          method: "Two negatives never give a conclusion.",
        },
        {
          prompt:
            "Statements: All cubes are blocks. No block is a ball. No ball is a ring. Does the conclusion \"No cube is a ball\" follow?",
          answer: "Yes",
          method: "Cubes sit inside blocks, and the No on blocks is carried to them. The two No statements are not needed.",
        },
      ],
      pyqExampleId: "13f3bbc8-e448-4833-a151-b90686239372",
      traps: [
        {
          title: "Treating two negatives as a link",
          body:
            "No A is B and No B is C do not make A and C apart, and do not make them meet. Both conclusions about A and C fail.",
        },
        {
          title: "Joining two groups kept out of the same group",
          body:
            "No hawk is a crow and No dove is a crow leave hawks and doves free to overlap or not. Some hawks are doves does not follow, and nor does No hawk is a dove.",
        },
      ],
    },
  ],
};
