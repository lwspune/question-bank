import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_BC_SPECIES_NOTE: SubtopicNote = {
  subtopicName: "Species Numbers and Patterns of Biodiversity",
  title: "Species Numbers and Patterns of Biodiversity",
  oneLineDefinition:
    "Species are not spread evenly over the earth: the tropics hold the most and the count falls towards the poles, and within a region the number of species climbs with the area explored, but only up to a limit.",
  whyItMatters:
    "One question, a 2026 short answer: explain the latitudinal gradient pattern of biodiversity. Learn the pattern, one set of bird counts from the book and the three reasons the tropics are richest. The species-area relation is in the same section of the book, so revise it too.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbbc-latitude",
      name: "The latitudinal gradient in diversity",
      intuition:
        "Walk from the equator towards a pole and the list of plants and animals around you keeps getting shorter.",
      definition:
        "- The best known pattern of diversity is the **latitudinal gradient**: in general, **species diversity falls as we go away from the equator towards the poles**.\n" +
        "- With very few exceptions, the **tropics** (latitudes 23.5° N to 23.5° S) carry more species than temperate or polar areas.\n" +
        "- Birds show it clearly: **Colombia**, close to the equator, has nearly **1,400** bird species; **New York** at 41° N has **105**; **Greenland** at 71° N has only **56**. India, with most of its land in tropical latitudes, has **more than 1,200** bird species.\n" +
        "- A tropical forest in **Ecuador** can hold up to **10 times** as many vascular plant species as a forest of the same area in the **Midwest of the USA**. The **Amazon** rain forest has the greatest biodiversity on earth: more than 40,000 plant species and more than 1,25,000 invertebrates.\n" +
        "- **Why the tropics are richest** (three hypotheses NCERT gives):\n" +
        "- **Time:** speciation needs time. Temperate regions went through frequent glaciations, while the tropics stayed largely undisturbed for millions of years, so species had longer to diversify.\n" +
        "- **A steady climate:** tropical environments are less seasonal, more constant and predictable. Such steady conditions favour **niche specialisation**, which leads to more species.\n" +
        "- **More sunlight:** more solar energy reaches the tropics, giving higher productivity, which may in turn support greater diversity.",
      table: {
        columns: ["Place", "Latitude", "Bird species"],
        rows: [
          { cells: ["Colombia", "Near the equator", "Nearly 1,400"] },
          { cells: ["India", "Mostly tropical", "More than 1,200"] },
          { cells: ["New York", "41° N", "105"] },
          { cells: ["Greenland", "71° N", "56"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two forests of equal area are surveyed: one in Ecuador, one in the Midwest of the USA. Which has more kinds of vascular plants, and by how much can it differ?",
        steps: [
          "Ecuador lies in the tropics; the Midwest is temperate.",
          "Diversity falls from the equator towards the poles, and NCERT puts the tropical forest at up to ten times as many species.",
        ],
        answer: "The Ecuador forest, with up to 10 times as many vascular plant species",
      },
      practiceSet: [
        { prompt: "In which direction does species diversity fall on the earth?", answer: "From the equator towards the poles" },
        { prompt: "Why did the tropics get more time for species to form?", answer: "They escaped the frequent glaciations of temperate regions and stayed undisturbed for millions of years" },
        { prompt: "How does a steady, predictable climate raise the number of species?", answer: "It favours niche specialisation, so more species can live side by side" },
        { prompt: "Which forest has the greatest biodiversity on earth?", answer: "The Amazon rain forest of South America" },
      ],
      pyqExampleId: "662ee1b8-b2d1-4141-b6e2-e90b78b8189d",
      traps: [
        {
          title: "State the pattern before the reasons",
          body: "An 'explain' answer opens with the rule itself: diversity decreases from the equator to the poles. Then give one example with figures and the three reasons. Reasons alone, with no pattern stated, lose marks.",
        },
        {
          title: "Give all three reasons, not just warmth",
          body: "\"It is hot there\" earns little. Write the book's three: long undisturbed time for speciation, a less seasonal and more constant climate that favours niche specialisation, and more solar energy giving higher productivity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjbbc-species-area",
      name: "Species-area relationship",
      intuition:
        "Search a bigger patch of land and you find more species, but each extra square kilometre adds fewer new ones than the one before.",
      definition:
        "- **Alexander von Humboldt**, the German naturalist who explored South American jungles, saw that within a region **species richness rises with the area explored, but only up to a limit**.\n" +
        "- For many groups (angiosperms, birds, bats, freshwater fishes) the curve of species against area is a **rectangular hyperbola**.\n" +
        "- Plotted on **logarithmic** axes, it turns into a **straight line**: \\(\\log S = \\log C + Z \\log A\\).\n" +
        "- For ordinary regions **Z lies between 0.1 and 0.2**, whatever the group or the place (plants in Britain, birds in California, molluscs in New York state).\n" +
        "- Across **very large areas such as whole continents** the line is far **steeper**, with Z from **0.6 to 1.2**. For fruit-eating birds and mammals in tropical forests of different continents, Z is **1.15**.",
      formula: {
        label: "Species-area relation on a log scale",
        latex: "\\log S = \\log C + Z \\log A",
        symbols: [
          { symbol: "\\(S\\)", meaning: "species richness" },
          { symbol: "\\(A\\)", meaning: "area" },
          { symbol: "\\(Z\\)", meaning: "slope of the line (regression coefficient)" },
          { symbol: "\\(C\\)", meaning: "Y-intercept" },
        ],
      },
      authoredExample: {
        prompt:
          "For a group of plants in a region, \\(C = 4\\) and \\(Z = 0.2\\). Use the species-area relation to find the species richness of an area of \\(10^5\\) square kilometres.",
        steps: [
          "Given: \\(C = 4\\), \\(Z = 0.2\\), \\(A = 10^5\\).",
          "Formula: \\(\\log S = \\log C + Z \\log A\\).",
          "Substitution: \\(\\log S = \\log 4 + 0.2 \\times 5 = 0.602 + 1 = 1.602\\).",
          "So \\(S = 10^{1.602} \\approx 40\\).",
        ],
        answer: "About 40 species",
      },
      selfCheckExample: {
        prompt:
          "In a region where \\(Z = 0.1\\), the area searched is made 1,000 times larger. Roughly how many times does the number of species grow?",
        steps: [
          "From the formula, \\(S\\) grows by a factor of \\(1000^{Z}\\).",
          "\\(1000^{0.1} = 10^{0.3} \\approx 2\\).",
        ],
        answer: "About 2 times: the species roughly double",
      },
      practiceSet: [
        { prompt: "Who first described the species-area relationship?", answer: "Alexander von Humboldt" },
        { prompt: "What shape is the species-area curve on ordinary axes?", answer: "A rectangular hyperbola" },
        { prompt: "What does Z stand for in the equation?", answer: "The slope of the line, the regression coefficient" },
        { prompt: "With \\(Z = 0.2\\), an area 32 times larger holds about how many times the species?", answer: "\\(32^{0.2} = 2\\): about twice as many" },
      ],
      traps: [
        {
          title: "The line is straight only on a log scale",
          body: "On plain axes species against area is a curve that levels off. Only after taking logarithms of both does it become the straight line \\(\\log S = \\log C + Z \\log A\\).",
        },
        {
          title: "Steep slopes belong to whole continents",
          body: "Z of 0.1 to 0.2 is for areas within a region. Z of 0.6 to 1.2 is for very large areas such as entire continents.",
        },
      ],
    },
  ],
};
