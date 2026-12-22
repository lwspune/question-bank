import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RSY_CHAINS_NOTE: SubtopicNote = {
  subtopicName: "All and Some Statements",
  title: "All and Some Statements",
  oneLineDefinition:
    "Statements that only say All or Some about groups: you turn them round, join them through a shared group, and spot the place where a chain stops giving a sure answer.",
  whyItMatters:
    "Six questions in the bank, three from the 2024 shifts and three from the 2025 shifts, all EASY. They need only three moves, and every question on the next page uses the same three moves before it adds anything new.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrsych-convert",
      name: "Turning a statement round",
      visualizationSlug: "imat-syllogism-venn",
      intuition:
        "Picture each group as a circle. \"All A are B\" puts the whole A circle inside the B circle. \"Some A are B\" means the two circles share at least one member. A conclusion follows only if it is true in every picture that fits the statements, not just in the one you happened to draw.",
      definition:
        "- **All A are B** turns round to **Some B are A**. It never turns round to All B are A.\n" +
        "- **Some A are B** turns round to **Some B are A**.\n" +
        "- An All also gives the Some in the same order: All A are B gives Some A are B.\n" +
        "- The statements are the only facts. If a statement says all fish are birds, work with that, not with what you know.\n" +
        "- **Fast route:** before any joining, read each conclusion and ask whether it is just one statement turned round. Such a conclusion follows at once, and it often settles the option.",
      authoredExample: {
        prompt:
          "Statements: All violins are instruments. Some instruments are drums. Conclusions: I. Some instruments are violins. II. All instruments are violins. Which conclusions follow?",
        steps: [
          "I: \"All violins are instruments\" turned round gives \"Some instruments are violins\". I follows.",
          "II: turning an All round gives only a Some, so \"All instruments are violins\" is not certain. II does not follow.",
        ],
        answer: "Only I",
      },
      selfCheckExample: {
        prompt:
          "Statements: Some rivers are lakes. All lakes are ponds. Conclusions: I. Some lakes are rivers. II. Some ponds are lakes. Which conclusions follow?",
        steps: [
          "I: \"Some rivers are lakes\" turned round gives \"Some lakes are rivers\". I follows.",
          "II: \"All lakes are ponds\" turned round gives \"Some ponds are lakes\". II follows.",
        ],
        answer: "Both I and II",
      },
      practiceSet: [
        { prompt: "What does \"All mangoes are fruits\" give when it is turned round?", answer: "Some fruits are mangoes" },
        { prompt: "Statement: Some clerks are typists. Does \"Some typists are clerks\" follow?", answer: "Yes" },
        { prompt: "Statement: All squares are shapes. Does \"All shapes are squares\" follow?", answer: "No: only \"Some shapes are squares\" follows." },
        { prompt: "Statement: All coins are metals. Does \"Some coins are metals\" follow?", answer: "Yes: an All always gives the Some in the same order." },
      ],
      pyqExampleId: "d3a65c28-54a1-4003-826c-a451f5477620",
      traps: [
        {
          title: "Reversing an All as if it worked both ways",
          body:
            "Every sparrow is a bird, yet most birds are not sparrows. When \"All A are B\" is turned round, only \"Some B are A\" is safe.",
        },
        {
          title: "Letting real life decide",
          body:
            "If a statement says all chairs are rivers, a conclusion that follows from it still follows. Judge only by the statements, never by whether a sentence sounds sensible.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsych-join",
      name: "Joining two statements through a shared group",
      intuition:
        "Two statements that share a group can be joined. If one group sits wholly inside the shared group, and the shared group sits wholly inside a third, the first sits inside the third. If only part of a group sits inside the shared group, that part carries through.",
      definition:
        "- **All A are B** and **All B are C** give **All A are C**, and so Some C are A.\n" +
        "- **Some A are B** and **All B are C** give **Some A are C**, and so Some C are A.\n" +
        "- A longer chain of Alls stays All: All A are B, All B are C and All C are D give All A are D.\n" +
        "- The statements may be printed out of order. Rearrange them into one line, A then B then C, before joining.\n" +
        "- **Fast route:** write the groups on one line with the word between each pair, for example A all B all C. Then a conclusion about the two ends can be read straight off the line.",
      authoredExample: {
        prompt:
          "Statements: Some doctors are singers. All singers are dancers. Conclusions: I. Some doctors are dancers. II. Some dancers are doctors. Which conclusions follow?",
        steps: [
          "The shared group is singers. Some doctors are singers, and every singer is a dancer.",
          "I: the doctors who are singers are dancers, so some doctors are dancers. I follows.",
          "II: it is I turned round, so it follows too.",
        ],
        answer: "Both I and II",
      },
      selfCheckExample: {
        prompt:
          "Statements: All blocks are slabs. All bricks are blocks. All slabs are tiles. Conclusions: I. All bricks are tiles. II. All tiles are bricks. Which conclusions follow?",
        steps: [
          "Rearrange into one line: bricks all blocks all slabs all tiles.",
          "I: a chain of Alls stays All, so all bricks are tiles. I follows.",
          "II: turning an All round gives only a Some, so II does not follow.",
        ],
        answer: "Only I",
      },
      practiceSet: [
        { prompt: "Statements: All kites are birds. All birds are animals. Does \"All kites are animals\" follow?", answer: "Yes" },
        { prompt: "Statements: Some coins are medals. All medals are gold. Does \"Some coins are gold\" follow?", answer: "Yes", method: "The coins that are medals are gold." },
        { prompt: "Statements: Some coins are medals. All medals are gold. Does \"Some gold things are coins\" follow?", answer: "Yes: it is \"Some coins are gold\" turned round." },
        { prompt: "Statements: All P are Q. All Q are R. All R are S. What follows about P and S?", answer: "All P are S" },
      ],
      pyqExampleId: "aa50f120-40cc-42f9-a77b-4b08a2a655f7",
      traps: [
        {
          title: "Joining statements in the printed order",
          body:
            "SSC sometimes prints the second link of a chain first. Find the shared group in each pair of statements and line them up before you join, or you may miss a conclusion that does follow.",
        },
        {
          title: "Turning a joined All round into All",
          body:
            "From all bricks are blocks and all blocks are slabs, all bricks are slabs, but not all slabs are bricks. A joined All turns round to a Some like any other All.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrsych-break",
      name: "Where a chain breaks",
      intuition:
        "A join works only when one statement speaks about every member of the shared group. If both statements talk about just some of it, or both put other groups inside it, the two outer groups may touch in one picture and stay apart in another, so nothing about them is certain.",
      definition:
        "- **All A are B** and **Some B are C** give nothing certain about A and C: the Bs that are C may all lie outside A.\n" +
        "- **Some A are B** and **Some B are C** give nothing certain about A and C.\n" +
        "- **All A are B** and **All C are B** give nothing certain about A and C: two groups inside one group need not meet.\n" +
        "- The test: a sure link through B needs one of the two statements to begin \"All B\".\n" +
        "- A conclusion that is only possible, not certain, does not follow when the question asks what follows.\n" +
        "- **Fast route:** find the shared group first. If no statement begins \"All\" on it, strike every option that claims a link between the two outer groups.",
      authoredExample: {
        prompt:
          "Statements: All tigers are hunters. Some hunters are swimmers. Conclusions: I. Some tigers are swimmers. II. Some swimmers are hunters. Which conclusions follow?",
        steps: [
          "I: the shared group is hunters, and no statement begins \"All hunters\". The hunters who swim may all be other animals, so I does not follow.",
          "II: \"Some hunters are swimmers\" turned round gives \"Some swimmers are hunters\". II follows.",
        ],
        answer: "Only II",
      },
      selfCheckExample: {
        prompt:
          "Statements: All cars are vehicles. All bikes are vehicles. Conclusions: I. Some cars are bikes. II. Some vehicles are bikes. Which conclusions follow?",
        steps: [
          "I: cars and bikes are both inside vehicles, but no statement begins \"All vehicles\". They need not overlap, so I does not follow.",
          "II: \"All bikes are vehicles\" turned round gives \"Some vehicles are bikes\". II follows.",
        ],
        answer: "Only II",
      },
      practiceSet: [
        { prompt: "Statements: Some lamps are bulbs. Some bulbs are wires. Does \"Some lamps are wires\" follow?", answer: "No: two Some statements give no sure link." },
        { prompt: "Statements: All roses are plants. All lilies are plants. Does \"Some roses are lilies\" follow?", answer: "No: two groups inside one group need not meet." },
        { prompt: "Statements: All shirts are clothes. Some clothes are silk. Does \"Some silk things are clothes\" follow?", answer: "Yes: it is the second statement turned round." },
        { prompt: "For a sure link between A and C through B, how must one of the two statements begin?", answer: "With \"All B\"" },
      ],
      pyqExampleId: "7fc8ccaf-4057-4c40-ba48-ce725524de86",
      traps: [
        {
          title: "Carrying a link through a group nobody covers whole",
          body:
            "All tigers are hunters and some hunters are swimmers does not make any tiger a swimmer. A link passes through the shared group only when a statement speaks about all of it.",
        },
        {
          title: "Making two groups meet because they sit in the same group",
          body:
            "All cars are vehicles and all bikes are vehicles leaves cars and bikes free to be completely separate. Sharing a larger group is not overlap.",
        },
        {
          title: "Ticking a conclusion because it could be true",
          body:
            "\"Some tigers are swimmers\" is possible from those statements, but a plain conclusion must be certain. Only a conclusion worded as a possibility is judged by whether it could be true.",
        },
      ],
    },
  ],
};
