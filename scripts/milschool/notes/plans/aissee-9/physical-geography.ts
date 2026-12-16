/**
 * Reshape plan: AISSEE Class 9 "Physical Geography" (18 q, 2021 and 2024-2026). Every key re-solved; one row
 * carries a notice (9b8653d2). Three pages: the earth and maps, landforms, air and natural disasters.
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  earth: "The Earth, the Globe and Maps",
  landforms: "Landforms",
  weather: "Air and Natural Disasters",
} as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "Social Science",
  chapter: "Physical Geography",
  order: [T.earth, T.landforms, T.weather],
  byPrefix: {
    [T.earth]: ["9f7971bd", "ce8e5c68", "b7411c46", "8e0ba6c9", "6a58ab25", "e6ec30e0"],
    [T.landforms]: ["405b3659", "430f7497", "6da47b3d", "99fccbdf", "b733a417", "bffb70b5"],
    [T.weather]: ["6dbb3388", "9b8653d2", "fdb2724e", "48db8a76", "94e5ea67", "3a544055"],
  },
  expected: { [T.earth]: 6, [T.landforms]: 6, [T.weather]: 6 },
  total: 18,
};

export default plan;
