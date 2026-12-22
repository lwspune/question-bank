import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RVD_COUNTING_NOTE: SubtopicNote = {
  subtopicName: "Counting from a Venn Diagram",
  title: "Counting from a Venn Diagram",
  oneLineDefinition:
    "Three overlapping circles carry a number in every region, and the question asks how many people fit a description such as two groups but not the third, all three groups, or everyone in two groups.",
  whyItMatters:
    "Five questions in the bank, all EASY, each from a different shift. Three ask for two groups but not the third, one asks for people in all three groups and one asks for everyone in two groups. No sum is longer than two numbers, so a wrong answer always comes from reading the wrong region.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurvdco-seven",
      name: "The seven regions of three circles",
      visualizationSlug: "sets-venn-three",
      intuition:
        "Three circles that all cross each other cut the page into seven closed pieces. Each piece is a different kind of person: in one group only, in two groups only, or in all three. Before you touch a number, say out loud which pieces the question is talking about.",
      definition:
        "- **Three \"only\" regions:** the part of each circle that no other circle touches.\n" +
        "- **Three \"two only\" regions:** where two circles cross, outside the third circle.\n" +
        "- **One middle region:** the small piece inside all three circles at once.\n" +
        "- **Exactly one group:** add the three \"only\" regions. **Exactly two groups:** add the three \"two only\" regions.\n" +
        "- **At least two groups:** the three \"two only\" regions plus the middle.\n" +
        "- \"A who are B as well as C\" and \"A who are also B and C\" both mean the middle region alone.\n" +
        "- Take the diagram's numbers as true, even when the groups sound odd (dolls that are animals). The question tests reading, not real life.",
      authoredExample: {
        prompt:
          "A school diagram has three circles: Singers, Dancers and Actors. Singers only holds 18, Dancers only 22, Actors only 13, Singers and Dancers only 7, Dancers and Actors only 9, Singers and Actors only 4, and the middle region 6. How many students belong to exactly two of the three groups?",
        steps: [
          "Exactly two groups means the three regions where two circles cross outside the third: 7, 9 and 4.",
          "The middle region (6) is inside three circles, so it stays out.",
          "Add: 7 + 9 + 4 = 20.",
        ],
        answer: "20",
      },
      selfCheckExample: {
        prompt:
          "In a diagram of three circles for Readers, Writers and Painters, the \"only\" regions hold 11, 14 and 9, the \"two only\" regions hold 5, 8 and 3, and the middle region holds 12. How many people belong to at least two of the groups?",
        steps: [
          "At least two groups means the \"two only\" regions and the middle region.",
          "Add: 5 + 8 + 3 + 12 = 28.",
        ],
        answer: "28",
      },
      practiceSet: [
        { prompt: "In a diagram of three overlapping circles, how many regions lie inside exactly two of the circles?", answer: "3" },
        { prompt: "In a three-circle diagram, the regions inside exactly one circle hold 19, 26 and 8. How many people belong to exactly one group?", answer: "53" },
        { prompt: "In a three-circle diagram, the regions inside exactly two circles hold 10, 6 and 13, and the middle region holds 9. How many people belong to at least two groups?", answer: "38" },
        { prompt: "Doctors, Singers and Runners are three overlapping circles. Which region holds the doctors who are singers as well as runners?", answer: "The middle region, inside all three circles" },
      ],
      pyqExampleId: "798fb217-1bd2-4eda-ab13-73bf43adba16",
      traps: [
        {
          title: "Reading \"as well as\" as a two-circle region",
          body:
            "Consultants who are Bankers as well as Advocates belong to all three groups. Their number is the middle region, not the region where only Bankers and Consultants cross.",
        },
        {
          title: "Putting the middle region into \"exactly two\"",
          body:
            "A person in the middle region is in three groups, not two. Leave the middle out of \"exactly two\" and add it only for \"at least two\" or \"more than one\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurvdco-both",
      name: "Everyone who is in two named groups",
      intuition:
        "\"Employees who speak German\" says nothing about the third circle, so it takes in every employee who speaks German, whether or not they are also in the third group. That is two pieces: the crossing of the two circles outside the third, and the middle region.",
      definition:
        "- **A who are also B:** the \"A and B only\" region plus the middle region.\n" +
        "- **All of A:** the \"A only\" region, both \"two only\" regions that touch A, and the middle region (four numbers).\n" +
        "- **A but not B:** the regions inside A that lie outside B: \"A only\" and the \"A and C only\" region.\n" +
        "- The third circle's name is missing from the question, so it neither adds nor removes anything.\n" +
        "- **Fast route:** a question that needs two regions has an answer that is a sum, so it is usually a number printed nowhere in the diagram. Use this to check your sum, never to skip it: a sum can match another printed number by chance.",
      formula: {
        label: "People in both A and B, in a three-circle diagram",
        latex: "n(A \\cap B) = (A \\text{ and } B \\text{ only}) + (A \\cap B \\cap C)",
      },
      authoredExample: {
        prompt:
          "A hospital diagram has three circles: Nurses, Cooks and Drivers. Nurses only holds 33, Cooks only 18, Drivers only 30, Nurses and Cooks only 12, Cooks and Drivers only 8, Nurses and Drivers only 21, and the middle region 6. How many nurses are also drivers?",
        steps: [
          "The question names Nurses and Drivers and says nothing about Cooks, so every piece inside both of those circles counts.",
          "Inside both: Nurses and Drivers only (21) and the middle region (6).",
          "Add: 21 + 6 = 27. The tempting wrong answer 21 forgets the nurses who also cook.",
        ],
        answer: "27",
      },
      selfCheckExample: {
        prompt:
          "In a diagram of three circles for Players, Coaches and Umpires, Players only holds 40, Coaches only 23, Players and Coaches only 19, Coaches and Umpires only 6, and the middle region 8. How many coaches are also umpires?",
        steps: [
          "Inside both Coaches and Umpires: Coaches and Umpires only (6) and the middle region (8).",
          "Add: 6 + 8 = 14.",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "In a three-circle diagram, the Sellers and Buyers only region holds 16 and the middle region holds 7. How many sellers are also buyers?", answer: "23" },
        { prompt: "In a three-circle diagram, circle A holds 20 in A only, 9 in A and B only, 4 in A and C only and 11 in the middle region. How many people are in A?", answer: "44" },
        { prompt: "In a three-circle diagram, circle B holds 15 in B only, 6 in A and B only, 10 in B and C only and 3 in the middle region. How many people are in B but not in A?", answer: "25" },
        { prompt: "Which two regions make up \"A who are also B\" in a three-circle diagram?", answer: "The A and B only region and the middle region" },
      ],
      pyqExampleId: "dbe2c1f7-2537-451a-959b-5cc8a749fb13",
      traps: [
        {
          title: "Stopping at the two-circle region",
          body:
            "People in A who are also in B include those who are in the third group too. Add the \"A and B only\" region and the middle region, not the first one alone.",
        },
        {
          title: "Adding the whole first circle",
          body:
            "\"Employees who speak German\" is not every employee. Keep only the pieces of the Employees circle that also lie inside the German Speakers circle.",
        },
        {
          title: "Taking in a region outside the first group",
          body:
            "The region where the second and third circles cross outside the first is not inside the first circle at all, so it never counts towards \"A who are also B\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurvdco-butnot",
      name: "Two groups but not the third",
      intuition:
        "\"Teachers who are also Dentists but not Surgeons\" keeps the crossing of two circles and throws out everything inside the third. The middle region is inside the third circle, so it goes too, and what is left is a single region whose number is printed in the diagram.",
      definition:
        "1. Find the two circles the question keeps and the one circle that comes after \"not\".\n" +
        "2. Look at the piece where the two kept circles cross.\n" +
        "3. Strike the part of it that lies inside the \"not\" circle. That part is the middle region.\n" +
        "4. Read the one number that is left: the \"two only\" region of the kept pair.\n\n" +
        "- The order of the names does not matter: Engineers who are Athletes is the same region as Athletes who are Engineers.\n" +
        "- **Fast route:** the answer is one printed number, so the right option is a number you can see in the diagram. The usual wrong options are the middle region, the same region plus the middle, and a neighbouring region.",
      formula: {
        label: "Two groups but not the third",
        latex: "n(A \\cap B \\text{ but not } C) = n(A \\cap B) - n(A \\cap B \\cap C)",
      },
      authoredExample: {
        prompt:
          "A sports diagram has three circles: Cyclists, Swimmers and Runners. Cyclists only holds 15, Swimmers only 21, Runners only 12, Cyclists and Swimmers only 8, Swimmers and Runners only 14, Cyclists and Runners only 6, and the middle region 10. How many cyclists are also runners but not swimmers?",
        steps: [
          "Kept circles: Cyclists and Runners. The \"not\" circle: Swimmers.",
          "Where Cyclists and Runners cross there are two pieces: Cyclists and Runners only (6) and the middle region (10).",
          "The middle region lies inside Swimmers, so strike it. One piece is left: 6.",
          "The traps are 16 (adding the middle) and 8 (the Cyclists and Swimmers region).",
        ],
        answer: "6",
      },
      selfCheckExample: {
        prompt:
          "In a diagram of three circles for Clerks, Typists and Drivers, Clerks only holds 25, Clerks and Typists only 13, Typists and Drivers only 7, Clerks and Drivers only 19, and the middle region 4. How many typists are also drivers but not clerks?",
        steps: [
          "Kept circles: Typists and Drivers. The \"not\" circle: Clerks.",
          "The crossing of Typists and Drivers outside Clerks holds 7. The middle region (4) lies inside Clerks, so it is struck.",
        ],
        answer: "7",
      },
      practiceSet: [
        { prompt: "In a three-circle diagram of Painters, Poets and Potters, the region inside Painters and Poets but outside Potters holds 12, and the middle region holds 5. How many painters are poets but not potters?", answer: "12" },
        { prompt: "In a three-circle diagram, 14 people are in both A and C, and 6 of them are also in B. How many are in A and C but not in B?", answer: "8" },
        { prompt: "In a three-circle diagram, which region answers \"B who are also C but not A\"?", answer: "The region where B and C cross, outside A" },
        { prompt: "In a three-circle diagram, Readers and Gamers only holds 17, Gamers and Coders only holds 9, and the middle region holds 11. How many readers are gamers but not coders?", answer: "17" },
      ],
      pyqExampleId: "af5eb696-9f02-441e-ba4f-22e5390a17c7",
      traps: [
        {
          title: "Adding the middle region to a \"but not\" question",
          body:
            "The middle region sits inside the circle the question shuts out. For two groups but not the third, read the single \"two only\" region and leave the middle alone.",
        },
        {
          title: "Shutting out the wrong circle",
          body:
            "Only the group named after \"not\" is removed. The other two names are the circles whose crossing you keep, in whichever order the question writes them.",
        },
      ],
    },
  ],
};
