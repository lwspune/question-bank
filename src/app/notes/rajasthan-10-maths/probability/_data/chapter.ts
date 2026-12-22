import type { ChapterNote } from "@/app/notes/_types";

export const RT_MA_PR_CHAPTER: ChapterNote = {
  chapterName: "Probability",
  title: "Probability: Rajasthan Board Class 10 Maths",
  intro:
    "Probability has 14 questions in this bank, all from Rajasthan Board Class 10 papers of 2023 to 2026. " +
    "Eleven are one-mark parts of Section A: a coin, one die or two dice, a card from a deck of 52, the probability of an impossible event, a number that cannot be a probability, and P(not E). " +
    "The other three are short written answers on drawing from a box of marbles or throwing a die with letters on its faces. " +
    "One rule does all the work: the probability of an event is the favourable outcomes over all the equally likely outcomes, and it always lies from 0 to 1. " +
    "Marks are won by writing the total number of outcomes as its own line, listing the favourable ones, and giving the fraction in lowest terms.",
  cardBlurb:
    "Coins, dice and a deck of cards, impossible and sure events, P(not E), and drawing marbles, balls or labelled faces at random.",
  subtopicOrder: [
    "rtm-pr-coins-dice-cards",
    "rtm-pr-sure-impossible",
    "rtm-pr-collection",
  ],
};
