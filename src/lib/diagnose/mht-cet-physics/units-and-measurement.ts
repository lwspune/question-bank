/**
 * MHT-CET Physics Units and Measurement: each /notes concept -> the Learn skills a question tagged
 * with it needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const um = learnChapter("units-measurements");
const ERRORS = um("C05", "Errors in measurement");
const COMBINING_ERRORS = um("C06", "Combining errors");

export const UNITS_AND_MEASUREMENT: ChapterMap = {
  bankChapter: "Units and Measurement",
  notes: "units-and-measurement",
  skills: {
    "cetp-um-absolute-errors": [ERRORS],
    "cetp-um-error-propagation": [COMBINING_ERRORS],
  },
  cross: [],
};
