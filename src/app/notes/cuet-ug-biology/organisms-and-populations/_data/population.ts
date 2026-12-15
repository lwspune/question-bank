import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_OP_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Age Pyramids and Population Growth",
  title: "Age Pyramids and Population Growth",
  oneLineDefinition:
    "What an age pyramid says about a population's future, the four factors that change population density, exponential and logistic growth, and how life-history patterns differ.",
  whyItMatters:
    "This page has 4 of the chapter's 8 questions. Two ask what an age pyramid shows, one asks what N stands for in the growth equation, and one which organism breeds only once.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbop-age-pyramids",
      name: "Population attributes and age pyramids",
      intuition:
        "Split a population into the young who have not yet bred, the adults who are breeding, and the old who are past it. Draw them as a stack. The width of the bottom tells you how many future breeders are on the way, and so whether the population will grow, hold steady or shrink.",
      definition:
        "- A population has attributes an individual does not: **birth rate** and **death rate** (per capita), **sex ratio** and **age distribution**.\n" +
        "- A population's members are of different ages: **pre-reproductive**, **reproductive** and **post-reproductive**. Plotting them gives an **age pyramid**; for humans it shows males and females on the two sides.\n" +
        "- **Expanding** population: a **triangular** pyramid, with a broad base of pre-reproductive individuals, many more than the reproductive group.\n" +
        "- **Stable** population: a **bell-shaped** pyramid, with the pre-reproductive and reproductive groups about equal.\n" +
        "- **Declining** population: an **urn-shaped** pyramid.\n" +
        "- Population density changes with four processes: **natality** and **immigration** add to it; **mortality** and **emigration** take from it.",
      table: {
        columns: ["Pyramid shape", "Growth status"],
        rows: [
          { cells: ["Triangular", "Expanding"] },
          { cells: ["Bell-shaped", "Stable"] },
          { cells: ["Urn-shaped", "Declining"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a town, the young who have not yet bred far outnumber the breeding adults. Is the population expanding, stable or declining?",
        steps: ["A wide base of pre-reproductive individuals means many future breeders."],
        answer: "Expanding (a triangular pyramid)",
      },
      practiceSet: [
        { prompt: "Which two processes add to population density?", answer: "Natality and immigration" },
        { prompt: "What shape is the pyramid of a stable population?", answer: "Bell-shaped" },
        { prompt: "Name the three age groups of a population.", answer: "Pre-reproductive, reproductive, post-reproductive" },
      ],
      pyqExampleId: "ca7116c4-d545-4c6d-92a5-625b57625bc6",
      traps: [
        {
          title: "Bell is stable, not growing",
          body: "A bell-shaped pyramid has about equal young and breeding adults: the population holds steady. Only the triangular pyramid shows growth.",
        },
        {
          title: "Emigration takes away",
          body: "Immigration brings individuals in and adds to density; emigration sends them out and reduces it.",
        },
        {
          title: "Pyramid shape is not a growth curve",
          body: "Expanding, stable and declining describe age pyramids. 'S-shaped' describes a logistic growth curve, a different graph.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbop-growth",
      name: "Growth models and life history",
      intuition:
        "With unlimited food and space a population snowballs: the more there are, the faster they add more. Real resources run out, so growth slows and levels off at the most the habitat can support. How a species spends its life, breeding once or many times, few young or many, is its own answer to the same limits.",
      definition:
        "- **Exponential growth**: with unlimited resources, dN/dt = rN, where **N is the population size** and **r is the intrinsic rate of natural increase**. Its curve is **J-shaped**; integrated, Nt = N₀eʳᵗ.\n" +
        "- r for the Norway rat is 0.015 and for the flour beetle 0.12. In 1981, r for the human population of India was 0.0205.\n" +
        "- **Logistic growth** (Verhulst-Pearl): resources are limited, so growth slows near the **carrying capacity (K)**, the largest population the habitat can support. dN/dt = rN((K − N)/K). Its curve is **sigmoid (S-shaped)**. It is considered more realistic.\n" +
        "- **Life-history variation**: populations evolve to maximise their reproductive fitness. Some organisms breed only once in their lifetime; others breed many times (most birds and mammals).\n" +
        "- Some produce a large number of small offspring (oysters, pelagic fishes); others a small number of large offspring (birds, mammals).",
      table: {
        columns: ["Growth model", "Curve", "Resources"],
        rows: [
          { cells: ["Exponential", "J-shaped", "Unlimited"] },
          { cells: ["Logistic (Verhulst-Pearl)", "S-shaped (sigmoid)", "Limited; levels off at K"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does K stand for in the logistic growth equation?",
        steps: ["Growth stops when the population reaches the most the habitat can hold."],
        answer: "The carrying capacity",
      },
      practiceSet: [
        { prompt: "What is r in dN/dt = rN?", answer: "The intrinsic rate of natural increase" },
        { prompt: "What shape is the exponential growth curve?", answer: "J-shaped" },
        { prompt: "Name an organism that produces many small offspring.", answer: "Oysters (or pelagic fishes)" },
      ],
      pyqExampleId: "7e6a3c28-3cc4-42d0-82c8-6defe1dd341e",
      traps: [
        {
          title: "N is the population, r is the rate",
          body: "In dN/dt = rN, N is the population size and r the intrinsic rate of natural increase. N is not births or deaths.",
        },
        {
          title: "Logistic is S, exponential is J",
          body: "Limited resources give the S-shaped (sigmoid) logistic curve; unlimited resources give the J-shaped exponential curve.",
        },
        {
          title: "Many offspring are small offspring",
          body: "Oysters and pelagic fishes make huge numbers of small young; birds and mammals make few, large ones.",
        },
      ],
    },
  ],
};
