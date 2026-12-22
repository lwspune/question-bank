import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_RA_METHODS_NOTE: SubtopicNote = {
  subtopicName: "Methods of research",
  title: "Methods of research",
  oneLineDefinition:
    "The tools of a study: its strategy (quantitative or qualitative), its design, how it samples and collects data, how far its results can be trusted, and the statistics it uses.",
  whyItMatters:
    "51 questions, from all 20 shifts, the biggest page of the chapter. The papers ask quantitative against qualitative research, which design suits a study, sampling, observation and survey terms, the types of validity and reliability with their qualitative parallels, the threats to internal validity, scales of measurement, which test or correlation to use, and short calculations of r, R² and areas under the normal curve.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnramt-approaches",
      name: "Quantitative and qualitative research",
      intuition:
        "Quantitative research counts and tests; qualitative research listens and interprets. Most questions here ask you to put a term on the right side of that line.",
      definition:
        "- **Quantitative research** starts from a theory, draws hypotheses and tests them with numbers. Its theory direction is **deductive**, its epistemology **positivism**, its ontology **objectivism**.\n" +
        "- **Qualitative research** starts from words, observations and meanings and builds concepts and theory out of them. Its theory direction is **inductive**, its epistemology **interpretivism**, its ontology **constructionism**.\n" +
        "- **Preoccupations of quantitative researchers:** measurement, causality, generalization and replication.\n" +
        "- **Preoccupations of qualitative researchers:** seeing through the eyes of the people studied, description and emphasis on context, emphasis on process, flexibility and limited structure, and concepts that emerge from the data.\n" +
        "- **Tools:** quantitative work uses scales, factor analysis and software such as SPSS; qualitative findings are written as themes supported by **representative quotations** from interviews and field notes.\n" +
        "- **Ethnography** (long fieldwork inside a group, mainly by participant observation) is a typical qualitative method.",
      table: {
        columns: ["Feature", "Quantitative", "Qualitative"],
        rows: [
          {
            cells: ["Role of theory", "Deductive: theory first, then tested", "Inductive: theory built from the data"],
            pyqExampleId: "0056234e-0595-4045-8397-386bbfbd08b3",
            noteAmber: "22 August 2024, Shift 2: qualitative research goes with the inductive approach.",
          },
          { cells: ["Epistemology and ontology", "Positivism and objectivism", "Interpretivism and constructionism"] },
          {
            cells: ["What researchers stress", "Measurement, causality, generalization, replication", "Process, context, description, flexibility"],
            pyqExampleId: "cc80123c-55e1-4c76-8f23-0d8a3fb7270b",
            noteAmber: "28 August 2024, Shift 2: description, context and flexibility, not generalization.",
          },
          {
            cells: ["How findings are shown", "Tables, scales and statistical tests", "Themes backed by representative quotations"],
            pyqExampleId: "903dfde5-c213-4d66-8493-b37a43c2046d",
            noteAmber: "2 September 2024, Shift 1.",
          },
          { cells: ["Typical methods", "Experiment, structured survey, structured observation", "Ethnography, unstructured interview, focus group"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A researcher spends six months talking with street vendors in Pune and, from what they say, builds an explanation of how they set prices. Name the research strategy and its direction of theory.",
        steps: [
          "The data are conversations and meanings, not numbers: the strategy is qualitative.",
          "The explanation comes out of the data rather than being tested on it: the direction is inductive.",
        ],
        answer: "Qualitative research with an inductive approach",
      },
      practiceSet: [
        { prompt: "Which epistemology goes with qualitative research?", answer: "Interpretivism" },
        { prompt: "Is generalization a main preoccupation of qualitative researchers?", answer: "No. It belongs to quantitative research." },
        { prompt: "How are qualitative findings usually presented?", answer: "As themes supported by representative quotations." },
        { prompt: "Is SPSS a tool of qualitative or quantitative research?", answer: "Quantitative" },
      ],
      pyqExampleId: "ae095f55-311d-40de-8711-f817ee9782af",
      traps: [
        {
          title: "Inductive is not a research strategy",
          body: "The strategies are quantitative and qualitative. Inductive and deductive describe the role of theory, so they are wrong answers when the question asks for the strategy.",
        },
        {
          title: "Generalization against context",
          body: "Options often swap the two lists. Generalization, measurement, causality and replication are quantitative; context, process, description and flexibility are qualitative.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnramt-designs",
      name: "Research designs",
      intuition:
        "A design is the frame of a study: how many cases, at how many points in time, and whether the researcher changes anything.",
      definition:
        "- **Experimental:** the researcher manipulates the independent variable, assigns people to groups at random and controls the conditions, so extraneous variables are removed and cause can be shown.\n" +
        "- **Quasi-experimental:** a treatment is given, but without random assignment.\n" +
        "- **Ex post facto (causal-comparative):** the groups already exist (smokers and non-smokers); the researcher uses existing data to compare them and looks back for causes. Nothing is manipulated.\n" +
        "- **Cross-sectional:** many cases at one point in time. With a random sample, external validity is strong; since everything is measured at once, internal validity is weak.\n" +
        "- **Longitudinal:** the same cases at two or more points in time. A **panel study** measures the same people again and again; a **cohort study** follows a group that shares a characteristic, such as year of birth. All of them lose people between rounds: **sample attrition**.\n" +
        "- **Case study:** one case (a person, school, firm or event) in depth. **Comparative:** two or more cases studied side by side with the same methods.\n" +
        "- **Method and design are separate.** A survey of a single case is a case study design; content analysis of documents from one period is cross-sectional, of documents from different periods longitudinal.\n" +
        "- In medical research a **placebo group** gets a dummy treatment that looks real but has no effect, so the effect of believing one is treated can be separated out.",
      table: {
        columns: ["Design", "What it does", "What to remember"],
        rows: [
          {
            cells: ["Experimental", "Manipulates a variable, random assignment, controls", "Removes extraneous variables: the best for cause"],
            pyqExampleId: "864affaa-2766-4266-bd2a-c40eef75c056",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Ex post facto", "Compares groups that already exist, from existing data", "No manipulation; it looks back for causes"],
            pyqExampleId: "1a0899e3-2e1f-4e6d-981b-9de5397c745d",
            noteAmber: "21 August 2024, Shift 2.",
          },
          {
            cells: ["Cross-sectional", "Many cases at one point in time", "Random sample: strong external, weak internal validity"],
            pyqExampleId: "730e6775-b3cd-457a-a3bd-b984e60844b4",
            noteAmber: "21 August 2024, Shift 1.",
          },
          {
            cells: ["Longitudinal, panel, cohort", "The same cases or group over time", "Suffers from sample attrition"],
            pyqExampleId: "04a13236-a86f-4180-ab3d-2fc6874acb85",
            noteAmber: "27 August 2024, Shift 2: longitudinal, panel and cohort, not cross-sectional.",
          },
          {
            cells: ["Case study", "One case in depth", "Brings out the features and nature of that case"],
            pyqExampleId: "40d6f981-2180-405f-a77f-4eebbed3217f",
            noteAmber: "22 August 2024, Shift 1: a survey of a single case is a case study design.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A researcher meets the same 300 school leavers every two years until they turn 30. Name the design, and the problem that grows with every round.",
        steps: [
          "The same people are measured again and again over time: a longitudinal design of the panel type.",
          "Each round some of them move, lose interest or cannot be traced, so the sample shrinks.",
        ],
        answer: "A longitudinal (panel) design; sample attrition",
      },
      practiceSet: [
        { prompt: "What separates a quasi-experiment from a true experiment?", answer: "There is no random assignment to groups." },
        { prompt: "In a drug trial, which group receives a sugar pill that looks like the medicine?", answer: "The placebo group" },
        { prompt: "Which design studies a single factory in depth to bring out its features?", answer: "A case study" },
        { prompt: "Can a cross-sectional study suffer from sample attrition?", answer: "No. It collects data only once, so there is no later round to drop out of." },
      ],
      pyqExampleId: "3be7a76b-8c78-435d-9725-0ebd6da9de49",
      traps: [
        {
          title: "Placebo group or control group",
          body: "A control group is any comparison group, often one that gets nothing. When the group receives something that looks like a treatment but has no effect, the precise answer is the placebo group.",
        },
        {
          title: "The method does not fix the design",
          body: "Content analysis or a survey can sit in more than one design. Ask how many cases and how many points in time: one period is cross-sectional, several periods longitudinal, one case a case study.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnramt-collection",
      name: "Sampling, observation, surveys and content analysis",
      intuition:
        "Every way of collecting data has a known weak spot: who gets picked, how people react to being watched, or how they want to look.",
      definition:
        "- **Probability sampling** (simple random, stratified, cluster, systematic) gives every unit a known chance, so bias is lowest; **simple random sampling** gives each an equal chance. **Snowball sampling**, where participants recruit others from their own circle, carries the most bias.\n" +
        "- **Key informant sampling** gathers information from people who know a group well (leaders, officials) rather than from the group's members.\n" +
        "- **Structured observation** uses an **observation schedule**: a form listing the categories of behaviour to record.\n" +
        "- **Reactivity** (the reactive effect): people act differently because they know they are being watched; the **Hawthorne effect** is the classic case. **Observer bias** is seeing what one expects; **observer drift** is a slow change in how an observer records over time.\n" +
        "- **Biosocial effect:** the researcher's own age, sex or race changes how participants behave.\n" +
        "- **Social desirability bias** in surveys has two parts: **self-deceptive positivity** (an honest but inflated view of oneself) and **impression management** (deliberately looking good). A **closed-ended question** offers a fixed set of answers.\n" +
        "- **Content analysis** codes documents and media, mainly printed texts. It is **unobtrusive** (non-reactive), **transparent** (the coding scheme can be repeated), flexible, and allows some **longitudinal** analysis. Its limit: a coding manual can never be free of the coders' interpretation.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Simple random sampling", "Every member has an equal chance: the least bias"],
            pyqExampleId: "07f24904-9604-4121-a711-e250e80a3502",
            noteAmber: "30 August 2024, Shift 1.",
          },
          {
            cells: ["Snowball sampling", "Participants recruit others: the most bias"],
            pyqExampleId: "904028df-e00f-49ec-beac-be0991309088",
            noteAmber: "29 August 2024, Shift 2.",
          },
          {
            cells: ["Key informant sampling", "Information from knowledgeable people, not from the members themselves"],
            pyqExampleId: "2e0aa270-bbcf-46ce-a4f4-f72ff8c3c4f4",
            noteAmber: "3 September 2024, Shift 2.",
          },
          {
            cells: ["Observation schedule", "The form listing the behaviour categories in structured observation"],
            pyqExampleId: "550bfbb2-15e7-4586-ae6f-12be30c66774",
            noteAmber: "2 September 2024, Shift 1.",
          },
          {
            cells: ["Subject reactivity", "Acting differently because one knows one is watched"],
            pyqExampleId: "363f1b1e-f196-4dbe-808e-aab2baf9b6f8",
            noteAmber: "28 August 2024, Shift 1. Asked again as the reactive effect, 2 September 2024, Shift 1.",
          },
          {
            cells: ["Biosocial effect", "The researcher's age, sex or race changes participants' behaviour"],
            pyqExampleId: "5fb9e15c-659b-457d-acc2-1e75bbda3975",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Content analysis", "Coding texts: transparent and unobtrusive, but coding needs interpretation"],
            pyqExampleId: "d988fdc4-ca5a-4a74-b310-1605b7fe1c7a",
            noteAmber: "3 September 2024, Shift 1: lacking transparency is the false statement.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a survey, many office staff say they are never late, although the attendance register shows otherwise; they want their employer to think well of them. Name the bias and the part of it at work.",
        steps: [
          "Answering so as to look good is social desirability bias.",
          "They know the truth and present themselves well on purpose, so it is impression management, not self-deceptive positivity.",
        ],
        answer: "Social desirability bias: impression management",
      },
      practiceSet: [
        { prompt: "What do you call a slow change in how an observer records behaviour over a long study?", answer: "Observer drift" },
        { prompt: "Is content analysis an obtrusive method?", answer: "No. It studies material that already exists, so it is unobtrusive." },
        { prompt: "In key informant sampling, whom does the researcher ask?", answer: "People who know the group well, such as community leaders, rather than its ordinary members." },
        { prompt: "Which kind of sampling gives every unit a known chance of selection?", answer: "Probability sampling" },
      ],
      pyqExampleId: "8193f8fa-97ed-4225-8aa6-308cc1ecd159",
      traps: [
        {
          title: "Key informant is not snowball",
          body: "In snowball sampling members of the population recruit other members, who are then studied. Key informants are asked about the group; they are not its sample.",
        },
        {
          title: "Content analysis is not reactive or rigid",
          body: "Options calling content analysis obtrusive, reactive, very rigid or lacking transparency are false. Its real weakness is that coding needs some interpretation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnramt-validity",
      name: "Validity, reliability and trustworthiness",
      intuition:
        "Reliability asks whether you get the same answer again; validity asks whether it is the right answer to the right question.",
      definition:
        "- **Internal validity:** can the study rightly claim that one variable caused the change in another? It is the criterion of **causality**.\n" +
        "- **External validity:** do the findings generalise to other people, settings and times, such as a different population? **Ecological validity:** do they hold in natural, everyday settings?\n" +
        "- **Construct (measurement) validity:** does the measure truly represent the concept? **Convergent validity** is one kind of evidence for it: different methods measuring the same thing give similar results.\n" +
        "- **Reliability** is consistency: **inter-rater** (different observers of one situation agree), **test-retest** (the same test repeated gives the same result), **split-half** (the two halves of one test agree).\n" +
        "- **Trustworthiness of qualitative research** (Lincoln and Guba): **credibility** parallels internal validity, **transferability** (do findings apply to other contexts?) parallels external validity, **dependability** parallels reliability, **confirmability** parallels objectivity.\n" +
        "- **Threats to internal validity** (Campbell and Stanley's list, grouped by Creswell): from **participants**: history, maturation, regression, selection, mortality (attrition); from **treatments**: diffusion of treatment, compensatory equalization, compensatory rivalry, resentful demoralization; from **procedures**: testing and instrumentation.",
      table: {
        columns: ["Term", "The question it answers"],
        rows: [
          {
            cells: ["Internal validity", "Does the causal conclusion hold?"],
            pyqExampleId: "4b667b7f-5a6d-4d13-9085-630ab5ff64a2",
            noteAmber: "27 August 2024, Shift 1. Also asked on 23 August Shift 1 and 2 September Shift 1.",
          },
          {
            cells: ["External validity", "Do the results generalise to a different population?"],
            pyqExampleId: "dfdecd30-ca71-4584-a10e-dc8412ae98df",
            noteAmber: "30 August 2024, Shift 2. Asked again on 3 September 2024, Shift 2.",
          },
          {
            cells: ["Construct validity", "Does the measure truly represent the concept?"],
            pyqExampleId: "a7eb9f24-ee6a-40ec-b2e8-4249606cb592",
            noteAmber: "22 August 2024, Shift 1.",
          },
          {
            cells: ["Convergent validity", "Do different methods give similar results?"],
            pyqExampleId: "848a30a0-a5a2-4aca-83ec-74b427a32353",
            noteAmber: "4 September 2024, Shift 1.",
          },
          {
            cells: ["Inter-rater reliability", "Do different observers of the same situation agree?"],
            pyqExampleId: "2335c79d-1c2b-4c10-9883-91c6b1086cf9",
            noteAmber: "21 August 2024, Shift 2.",
          },
          {
            cells: ["Transferability", "Do qualitative findings apply to other contexts?"],
            pyqExampleId: "3e1f3cef-1f27-4d8c-b2fc-9fd273962501",
            noteAmber: "23 August 2024, Shift 2.",
          },
          {
            cells: ["Credibility", "Are qualitative findings believable? (parallel of internal validity)"],
            pyqExampleId: "49f66ea0-cacc-4426-9089-7f9eaf9901bf",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Dependability", "Is the research process consistent and open to audit? (parallel of reliability)"],
            pyqExampleId: "a65c3dbe-9694-4020-a3f9-1c111703847a",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["Mortality (attrition)", "Did people drop out so the groups no longer compare?"],
            pyqExampleId: "a37c4250-8cda-4bde-9498-33e48da1f61c",
            noteAmber: "4 September 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A new teaching method seems to raise scores, but the class that got it had the stronger students before the study began. Which threat to internal validity is this, and which group of threats is it in?",
        steps: [
          "The groups differed before any treatment was given: that is the selection threat.",
          "It comes from who the participants are, so it is a participant-related threat.",
        ],
        answer: "Selection threat, a threat related to participants",
      },
      practiceSet: [
        { prompt: "Which qualitative criterion parallels objectivity?", answer: "Confirmability" },
        { prompt: "Which reliability compares the two halves of one test?", answer: "Split-half reliability" },
        { prompt: "Participants grow older and more skilled during a two-year study. Which threat is this?", answer: "Maturation" },
        { prompt: "Which validity asks whether findings hold in natural, everyday settings?", answer: "Ecological validity" },
      ],
      pyqExampleId: "dcc47179-7fb5-4030-9cf6-70230708b847",
      traps: [
        {
          title: "Cause or generalise",
          body: "A question about causality wants internal validity. A question about applying results to other people or another population wants external validity. Read the verb.",
        },
        {
          title: "Testing is a threat, but not a participant one",
          body: "Testing and instrumentation are threats to internal validity that come from the procedure. When the question asks for threats tied to participants, leave testing out.",
        },
        {
          title: "Do not swap the qualitative parallels",
          body: "Credibility goes with internal validity and transferability with external validity. Dependability goes with reliability, confirmability with objectivity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnramt-statistics",
      name: "Variables, scales and statistics",
      intuition:
        "Before you calculate anything, name the scale of the data and the direction of the claim. That alone settles most of these questions.",
      definition:
        "- **Scales of measurement:** **nominal** only names (religion codes, ethnicity, marital status); **ordinal** ranks (satisfaction level, movie ratings); **interval** has equal gaps but no true zero (calendar year, temperature in degrees Celsius, latitude); **ratio** has a true zero (weight, distance, income).\n" +
        "- **Variables:** the **independent** variable has a causal impact on another; the **dependent** variable is influenced by it; a **dichotomous** variable has just two categories; an **interval** variable has equal distances between categories.\n" +
        "- **Which correlation:** **Pearson's r** for two interval or ratio variables (strength and direction, from minus 1 to plus 1); **Spearman's rho** for ranks; **phi** for two dichotomous variables; **eta** for a nominal and an interval variable (strength only).\n" +
        "- **R²** (coefficient of determination) is the share of the variation that a regression model explains.\n" +
        "- **Tests:** the **t-test** compares two means and tests the significance of a correlation or regression coefficient; three or more means need **ANOVA**, whose **F** statistic has a numerator and a denominator degrees of freedom. **Mann-Whitney U** and **Kruskal-Wallis H** are non-parametric rank tests.\n" +
        "- **The tail follows the alternative hypothesis:** \\(H_a: \\mu < \\mu_0\\) is left-tailed, \\(\\mu > \\mu_0\\) right-tailed, \\(\\mu \\neq \\mu_0\\) two-tailed.\n" +
        "- **Normal-curve areas:** half the area lies on each side of 0; 0 to 1 holds 0.3413, 0 to 2 holds 0.4772, 0 to 3 holds 0.4987.",
      formula: {
        label: "Correlation coefficient and coefficient of determination",
        latex: "r = \\dfrac{\\operatorname{cov}(x, y)}{\\sigma_x \\, \\sigma_y} \\qquad R^2 = 1 - \\dfrac{RSS}{TSS}",
        symbols: [
          { symbol: "cov(x, y)", meaning: "covariance of the two variables" },
          { symbol: "σx, σy", meaning: "standard deviations of x and y" },
          { symbol: "RSS", meaning: "residual sum of squares" },
          { symbol: "TSS", meaning: "total sum of squares" },
        ],
      },
      authoredExample: {
        prompt:
          "Arrange these correlation coefficients in increasing order. P: cov = 20, \\(\\sigma_x = 5\\), \\(\\sigma_y = 8\\). Q: cov = 27, \\(\\sigma_x = 6\\), \\(\\sigma_y = 5\\). R: cov = 12, \\(\\sigma_x = 4\\), \\(\\sigma_y = 5\\). S: cov = 30, \\(\\sigma_x = 10\\), \\(\\sigma_y = 4\\).",
        steps: [
          "Use \\(r = \\text{cov} \\div (\\sigma_x \\sigma_y)\\) for each set.",
          "P: \\(20 \\div 40 = 0.5\\). Q: \\(27 \\div 30 = 0.9\\).",
          "R: \\(12 \\div 20 = 0.6\\). S: \\(30 \\div 40 = 0.75\\).",
          "Smallest to largest: P (0.5), R (0.6), S (0.75), Q (0.9).",
        ],
        answer: "P, R, S, Q",
      },
      selfCheckExample: {
        prompt: "A regression model has RSS = 18 and TSS = 72. Find \\(R^2\\).",
        steps: [
          "\\(RSS \\div TSS = 18 \\div 72 = 0.25\\).",
          "\\(R^2 = 1 - 0.25 = 0.75\\): the model explains three quarters of the variation.",
        ],
        answer: "0.75",
      },
      practiceSet: [
        { prompt: "Find the probability that a standard normal z lies between \\(-2\\) and \\(+2\\).", answer: "\\(2 \\times 0.4772 = 0.9544\\)" },
        { prompt: "On which scale is temperature in degrees Celsius measured?", answer: "Interval: equal gaps, but 0 °C is not the absence of temperature." },
        { prompt: "Which correlation suits two variables that are both ranks?", answer: "Spearman's rho" },
        { prompt: "A researcher compares the mean scores of four groups. Should she use a t-test or ANOVA?", answer: "ANOVA (the F-test). The t-test compares only two means." },
      ],
      pyqExampleId: "7cdedeca-930e-4db9-aa1b-629d846e96c3",
      traps: [
        {
          title: "Multiply the standard deviations",
          body: "The denominator of r is the product \\(\\sigma_x \\sigma_y\\), not their sum. Adding them gives a wrong order that is usually among the options.",
        },
        {
          title: "Two degrees of freedom means F",
          body: "Only F carries a numerator and a denominator degrees of freedom. The t and chi-square statistics use one value, and Z uses none.",
        },
        {
          title: "Interval or ratio",
          body: "Ask whether zero means none of the thing. Zero weight or zero distance means none, so ratio. Year 0 or 0 °C does not, so interval.",
        },
      ],
    },
  ],
};
