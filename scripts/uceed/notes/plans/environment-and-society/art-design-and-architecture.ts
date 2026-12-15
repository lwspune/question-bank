import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Environment and Society, Art, Design and Architecture (28 q, 2015-2026), three /notes
 * pages: artists and art movements; architecture and design history; visual principles,
 * techniques and film. Four "Artists and artworks" rows move by id: three are designers and
 * architects, one (Escher) is a figure-and-ground question. Every key read against its stem and
 * figure 2026-12-16: all agree.
 */
const plan: ReshapePlan = {
  subject: "Environment and Society",
  chapter: "Art, Design and Architecture",
  order: ["Artists and Art Movements", "Architecture and Design History", "Visual Principles, Techniques and Film"],
  bySubtopic: {
    "Artists and Art Movements": ["Artists and artworks"],
    "Architecture and Design History": ["Cities and heritage", "Architecture history"],
    "Visual Principles, Techniques and Film": [
      "Painting techniques",
      "Transforming a pattern",
      "Printmaking",
      "Film and awards",
      "Gestalt principles",
      "Motion and animation",
      "Composition",
    ],
  },
  byPrefix: {
    "Architecture and Design History": ["641b5f3a", "5a4fa823", "425c6f99"],
    "Visual Principles, Techniques and Film": ["7e48997a"],
  },
  expected: {
    "Artists and Art Movements": 11,
    "Architecture and Design History": 7,
    "Visual Principles, Techniques and Film": 10,
  },
  total: 28,
};
export default plan;
