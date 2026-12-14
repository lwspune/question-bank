import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Physics, Ray Optics and Optical Instruments (20 q, 2023-2026), re-cut for /notes from five
 * subtopics into three pages: mirrors with refraction and TIR, lenses, then prisms with
 * instruments. Every key re-derived 2026-12-15: all 20 agree with NTA.
 */
const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Ray Optics and Optical Instruments",
  order: [
    "Mirrors, Refraction and Total Internal Reflection",
    "Lenses: Curved Surfaces, Lens Formula and Power",
    "Prisms and Optical Instruments",
  ],
  bySubtopic: {
    "Mirrors, Refraction and Total Internal Reflection": ["Reflection by Spherical Mirrors", "Refraction and Total Internal Reflection"],
    "Lenses: Curved Surfaces, Lens Formula and Power": ["Refraction at Spherical Surfaces and by Lenses"],
    "Prisms and Optical Instruments": ["Refraction Through a Prism", "Optical Instruments"],
  },
  expected: {
    "Mirrors, Refraction and Total Internal Reflection": 6,
    "Lenses: Curved Surfaces, Lens Formula and Power": 10,
    "Prisms and Optical Instruments": 4,
  },
  total: 20,
};
export default plan;
