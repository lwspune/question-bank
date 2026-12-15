import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Practical and Scientific Knowledge, Light, Colour and Optics (34 q), three /notes pages:
 * colour mixing and colour codes; light and shadow; mirrors, lenses and refraction. The reflection
 * in still water (af66b875) moves to the optics page by id. Every key read against its stem and
 * solution 2026-12-16: all agree with IIT Bombay's key (1 grace row keeps its notice and is never
 * featured).
 */
const plan: ReshapePlan = {
  subject: "Practical and Scientific Knowledge",
  chapter: "Light, Colour and Optics",
  order: ["Colour Mixing and Colour Codes", "Light and Shadow", "Mirrors, Lenses and Refraction"],
  bySubtopic: {
    "Colour Mixing and Colour Codes": ["Colour and light"],
    "Light and Shadow": ["Light and shadow"],
    "Mirrors, Lenses and Refraction": ["Reflection", "Refraction", "Lenses"],
  },
  byPrefix: {
    "Mirrors, Lenses and Refraction": ["af66b875"],
  },
  expected: {
    "Colour Mixing and Colour Codes": 12,
    "Light and Shadow": 16,
    "Mirrors, Lenses and Refraction": 6,
  },
  total: 34,
};
export default plan;
