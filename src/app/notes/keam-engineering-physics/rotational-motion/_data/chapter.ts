import type { ChapterNote } from "@/app/notes/_types";

export const KEP_RM_CHAPTER: ChapterNote = {
  chapterName: "System of Particles and Rotational Motion",
  title: "System of Particles and Rotational Motion: KEAM Engineering Physics",
  intro:
    "System of Particles and Rotational Motion has 51 past-year questions in KEAM Physics from 2024 to 2026: 14 in the Pharmacy papers and 37 in the Engineering papers. Of the Engineering ones, 30 are EASY and 7 MODERATE. " +
    "Moment of inertia is asked most, usually as a comparison of a disc, a ring, a sphere or a cylinder. " +
    "Every formula of straight-line motion has a partner in rotation: moment of inertia for mass, torque for force, angular speed for speed. " +
    "Learn this table once and half of the chapter becomes known work. " +
    "The conservation of angular momentum is asked in words, with divers, acrobats and spinning bodies.",
  cardBlurb:
    "Centre of mass, moment of inertia, radius of gyration, torque, rotational energy and power, rolling, and conservation of angular momentum.",
  subtopicOrder: [
    "kep-rm-centre",
    "kep-rm-inertia",
    "kep-rm-torque",
    "kep-rm-momentum",
  ],
};
