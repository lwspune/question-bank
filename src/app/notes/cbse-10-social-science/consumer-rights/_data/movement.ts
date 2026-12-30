import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_CR_MOVEMENT_NOTE: SubtopicNote = {
  subtopicName: "Consumer Movement",
  title: "The Consumer Movement",
  oneLineDefinition:
    "Buyers' anger at unfair trade grew into a movement that won the Consumer Protection Act of 1986.",
  whyItMatters:
    "5 questions from the NCERT book: the birth and growth of the movement, why the Act of 1986 was passed, what consumer groups could do, why rules go unfollowed and a match on Consumers International.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxcr-movement-birth",
      name: "How the movement began and grew",
      intuition:
        "Empty ration shelves and dirty oil made people who bought alone start to speak together.",
      definition:
        "- Born of **dissatisfaction** with unfair practices; no legal system protected buyers.\n" +
        "- Earlier a buyer just stopped buying a brand or shop, and was expected to be careful.\n" +
        "- **Triggers:** food shortages, hoarding, black marketing, adulteration of food and edible oil.\n" +
        "- Organised form in the **1960s**; till the 1970s mostly articles and exhibitions; then consumer groups watched ration shops and crowded road transport.\n" +
        "- **1985:** UN Guidelines for Consumer Protection. **Consumers International** now has over 200 members from over 100 countries.",
      formula: {
        label: "Timeline",
        latex: "1960\\text{s} \\rightarrow 1985 \\rightarrow 1986",
      },
      authoredExample: {
        prompt: "What did consumer organisations mainly do before the 1970s were over, and what came next? (2 marks)",
        steps: [
          "Till the 1970s they mostly wrote articles and held exhibitions.",
          "Later, consumer groups formed to look into ration shop malpractice and overcrowded road transport.",
        ],
        answer: "From spreading awareness to watching actual malpractice.",
      },
      selfCheckExample: {
        prompt: "In which year did the United Nations adopt guidelines for consumer protection?",
        steps: ["It was one year before India's Act."],
        answer: "1985",
      },
      practiceSet: [
        { prompt: "Name two shortages or wrongs that sparked the movement.", answer: "Food shortages and black marketing (hoarding and adulteration also count)" },
        { prompt: "Which body is the global umbrella of consumer organisations?", answer: "Consumers International" },
      ],
      pyqExampleId: "4329c8c9-bf41-42d6-8531-9511b3639391",
      traps: [
        {
          title: "1960s and 1985 mixed up",
          body: "The movement took organised form in India in the 1960s. 1985 is the UN guidelines.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxcr-copra",
      name: "Why COPRA was passed and why rules still fail",
      intuition:
        "Complaints and protest pushed the government to give buyers a door to knock on.",
      definition:
        "- **Consumer Protection Act, 1986 (COPRA):** enacted after the movement pressed business and government to correct unfair conduct.\n" +
        "- It shifted the duty to ensure quality onto the **sellers** and set up a redressal machinery.\n" +
        "- **Why rules still go unfollowed:** weak supervision, a movement not strong enough, slow awareness, costly and slow redressal, few cash memos.",
      formula: {
        label: "Cause and result",
        latex: "\\text{exploitation} + \\text{pressure} \\rightarrow \\text{COPRA } (1986)",
      },
      authoredExample: {
        prompt: "A town has good food safety rules on paper but impure sweets in shops. Give two reasons this may happen. (2 marks)",
        steps: [
          "Inspection and supervision are weak.",
          "Buyers are unaware or do not complain, so sellers face no pressure.",
        ],
        answer: "Poor enforcement and weak consumer pressure.",
      },
      selfCheckExample: {
        prompt: "What did COPRA change about who must look after quality?",
        steps: ["Earlier the buyer was told to be careful."],
        answer: "It made sellers responsible for quality.",
      },
      practiceSet: [
        { prompt: "What is COPRA the short form of?", answer: "Consumer Protection Act" },
        { prompt: "Why is evidence hard to gather in many complaints?", answer: "Cash memos are often not given." },
      ],
      pyqExampleId: "2fd3e7cf-b2b2-449e-8a68-0884f52af552",
      traps: [
        {
          title: "COPRA given as the start of the movement",
          body: "The movement came first and led to the Act.",
        },
      ],
    },
  ],
};
