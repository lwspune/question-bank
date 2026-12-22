import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_IV_AUTOSOMAL_NOTE: SubtopicNote = {
  subtopicName: "Autosomal Inheritance",
  title: "Autosomal inheritance: widow's peak and other autosomal traits",
  oneLineDefinition:
    "Traits carried on the 22 pairs of autosomes, autosomal dominant traits such as widow's peak and Huntington's disease, autosomal recessive ones such as phenylketonuria, and the crosses that predict them.",
  whyItMatters:
    "1 question, from 25 April 2026 Shift I: a man with widow's peak (WW) marries a woman with a straight hairline (ww); what share of the children have a straight hairline? The same cross logic answers the autosomal questions on the disorders page, so learn the method once.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cetbiv-autosomal",
      name: "Autosomal dominant and recessive traits, and their crosses",
      intuition:
        "An autosome is any chromosome other than the sex pair, so an autosomal trait reaches sons and daughters equally. If the trait is dominant, one copy is enough to show it. If it is recessive, it shows only with two copies, so it can hide in carriers and skip a generation. A cross is then the same Punnett square as Mendel's peas.",
      definition:
        "- A human body cell has **23 pairs** of chromosomes: **22 pairs of autosomes** and **one pair** of sex chromosomes. Traits on autosomes are **autosome linked**; their passing on is **autosomal inheritance**.\n" +
        "- **Autosomal dominant** traits: **widow's peak** (a V-shaped hairline on the forehead) and **Huntington's disease**. Widow's peak shows in WW and Ww; ww gives a **straight hairline**.\n" +
        "- **Autosomal recessive** traits: **phenylketonuria**, **cystic fibrosis** and **sickle cell anaemia**. They show in both sexes with equal frequency and tend to skip generations.\n" +
        "- Males and females have an equal chance of inheriting an autosomal trait.",
      formula: {
        label: "Two common autosomal crosses",
        latex: "\\text{Ww} \\times \\text{ww} \\rightarrow 1\\,\\text{Ww} : 1\\,\\text{ww} \\qquad \\text{Ww} \\times \\text{Ww} \\rightarrow 3\\,\\text{W\\_} : 1\\,\\text{ww}",
        symbols: [
          { symbol: "W", meaning: "the dominant allele for widow's peak" },
          { symbol: "ww", meaning: "straight hairline" },
        ],
      },
      authoredExample: {
        prompt: "A woman with a widow's peak, whose father had a straight hairline, marries a man with a straight hairline. What share of their children will have a straight hairline?",
        steps: [
          "Her father was ww, so he gave her a w; she shows widow's peak, so she is Ww.",
          "The husband is ww and gives only w.",
          "Children: Ww (widow's peak) and ww (straight hairline), half each.",
        ],
        answer: "50% will have a straight hairline.",
      },
      pyqExampleId: "c9ba06bc-e9fd-400b-8ec6-43f62990d7cd",
      selfCheckExample: {
        prompt: "Two parents both have a widow's peak and are both heterozygous (Ww). What share of their children can be expected to have a straight hairline?",
        steps: [
          "Each parent gives W or w, half each.",
          "The four equally likely children are WW, Ww, wW and ww.",
          "Only ww has a straight hairline: one in four.",
        ],
        answer: "25%.",
      },
      practiceSet: [
        { prompt: "How many pairs of autosomes does a human body cell have?", answer: "22 pairs" },
        { prompt: "Is Huntington's disease autosomal dominant or autosomal recessive?", answer: "Autosomal dominant" },
        { prompt: "Name two autosomal recessive disorders.", answer: "Any two of phenylketonuria, cystic fibrosis and sickle cell anaemia" },
        { prompt: "What hairline does a person of genotype Ww have?", answer: "A widow's peak (W is dominant)" },
      ],
      traps: [
        {
          title: "WW × ww leaves no straight hairline",
          body: "A homozygous dominant parent gives W to every child, so all children are Ww with a widow's peak. A student who reaches for 25% is using the Ww × Ww cross by habit.",
        },
        {
          title: "Autosomal means both sexes alike",
          body: "An autosomal trait is not commoner in boys. A trait that is much commoner in males points to the X chromosome, which is the next page.",
        },
      ],
    },
  ],
};
