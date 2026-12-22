import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_RSY_ALLSOME_NOTE: SubtopicNote = {
  subtopicName: "All and Some Chains",
  title: "All and Some Chains",
  oneLineDefinition:
    "Draw each group as a circle, join the statements through the group they share, and accept a conclusion only if it holds in every picture that fits.",
  whyItMatters:
    "Twenty-eight questions in the bank, 27 EASY and 1 MODERATE, each with three statements that use only All and Some. A few joining rules settle all of them well inside the 54 seconds a question gets, and a wrong guess costs a third of a mark.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrbrsyas-turn",
      name: "Turning a statement round and chaining All",
      intuition:
        "Think of each group as a circle. An All statement puts one circle wholly inside another, so a chain of All statements is a set of circles nested like bowls. The question only asks what must be true, whatever the size of the bowls.",
      definition:
        "- **All A are B**: circle A sits inside circle B. Turned round it gives only **Some B are A**, never All B are A.\n" +
        "- **Some A are B**: the two circles share a patch. It turns round as it stands: **Some B are A**.\n" +
        "- **No A is B**: the circles do not touch. It also turns round as it stands: **No B is A**.\n" +
        "- **All + All = All**: All A are B and All B are C give All A are C, and so also Some C are A.\n" +
        "- **Must, not may**: a conclusion follows only if it is true in every picture that obeys the statements. Take the statements as true even when they sound silly.\n" +
        "- **Speed**: read the two conclusions first, find their two groups in the statements, and test only the path between those two groups.",
      formula: {
        label: "Turning round and chaining All",
        latex:
          "\\text{All A are B} \\Rightarrow \\text{Some B are A} \\qquad \\text{All A are B} + \\text{All B are C} \\Rightarrow \\text{All A are C}",
      },
      authoredExample: {
        prompt:
          "Statements: All pens are clips. All clips are pins. All pins are tags. Conclusions: (I) All pens are tags. (II) All tags are clips.",
        steps: [
          "Nest the circles: pens inside clips, clips inside pins, pins inside tags.",
          "(I) Pens sit inside tags through the chain of All statements, so All pens are tags. It follows.",
          "(II) Clips sit inside tags, not the other way round. Turned round, All clips are tags gives only Some tags are clips. It does not follow.",
        ],
        answer: "Only conclusion (I) follows",
      },
      selfCheckExample: {
        prompt:
          "Statements: All roses are lilies. All lilies are tulips. All tulips are daisies. Conclusions: (I) Some daisies are lilies. (II) Some tulips are roses.",
        steps: [
          "Lilies sit inside tulips and tulips inside daisies, so All lilies are daisies. Turned round: Some daisies are lilies. (I) follows.",
          "Roses sit inside lilies and lilies inside tulips, so All roses are tulips. Turned round: Some tulips are roses. (II) follows.",
        ],
        answer: "Both conclusions follow",
      },
      practiceSet: [
        {
          prompt: "What must be true when the statement \"All kettles are pots\" is turned round?",
          answer: "Some pots are kettles",
          method: "An All statement turns round only as a Some statement.",
        },
        {
          prompt: "Turn the statement \"No lamp is a torch\" round.",
          answer: "No torch is a lamp",
          method: "A No statement turns round as it stands.",
        },
        {
          prompt: "Statements: All bees are wasps. All wasps are flies. Does the conclusion \"All bees are flies\" follow?",
          answer: "Yes",
          method: "All + All = All: bees sit inside wasps, which sit inside flies.",
        },
        {
          prompt: "Statements: All ducks are geese. All geese are swans. Does the conclusion \"All swans are ducks\" follow?",
          answer: "No",
          method: "Ducks sit inside swans, so only Some swans are ducks is sure.",
        },
      ],
      pyqExampleId: "5ae886ee-6c49-4f9d-844d-0c5010bf2118",
      traps: [
        {
          title: "Reading an All statement backwards",
          body:
            "All A are B does not give All B are A. Every mango is a fruit, but not every fruit is a mango. Turned round, an All gives only a Some.",
        },
        {
          title: "Judging by what is true in real life",
          body:
            "A statement such as All fish are birds must be taken as true. Decide only from the statements, never from what you know about the world.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsyas-join",
      name: "Joining a Some statement to an All statement",
      intuition:
        "A Some statement names a small shared patch. If an All statement swallows that patch whole, the patch is carried into the bigger group, and a new Some conclusion appears.",
      definition:
        "- **Some A are B + All B are C**: the A's that are B lie inside C, so **Some A are C** (and Some C are A).\n" +
        "- **All A are B + Some A are C**: the A's that are C are also B, so **Some B are C**.\n" +
        "- **All A are B + All A are C**: every A sits in both B and C, so **Some B are C**.\n" +
        "- **The test**: the shared patch is carried only when the All statement starts from the group that holds the patch. Some A are B with All B are C works; Some A are B with All C are B says nothing about A and C.\n" +
        "- A Some joined to an All gives a **Some** conclusion, never an All one.",
      formula: {
        label: "Joining Some to All",
        latex:
          "\\text{Some A are B} + \\text{All B are C} \\Rightarrow \\text{Some A are C} \\qquad \\text{All A are B} + \\text{All A are C} \\Rightarrow \\text{Some B are C}",
      },
      authoredExample: {
        prompt:
          "Statements: Some poets are singers. All singers are dancers. All dancers are actors. Conclusions: (I) Some poets are actors. (II) Some actors are singers.",
        steps: [
          "(I) The poets who are singers are dancers (all singers are dancers), and so actors (all dancers are actors). So Some poets are actors. It follows.",
          "(II) All singers are dancers and all dancers are actors, so All singers are actors. Turned round: Some actors are singers. It follows.",
        ],
        answer: "Both conclusions follow",
      },
      selfCheckExample: {
        prompt:
          "Statements: All maps are charts. All maps are plans. Some plans are sketches. Conclusions: (I) Some charts are plans. (II) Some maps are sketches.",
        steps: [
          "(I) Every map is both a chart and a plan, so the maps make a shared patch: Some charts are plans. It follows.",
          "(II) The sketches touch only some plans, and that patch can lie in the part of plans outside maps. It does not follow.",
        ],
        answer: "Only conclusion (I) follows",
      },
      practiceSet: [
        {
          prompt: "Statements: Some boats are rafts. All rafts are ships. Does the conclusion \"Some boats are ships\" follow?",
          answer: "Yes",
          method: "The boats that are rafts lie inside ships.",
        },
        {
          prompt: "Statements: All cups are mugs. All cups are jars. Does the conclusion \"Some mugs are jars\" follow?",
          answer: "Yes",
          method: "Every cup is both a mug and a jar, so mugs and jars share the cups.",
        },
        {
          prompt: "Statements: All coins are notes. Some coins are cards. Does the conclusion \"Some notes are cards\" follow?",
          answer: "Yes",
          method: "The coins that are cards are also notes.",
        },
        {
          prompt: "Statements: Some vans are buses. All buses are lorries. Does the conclusion \"All vans are lorries\" follow?",
          answer: "No",
          method: "Only the vans that are buses are sure to be lorries, so only Some vans are lorries follows.",
        },
      ],
      pyqExampleId: "03aa6240-863d-43ae-b901-1ed286dfcad7",
      traps: [
        {
          title: "Growing a Some into an All",
          body:
            "Some A are B with All B are C gives Some A are C, not All A are C. The A's outside B are not covered by any statement.",
        },
        {
          title: "Carrying a patch through the wrong end of an All",
          body:
            "Some A are B with All C are B does not link A and C. The patch is carried only when the All statement starts from the group that holds the patch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrbrsyas-gap",
      name: "When nothing links two groups",
      intuition:
        "Two groups that each touch a third group may never touch each other. If you can draw them apart without breaking a statement, the conclusion that joins them fails.",
      definition:
        "- **All A are B + Some B are C**: nothing about A and C. The C's may sit in the part of B outside A.\n" +
        "- **Some A are B + Some B are C**: nothing about A and C, ever. Two Some links never join.\n" +
        "- **All A are C + All B are C**: two circles inside one big circle need not meet. Nothing about A and B.\n" +
        "- **No All from Some**: when the path between two groups has a Some statement on it, no All conclusion can follow between them.\n" +
        "- **The break-it test**: to reject a conclusion, sketch one picture that obeys every statement and breaks the conclusion. One such picture is enough. Neither follows is the key in 22 of the chapter's 48 questions, the most common answer, so this test saves the most time.",
      formula: {
        label: "Pairs that give nothing",
        latex:
          "\\text{All A are B} + \\text{Some B are C} \\Rightarrow \\text{nothing} \\qquad \\text{Some} + \\text{Some} \\Rightarrow \\text{nothing}",
      },
      authoredExample: {
        prompt:
          "Statements: Some hills are peaks. Some peaks are slopes. All slopes are valleys. Conclusions: (I) Some hills are slopes. (II) All peaks are valleys.",
        steps: [
          "(I) Hills and slopes are joined only through peaks, by two Some statements. Draw the slopes in the part of peaks away from hills: every statement still holds. It does not follow.",
          "(II) Only some peaks are slopes, so only those peaks are sure to be valleys. The other peaks can sit outside valleys. It does not follow.",
        ],
        answer: "Neither conclusion follows",
      },
      selfCheckExample: {
        prompt:
          "Statements: All violins are harps. All flutes are harps. Some flutes are drums. Conclusions: (I) Some violins are flutes. (II) Some harps are drums.",
        steps: [
          "(I) Violins and flutes are two circles inside harps. They can be drawn apart, so it does not follow.",
          "(II) The flutes that are drums are harps (all flutes are harps), so Some harps are drums. It follows.",
        ],
        answer: "Only conclusion (II) follows",
      },
      practiceSet: [
        {
          prompt: "Statements: All rings are bands. Some bands are chains. Does the conclusion \"Some rings are chains\" follow?",
          answer: "No",
          method: "The chains may touch only the bands that are not rings.",
        },
        {
          prompt: "Statements: Some trees are bushes. Some bushes are vines. Does the conclusion \"Some trees are vines\" follow?",
          answer: "No",
          method: "Two Some statements never join.",
        },
        {
          prompt: "Statements: All pumas are cats. All lynxes are cats. Does the conclusion \"Some pumas are lynxes\" follow?",
          answer: "No",
          method: "Two circles inside cats can be drawn apart.",
        },
        {
          prompt:
            "Statements: Some rocks are pebbles. Some pebbles are stones. Some stones are gems. Does the conclusion \"All gems are rocks\" follow?",
          answer: "No",
          method: "Every statement is a Some statement, so no All conclusion can follow.",
        },
      ],
      pyqExampleId: "0e451ed1-59fc-4811-97fe-e8a4efff0945",
      traps: [
        {
          title: "Chaining All A are B with Some B are C",
          body:
            "It looks like a chain, but the C's can sit in the part of B outside A. All A are B with Some B are C tells you nothing about A and C.",
        },
        {
          title: "Two circles inside one big circle",
          body:
            "All A are C and All B are C do not make A and B meet. Both may sit inside C without touching each other.",
        },
        {
          title: "Marking what is possible as what follows",
          body:
            "Some A are C may be true in one picture. It follows only if it is true in every picture, so a conclusion you can break with one sketch does not follow.",
        },
      ],
    },
  ],
};
