/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Statistics" (44 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 44 stems and solutions (2026-12-22) and re-solved every key by hand; every key agrees.
 * No row opens with a Note. One row is flawed as printed with no Note: bb172783 prints the mean as
 * 8.485 where the table gives 406/48 = 8.458 (the key's matching is still the only consistent one);
 * it is tagged, never featured. 573c03cf's stem carries two garbled dash characters in its class
 * labels ("10 ? 30", "60 ? 80"); the numbers are readable, but it is not featured either.
 * The ingest filed 28 rows under one "Mean, Median and Mode of Grouped Data" bucket. Cut here by the
 * measure being found, because each measure has its own method whatever the data looks like: the
 * mean (direct, a missing frequency from a given mean, and spread about the mean: mean deviation,
 * variance, standard deviation), the median (a list, a discrete table, the grouped formula), the
 * mode (the most frequent value, the grouped formula, class boundaries and a missing frequency from
 * a given mode) and the empirical relation (one measure from the other two, and the gaps between them).
 * No PRIVATE row is known (the dump's 44 rows equal the manifest's count). If the dry run names one,
 * file it by its old subtopic: Median of Ungrouped Data to the median page; Mode of Ungrouped Data to
 * the mode page; Empirical Relation and Choosing a Measure to the empirical page; Properties of the
 * Arithmetic Mean and Frequency Tables to the mean page; the grouped bucket by the measure it asks.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  mean: "Mean and Spread About the Mean",
  median: "Median of Lists and Frequency Tables",
  mode: "Mode of Lists and Frequency Tables",
  empirical: "Empirical Relation of Mean, Median and Mode",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Statistics",
  order: [T.mean, T.median, T.mode, T.empirical],
  byPrefix: {
    [T.mean]: [
      "a66ea049", "c68fdcf5", "b5a6c1bb", "745536a7",
      "153a92b7", "1cfc9cd5", "40730419", "5c5051a4", "5caecfd4", "6e60feae", "bcbe1fdf", "cd34747a",
      "d6d9432d", "f8d7c320",
      "804252ba", "942629f4", "75dabd82", "bb172783",
    ],
    [T.median]: ["0a3acf0c", "37171af7", "d15fb672", "f01790b8", "573c03cf", "c502912f", "d28e20e5"],
    [T.mode]: [
      "6060f05d", "b0e1ee19",
      "32c7b8c6", "375fed83", "3acbe04e", "551126b0", "7c82d75c", "9ff26cbf", "dc3f20c8", "f1437438",
      "b1d63501", "55326d9e",
    ],
    [T.empirical]: ["3f39edd0", "63054edd", "e475fa27", "62cf1ee8", "c407d6ab", "bda89f59", "a5dc0335"],
  },
  expected: { [T.mean]: 18, [T.median]: 7, [T.mode]: 12, [T.empirical]: 7 },
  total: 44,
};

export default plan;
