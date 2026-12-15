import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_EC_PRODUCTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Productivity and Decomposition",
  title: "Productivity and Decomposition",
  oneLineDefinition:
    "How fast an ecosystem makes organic matter (gross and net primary productivity, secondary productivity), how little sunlight plants actually use, and the five steps by which decomposers turn dead matter into humus and minerals.",
  whyItMatters:
    "This page has 8 of the chapter's 13 questions. Five are on productivity (its unit, the GPP and NPP relation, a match of terms, the most productive ecosystem, the share of sunlight that is PAR) and three on decomposition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbec-productivity",
      name: "Primary and secondary productivity",
      intuition:
        "Productivity is a rate, like a salary: not how much you have, but how much comes in per unit of time. Plants earn a gross amount by photosynthesis, spend part of it on their own respiration, and what is left over is what every animal in the ecosystem has to live on.",
      definition:
        "- **Primary production** is the amount of biomass or organic matter produced per unit area over a time period by plants during photosynthesis.\n" +
        "- The **rate** of biomass production is **productivity**. It is expressed in terms of weight, as grams per square metre per year, or in terms of energy.\n" +
        "- **Gross primary productivity (GPP)** is the rate of production of organic matter during photosynthesis. A considerable part of it is used by the plants in **respiration (R)**.\n" +
        "- **Net primary productivity (NPP)** = GPP − R. NPP is the biomass available for the consumption of heterotrophs (herbivores and decomposers).\n" +
        "- **Secondary productivity** is the rate of formation of new organic matter by consumers.\n" +
        "- **Standing state**: the amount of nutrients (carbon, nitrogen, phosphorus, calcium) present in the soil at any given time. **Standing crop**: the mass of living material in a trophic level at a given time.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["GPP", "Rate of production of organic matter in photosynthesis"] },
          { cells: ["NPP", "GPP minus respiration; available to heterotrophs"] },
          { cells: ["Secondary productivity", "Rate of formation of organic matter by consumers"] },
          { cells: ["Standing state", "Nutrients in the soil at a given time"] },
          { cells: ["Standing crop", "Living mass in a trophic level at a given time"] },
        ],
      },
      selfCheckExample: {
        prompt: "A grassland fixes 1000 units of energy a year by photosynthesis and its plants respire 400 of them. What is its NPP?",
        steps: ["NPP = GPP − R = 1000 − 400."],
        answer: "600 units a year",
      },
      practiceSet: [
        { prompt: "What is the rate of formation of new organic matter by consumers called?", answer: "Secondary productivity" },
        { prompt: "Which is larger, GPP or NPP?", answer: "GPP" },
        { prompt: "What is the amount of nutrients in the soil at a given time called?", answer: "The standing state" },
      ],
      pyqExampleId: "04bf2a1d-c73a-406f-a7f5-9b5525772f97",
      traps: [
        {
          title: "NPP feeds the heterotrophs",
          body: "The biomass available to herbivores and decomposers is the net amount, NPP, not the gross amount, because the plants have already used part of GPP in respiration.",
        },
        {
          title: "Standing state is not standing crop",
          body: "Standing state is nutrients in the soil; standing crop is living mass in a trophic level. They are paired in match lists to catch you.",
        },
        {
          title: "Respiration is subtracted",
          body: "NPP is GPP minus respiration. Adding respiration to NPP gives back GPP.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbec-npp",
      name: "Net productivity of the biosphere and sunlight",
      intuition:
        "Plants run the whole living world on a tiny slice of the sunlight that falls on them. Only part of sunlight is the right colour for photosynthesis, and plants catch only a small share of even that part.",
      definition:
        "- Primary productivity depends on the **plant species** in an area, environmental factors, availability of nutrients and the photosynthetic capacity of plants, so it **varies** between types of ecosystem.\n" +
        "- The annual NPP of the whole biosphere is about **170 billion tons** (dry weight) of organic matter. The **oceans**, though they cover about 70% of the surface, give only about **55 billion tons**.\n" +
        "- Of the incident solar radiation, **less than 50%** is **photosynthetically active radiation (PAR)**.\n" +
        "- Plants capture only **2 to 10%** of the PAR, and this small amount sustains the entire living world.\n" +
        "- Except for deep-sea hydrothermal ecosystems, the **sun** is the only source of energy for all ecosystems on Earth.",
      table: {
        columns: ["Quantity", "Value"],
        rows: [
          { cells: ["PAR as a share of incident sunlight", "Less than 50%"] },
          { cells: ["PAR captured by plants", "2 to 10%"] },
          { cells: ["Annual NPP of the biosphere", "About 170 billion tons dry weight"] },
          { cells: ["Share from the oceans", "About 55 billion tons"] },
        ],
      },
      selfCheckExample: {
        prompt: "The oceans cover most of the Earth. Do they give most of its net primary productivity?",
        steps: ["The oceans give about 55 of the biosphere's 170 billion tons a year."],
        answer: "No: about a third, despite their area",
      },
      practiceSet: [
        { prompt: "What share of PAR do plants capture?", answer: "2 to 10%" },
        { prompt: "Which ecosystems do not depend on the sun for energy?", answer: "Deep-sea hydrothermal ecosystems" },
        { prompt: "What is the annual NPP of the biosphere?", answer: "About 170 billion tons (dry weight)" },
      ],
      pyqExampleId: "e803690d-f4dd-43ad-b86b-300d14b88384",
      traps: [
        {
          title: "PAR is not what plants capture",
          body: "Less than 50% of sunlight is PAR; plants capture only 2 to 10% of that PAR. Do not answer the second figure when the first is asked.",
        },
        {
          title: "Big area, low productivity",
          body: "The oceans cover about 70% of the surface but give only about a third of the biosphere's NPP. Area does not decide productivity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbec-decomposition",
      name: "Decomposition",
      intuition:
        "Decomposers are the recyclers. Earthworms tear dead leaves into bits, rain washes the soluble salts down, enzymes break the rest into simple chemicals, and what is hardest to break builds up as dark humus, which microbes then release very slowly.",
      definition:
        "- **Detritus** is dead plant remains (leaves, bark, flowers) and dead remains of animals, including faecal matter. It is the raw material of decomposition.\n" +
        "- **Fragmentation**: detritivores such as the **earthworm** break detritus into smaller particles.\n" +
        "- **Leaching**: water-soluble **inorganic** nutrients go down into the soil horizon and get precipitated as unavailable salts.\n" +
        "- **Catabolism**: bacterial and fungal enzymes degrade detritus into simpler inorganic substances.\n" +
        "- **Humification**: a dark coloured, amorphous substance called **humus** accumulates. It is highly resistant to microbial action, decomposes very slowly, is colloidal, and serves as a reservoir of nutrients.\n" +
        "- **Mineralisation**: the humus is further degraded by some microbes. It is the last step.\n" +
        "- **Rate**: slower if detritus is rich in lignin and chitin, faster if rich in nitrogen and water-soluble substances such as sugars. Warm and moist conditions favour decomposition; low temperature and **anaerobiosis** inhibit it. Decomposition is largely an **oxygen-requiring** process.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Fragmentation", "Detritivores break detritus into bits"] },
          { cells: ["Leaching", "Soluble inorganic nutrients sink and precipitate"] },
          { cells: ["Catabolism", "Enzymes break detritus into simple substances"] },
          { cells: ["Humification", "Humus accumulates"] },
          { cells: ["Mineralisation", "Microbes slowly degrade the humus"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does organic matter build up in waterlogged, cold soils?",
        steps: ["Decomposition needs oxygen and warmth.", "Low temperature and anaerobiosis slow it down."],
        answer: "Decomposition is inhibited, so organic matter accumulates",
      },
      practiceSet: [
        { prompt: "Which step is carried out by earthworms?", answer: "Fragmentation" },
        { prompt: "Why does humus decompose slowly?", answer: "It is highly resistant to microbial action" },
        { prompt: "Which detritus decomposes slowly: one rich in lignin or one rich in sugars?", answer: "Lignin-rich detritus" },
      ],
      pyqExampleId: "e821bcb3-d0c2-4cf3-93d0-1f60052c6f8b",
      traps: [
        {
          title: "Humification comes before mineralisation",
          body: "Humus must form before microbes can mineralise it. An option that puts mineralisation first is wrong.",
        },
        {
          title: "Decomposition needs oxygen",
          body: "Decomposition is largely an aerobic process; lack of oxygen slows it down. It is not an anaerobic process.",
        },
        {
          title: "Chemical nature sets the rate",
          body: "Lignin and chitin decompose slowly; nitrogen-rich and sugary detritus decomposes fast. The same climate can give different rates for different detritus.",
        },
      ],
    },
  ],
};
