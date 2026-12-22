import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BC_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity Conservation",
  title: "Biodiversity Conservation",
  oneLineDefinition:
    "Biodiversity is saved in situ, by protecting whole habitats such as hotspots, national parks, sanctuaries, biosphere reserves and sacred groves, or ex situ, by keeping threatened species in zoos, gardens, seed banks and frozen stores.",
  whyItMatters:
    "5 questions, the most in this chapter. In situ conservation was asked three times: an MCQ in 2023, one example in 2025, and in 2026 an explanation with the number of national parks in India. The 2025 paper also asked which regions are called biodiversity hotspots, and the 2023 paper had a fill in the blank on the Johannesburg summit.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbc-hotspots",
      name: "Biodiversity hotspots",
      intuition:
        "Money for conservation is short, so spend it first on the few places that hold a huge number of species found nowhere else and are losing them fast.",
      definition:
        "- More species need saving than conservation resources can cover, so conservationists picked out **biodiversity hotspots** for maximum protection.\n" +
        "- A hotspot is a region with **very high species richness** and a **high degree of endemism**. **Endemic** species are confined to that region and found nowhere else.\n" +
        "- Hotspots are also regions of **fast habitat loss**.\n" +
        "- **25** hotspots were named at first; **nine** more were added later, making **34** in the world.\n" +
        "- **Three** of them cover India's richest regions: the **Western Ghats and Sri Lanka**, **Indo-Burma** and the **Himalaya**.\n" +
        "- Together all hotspots cover **less than 2 per cent** of the earth's land, yet they hold a very large number of species. Protecting them strictly could cut the ongoing mass extinctions by **almost 30 per cent**.\n" +
        "- Hotspots are an **in situ** approach: the species are protected where they live.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          { cells: ["Two tests a region must pass", "Very high species richness and a high degree of endemism"] },
          { cells: ["Number in the world", "34 (25 first, then 9 more)"] },
          { cells: ["Hotspots covering India", "Western Ghats and Sri Lanka, Indo-Burma, Himalaya"] },
          { cells: ["Share of the earth's land", "Less than 2 per cent"] },
          { cells: ["Gain from strict protection", "Ongoing mass extinctions cut by almost 30 per cent"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A mountain range holds a great many frog and orchid species, most of them found nowhere else, and its forests are being cleared quickly. Does it fit the idea of a biodiversity hotspot? Give the reason.",
        steps: [
          "It is rich in species and most of them are endemic: the two tests of a hotspot.",
          "Fast habitat loss is also typical of hotspots, which is why they are protected first.",
        ],
        answer: "Yes: high species richness, high endemism and fast habitat loss",
      },
      practiceSet: [
        { prompt: "What does endemism mean?", answer: "Species being confined to one region and found nowhere else" },
        { prompt: "Name the three hotspots that cover India's richest regions.", answer: "Western Ghats and Sri Lanka, Indo-Burma, and Himalaya" },
        { prompt: "How many hotspots were identified at first?", answer: "25" },
      ],
      pyqExampleId: "a3d8b0c2-dc26-434e-9937-b64bf93a7aae",
      traps: [
        {
          title: "Many species alone is not enough",
          body: "A hotspot needs both high species richness and high endemism. Leave out endemism and the definition is incomplete.",
        },
        {
          title: "The Western Ghats hotspot includes Sri Lanka",
          body: "Name it in full as 'Western Ghats and Sri Lanka'. The Eastern Ghats are not one of India's three hotspots.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbc-insitu",
      name: "In situ conservation: protected areas and sacred groves",
      intuition:
        "Guard the home and you guard everyone living in it: protect the forest and the tiger, its prey and its plants are all safe together.",
      definition:
        "- **In situ (on site) conservation** protects species in their **natural habitat**. The whole ecosystem is conserved, so diversity at every level is saved: NCERT puts it as **saving the entire forest to save the tiger**.\n" +
        "- India protects its unique, species-rich regions by law as **biosphere reserves, national parks and wildlife sanctuaries**. The NCERT book gives **14 biosphere reserves, 90 national parks and 448 wildlife sanctuaries**.\n" +
        "- The number of national parks has grown since the book was written: India had **106** national parks in 2023. If a paper asks the present number, give that and mention the book's 90.\n" +
        "- **Sacred groves** are patches of forest set aside by religious and cultural tradition, where every tree and animal is fully protected. They are found in the **Khasi and Jaintia Hills** (Meghalaya), the **Aravalli Hills of Rajasthan**, the **Western Ghats** of Karnataka and Maharashtra, and the **Sarguja, Chanda and Bastar** areas of Madhya Pradesh. In Meghalaya they are the last refuge of many rare and threatened plants.\n" +
        "- Hotspots, national parks, sanctuaries, biosphere reserves and sacred groves are all **in situ**. Zoos, botanical gardens, safari parks and seed banks are **ex situ**.",
      table: {
        columns: ["Point", "In situ", "Ex situ"],
        rows: [
          { cells: ["Where the species is kept", "In its natural habitat", "Away from its habitat, in special settings"] },
          { cells: ["What is protected", "The whole ecosystem", "Chosen threatened species, or their seeds and gametes"] },
          { cells: ["Examples", "National parks, wildlife sanctuaries, biosphere reserves, sacred groves", "Zoological parks, botanical gardens, safari parks, seed banks"] },
          { cells: ["When used", "Routine protection of rich regions", "Urgent rescue of an endangered species"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a village of the Aravalli Hills, people have never let anyone cut a tree or kill an animal in one old forest patch, for religious reasons. What is such a patch called, and is it in situ or ex situ conservation?",
        steps: [
          "A forest protected by religious and cultural tradition is a sacred grove.",
          "The plants and animals stay in their natural home, so it is in situ.",
        ],
        answer: "A sacred grove, an example of in situ conservation",
      },
      practiceSet: [
        { prompt: "Is a wildlife sanctuary in situ or ex situ conservation?", answer: "In situ" },
        { prompt: "Name the sacred grove region of Rajasthan given in NCERT.", answer: "The Aravalli Hills" },
        { prompt: "Give the three kinds of legally protected areas in India.", answer: "Biosphere reserves, national parks and wildlife sanctuaries" },
        { prompt: "Is a botanical garden in situ or ex situ?", answer: "Ex situ" },
      ],
      pyqExampleId: "37ba17a3-8e2e-4aef-988c-bd88a3c97144",
      traps: [
        {
          title: "A zoo or safari park is ex situ",
          body: "Zoological parks, botanical gardens and wildlife safari parks take species out of their habitat, so they are ex situ, even when the safari park looks like a forest.",
        },
        {
          title: "Explain, then give an example",
          body: "For \"explain in situ conservation\", say it protects species in their natural habitat and saves the whole ecosystem, then name one example such as a national park. An example alone is not an explanation.",
        },
        {
          title: "The book's 90 is not today's count",
          body: "NCERT's figure of 90 national parks is old. A question on the present number wants the current count (106 in 2023); writing both does no harm.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbbc-exsitu",
      name: "Ex situ conservation and world agreements",
      intuition:
        "When a species can no longer survive at home, move it, or freeze its seeds and gametes, and keep it alive somewhere safe.",
      definition:
        "- **Ex situ (off site) conservation** is the right approach when a plant or animal is **endangered or threatened** (at very high risk of dying out in the wild soon) and needs urgent help.\n" +
        "- The threatened species is taken out of its habitat and kept with special care in **zoological parks, botanical gardens and wildlife safari parks**. Some animals now extinct in the wild still live on in zoos.\n" +
        "- Newer methods go beyond enclosures: **cryopreservation** keeps gametes alive and fertile for long periods; eggs can be **fertilised in vitro**; plants can be multiplied by **tissue culture**; and seeds of many genetic strains of crop plants are stored in **seed banks**.\n" +
        "- Biodiversity crosses national borders, so saving it is the duty of all nations together.\n" +
        "- The **Convention on Biological Diversity**, called **'The Earth Summit'**, met at **Rio de Janeiro in 1992** and asked all nations to conserve biodiversity and use its benefits sustainably.\n" +
        "- At the follow-up **World Summit on Sustainable Development** in **Johannesburg, South Africa**, **190 countries** pledged to bring a significant fall in the rate of biodiversity loss by 2010.",
      table: {
        columns: ["Method or meeting", "What it does"],
        rows: [
          { cells: ["Cryopreservation", "Keeps gametes of threatened species alive and fertile for long periods"] },
          { cells: ["In vitro fertilisation", "Fertilises eggs outside the body"] },
          { cells: ["Tissue culture", "Multiplies plants from small pieces of tissue"] },
          { cells: ["Seed banks", "Store seeds of genetic strains of commercially important plants"] },
          { cells: ["Earth Summit, Rio de Janeiro, 1992", "Asked all nations to conserve biodiversity and use it sustainably"] },
          { cells: ["World Summit, Johannesburg", "190 countries pledged to slow the loss of biodiversity by 2010"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A wildlife centre stores the frozen sperm of a rare antelope for many years so that calves can be bred later. Name the technique and the kind of conservation.",
        steps: [
          "Freezing gametes to keep them alive and fertile is cryopreservation.",
          "The gametes are kept away from the animal's natural habitat, so this is ex situ conservation.",
        ],
        answer: "Cryopreservation, a method of ex situ conservation",
      },
      practiceSet: [
        { prompt: "When is ex situ conservation the right choice?", answer: "When a species is endangered or threatened and needs urgent measures to save it" },
        { prompt: "Which meeting was called the Earth Summit, and where was it held?", answer: "The Convention on Biological Diversity, at Rio de Janeiro in 1992" },
        { prompt: "How many countries made the pledge at the World Summit on Sustainable Development?", answer: "190" },
      ],
      pyqExampleId: "f4f18fef-dd02-4c44-88a0-e1cc7896da82",
      traps: [
        {
          title: "Do not swap the two cities",
          body: "Rio de Janeiro (Brazil) hosted the Earth Summit, the first meeting, in 1992. Johannesburg (South Africa) hosted the later World Summit on Sustainable Development.",
        },
        {
          title: "Seed banks are ex situ",
          body: "Seeds stored in a bank are far from where the plant grows, so a seed bank is ex situ conservation, like a zoo or a botanical garden.",
        },
      ],
    },
  ],
};
