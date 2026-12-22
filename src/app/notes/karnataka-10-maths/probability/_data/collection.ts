import type { SubtopicNote } from "@/app/notes/_types";

export const KT_MA_PR_COLLECTION_NOTE: SubtopicNote = {
  subtopicName: "Probability from a Collection of Objects",
  title: "Drawing from a Bag or Basket: Count Each Kind First",
  oneLineDefinition:
    "Pick one thing without looking and every item in the bag is an equally likely outcome, so the chance of a kind is how many of that kind there are divided by how many items there are in all.",
  whyItMatters:
    "1 question, 2 marks in 2024: a basket of 36 mangoes, a quarter of them rotten; find the probability that a mango drawn at random is good.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktmpr-count-each-kind",
      name: "Counting each kind, then dividing by the whole",
      intuition:
        "Every mango, ball or bulb is equally likely to come out. So the chance of a good one is just the share of good ones in the basket. If you are told what fraction is bad, the good ones are the rest.",
      definition:
        "- Find the total number of objects.\n" +
        "- If a fraction of them is given, multiply: \\(\\dfrac{1}{5}\\) of 60 is 12.\n" +
        "- The kind you want may be \"the others\": subtract from the total.\n" +
        "- \\(P = \\dfrac{\\text{objects of the wanted kind}}{\\text{all objects}}\\), in lowest terms.\n" +
        "- Check: the probabilities of all the kinds add up to 1.",
      formula: {
        label: "One object drawn at random",
        latex: "P(\\text{kind}) = \\dfrac{\\text{number of that kind}}{\\text{total number of objects}}",
      },
      authoredExample: {
        prompt: "A box has 60 bulbs, and \\(\\dfrac{1}{5}\\) of them are defective. One bulb is taken out at random. Find the probability that it is not defective.",
        steps: [
          "Defective bulbs \\(= \\dfrac{1}{5} \\times 60 = 12\\).",
          "Good bulbs \\(= 60 - 12 = 48\\).",
          "\\(P(\\text{not defective}) = \\dfrac{48}{60} = \\dfrac{4}{5}\\). Check: \\(\\dfrac{1}{5} + \\dfrac{4}{5} = 1\\).",
        ],
        answer: "\\(\\dfrac{4}{5}\\)",
      },
      selfCheckExample: {
        prompt: "A bag has 5 red, 8 white and 7 green balls. One ball is drawn at random. Find the probability that it is not white.",
        steps: [
          "Total \\(= 5 + 8 + 7 = 20\\). Not white \\(= 5 + 7 = 12\\).",
        ],
        answer: "\\(\\dfrac{12}{20} = \\dfrac{3}{5}\\)",
      },
      practiceSet: [
        { prompt: "A jar has 50 coins, and \\(\\dfrac{2}{5}\\) of them are ₹2 coins. The rest are ₹1 coins. Find the probability that a coin picked at random is a ₹1 coin.", answer: "₹2 coins: 20, so ₹1 coins: 30. \\(P = \\dfrac{30}{50} = \\dfrac{3}{5}\\)" },
        { prompt: "A tin holds 6 lemon sweets, and the rest are orange. The chance of picking a lemon sweet is \\(\\dfrac{1}{3}\\). How many orange sweets are in the tin?", answer: "Total \\(= 6 \\div \\dfrac{1}{3} = 18\\), so orange \\(= 12\\)" },
      ],
      pyqExampleId: "6ff0d822-3a02-477b-8370-3a7c32ff15cf",
      traps: [
        {
          title: "Answering for the wrong kind",
          body: "The fraction in the question is often for the BAD ones. If the question asks for a good one, subtract first, or take the given fraction away from 1.",
        },
        {
          title: "Dividing by one kind only",
          body: "The bottom of the fraction is everything in the bag, not just the other kind. Good over bad is not a probability.",
        },
        {
          title: "Leaving the fraction unsimplified",
          body: "\\(\\dfrac{48}{60}\\) should be written as \\(\\dfrac{4}{5}\\). Cancel the common factor in the last line.",
        },
      ],
    },
  ],
};
