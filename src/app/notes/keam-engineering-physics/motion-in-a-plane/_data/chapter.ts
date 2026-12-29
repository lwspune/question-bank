import type { ChapterNote } from "@/app/notes/_types";

export const KEP_MP_CHAPTER: ChapterNote = {
  chapterName: "Motion in a Plane",
  title: "Motion in a Plane: KEAM Engineering Physics",
  intro:
    "Motion in a Plane has 39 past-year questions in KEAM Physics from 2024 to 2026: 6 in the Pharmacy papers and 33 in the Engineering papers. Of the Engineering ones, 29 are EASY and 4 MODERATE. " +
    "The chapter joins four topics: vectors, velocity from a position vector, projectiles and circular motion. " +
    "The common method is to split everything into two perpendicular directions and treat each one alone. " +
    "In a projectile the horizontal part never changes, and only the vertical part feels gravity. " +
    "In circular motion the speed can be constant while the velocity changes, and KEAM tests this difference often.",
  cardBlurb:
    "Unit vectors and direction, sums and products of vectors, velocity from position, relative motion, projectiles, range, and uniform circular motion.",
  subtopicOrder: [
    "kep-mp-vectors",
    "kep-mp-velocity",
    "kep-mp-projectile",
    "kep-mp-circular",
  ],
};
