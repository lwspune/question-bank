import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_LR_ARGUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Arguments, Assumptions and Conclusions",
  title: "Arguments, Assumptions and Conclusions",
  oneLineDefinition:
    "Decide what a passage proves, what it takes for granted, which fact would strengthen or weaken it, and what its main point is.",
  whyItMatters:
    "Thirty-nine questions in the bank, the largest page here: sixteen ask what follows, eight ask what is assumed or what to do, and fifteen strengthen, weaken or sum up an argument.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscslrar-conclude",
      name: "What follows from the statements",
      intuition:
        "A conclusion (निष्कर्ष) must be forced by the statements (विधान) alone. If you need a fact the passage does not give, the conclusion does not follow.",
      definition:
        "1. Read only what the statements say; set aside what you know.\n" +
        "2. A conclusion follows if it must be true whenever the statements are true.\n" +
        "3. **Strong words** ('all', 'only', 'always', 'never') in a conclusion usually go beyond a statement and fail.\n" +
        "- **Two facts that prove a claim:** choose the pair that settles the number or comparison with no gap. Test each pair; one alone is not enough.\n" +
        "- **Contrary statements:** two that cannot both be true but can both be false (all A are B; no A is B).",
      authoredExample: {
        prompt: "Which two facts prove that 'Rina is older than Tara'? a. Rina is older than Meena. b. Meena is older than Tara. c. Tara is younger than Sona. d. Sona is older than Rina.",
        steps: [
          "a and b give Rina > Meena > Tara, so Rina is older than Tara.",
          "c and d give Sona above both Rina and Tara, but say nothing about Rina against Tara.",
          "Only the pair a and b settles the claim.",
        ],
        answer: "a and b",
      },
      selfCheckExample: {
        prompt: "Statement: Some doctors in the city work at night. Conclusion: No doctor in the city works in the day. Does it follow?",
        steps: ["The statement says only that some work at night.", "It says nothing about day work."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Which pair are contrary: (a) All trains are late. (b) No train is late. (c) Some trains are late?", answer: "(a) and (b)", method: "Both can be false if some trains are late and some are not." },
      ],
      pyqExampleId: "e155a968-8bd0-486d-9fd9-da364acd4140",
      traps: [
        {
          title: "Bringing in outside knowledge",
          body: "A conclusion that is true in real life but not forced by the passage does not follow. MPSC builds options of exactly this kind.",
        },
        {
          title: "Overreaching words",
          body: "'Some' in the statement and 'all' in the conclusion is a mismatch. Check the size of every claim.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrar-assume",
      name: "Assumptions, courses of action and cause and effect",
      intuition:
        "An assumption is what the speaker must already believe. A course of action must follow from the facts and help. A cause comes first and makes the effect happen.",
      definition:
        "- **Assumption test:** if this were false, would the statement still make sense? If not, it is assumed (implicit).\n" +
        "- **Course of action:** it must deal with the problem stated, be practical, and not create a bigger problem.\n" +
        "- **Cause and effect:** ask which event makes the other happen. If neither does, they may share a common cause or be independent.\n" +
        "- **Assertion and reason:** first judge each sentence true or false; only if both are true ask whether the reason explains the assertion.\n" +
        "- **Arguments for and against:** a strong argument is relevant and important; a weak one is trivial, emotional or off the point.",
      authoredExample: {
        prompt: "(A) Many shops in the market stayed shut on Monday. (B) The traders' association had called a strike on Monday. Which is the cause?",
        steps: [
          "A strike call explains shops staying shut.",
          "Shops staying shut does not explain a strike being called.",
          "So B is the cause and A the effect.",
        ],
        answer: "B is the cause, A the effect",
      },
      selfCheckExample: {
        prompt: "Statement: 'Carry an umbrella; it may rain this evening.' Is it assumed that an umbrella protects from rain?",
        steps: ["The advice makes sense only if an umbrella helps in rain.", "So it is assumed."],
        answer: "Yes",
      },
      practiceSet: [
        { prompt: "Assertion: Penguins live in Antarctica. Reason: Penguins cannot fly. Choose: both true and R explains A; both true but R does not explain A; A true, R false.", answer: "Both true, R does not explain A", method: "Not flying is not why they live there." },
      ],
      pyqExampleId: "d0a79abe-c07f-40cd-81d7-43706485ada5",
      traps: [
        {
          title: "Assumed versus stated",
          body: "Something the statement says outright is not an assumption. An assumption is unsaid but needed.",
        },
        {
          title: "Both true, so R explains A",
          body: "Two true sentences need not be linked. Ask whether the reason actually explains the assertion.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscslrar-argue",
      name: "Strengthening, weakening and the main point",
      intuition:
        "Find the claim and the reason given for it. A strengthener makes the reason fit the claim better; a weakener breaks the link or offers another explanation; the main point is the claim itself.",
      definition:
        "1. **Name the claim** (the conclusion) and **the reason** (the evidence).\n" +
        "2. **Strengthen:** add a fact that rules out another explanation or confirms the link.\n" +
        "3. **Weaken:** show another cause for the result, or a flaw in the evidence.\n" +
        "- **Main point or central idea:** the one sentence the rest of the passage supports; not a detail and not a wider claim.\n" +
        "- **Parallel reasoning:** match the pattern ('if X then Y; not Y; so not X'), not the topic.\n" +
        "- **Role of a sentence:** is it the claim, evidence for it, a fact the author rejects, or background?",
      authoredExample: {
        prompt: "A town says its new speed cameras cut road accidents by 30% this year. Which fact, if true, most weakens this?",
        steps: [
          "Claim: the cameras caused the fall. Reason: accidents fell after they came.",
          "A weakener offers another cause for the same fall.",
          "For example: the town's main highway was closed for repairs for most of the year, cutting traffic by a third.",
        ],
        answer: "Traffic itself fell for another reason",
      },
      selfCheckExample: {
        prompt: "'If it rains, the match is cancelled. The match was not cancelled. So it did not rain.' Which argument has the same pattern?",
        steps: ["Pattern: if X then Y; not Y; so not X.", "Example: if the shop is open, the lights are on; the lights are off; so the shop is closed."],
        answer: "If the shop is open the lights are on; they are off; so it is closed",
      },
      practiceSet: [
        { prompt: "Claim: students who eat breakfast score higher. Which strengthens it: (a) breakfast eaters also sleep more; (b) in a trial, students given breakfast at random scored higher?", answer: "(b)", method: "A random trial rules out other differences; (a) offers another cause and weakens it." },
      ],
      pyqExampleId: "61f15247-e0dc-48d7-bbc6-f9b3757685b7",
      traps: [
        {
          title: "A true fact that is off the point",
          body: "An option can be true and still not touch the link between reason and claim. It neither strengthens nor weakens.",
        },
        {
          title: "Matching the topic, not the pattern",
          body: "In parallel reasoning, an option on the same subject with a different logical shape is wrong. Strip both to letters and compare.",
        },
      ],
    },
  ],
};
