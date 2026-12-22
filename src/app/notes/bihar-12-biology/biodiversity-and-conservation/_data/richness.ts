import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_BC_RICHNESS_NOTE: SubtopicNote = {
  subtopicName: "Species Numbers and Patterns of Biodiversity",
  title: "Species Numbers and Patterns of Biodiversity",
  oneLineDefinition:
    "About 1.5 million species have names, Robert May puts the real total near 7 million, India holds far more than its land share, and species thin out from the equator to the poles.",
  whyItMatters:
    "8 questions, all from Bihar Board papers: two in 2024, three in 2025 and three in 2026. Seven are MCQs on single facts (India's share, May's estimate, the megadiverse count, endemic species, lianas, mangroves, glaciation) and one, in 2026, is a 2-mark answer on the latitudinal gradient.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbbc-count",
      name: "How many species, and how many in India",
      intuition:
        "Counting the world's species is like counting books in a library where most shelves have never been opened: the named ones are only a small part of the real stock.",
      definition:
        "- The **IUCN (2004)** puts the species described so far at a little **over 1.5 million**. Nobody knows how many are still unnamed, and most of the unnamed ones live in the **tropics**.\n" +
        "- Wild guesses run from 20 to 50 million. The careful, widely accepted estimate is **Robert May's: about 7 million** species on earth.\n" +
        "- Of the recorded species, **animals** are over 70 per cent and plants (with algae, fungi, bryophytes, gymnosperms and angiosperms) no more than 22 per cent. Within animals, **insects** are over 70 per cent: seven animals in every ten are insects.\n" +
        "- **India** has just **2.4 per cent** of the world's land but **8.1 per cent** of its species, so it is one of the **mega diversity countries** (NCERT counts **12**). About **45,000 plant** species and roughly twice as many animal species are on record here.\n" +
        "- If May is right, only about **22 per cent** of all species are recorded. On that ratio India may still hold over 1,00,000 plant and over 3,00,000 animal species without names.",
      table: {
        columns: ["Fact", "Figure"],
        rows: [
          { cells: ["Species described worldwide (IUCN 2004)", "A little over 1.5 million"] },
          {
            cells: ["Robert May's estimate of all species", "About 7 million"],
            pyqExampleId: "ad9157c9-f7f3-44ca-8545-b019c003a944",
            noteAmber: "Board 2024 asked May's estimate. 1.5 million is the count already described, the option a hurried student picks.",
          },
          { cells: ["India's share of world land area", "2.4 per cent"] },
          { cells: ["India's share of world species", "8.1 per cent"] },
          {
            cells: ["Mega diversity countries", "12 in NCERT; 17 in the list most used today"],
            pyqExampleId: "6ee1d8ea-b933-4bcf-9f55-a1b928997eb6",
            noteAmber: "Board 2026 offered 25, 34, 14 and 17. NCERT's 12 was not there, so pick 17. Note that 34 is NCERT's count of hotspots, a different list.",
          },
          { cells: ["Species recorded from India", "About 45,000 plants and roughly twice as many animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A state has recorded 3,300 species of flowering plants. If only 22 per cent of all species have been recorded, about how many flowering plant species might the state really have?",
        steps: [
          "Recorded species are about 22 per cent of the true number.",
          "True number is about 3,300 divided by 0.22, which is 15,000.",
        ],
        answer: "About 15,000 species",
      },
      practiceSet: [
        { prompt: "Which animal group makes up more than 70 per cent of all recorded animal species?", answer: "Insects" },
        { prompt: "What share of all species does May's estimate suggest has been recorded so far?", answer: "About 22 per cent" },
        { prompt: "How many biodiversity hotspots does NCERT count in the world?", answer: "34" },
      ],
      pyqExampleId: "1538881c-ab22-4540-831f-d7d4d2a0ab20",
      traps: [
        {
          title: "Named is not the same as existing",
          body: "About 1.5 million species have been described, but May's estimate of all species is about 7 million. Read whether the question asks for described species or for the estimate.",
        },
        {
          title: "Hotspots and megadiverse countries are separate lists",
          body: "Hotspots are regions picked for richness and endemism (34 in NCERT); megadiverse countries are whole nations (12 in NCERT). Do not swap the two numbers in an MCQ.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-gradient",
      name: "Latitudinal gradient: why the tropics are richest",
      intuition:
        "Walk from the equator towards a pole and the number of kinds of birds, trees and insects keeps falling, the way a crowded market thins out as you leave the town centre.",
      definition:
        "- Life is spread unevenly over the earth. The best-known pattern is the **latitudinal gradient**: **species diversity falls as we go from the equator towards the poles**.\n" +
        "- With very few exceptions, the **tropics** (23.5° N to 23.5° S) hold more species than temperate or polar lands. Bird counts show it: Colombia near the equator has nearly 1,400 species, New York at 41° N has 105, and Greenland at 71° N only 56. India, mostly tropical, has more than 1,200 bird species.\n" +
        "- A tropical forest in Ecuador can carry up to **10 times** as many vascular plant species as a forest of the same size in the temperate Midwest of the USA.\n" +
        "- The **Amazon rain forest** has the **greatest biodiversity on earth**: more than 40,000 plant species, 3,000 fishes, 1,300 birds and over 1,25,000 invertebrates, with perhaps two million insect species still unnamed.\n" +
        "- Three ideas explain the richness of the tropics: a **long, undisturbed time** for species to form, a **steady, predictable climate**, and **more solar energy**.",
      table: {
        columns: ["Why the tropics hold more species", "What it means"],
        rows: [
          {
            cells: ["Long evolutionary time", "Temperate lands were hit by repeated glaciations; the tropics stayed largely undisturbed for millions of years, so new species had longer to form"],
            pyqExampleId: "2b09f2de-9906-4a5d-8a52-edff696b7fc3",
            noteAmber: "Board 2026 asked which region had less time to evolve because of glaciation: the temperate region.",
          },
          { cells: ["Steady climate", "Less seasonal, more constant and predictable conditions allow niche specialisation, so more species can live side by side"] },
          { cells: ["More solar energy", "More sunlight gives higher productivity, which may in turn support more species"] },
        ],
      },
      selfCheckExample: {
        prompt: "Three forests of equal size lie at 8° S, 38° N and 66° N. Which is likely to hold the most species of trees, and which the fewest? Give one reason.",
        steps: [
          "8° S lies inside the tropics; 38° N is temperate; 66° N is close to the polar zone.",
          "Diversity falls from the equator towards the poles, and the tropics had the longest undisturbed time for new species to form.",
        ],
        answer: "Most at 8° S, fewest at 66° N, because the tropics had a long, undisturbed time for species to form",
      },
      practiceSet: [
        { prompt: "Which forest has the greatest biodiversity on earth?", answer: "The Amazon rain forest in South America" },
        { prompt: "How does a constant, predictable climate lead to more species?", answer: "It allows niche specialisation, so more species can share the habitat" },
        { prompt: "Give the three reasons suggested for the high diversity of the tropics.", answer: "Long undisturbed evolutionary time, a less seasonal and more constant climate, and more solar energy giving higher productivity" },
      ],
      pyqExampleId: "23881a66-3457-43f9-881a-c41ec9e2af67",
      traps: [
        {
          title: "Glaciers shortened the temperate clock",
          body: "Repeated glaciation struck the temperate regions, not the tropics. That is why the temperate zone had less time for species to evolve and diversify.",
        },
        {
          title: "State the trend and back it with an example",
          body: "A 2-mark answer on the latitudinal gradient needs the trend (diversity falls from the equator towards the poles) and one example with the book's bird counts. The trend alone earns only half.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhbbc-area",
      name: "Species-area relationship",
      intuition:
        "Search a bigger patch of forest and you find more kinds of plants, but each new stretch adds fewer new kinds than the last.",
      definition:
        "- **Alexander von Humboldt**, exploring South American jungles, saw that within a region **species richness rises with the area explored, but only up to a limit**.\n" +
        "- For many groups (flowering plants, birds, bats, freshwater fishes) richness plotted against area gives a **rectangular hyperbola**. Plotted on **log scales**, it becomes a **straight line**.\n" +
        "- The slope **Z** usually lies between **0.1 and 0.2** within a region, whatever the group or the place.\n" +
        "- Across **whole continents** the line is much **steeper**: Z lies between **0.6 and 1.2**. For fruit-eating birds and mammals of tropical forests on different continents, Z is 1.15.",
      formula: {
        label: "Species-area relationship on a log scale",
        latex: "\\log S=\\log C+Z\\log A",
        symbols: [
          { symbol: "\\(S\\)", meaning: "Species richness" },
          { symbol: "\\(A\\)", meaning: "Area" },
          { symbol: "\\(Z\\)", meaning: "Slope of the line (regression coefficient)" },
          { symbol: "\\(C\\)", meaning: "Y-intercept" },
        ],
      },
      authoredExample: {
        prompt: "For the birds of a region Z = 0.2. If the area surveyed is made 1,000 times larger, about how many times more bird species are expected?",
        steps: [
          "Given: \\(Z=0.2\\), area multiplied by 1,000.",
          "\\(\\log S\\) rises by \\(Z\\log 1000=0.2\\times 3=0.6\\).",
          "So S is multiplied by \\(10^{0.6}\\), which is about 3.98.",
        ],
        answer: "About 4 times as many species",
      },
      selfCheckExample: {
        prompt: "For freshwater fishes of a river basin Z = 0.15. If the area studied is made 100 times larger, about how many times more fish species are expected?",
        steps: [
          "\\(\\log S\\) rises by \\(0.15\\times\\log 100=0.15\\times 2=0.3\\).",
          "S is multiplied by \\(10^{0.3}\\), which is about 2.",
        ],
        answer: "About twice as many species",
      },
      practiceSet: [
        { prompt: "On log scales, what does the graph of species richness against area look like?", answer: "A straight line" },
        { prompt: "Between which values does Z lie when whole continents are compared?", answer: "0.6 and 1.2" },
      ],
      traps: [
        {
          title: "Richness rises only up to a limit",
          body: "Humboldt found species richness grows with area only up to a limit; it does not keep rising at the same pace for ever.",
        },
        {
          title: "Steeper slope for continents",
          body: "Z of 0.1 to 0.2 holds within a region. Between whole continents Z is far larger, 0.6 to 1.2.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbbc-endemic",
      name: "Endemic species and where special forests grow",
      intuition:
        "An endemic species is a local resident with no address anywhere else: lose that one place and the species is gone.",
      definition:
        "- An **endemic species** grows or lives naturally in **one area only** and is found nowhere else. The Nilgiri tahr and the lion-tailed macaque of the Western Ghats are examples.\n" +
        "- A high share of endemic species, with very high species richness, is what marks a **biodiversity hotspot**.\n" +
        "- An **alien species** is one brought in from another region, by accident or on purpose.\n" +
        "- India has great **ecosystem diversity**: deserts, rain forests, **mangroves**, coral reefs, wetlands, estuaries and alpine meadows.\n" +
        "- **Lianas** are woody climbers rooted in the ground that climb tall tree trunks to reach light. They are typical of **tropical rain forests**, where warmth and rain all year let plants grow thickly.\n" +
        "- **Mangroves** are salt-tolerant trees of muddy, tidal coasts and river mouths. The **Sundarbans** in the Ganga-Brahmaputra delta of West Bengal form the largest mangrove forest in the world.",
      table: {
        columns: ["Term or forest", "Meaning or place"],
        rows: [
          { cells: ["Endemic species", "Found naturally in one area only"] },
          { cells: ["Alien species", "Brought in from another region"] },
          {
            cells: ["Lianas (woody climbers)", "Tropical rain forest"],
            pyqExampleId: "bd65f33b-2f00-44a6-b90a-9595cfc46fe4",
            noteAmber: "Board 2025 asked where woody lianas grow: the tropical rain forest, not taiga or chaparral.",
          },
          {
            cells: ["Mangrove forest", "Sundarbans, West Bengal"],
            pyqExampleId: "d609e48f-735c-4ab4-80c8-115310406cc4",
            noteAmber: "Board 2025: the Sundarbans. Kullu and the Dehradun valley are inland, and the Western Ghats are a hill range.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A frog is known only from a few hill streams of the Western Ghats and nowhere else. What is such a species called, and why does it matter when hotspots are chosen?",
        steps: [
          "A species confined to one region is endemic.",
          "Hotspots are chosen for very high species richness and a high degree of endemism.",
        ],
        answer: "An endemic species; a high share of endemic species is one of the two marks of a hotspot",
      },
      practiceSet: [
        { prompt: "In which forest type are woody climbers common?", answer: "Tropical rain forest" },
        { prompt: "What two features are used to pick a biodiversity hotspot?", answer: "Very high species richness and a high degree of endemism" },
      ],
      pyqExampleId: "78c39ef6-3f61-4b3d-9acc-77718851e135",
      traps: [
        {
          title: "Endemic is not pandemic",
          body: "Endemic species are confined to one place. Pandemic describes a disease spread over a very wide area, and alien species come from elsewhere.",
        },
        {
          title: "Mangroves need the salty coast",
          body: "Mangroves grow where sea water floods the land at high tide. A hill valley can never hold a mangrove forest.",
        },
      ],
    },
  ],
};
