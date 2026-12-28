import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Mathematics, Ch. 13 Statistics. Checked against the NCERT
 * text (the book's own wording, trimmed). Class 11 has no board papers, so no
 * most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Mathematics",
  subjectRoute: "mathematics",
  chapterName: "Statistics",
  chapterSlug: "statistics",
  source: "NCERT Mathematics (CBSE Class 11), Chapter 13",
  keyPoints: [
    {
      term: "Why dispersion",
      text: "Mean and median alone do not tell how the data are scattered. Two batsmen can have similar means while one is far more variable: we need a **measure of dispersion** about a central value.",
    },
    {
      term: "Measures of dispersion",
      text: "Range, quartile deviation, mean deviation, variance and standard deviation are measures of dispersion.",
    },
    {
      term: "Range",
      text: "Range = maximum value − minimum value. It gives a rough idea of variability but does not tell about the dispersion from a measure of central tendency.",
    },
    {
      term: "Why absolute values",
      text: "The sum of deviations from the mean is always zero, so their mean is useless as a measure. Taking **absolute values** of the deviations gives the mean deviation.",
    },
    {
      term: "Mean deviation, ungrouped",
      text: "Find the central value a (mean or median), the deviations \\(x_i - a\\), their absolute values, and the mean of those absolute values: \\(\\text{M.D.}(a) = \\frac{1}{n}\\sum |x_i - a|\\).",
    },
    {
      term: "Mean deviation, grouped",
      text: "Discrete: \\(\\frac{1}{N}\\sum f_i|x_i - a|\\) with \\(N = \\sum f_i\\). Continuous: take \\(x_i\\) as the **mid-point** of each class and proceed the same way.",
    },
    {
      term: "Median of a continuous distribution",
      text: "The median class is the class whose cumulative frequency is just greater than or equal to N/2. Median \\(= l + \\frac{N/2 - C}{f} \\times h\\), where l, f, h are its lower limit, frequency and width and C is the cumulative frequency of the class before it.",
    },
    {
      term: "Limitations of mean deviation",
      text: "When variability is very high the median is not representative. The sum of absolute deviations from the mean exceeds that from the median, so M.D. about the mean is not very scientific. Absolute values cannot be subjected to further algebraic treatment.",
    },
    {
      term: "Variance",
      text: "Another way past the signs is to **square** the deviations. The variance \\(\\sigma^2\\) is the mean of the squares of deviations from the mean.",
    },
    {
      term: "Standard deviation",
      text: "Variance is in squared units, so the proper measure is its **positive square root**, the standard deviation σ, in the same units as the data.",
    },
    {
      term: "Shortcut method",
      text: "With an assumed mean A and class width h, put \\(y_i = \\frac{x_i - A}{h}\\). Then \\(\\sigma = \\frac{h}{N}\\sqrt{N\\sum f_iy_i^2 - (\\sum f_iy_i)^2}\\), which keeps the arithmetic small.",
    },
  ],
  formulas: [
    { label: "Range", latex: "\\text{Range} = \\text{Maximum value} - \\text{Minimum value}" },
    {
      label: "Mean deviation, ungrouped",
      latex: "\\text{M.D.}(\\bar x) = \\frac{\\sum |x_i - \\bar x|}{n}, \\quad \\text{M.D.}(M) = \\frac{\\sum |x_i - M|}{n}",
    },
    {
      label: "Mean deviation, grouped",
      latex: "\\text{M.D.}(\\bar x) = \\frac{1}{N}\\sum f_i|x_i - \\bar x|, \\quad N = \\sum f_i",
    },
    { label: "Median, continuous", latex: "M = l + \\frac{\\frac{N}{2} - C}{f} \\times h" },
    {
      label: "Variance and SD, ungrouped",
      latex: "\\sigma^2 = \\frac{1}{n}\\sum (x_i - \\bar x)^2, \\quad \\sigma = \\sqrt{\\frac{1}{n}\\sum (x_i - \\bar x)^2}",
    },
    { label: "Variance, frequency distribution", latex: "\\sigma^2 = \\frac{1}{N}\\sum f_i(x_i - \\bar x)^2" },
    {
      label: "SD, alternative form",
      latex: "\\sigma = \\frac{1}{N}\\sqrt{N\\sum f_ix_i^2 - \\left(\\sum f_ix_i\\right)^2}",
    },
    {
      label: "SD, shortcut",
      latex: "\\sigma = \\frac{h}{N}\\sqrt{N\\sum f_iy_i^2 - \\left(\\sum f_iy_i\\right)^2}, \\quad y_i = \\frac{x_i - A}{h}",
    },
  ],
  derivations: [
    {
      title: "Mean deviation about the mean, ungrouped",
      steps: [
        "Find the mean x̄ of the observations.",
        "Find each deviation xᵢ − x̄ and take its absolute value |xᵢ − x̄|.",
        "Add the absolute values and divide by the number of observations n.",
      ],
    },
    {
      title: "Mean deviation about the median, continuous data",
      steps: [
        "Arrange in ascending order and write the cumulative frequencies.",
        "Find the median class (cumulative frequency just ≥ N/2) and the median by M = l + ((N/2 − C)/f) × h.",
        "Find |xᵢ − M| for each class mid-point, multiply by fᵢ, add, and divide by N.",
      ],
    },
    {
      title: "Standard deviation by the shortcut",
      steps: [
        "Choose an assumed mean A (a middle class mark) and width h; find yᵢ = (xᵢ − A)/h.",
        "Tabulate fᵢyᵢ and fᵢyᵢ².",
        "σ = (h/N)√(NΣfᵢyᵢ² − (Σfᵢyᵢ)²); variance is σ².",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [],
  mistakes: [
    {
      title: "Dropping the absolute value",
      body: "Without \\(|\\ |\\) the deviations from the mean add to zero. Mean deviation uses absolute values.",
    },
    {
      title: "Class limits instead of mid-points",
      body: "For a continuous distribution, use the **mid-point** of each class as \\(x_i\\).",
    },
    {
      title: "Variance versus SD",
      body: "Standard deviation is the square root of variance. Check which one the question asks for, and give SD in the data's units.",
    },
    {
      title: "Dividing by the wrong total",
      body: "For grouped data divide by \\(N = \\sum f_i\\), not by the number of classes.",
    },
    {
      title: "Forgetting h in the shortcut",
      body: "After coding with \\(y_i = \\frac{x_i - A}{h}\\), multiply back by h (h² for variance).",
    },
  ],
};

export default sheet;
