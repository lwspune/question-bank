import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FW_BIODIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity and its Depletion",
  title: "Biodiversity, India's Wealth of Species and Species at Risk",
  oneLineDefinition:
    "Biodiversity is the variety of wild and cultivated plants, animals and micro-organisms that live together and depend on one another; India is one of the richest countries in it, and some of its species are now at risk.",
  whyItMatters:
    "3 questions. The 2024 paper asked what biodiversity is (1 mark) and, in an MCQ, roughly what share of the world's species India has. The 2023 paper asked for a note on vulnerable species (2 marks).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxfw-meaning",
      name: "What biodiversity means",
      intuition:
        "Walk through a village in Rajasthan: khejri trees, camels, peacocks, wheat in the fields, insects in the soil. They are all different, yet each needs the others. That whole mix of life, and the links inside it, is biodiversity.",
      definition:
        "- **Biodiversity** (short for **biological diversity**) is the variety of life in an area: **wild** plants and animals, **cultivated** crops and farm animals, and **micro-organisms**.\n" +
        "- These living things are **different in form and function**, but they are tied to one another through a network of **interdependence**.\n" +
        "- Humans are only **one part** of this web of life, and we depend on it to stay alive.\n" +
        "- Plants, animals and micro-organisms keep the **air**, the **water** and the **soil** fit for use.\n" +
        "- **Forests** are the **primary producers**: every other living being depends on them.",
      authoredExample: {
        prompt: "Write a 1-mark answer: what is biodiversity?",
        steps: [
          "Name what it is: the variety of living things in an area.",
          "Name the kinds: plants, animals and micro-organisms, both wild and cultivated.",
          "Add the link: they differ in form and function but depend on one another.",
        ],
        answer: "Biodiversity is the variety of wild and cultivated plants, animals and micro-organisms of an area, which differ in form and function but depend on one another",
      },
      selfCheckExample: {
        prompt: "Why are forests called the primary producers?",
        steps: [
          "Plants in forests make food from sunlight.",
          "All other living beings depend on this food, directly or through other animals.",
        ],
        answer: "Because all other living beings depend on the food that forest plants make",
      },
      practiceSet: [
        { prompt: "What is the full form of biodiversity?", answer: "Biological diversity" },
        { prompt: "Name three things that plants, animals and micro-organisms keep fit for human life.", answer: "Air, water and soil" },
        { prompt: "Are cultivated crops a part of biodiversity?", answer: "Yes. Biodiversity counts cultivated species as well as wild ones" },
      ],
      pyqExampleId: "6669b0ef-c9d0-42ad-8b40-39a13dde2748",
      traps: [
        {
          title: "Only wild animals",
          body: "Biodiversity is not just wild animals. It also takes in plants, micro-organisms and cultivated crops. Name all of them in a definition.",
        },
        {
          title: "No word about the links",
          body: "A good definition says the living things depend on one another. A plain list of plants and animals is weaker than an answer that names the links.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxfw-india-richness",
      name: "India's rich biodiversity and why we conserve it",
      intuition:
        "India has deserts, snowy mountains, rainforests, coasts and islands, so it holds a huge range of plants and animals. Losing them would hurt our farms, our rivers and our health, which is why the country works to conserve them.",
      definition:
        "- India is one of the world's **richest countries** in biological diversity.\n" +
        "- Scientists think the number of species still **to be discovered** may be **two or three times** the number known.\n" +
        "- Older editions of the NCERT book gave India's share as **nearly 8 per cent** of all the species in the world. The present book drops this figure, but the Rajasthan paper of 2024 asked it, so learn it.\n" +
        "- **Why conserve:** conservation saves our **life support systems**, that is water, air and soil. It also saves the **genetic diversity** that species need to grow well and to breed.\n" +
        "- Farming still depends on **traditional crop varieties**, and **fisheries** depend on the variety of life in water.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["India's place", "One of the world's richest countries in biodiversity"],
            noteAmber: "Board 2024 MCQ asked India's approximate share of the world's species.",
          },
          { cells: ["Species still unknown", "Possibly two or three times the number already found"] },
          { cells: ["Life support systems", "Water, air and soil"] },
          { cells: ["Genetic diversity", "Kept for better growth of species and for breeding"] },
          { cells: ["Farming and fishing", "Depend on traditional crop varieties and on life in water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give two reasons why India must conserve its forests and wildlife.",
        steps: [
          "Conservation keeps the life support systems of water, air and soil.",
          "It keeps the genetic diversity of plants and animals, which farming and breeding need.",
        ],
        answer: "To keep water, air and soil fit for life, and to keep genetic diversity for crops and breeding",
      },
      practiceSet: [
        { prompt: "Name the three life support systems that conservation keeps.", answer: "Water, air and soil" },
        { prompt: "On what kind of biodiversity do fisheries depend?", answer: "Aquatic biodiversity, the variety of life in water" },
        { prompt: "Why do farmers need genetic diversity?", answer: "They still depend on traditional crop varieties for growing and breeding crops" },
      ],
      pyqExampleId: "a2bdc65a-cd77-4d43-bc58-f0b065464bc6",
      traps: [
        {
          title: "A share of India, not of the world",
          body: "The figure is India's share of the WORLD's species. It is not the share of India's land under forest. Read the stem before you pick.",
        },
        {
          title: "Thinking all species are known",
          body: "The book says many species are still to be found, perhaps two or three times the known number. Do not write that India's species have all been counted.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxfw-species-categories",
      name: "Categories of species: normal, endangered, vulnerable and more",
      intuition:
        "Species are sorted by how safe they are, a bit like a health report. Some are doing fine, some are getting weak, some are close to dying out, and some are already gone. Vulnerable species sit in the middle: not yet endangered, but heading there.",
      definition:
        "- The **International Union for Conservation of Nature and Natural Resources (IUCN)** sorts species into categories by how safe their numbers are.\n" +
        "- **Vulnerable species:** their numbers have **fallen** to a level from where they are **likely to become endangered in the near future** if the harmful factors go on. Examples: **blue sheep, Asiatic elephant, Gangetic dolphin**.\n" +
        "- **Endangered species** are in danger of dying out. **Rare species** have small numbers. **Endemic species** live only in one area. **Extinct species** are not found at all.\n" +
        "- This topic was in older editions of the NCERT book and is not in the present one. Rajasthan asked it in 2023 as a 2-mark note, so learn the meaning and three examples.",
      table: {
        columns: ["Category", "Meaning", "Examples"],
        rows: [
          { cells: ["Normal species", "Numbers normal for survival", "Cattle, sal, pine, rodents"] },
          { cells: ["Endangered species", "In danger of extinction if the harmful factors go on", "Blackbuck, crocodile, Indian wild ass, Indian rhino, lion-tailed macaque"] },
          {
            cells: ["Vulnerable species", "Numbers fallen; likely to become endangered soon", "Blue sheep, Asiatic elephant, Gangetic dolphin"],
            noteAmber: "Board 2023 asked for a note on vulnerable species (2 marks): the meaning plus examples.",
          },
          { cells: ["Rare species", "Small numbers; may become endangered or vulnerable", "Himalayan brown bear, desert fox, hornbill"] },
          { cells: ["Endemic species", "Found only in one area, cut off by natural barriers", "Andaman teal, Nicobar pigeon, mithun in Arunachal Pradesh"] },
          { cells: ["Extinct species", "Not found even after searching where they lived", "Asiatic cheetah, pink head duck"] },
        ],
      },
      selfCheckExample: {
        prompt: "What are endemic species? Give two examples.",
        steps: [
          "Endemic species are found only in one particular area, often cut off by natural or geographical barriers.",
          "Examples: the Andaman teal and the Nicobar pigeon.",
        ],
        answer: "Species found only in one area; for example the Andaman teal and the Nicobar pigeon",
      },
      practiceSet: [
        { prompt: "In which category is the blackbuck placed?", answer: "Endangered species" },
        { prompt: "Name one extinct species of India.", answer: "The Asiatic cheetah (or the pink head duck)" },
        { prompt: "In which category is the Himalayan brown bear placed?", answer: "Rare species" },
      ],
      pyqExampleId: "07a5b5de-3bfc-4a8f-a3b6-eb8a123ec11c",
      traps: [
        {
          title: "Vulnerable is not endangered",
          body: "A vulnerable species is not yet endangered; it is LIKELY to become endangered soon. Writing \"in danger of extinction\" for vulnerable gives the meaning of the wrong category.",
        },
        {
          title: "A note with no examples",
          body: "A 2-mark note needs the meaning AND examples. Add the blue sheep, the Asiatic elephant and the Gangetic dolphin.",
        },
      ],
    },
  ],
};
