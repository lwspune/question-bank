/**
 * NDA Maths Statistics (2026-12-12): Learn's Class 11 "statistics" (averages, regression) and
 * "measures-of-dispersion" (variance, SD), on Class 9 and 10 statistics (tables, mean, median,
 * mode, graphs). Σ and the sums of powers come from sequences. Shape: src/lib/diagnose/pilot.ts.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const st = learnChapter("statistics");
const md = learnChapter("measures-of-dispersion");
const s9 = learnChapter("statistics-9");
const s10 = learnChapter("statistics-10");
const ss = learnChapter("sequences-and-series");

const FREQUENCY = st("C01", "Frequency distributions");
const GRAPHS = st("C02", "Histograms, ogives and pie charts");
const MEAN = st("C03", "The arithmetic mean");
const MEAN_SHIFT = st("C04", "Shifting, scaling and correcting the mean");
const COMBINED_MEAN = st("C05", "The combined mean");
const GROUPED_MEAN = st("C06", "The mean of grouped data");
const MEDIAN = st("C07", "The median");
const MODE = st("C08", "The mode and the empirical relation");
const GM_HM = st("C09", "Geometric and harmonic means");
const MEAN_DEVIATION = st("C10", "Mean deviation");
const CORRELATION = st("C11", "The correlation coefficient");
const REGRESSION = st("C12", "Lines of regression");
const TWO_LINES = st("C13", "Working with two regression lines");

const VARIANCE = md("C02", "Variance of raw data");
const VARIANCE_FREQ = md("C03", "Variance with frequencies");
const SD = md("C04", "Standard deviation");
const ORIGIN_SCALE = md("C05", "Change of origin and scale");
const CV = md("C06", "Coefficient of variation");

const DATA_9 = s9("C01", "Primary and secondary data");
const CLASS_MARK_9 = s9("C02", "Class limits, width and class mark");
const TABLES_9 = s9("C03", "Frequency distribution tables");
const CUMULATIVE_9 = s9("C04", "Cumulative frequency");
const MEAN_9 = s9("C05", "Mean");
const MEAN_PROBLEMS_9 = s9("C06", "Problems on the mean");
const MEDIAN_9 = s9("C07", "Median");
const MODE_9 = s9("C08", "Mode");
const DIRECT_MEAN_10 = s10("C01", "Mean: direct method");
const GROUPED_MEDIAN_10 = s10("C04", "Median of grouped data");
const GROUPED_MODE_10 = s10("C05", "Mode of grouped data");
const HISTOGRAM_10 = s10("C06", "Histogram");
const POLYGON_10 = s10("C07", "Frequency polygon");
const PIE_10 = s10("C08", "Pie diagram");

const SIGMA = ss("C14", "Summing a series with Σ");
const POWER_SUMS = ss("C13", "Sums of r, r² and r³");
const AP_SUM = ss("C17", "Sum of n terms of an A.P.");
const MEANS = ss("C10", "A.M., G.M. and H.M.");
const LINE_ANGLE = learnChapter("straight-line")("C09", "Angle between two lines");

const SKILLS: Record<string, SkillRef[]> = {
  // Foundations and central tendency
  "what-is-data": [DATA_9],
  "types-of-data": [DATA_9],
  "frequency-and-tabulation": [FREQUENCY, TABLES_9],
  "class-marks-and-class-width": [CLASS_MARK_9],
  "summation-notation": [SIGMA],
  "weighted-vs-unweighted-counting": [GROUPED_MEAN, MEAN],
  "arithmetic-mean-raw": [MEAN],
  "arithmetic-mean-grouped": [GROUPED_MEAN],
  "mean-linear-transformation": [MEAN_SHIFT],
  "mean-replacement-correction": [MEAN_SHIFT],
  "special-case-means": [MEAN, POWER_SUMS, AP_SUM],
  "combined-mean-weighted": [COMBINED_MEAN],
  median: [MEDIAN],
  mode: [MODE],
  "geometric-mean": [GM_HM],
  "harmonic-mean": [GM_HM],
  "sum-of-deviations-empirical": [MODE, MEAN],
  // Dispersion
  "mean-deviation": [MEAN_DEVIATION],
  variance: [VARIANCE, VARIANCE_FREQ],
  "standard-deviation": [SD],
  "linear-transformation": [ORIGIN_SCALE],
  "special-case-variance": [VARIANCE, POWER_SUMS],
  "coefficient-of-variation": [CV],
  "computational-identity": [VARIANCE],
  // Regression and correlation
  "correlation-coefficient-properties": [CORRELATION],
  "lines-of-regression": [REGRESSION],
  "regression-coefficients-and-r": [TWO_LINES, REGRESSION],
  "identifying-regression-line": [TWO_LINES],
  "angle-between-regression-lines": [TWO_LINES, LINE_ANGLE],
  // Graphs and tables
  "histograms-polygons-ogives": [GRAPHS, POLYGON_10],
  "pie-charts": [GRAPHS, PIE_10],
  "reading-frequency-tables": [CUMULATIVE_9, MEDIAN, GROUPED_MODE_10],
};

/** skill <- needs: each Class 11 average sits on its Class 9 or 10 version. */
const CROSS: CrossLink[] = [
  { skill: FREQUENCY, needs: TABLES_9 },
  { skill: GRAPHS, needs: HISTOGRAM_10 },
  { skill: MEAN, needs: MEAN_9 },
  { skill: MEAN_SHIFT, needs: MEAN_PROBLEMS_9 },
  { skill: GROUPED_MEAN, needs: DIRECT_MEAN_10 },
  { skill: MEDIAN, needs: MEDIAN_9 },
  { skill: MEDIAN, needs: GROUPED_MEDIAN_10 },
  { skill: MODE, needs: MODE_9 },
  { skill: MODE, needs: GROUPED_MODE_10 },
  { skill: GM_HM, needs: MEANS },
  { skill: VARIANCE, needs: MEAN },
  { skill: DIRECT_MEAN_10, needs: MEAN_9 },
];

export const STATISTICS: ChapterMap = {
  bankChapter: "Statistics",
  notes: "statistics",
  skills: SKILLS,
  cross: CROSS,
};
