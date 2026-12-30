import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_CR_MARKETPLACE_NOTE: SubtopicNote = {
  subtopicName: "The Consumer in the Marketplace",
  title: "The Consumer in the Marketplace",
  oneLineDefinition:
    "A single buyer is weaker than a seller, so rules are needed to stop cheating in the market.",
  whyItMatters:
    "5 questions from the NCERT book: ways of exploitation, the factors behind it, why rules are needed, the government's role and which shop offers really help a buyer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxcr-exploitation",
      name: "How buyers are exploited",
      intuition:
        "One shopper buys half a kilo and goes home. The maker sells millions of packs. When the scale reads wrong, who is likely to win the argument?",
      definition:
        "- **Unfair trade practices:** short weighing, charges not mentioned before, adulterated or defective goods.\n" +
        "- **Unequal market:** producers are few and powerful; consumers buy small amounts and are scattered.\n" +
        "- **False information** through media to attract buyers, as with a baby milk powder claimed to be better than mother's milk.\n" +
        "- **Hidden harm:** cigarette makers had to be taken to court before accepting that their product can cause cancer.\n" +
        "- Sellers try to push all responsibility onto the buyer once the sale is over.",
      formula: {
        label: "Roots of exploitation",
        latex: "\\text{few strong sellers} + \\text{scattered buyers} + \\text{false information}",
      },
      authoredExample: {
        prompt: "An offer says a 200 g soap carries 20 g extra at the old price. Is it a real gain, and by what per cent? (2 marks)",
        steps: [
          "The extra is certain, not a matter of luck.",
          "Gain = 20 out of 200, which is 10 per cent.",
        ],
        answer: "Yes, a sure 10 per cent more, if the price is not raised.",
      },
      selfCheckExample: {
        prompt: "Why is a scratch-and-win offer not a sure benefit to the buyer?",
        steps: ["Only a few people win, and the cost of the scheme is in the price."],
        answer: "It depends on chance, while every buyer pays for it.",
      },
      practiceSet: [
        { prompt: "Name one unfair practice at a grocer's counter.", answer: "Weighing less than what is paid for" },
        { prompt: "Who usually has more power, a large company or one buyer?", answer: "The large company" },
      ],
      pyqExampleId: "50e418e0-b017-4a8b-87fd-4065e71b8567",
      traps: [
        {
          title: "Every offer counted as a gift",
          body: "Gifts and contests are often recovered through the price. Count only a sure and measurable gain.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxcr-need-rules",
      name: "Why rules and government action are needed",
      intuition:
        "Rules in the market work like a referee: without one, the stronger side writes its own score.",
      definition:
        "- Rules are needed to protect workers in the unorganised sector, borrowers from moneylenders, the environment and **consumers**.\n" +
        "- A buyer with a complaint is told to go elsewhere, as if the seller had no duty after the sale.\n" +
        "- **Government's role:** make rules, enforce them, pass laws such as COPRA and RTI, and provide easy redressal.\n" +
        "- Weak supervision and a weak movement let poor goods reach the market.",
      formula: {
        label: "Government's three jobs",
        latex: "\\text{make rules} \\rightarrow \\text{enforce} \\rightarrow \\text{redress}",
      },
      authoredExample: {
        prompt: "A shop sells a fan that stops in a week and will not take it back. Show why a rule is needed here. (3 marks)",
        steps: [
          "The buyer alone has no power to force the shop.",
          "A rule makes the seller answer for the quality of goods.",
          "A forum can order a replacement or refund.",
        ],
        answer: "Rules move responsibility onto the seller and give the buyer a remedy.",
      },
      selfCheckExample: {
        prompt: "Name two groups, other than consumers, that the chapter says rules must protect.",
        steps: ["Think of the earlier chapters."],
        answer: "Workers in the unorganised sector and borrowers from informal lenders",
      },
      practiceSet: [
        { prompt: "What do sellers often tell a buyer who complains?", answer: "That the buyer is free to go elsewhere." },
        { prompt: "Which Act of 2005 opens government functions to citizens?", answer: "The Right to Information Act" },
      ],
      pyqExampleId: "a7e48deb-faed-48fb-9f41-c5d981454281",
      traps: [
        {
          title: "Rules blamed on the buyer alone",
          body: "Careful buying helps, but the chapter shows the need for law and enforcement too.",
        },
      ],
    },
  ],
};
