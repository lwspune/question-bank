import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Practical and Scientific Knowledge, Photography and Cameras (16 q), two /notes pages:
 * exposure, aperture and filters; cameras, lenses and composition. Every key read against its
 * stem and solution 2026-12-16: all agree with IIT Bombay's key (2 grace rows keep their notices
 * and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Practical and Scientific Knowledge",
  chapter: "Photography and Cameras",
  order: ["Exposure, Aperture and Filters", "Cameras, Lenses and Composition"],
  bySubtopic: {
    "Exposure, Aperture and Filters": ["Aperture and depth of field", "Exposure and shutter speed", "Colour and light"],
    "Cameras, Lenses and Composition": ["Cameras and equipment", "Camera placement", "Composition"],
  },
  expected: {
    "Exposure, Aperture and Filters": 6,
    "Cameras, Lenses and Composition": 10,
  },
  total: 16,
};
export default plan;
