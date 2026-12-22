import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_BC_SPECIES_NOTE: SubtopicNote = {
  subtopicName: "Species Numbers and Patterns of Biodiversity",
  title: "Species Numbers and Patterns of Biodiversity",
  oneLineDefinition:
    "Slightly more than 1.5 million species have been described, Robert May puts the real total near 7 million, animals and above all insects dominate the count, and the tropics hold far more species than the poles.",
  whyItMatters:
    "5 questions, all from board papers: one in 2024, one in 2025 and three in 2026. The board asked the word for species found in one region only (2024), two hypotheses for the richness of the tropics (2025), and in 2026 the share of animals among recorded species, the richest animal group and the scientist behind the global estimate.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabbc-count",
      name: "Counting species: May's estimate and the big groups",
      intuition:
        "We know how many species have been named, but nobody has named them all, so the true total has to be estimated from a group that has been studied very well.",
      definition:
        "- According to the **IUCN (2004)**, the plant and animal species described so far number **slightly more than 1.5 million**. How many are still undiscovered is not known.\n" +
        "- Species lists are more complete in temperate countries than in tropical ones, and most undiscovered species are in the tropics. So biologists compare the **temperate to tropical species richness** of an insect group that has been studied thoroughly, and **extrapolate** that ratio to other animals and plants.\n" +
        "- Some extreme estimates run from 20 to 50 million. The more conservative and scientifically sound estimate, by **Robert May**, places global species diversity at **about 7 million**.\n" +
        "- Of the species recorded, **more than 70 per cent are animals**. Plants (including algae, fungi, bryophytes, gymnosperms and angiosperms) make up **no more than 22 per cent**.\n" +
        "- Among animals, **insects** are the most species-rich group, more than 70 per cent of all animal species: out of every 10 animals, 7 are insects.\n" +
        "- **Fungi** have more species than fishes, amphibians, reptiles and mammals put together.\n" +
        "- India has only **2.4 per cent** of the world's land area but **8.1 per cent** of global species diversity, which makes it one of the **12 mega diversity countries**.",
      table: {
        columns: ["Fact a Part A question may ask", "The answer"],
        rows: [
          { cells: ["Species described so far (IUCN, 2004)", "Slightly more than 1.5 million"] },
          { cells: ["Conservative estimate of all species on earth", "About 7 million, by Robert May"] },
          {
            cells: ["Share of recorded species that are animals", "More than 70 per cent"],
            pyqExampleId: "158824e1-8f8f-4e9c-a71b-cf634d56378e",
            noteAmber: "Board 2026 (Exam 1): a fill in the blank on this share.",
          },
          {
            cells: ["Most species-rich group of animals", "Insects, more than 70 per cent of animal species"],
            pyqExampleId: "39714b43-c8dd-427c-890e-7bdfe6af8e67",
            noteAmber: "Board 2026 (Exam 2): an MCQ with fishes, birds and mammals as the wrong options.",
          },
          { cells: ["Share of recorded species that are plants", "No more than 22 per cent"] },
          { cells: ["India's share of land and of species", "2.4 per cent of land, 8.1 per cent of species"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do biologists study one well-known insect group in temperate and tropical countries before they estimate the total number of species on earth?",
        steps: [
          "Species lists are fairly complete for temperate countries but not for tropical ones, where most undiscovered species live.",
          "The ratio of temperate to tropical species in a thoroughly studied insect group is found first.",
          "That ratio is then extrapolated to other groups of animals and plants to give a rough total.",
        ],
        answer: "Its temperate to tropical ratio is extrapolated to other groups, because tropical species lists are incomplete",
      },
      practiceSet: [
        { prompt: "True or false: fishes, amphibians, reptiles and mammals taken together have more species than fungi.", answer: "False. Fungi have more species than all four of these groups combined." },
        { prompt: "Fill in the blank: plants, including algae, fungi, bryophytes, gymnosperms and angiosperms, make up no more than ______ of all recorded species.", answer: "22 per cent" },
        { prompt: "What share of the world's land area does India have, and what share of global species diversity?", answer: "2.4 per cent of the land and 8.1 per cent of the species" },
      ],
      pyqExampleId: "8de149ce-5071-4e6b-b897-fe73c293eda1",
      traps: [
        {
          title: "May estimated; Wilson named",
          body: "Robert May gave the conservative, scientifically sound estimate of all species on earth. Edward Wilson popularised the word biodiversity, David Tilman ran the outdoor plot experiments and Paul Ehrlich gave the rivet popper hypothesis. A hurried student picks Wilson because his name is the best known.",
        },
        {
          title: "Animals lead, and insects lead the animals",
          body: "More than 70 per cent of recorded species are animals, not plants, and insects are the richest animal group. Fishes, birds and mammals are far behind.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbc-tropics",
      name: "Why the tropics hold more species",
      intuition:
        "The tropics have had the longest calm history, the steadiest weather and the most sunshine, and each of these gives life more chances to split into new species.",
      definition:
        "- **Latitudinal gradient:** species diversity generally **decreases from the equator towards the poles**. With very few exceptions, the **tropics (23.5° N to 23.5° S)** have more species than temperate or polar areas.\n" +
        "- Colombia, near the equator, has nearly **1,400** bird species, New York at 41° N has **105** and Greenland at 71° N only **56**. India, with much of its land in the tropics, has more than **1,200** bird species.\n" +
        "- The largely tropical **Amazonian rain forest** has the **greatest biodiversity on earth**.\n" +
        "- Ecologists offer three hypotheses for the richness of the tropics:\n" +
        "- **(a) Long evolutionary time:** speciation is generally a function of time. Temperate regions faced frequent **glaciations** in the past, while the tropics stayed **relatively undisturbed for millions of years**, so they had a long time for species to diversify.\n" +
        "- **(b) A constant environment:** tropical environments are **less seasonal, more constant and predictable**. Such constant environments promote **niche specialisation** and so a greater species diversity.\n" +
        "- **(c) More solar energy:** more sunlight reaches the tropics, which gives **higher productivity**, and this may add to diversity indirectly.",
      table: {
        columns: ["Hypothesis", "The reason a 2-mark answer must give"],
        rows: [
          { cells: ["Long evolutionary time", "No frequent glaciations, so millions of undisturbed years for speciation"] },
          { cells: ["Less seasonal environment", "Constant, predictable conditions promote niche specialisation"] },
          { cells: ["More solar energy", "Higher productivity, which may raise diversity indirectly"] },
        ],
      },
      selfCheckExample: {
        prompt: "Region X keeps the same warm, wet weather all year. Region Y has hot summers and freezing winters. Which region is likely to hold more species, and which hypothesis explains it?",
        steps: [
          "X has a constant, predictable environment; Y is strongly seasonal.",
          "A constant environment promotes niche specialisation, which leads to greater species diversity.",
        ],
        answer: "Region X, by the hypothesis that a less seasonal, constant environment promotes niche specialisation",
      },
      practiceSet: [
        { prompt: "Between which latitudes do the tropics lie?", answer: "23.5° N and 23.5° S" },
        { prompt: "India has more than how many bird species, and why does NCERT link this to latitude?", answer: "More than 1,200, because much of India's land lies in the tropics" },
        { prompt: "How does species diversity change as one moves from the equator towards the poles?", answer: "It generally decreases" },
      ],
      pyqExampleId: "227048dd-2470-437f-a350-9893819ffe60",
      traps: [
        {
          title: "Name the hypothesis and its reason",
          body: "Writing only 'long evolutionary time' earns half the mark. Add why: temperate regions had frequent glaciations, while the tropics stayed undisturbed for millions of years.",
        },
        {
          title: "Solar energy works through productivity",
          body: "More sunlight does not create species directly. It gives higher productivity, and that may raise diversity indirectly.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabbc-endemic",
      name: "Endemic species and the words around them",
      intuition:
        "An endemic species is like a dish cooked in only one village: if that village loses it, the world loses it.",
      definition:
        "- **Endemic** species are those **confined to a particular region and not found anywhere else**. The degree of endemism is high where many species live in one region only.\n" +
        "- **Biodiversity hotspots** are chosen for **very high species richness** and a **high degree of endemism**. There are **34** of them in the world, and three cover India's richest regions: the **Western Ghats and Sri Lanka, Indo-Burma and the Himalaya**.\n" +
        "- **Extinct** species are no longer alive anywhere, such as the **dodo** of Mauritius and the **quagga** of Africa.\n" +
        "- **Endangered or threatened** organisms face a very high risk of extinction in the wild in the near future.\n" +
        "- **Sacred groves** are tracts of forest protected by religious and cultural tradition. The word describes a place, not a kind of species.",
      table: {
        columns: ["Word", "What it means"],
        rows: [
          { cells: ["Endemic", "Confined to one region and found nowhere else"] },
          { cells: ["Extinct", "No longer alive anywhere, like the dodo"] },
          { cells: ["Endangered or threatened", "Very high risk of extinction in the wild in the near future"] },
          { cells: ["Sacred grove", "A forest tract protected by tradition, such as those of the Western Ghats in Karnataka"] },
        ],
      },
      selfCheckExample: {
        prompt: "A frog species lives only in the streams of one hill range in the Western Ghats. Name the term for such a species, and say why such species matter when hotspots are chosen.",
        steps: [
          "A species confined to one region and found nowhere else is endemic.",
          "Hotspots are picked for very high species richness and a high degree of endemism.",
        ],
        answer: "It is endemic; a high degree of endemism is one of the two features that mark a hotspot",
      },
      practiceSet: [
        { prompt: "Name the three biodiversity hotspots that cover India's richest regions.", answer: "Western Ghats and Sri Lanka, Indo-Burma, and the Himalaya" },
        { prompt: "Which two features does a region need to be called a biodiversity hotspot?", answer: "Very high species richness and a high degree of endemism" },
      ],
      pyqExampleId: "05abbaf8-c571-492d-8797-1d4958ebbc14",
      traps: [
        {
          title: "Endemic is about place, not danger",
          body: "An endemic species is confined to one region. It may or may not be threatened. A hurried student picks 'vulnerable', which is about risk of extinction, not about where a species lives.",
        },
        {
          title: "There is no 'sacred species'",
          body: "Sacred groves are protected forests. 'Sacred species' is a made-up option and never the answer for species confined to one region.",
        },
      ],
    },
  ],
};
