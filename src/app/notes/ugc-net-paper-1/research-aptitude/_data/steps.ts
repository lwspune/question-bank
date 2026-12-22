import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_STEPS_NOTE: SubtopicNote = {
  subtopicName: "Steps of research",
  title: "Steps of research",
  oneLineDefinition:
    "The order of a study, from the research problem to the report, and the choices made along the way: how to draw the sample, which test to apply, and how to describe the data.",
  whyItMatters:
    "6 questions, from four of the 20 shifts. The papers ask which sampling methods are probability and which are not, which tests are parametric, which test statistic uses two degrees of freedom, which tail to use when the mean is claimed to be lower, and what kurtosis measures.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnrast-sampling",
      name: "Probability and non-probability sampling",
      intuition:
        "If chance decides who is picked, it is probability sampling. If a person's judgement or convenience decides, it is not.",
      definition:
        "- **The usual order of a study:** formulate the research problem, survey the literature, develop the hypotheses, prepare the research design, decide the sample design, collect the data, analyse it, test the hypotheses, interpret and generalise, and write the report.\n" +
        "- **Probability sampling:** every unit has a known, non-zero chance of selection, so the results can be generalised and the sampling error estimated. Simple random, systematic, stratified random and cluster sampling are of this kind.\n" +
        "- **Non-probability sampling:** units are chosen by judgement, quota or convenience, so the chance of selection is unknown. Convenience, purposive (judgement), quota and snowball sampling are of this kind.\n" +
        "- **Systematic sampling** takes every k-th unit from a list after a random start, which is why it counts as probability sampling.",
      table: {
        columns: ["Sampling", "Kind", "How units are chosen"],
        rows: [
          {
            cells: ["Simple random", "Probability", "Every unit has an equal chance"],
            pyqExampleId: "071172d8-ed9f-4d98-8f30-a8ceb48d6c51",
            noteAmber: "21 August 2024, Shift 1: simple random and stratified random are the probability pair.",
          },
          { cells: ["Systematic", "Probability", "Every k-th unit after a random start"] },
          { cells: ["Stratified random", "Probability", "A random draw inside each subgroup (stratum)"] },
          { cells: ["Cluster", "Probability", "Whole groups drawn at random"] },
          { cells: ["Convenience", "Non-probability", "Whoever is easiest to reach"] },
          { cells: ["Purposive", "Non-probability", "Cases the researcher judges suitable"] },
          { cells: ["Quota", "Non-probability", "Fixed numbers from each category, filled without random choice"] },
          { cells: ["Snowball", "Non-probability", "Each respondent recruits others"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "One researcher draws 20 schools at random from a district and surveys every pupil in them. Another keeps interviewing shoppers at a mall gate until she has 50 men and 50 women. Classify each sample.",
        steps: [
          "Whole groups (schools) are drawn by chance: cluster sampling, a probability method.",
          "Fixed numbers per category are filled with whoever comes along: quota sampling, a non-probability method.",
        ],
        answer: "Cluster (probability) and quota (non-probability)",
      },
      practiceSet: [
        { prompt: "In which sampling does each subgroup get its own random draw?", answer: "Stratified random sampling" },
        { prompt: "Is quota sampling a probability method?", answer: "No. The quotas are filled without random choice." },
        { prompt: "Which comes first: developing the hypotheses or preparing the research design?", answer: "Developing the hypotheses" },
        { prompt: "Which sampling suits a hidden group, such as people who will only be reached through friends?", answer: "Snowball sampling" },
      ],
      pyqExampleId: "714df7af-8b35-404a-8e58-062bd8d40f6e",
      traps: [
        {
          title: "Systematic is probability",
          body: "Systematic sampling looks mechanical, but the random start gives every unit a known chance. Do not list it with snowball or purposive sampling.",
        },
        {
          title: "Random in the name, random in the method",
          body: "Stratified random and cluster random sampling are probability methods. Quota sampling also divides the population into groups, but it fills them without chance.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnrast-tests",
      name: "Choosing a statistical test",
      intuition:
        "A parametric test assumes the data follow a known distribution, usually the normal curve. Drop that assumption and you work with ranks or counts instead.",
      definition:
        "- **Parametric tests** assume a known distribution (usually normal) and work on means and variances: **Z**, **t** and **F**.\n" +
        "- **Non-parametric tests** make no such assumption: **chi-square** (frequencies), **Mann-Whitney U** (two independent groups, by ranks), **Kruskal-Wallis H** (three or more groups, by ranks).\n" +
        "- **Degrees of freedom:** F is a ratio of two variances, so it carries a **numerator and a denominator** degrees of freedom. The t and chi-square statistics use one value; Z uses none.\n" +
        "- **Which tail:** the alternative hypothesis decides. If it says the mean is **lower** than the claimed value, the rejection region lies in the left tail: a **left-tailed** test. 'Greater than' needs a right-tailed test; 'not equal to' a two-tailed test.",
      table: {
        columns: ["Test", "Type", "Used for"],
        rows: [
          { cells: ["Z", "Parametric", "Means with a large sample or a known standard deviation"] },
          { cells: ["t", "Parametric", "Two means; significance of r or a regression coefficient"] },
          {
            cells: ["F (ANOVA)", "Parametric", "Three or more means, or two variances; two degrees of freedom"],
            pyqExampleId: "0cfdfcdb-1aed-4735-976f-53aa6ee0eade",
            noteAmber: "3 September 2024, Shift 1: numerator and denominator degrees of freedom mean F.",
          },
          { cells: ["Chi-square", "Non-parametric", "Frequencies: independence or goodness of fit"] },
          { cells: ["Mann-Whitney U", "Non-parametric", "Two independent groups, by ranks"] },
          { cells: ["Kruskal-Wallis H", "Non-parametric", "Three or more groups, by ranks"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A company says its batteries last 500 hours on average. A consumer group suspects they last less. Write the alternative hypothesis and name the test's tail.",
        steps: [
          "The suspicion is that the mean is below the claim: \\(H_a: \\mu < 500\\).",
          "Only values well below 500 count against the claim, so the rejection region is in the left tail.",
        ],
        answer: "\\(H_a: \\mu < 500\\); a left-tailed test",
      },
      practiceSet: [
        { prompt: "Which test compares three groups using ranks?", answer: "The Kruskal-Wallis H-test" },
        { prompt: "The alternative hypothesis is \\(\\mu \\neq 50\\). Which kind of test is it?", answer: "Two-tailed" },
        { prompt: "Is the Mann-Whitney U-test parametric?", answer: "No. It works on ranks and assumes no distribution." },
        { prompt: "How many degrees-of-freedom values does a chi-square statistic use?", answer: "One" },
      ],
      pyqExampleId: "28db0ebc-575e-48ad-bef1-15626ebd7e08",
      traps: [
        {
          title: "U and H are non-parametric",
          body: "The letters look like statistics of the same family as t and F, but the U and H tests work on ranks. Only t and F belong in a list of parametric tests here.",
        },
        {
          title: "There is no Z-tailed test",
          body: "Tests are left-tailed, right-tailed or two-tailed. 'Z-tailed' is a made-up option; Z names a statistic, not a tail.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnrast-shape",
      name: "Describing the shape of a distribution",
      intuition:
        "Central tendency tells you where the data sit; skewness and kurtosis tell you what the curve looks like.",
      definition:
        "- **Measures of central tendency:** mean, median and mode, the typical value.\n" +
        "- **Skewness** measures the lack of symmetry. A long tail to the right is **positive** skew (mean above median above mode); a long tail to the left is **negative** skew (mean below median below mode). In a symmetric curve all three are equal.\n" +
        "- **Kurtosis** measures how sharply peaked or how flat a curve is compared with the normal curve: **leptokurtic** (sharp peak), **mesokurtic** (the normal curve), **platykurtic** (flat top).",
      table: {
        columns: ["Measure", "What it describes", "Its names"],
        rows: [
          { cells: ["Central tendency", "The typical value", "Mean, median, mode"] },
          { cells: ["Skewness", "Lack of symmetry", "Positive (right tail), negative (left tail)"] },
          { cells: ["Kurtosis", "Peakedness or flatness", "Leptokurtic, mesokurtic, platykurtic"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "The monthly incomes in a town have a long tail to the right: a few people earn far more than the rest. Name the skewness and say which is larger, the mean or the median.",
        steps: [
          "A long right tail is positive skewness.",
          "The few very large incomes pull the mean up, so the mean is larger than the median.",
        ],
        answer: "Positive skewness; the mean is larger",
      },
      practiceSet: [
        { prompt: "Which kind of kurtosis has a flatter top than the normal curve?", answer: "Platykurtic" },
        { prompt: "What is the kurtosis of the normal curve called?", answer: "Mesokurtic" },
        { prompt: "In a symmetric distribution, how do the mean, median and mode compare?", answer: "They are equal." },
        { prompt: "In a negatively skewed distribution, which lies furthest to the left: mean, median or mode?", answer: "The mean" },
      ],
      pyqExampleId: "e4648cc1-b87c-44ba-a75e-cc58799532ec",
      traps: [
        {
          title: "Skewness is not peakedness",
          body: "Skewness is about symmetry, kurtosis about the peak. A question on the sharpness or flatness of the peak wants kurtosis.",
        },
      ],
    },
  ],
};
