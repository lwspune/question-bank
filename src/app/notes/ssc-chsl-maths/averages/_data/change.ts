import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_AV_CHANGE_NOTE: SubtopicNote = {
  subtopicName: "Joining, Leaving and Corrections",
  title: "Joining, Leaving and Corrections",
  oneLineDefinition:
    "When a group changes, follow its total: the total before and the total after differ by exactly the member who came, went, was swapped or was wrongly entered.",
  whyItMatters:
    "Thirteen questions in the bank, eight EASY and five MODERATE, one from the 2024 shifts and twelve from the 2025 shifts. A mark entered wrongly, a teacher who joins a class, a player swapped out of a team: each is a change in the total that the average spreads over every member. Know which count to multiply by and each question is two lines.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslavch-wrong",
      name: "Correcting a wrong entry",
      intuition:
        "A wrong entry does not change how many values there are. It only puts the total off by the size of the mistake, and that mistake is shared out over every value when you divide.",
      definition:
        "- **Error in the total** \\(=\\) correct value \\(-\\) wrong value. Positive means the true total is bigger.\n" +
        "- **Correct average** \\(=\\) old average \\(+ \\frac{\\text{error}}{n}\\). The count \\(n\\) does not change.\n" +
        "- **Finding the count**: when a question gives the error and how much the average moved, \\(n = \\frac{\\text{error}}{\\text{change in average}}\\).\n" +
        "- **Two wrong entries**: add the two errors first, then divide once.\n" +
        "- **A correction plus new members**: build the total step by step (old total, add the newcomers, fix the error) and divide by the final count only at the end.",
      formula: {
        label: "A wrong entry corrected",
        latex: "\\text{correct average} = \\text{old average} + \\frac{\\text{correct} - \\text{wrong}}{n} \\qquad n = \\frac{\\text{error in the total}}{\\text{change in the average}}",
        symbols: [{ symbol: "n", meaning: "the number of values, which stays the same" }],
      },
      authoredExample: {
        prompt:
          "The average of 24 values was found to be 56. Later it was found that the value 47 had been copied as 74. Find the correct average.",
        steps: [
          "Error \\(= 47 - 74 = -27\\): the recorded total was 27 too high.",
          "Correct average \\(= 56 - \\frac{27}{24} = 56 - 1.125 = 54.875\\).",
          "Check: \\(24 \\times 56 = 1344\\), \\(1344 - 27 = 1317\\), and \\(1317 \\div 24 = 54.875\\).",
        ],
        answer: "54.875",
      },
      selfCheckExample: {
        prompt: "A score of 38 was entered as 83, and this raised the class average by 1.5. How many students are in the class?",
        steps: ["The total was raised by \\(83 - 38 = 45\\).", "\\(n = \\frac{45}{1.5} = 30\\)."],
        answer: "30 students",
      },
      practiceSet: [
        { prompt: "The average of 10 numbers is 42. One number, 36, was read as 63. Find the correct average.", answer: "39.3 (\\(42 - 2.7\\))" },
        {
          prompt: "The average weight of 8 boys is 45 kg. One weight was written as 41 kg instead of 49 kg. Find the correct average.",
          answer: "46 kg (\\(45 + \\frac{8}{8}\\))",
        },
        { prompt: "A mark of 72 was entered as 27, and this lowered the average by 0.9. How many marks are there?", answer: "50 (\\(45 \\div 0.9\\))" },
        {
          prompt: "The average of 30 numbers is 20. Two numbers, 15 and 24, were wrongly read as 51 and 42. Find the correct average.",
          answer: "18.2 (the total was 54 too high)",
        },
      ],
      pyqExampleId: "a3ed5760-530a-48e0-9b6b-07a8699a6557",
      traps: [
        {
          title: "Getting the sign of the error wrong",
          body:
            "If a value was copied too high, the true total is lower, so the correct average goes down. Work out correct minus wrong and keep its sign.",
        },
        {
          title: "Putting the whole error on the average",
          body:
            "An error of 27 in a list of 24 values moves the average by \\(\\frac{27}{24}\\), not by 27. The error is shared over all the values.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslavch-join",
      name: "A member joins or leaves",
      intuition:
        "When a teacher joins a class and the average age goes up by a year, the teacher has given every child one extra year and still sits at the new average. That is why a newcomer is so much older than the rise alone suggests.",
      definition:
        "- **By totals** (always safe): newcomer \\(=\\) new total \\(-\\) old total \\(= (n + 1) \\times A_{\\text{new}} - n \\times A_{\\text{old}}\\).\n" +
        "- **Fast route for one newcomer**: newcomer \\(= A_{\\text{new}} + n \\times \\text{rise}\\), where \\(n\\) is the old count. If the average falls, subtract \\(n \\times\\) fall instead.\n" +
        "- **One member leaves**: leaver \\(= A_{\\text{old}} + (n - 1) \\times \\text{fall}\\), because the \\(n - 1\\) who stay each lose the fall. If the average rises after the leaving, subtract.\n" +
        "- **A group joins**: the old members' surplus over the new average equals the newcomers' shortfall below it: \\(n (A_{\\text{old}} - A_{\\text{new}}) = m (A_{\\text{new}} - B)\\).\n" +
        "- **Average unchanged**: the newcomers average exactly the old average, so \\(m\\) of them total \\(m \\times\\) average, whatever the old count.",
      formula: {
        label: "A member joining or leaving, and a group joining",
        latex: "\\text{newcomer} = A_{\\text{new}} + n \\times \\text{rise} \\qquad \\text{leaver} = A_{\\text{old}} + (n - 1) \\times \\text{fall} \\qquad n (A_{\\text{old}} - A_{\\text{new}}) = m (A_{\\text{new}} - B)",
        symbols: [
          { symbol: "n", meaning: "the number of members before the change" },
          { symbol: "m", meaning: "the number of members who join" },
          { symbol: "B", meaning: "the average of the members who join" },
        ],
      },
      authoredExample: {
        prompt:
          "The average age of 18 workers is 31 years. When the supervisor joins them, the average becomes 32 years. Find the supervisor's age.",
        steps: [
          "The supervisor raises each of the 18 workers by 1 year and also sits at the new average.",
          "Supervisor \\(= 32 + 18 \\times 1 = 50\\).",
          "Check by totals: \\(19 \\times 32 - 18 \\times 31 = 608 - 558 = 50\\).",
        ],
        answer: "50 years",
      },
      selfCheckExample: {
        prompt: "The average weight of 12 players is 64 kg. One player leaves and the average of the rest becomes 63 kg. Find the weight of the player who left.",
        steps: ["The 11 who stay each lost 1 kg of average.", "Leaver \\(= 64 + 11 \\times 1 = 75\\). Check: \\(768 - 693 = 75\\)."],
        answer: "75 kg",
      },
      practiceSet: [
        {
          prompt: "The average of 9 numbers is 26. A tenth number is added and the average becomes 28. Find the tenth number.",
          answer: "46 (\\(28 + 9 \\times 2\\))",
        },
        {
          prompt: "The average age of 20 students is 14 years. When the teacher's age is included, the average rises by 1.5 years. Find the teacher's age.",
          answer: "45.5 years (\\(15.5 + 20 \\times 1.5\\))",
        },
        {
          prompt: "A class of 60 has an average mark of 50. A new group whose average is 40 joins, and the class average becomes 48. How many students joined?",
          answer: "15 (\\(60 \\times 2 = m \\times 8\\))",
        },
        {
          prompt: "The average age of 11 players is 25 years. Four new players join and the average stays 25 years. Find the total age of the four new players.",
          answer: "100 years",
        },
      ],
      pyqExampleId: "f15abb53-2f01-46f4-b8ca-3d3591c6d98f",
      traps: [
        {
          title: "Adding the rise only once",
          body:
            "A newcomer who lifts an average of 18 people by 1 year is not 1 year above the new average. He gives 1 year to each of the 18, so he is 18 years above it.",
        },
        {
          title: "Keeping the old count after someone leaves",
          body:
            "After one member leaves a group of 12, the new total belongs to 11 people. Multiply the new average by 11, not 12.",
        },
        {
          title: "Thinking an unchanged average needs the old count",
          body:
            "If newcomers leave the average unchanged, they average exactly the old average. Four of them total four times that average, however large the group was.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslavch-replace",
      name: "Members replaced, and ages that move with time",
      intuition:
        "A swap keeps the head count the same. So if the average of 10 goes up by 2, the total has gone up by 20, and all of that came from the gap between the one who came in and the one who went out.",
      definition:
        "- **One member replaced**: the count stays \\(n\\), so new member \\(=\\) old member \\(+ n \\times\\) rise (or \\(- n \\times\\) fall).\n" +
        "- **Several replaced**: the newcomers' total \\(=\\) the leavers' total \\(+ n \\times\\) rise. Divide by how many came in only if their average is asked.\n" +
        "- **Ages move with time**: every member grows 1 year each year, so a group of \\(n\\) gains \\(n \\times t\\) years of total age in \\(t\\) years.\n" +
        "- **\"Same average as t years ago\"**: the swap must have taken away the \\(n \\times t\\) years the group gained, so newcomers' total \\(=\\) leavers' total \\(- n \\times t\\).\n" +
        "- Read what is asked: members who join after the swap do not change the answer about the swap itself.",
      formula: {
        label: "A replacement inside a group of n",
        latex: "\\text{new} - \\text{old} = n \\times \\text{change in the average} \\qquad \\text{newcomers' total} = \\text{leavers' total} - n \\times t",
        symbols: [
          { symbol: "n", meaning: "the number in the group, the same before and after" },
          { symbol: "t", meaning: "years gone by, when the average is the same as t years ago" },
        ],
      },
      authoredExample: {
        prompt:
          "The average weight of 10 parcels goes up by 1.6 kg when a parcel of 22 kg is replaced by a new one. Find the weight of the new parcel.",
        steps: [
          "The count stays 10, so the total rose by \\(10 \\times 1.6 = 16\\) kg.",
          "New parcel \\(= 22 + 16 = 38\\) kg.",
        ],
        answer: "38 kg",
      },
      selfCheckExample: {
        prompt: "A committee of 6 members has the same average age today as it had 5 years ago, because one member aged 58 was replaced by a younger one. Find the age of the new member.",
        steps: [
          "In 5 years the 6 members gained \\(6 \\times 5 = 30\\) years of total age.",
          "The swap removed those 30 years: new member \\(= 58 - 30 = 28\\).",
        ],
        answer: "28 years",
      },
      practiceSet: [
        {
          prompt: "The average of 8 numbers falls by 2.5 when the number 47 is replaced by a new number. Find the new number.",
          answer: "27 (\\(47 - 8 \\times 2.5\\))",
        },
        {
          prompt: "In a group of 12, two members aged 40 and 44 are replaced by two new members, and the average age rises by 1 year. Find the average age of the two new members.",
          answer: "48 years (their total is \\(84 + 12 = 96\\))",
        },
        {
          prompt: "The average age of 5 friends today is the same as it was 3 years ago, because one friend aged 37 was replaced by a new friend. Find the new friend's age.",
          answer: "22 years (\\(37 - 5 \\times 3\\))",
        },
        {
          prompt: "The average of 15 numbers rises by 0.4 when one number, 18, is replaced by another. Find the new number.",
          answer: "24 (\\(18 + 15 \\times 0.4\\))",
        },
      ],
      pyqExampleId: "a97f844f-71ae-48ec-940f-271fd8a18789",
      traps: [
        {
          title: "Treating a swap like a join",
          body:
            "In a replacement the count stays \\(n\\). The gap between the new and the old member is \\(n\\) times the rise, not \\(n + 1\\) times as it would be for a member who simply joins.",
        },
        {
          title: "Ageing only one person",
          body:
            "In 4 years a group of 12 gains \\(12 \\times 4 = 48\\) years of total age, because every member gets older, not just the one who is replaced.",
        },
        {
          title: "Giving each newcomer the whole rise",
          body:
            "If 3 members of a group of 10 are replaced and the average rises by 2, the newcomers together are 20 years more than the leavers. Each is on average \\(\\frac{20}{3}\\) more, not 2 more.",
        },
      ],
    },
  ],
};
