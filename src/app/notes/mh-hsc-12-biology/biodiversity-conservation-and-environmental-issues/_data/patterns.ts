import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_PATTERNS_NOTE: SubtopicNote = {
  subtopicName: "Patterns of Biodiversity",
  title: "Patterns of Biodiversity: Gradients, Species Area and Stability",
  oneLineDefinition:
    "How species richness changes with latitude, altitude and area (the species area relationship of Humboldt), and why diversity keeps an ecosystem stable (Tilman, and Ehrlich's rivet popper hypothesis).",
  whyItMatters:
    "Six questions, three from the board. The species area graph came twice (2024 MCQ on lines A and B, 2025 identify A), the rivet popper hypothesis once (2024). The exercise asks why the tropics are richer than the poles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-gradients",
      name: "Latitudinal and altitudinal gradients",
      intuition:
        "Walk from the equator to the pole, or from the foot of a mountain to its top, and the number of species keeps falling. Steady warmth, sunlight and rain near the equator gave species millions of undisturbed years to split into new ones.",
      definition:
        "Biodiversity (except in arid, semi-arid and aquatic habitats) shows two gradients:\n" +
        "- **Latitudinal:** species richness is **high at lower latitudes** and declines steadily towards the **poles**. It is maximum in tropical rain forests such as the **Amazon** (40,000 plants, 1300 birds, 427 mammals).\n" +
        "- **Altitudinal:** species diversity is **more at lower altitudes**; at higher altitudes the climate changes and seasons vary drastically.\n\n" +
        "Why the tropics are richer:\n" +
        "- They have been **stable for millions of years**, with little climatic change through the year.\n" +
        "- They escaped drastic disturbances such as the **periodic glaciations** of the poles; this stability favoured **speciation**.\n" +
        "- **Lesser migration** reduced gene flow between isolated regions, again favouring speciation.\n" +
        "- More **intense sunlight, warmer temperatures and higher rainfall**, and food such as fruit all year round, support more kinds of organisms.",
      table: {
        columns: ["Factor", "Effect on species diversity"],
        rows: [
          { cells: ["Low latitude (tropics)", "Increases"] },
          { cells: ["High altitude", "Decreases"] },
          {
            cells: ["Forest canopy (layers, many niches)", "Increases"],
            pyqExampleId: "98758a92-acd1-4abe-838d-9c202dee30fe",
          },
          { cells: ["Glaciation, invasive species, coextinction", "Decrease"] },
        ],
      },
      pyqExampleId: "afec7b5c-33bb-4394-8127-00f99025d36f",
      selfCheckExample: {
        prompt: "Why does species diversity fall as you climb a high mountain?",
        steps: [
          "Higher up, the climate changes and seasonal variation becomes drastic.",
          "Fewer species can cope with such conditions.",
        ],
        answer: "At higher altitudes the changing climate and drastic seasonal variations reduce species diversity.",
      },
      practiceSet: [
        { prompt: "Where is species richness maximum?", answer: "In tropical rain forests, such as the Amazon" },
        { prompt: "Give two reasons why the tropics are richer in species than the poles.", answer: "Stability over millions of years without periodic glaciations, and more intense sunlight, warmth and rainfall (also lesser migration)" },
        { prompt: "Which habitats do not show the latitudinal gradient?", answer: "Arid, semi-arid and aquatic habitats" },
      ],
      traps: [
        {
          title: "Pick the factor that adds niches",
          body: "In \"which factor favours species diversity\", invasive species, glaciation and coextinction all cut diversity. The forest canopy creates layers and niches, so it favours diversity.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbbc-species-area",
      name: "Species area relationship",
      intuition:
        "A bigger patch of land holds more resources, so it holds more species, but not without limit. Plotted on ordinary axes the count rises fast and then flattens; plotted on log scales the same data fall on a straight line whose slope is Z.",
      definition:
        "- The German naturalist **Alexander von Humboldt** observed that species richness increases with area, but **only up to a certain limit**.\n" +
        "- On ordinary axes the relationship is a **rectangular hyperbola**; on a **log-log scale** it is a **straight line**.\n" +
        "- For small areas **Z lies between 0.1 and 0.2**, whatever the species or region. For very large areas such as whole continents the slope is **steeper**: there the number of species rises faster than the area explored.",
      formula: {
        label: "Species area relationship",
        latex: "S = CA^{Z} \\quad\\Longleftrightarrow\\quad \\log S = \\log C + Z \\log A",
        symbols: [
          { symbol: "\\(S\\)", meaning: "species richness" },
          { symbol: "\\(A\\)", meaning: "area under study" },
          { symbol: "\\(C\\)", meaning: "the Y-intercept" },
          { symbol: "\\(Z\\)", meaning: "the slope of the line (regression coefficient)" },
        ],
      },
      authoredExample: {
        prompt: "A graph shows a curve A that rises steeply and then flattens, and a straight line B on a log-log scale. Write the equation of each.",
        steps: [
          "The flattening curve on ordinary axes is the rectangular hyperbola: \\(S = CA^{Z}\\).",
          "Taking logs of both sides gives the straight line: \\(\\log S = \\log C + Z \\log A\\).",
        ],
        answer: "Curve A: \\(S = CA^{Z}\\). Line B: \\(\\log S = \\log C + Z \\log A\\).",
      },
      pyqExampleId: "db752d5c-ddbf-4c13-8ee0-fdb2e1f3a6e5",
      selfCheckExample: {
        prompt: "What range of values does Z take for small areas?",
        steps: ["Humboldt's slope for small areas is nearly the same whatever the species or region."],
        answer: "0.1 to 0.2.",
      },
      practiceSet: [
        { prompt: "Who described the species area relationship?", answer: "Alexander von Humboldt" },
        { prompt: "What shape is the species area curve on ordinary axes?", answer: "A rectangular hyperbola" },
        { prompt: "What does Z represent?", answer: "The slope of the line (regression coefficient)" },
        { prompt: "How does the slope change for very large areas such as continents?", answer: "It becomes steeper" },
      ],
      traps: [
        {
          title: "The power is Z, not 2",
          body: "Options write \\(S = CA^{2}\\) or swap the symbols in the log form (\\(\\log C = \\log A + Z \\log S\\)). The correct pair is \\(S = CA^{Z}\\) and \\(\\log S = \\log C + Z \\log A\\).",
        },
        {
          title: "Curve on plain axes, line on log axes",
          body: "The hyperbola (A) is the plain plot; the straight line (B) is the log-log plot of the same relationship.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbbc-stability",
      name: "Why diversity matters: stability and the rivet popper hypothesis",
      intuition:
        "An aeroplane can lose a rivet or two and still fly, but keep popping them, or pop the ones holding the wings, and it falls apart. Species are the rivets of an ecosystem.",
      definition:
        "- A community is **stable** if its average biomass production stays fairly constant, it withstands disturbance and recovers quickly, and it resists invasive species.\n" +
        "- **David Tilman's** field experiments showed that species richness helps stability: richer diversity gives less variation in biomass production over time (the **productivity stability hypothesis**).\n" +
        "- **Paul Ehrlich's rivet popper hypothesis** explains the **significance of diversity**: the ecosystem is an aeroplane and the species are its rivets. Losing a few species does little harm at first, but as more are lost, or a **key** species is lost (like the rivets binding the wings), the ecosystem is seriously threatened. So the relation between diversity and ecosystem health is not linear.\n" +
        "- Loss of key species affects food chains, food webs, energy flow and nutrient cycles: the balance of the ecosystem.",
      table: {
        columns: ["Scientist", "Idea"],
        rows: [
          { cells: ["Alexander von Humboldt", "Species area relationship"] },
          { cells: ["David Tilman", "Productivity stability hypothesis"] },
          { cells: ["Paul Ehrlich", "Rivet popper hypothesis (significance of diversity)"] },
          { cells: ["Robert May", "About 7 million species on Earth"] },
        ],
      },
      pyqExampleId: "275df2a4-2db7-457b-b4ae-2a67cfeef766",
      selfCheckExample: {
        prompt: "In the rivet popper analogy, what do the aeroplane and the rivets stand for?",
        steps: ["The whole machine held together is the ecosystem; the many small parts holding it together are the species."],
        answer: "The aeroplane is the ecosystem and the rivets are the species.",
      },
      practiceSet: [
        { prompt: "Who gave the rivet popper hypothesis?", answer: "Paul Ehrlich" },
        { prompt: "What did David Tilman show?", answer: "Species richness helps the stability of a community: rich diversity gives less variation in biomass production" },
        { prompt: "How many species did Robert May estimate exist on Earth?", answer: "About 7 million" },
        { prompt: "What share of the world's biodiversity does India hold?", answer: "8.1%, on 2.4% of the world's land area" },
      ],
      traps: [
        {
          title: "The rivet popper explains significance, not loss",
          body: "Asked what the rivet popper hypothesis **explains**, answer the **significance of diversity**. Loss of biodiversity is what the analogy warns about, not what it explains.",
        },
      ],
    },
  ],
};
