import type { ChapterNote } from "@/app/notes/_types";

export const KEP_FL_CHAPTER: ChapterNote = {
  chapterName: "Mechanical Properties of Fluids",
  title: "Mechanical Properties of Fluids: KEAM Engineering Physics",
  intro:
    "Mechanical Properties of Fluids has 29 past-year questions in KEAM Engineering Physics, from 2024 to 2026: 21 EASY and 8 MODERATE. " +
    "The largest group is about moving liquids: the equation of continuity and Bernoulli's principle. " +
    "A second group needs only a proportion, such as terminal velocity with the square of the radius, or capillary rise with the inverse of the radius. " +
    "Names and conditions are asked as well, for example when Bernoulli's equation holds and what a Venturi meter measures. " +
    "Learn each formula together with the words that describe where it may be used.",
  cardBlurb:
    "Pressure and depth, hydraulic lift, continuity, Bernoulli's principle and its uses, viscosity, terminal velocity, surface tension, bubbles and capillary rise.",
  subtopicOrder: [
    "kep-fl-pressure",
    "kep-fl-flow",
    "kep-fl-viscosity",
    "kep-fl-surface",
  ],
};
