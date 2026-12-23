import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_SCENARIO_NOTE: SubtopicNote = {
  subtopicName: "Biodiversity: Current Scenario",
  title: "Biodiversity Today: Known Species and India's Share",
  oneLineDefinition:
    "How many species are known and estimated, how the known species divide between animals, plants, fungi, protists and eubacteria, and India's share of the world's biodiversity.",
  whyItMatters:
    "4 questions, all from the 2026 shifts: which group has the most known species, the known groups put in increasing order, and two that ask for the INCORRECT statement about the chart. All come straight from the pie chart of known species, so learn the order animals, plants, fungi, protists, eubacteria.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-known-species",
      name: "Known species and the global estimate",
      intuition:
        "Picture a guest list where only a fraction of the guests have signed in. About 1.8 million species have signed the register so far, most of them animals, and insects above all. Experts think several times as many are still out there, mostly in tropical forests that nobody has fully explored.",
      definition:
        "- **Over 1.5 million** species are documented (IUCN, 2004); the book's chart of known species totals **roughly 1,800,000**.\n" +
        "- Estimates of 20 to 50 million exist, but **Robert May** gave the convincing estimate of **about 7 million** species. Most studies are of temperate regions; tropical rain forests are still largely unexplored.\n" +
        "- **Known animals:** roughly **1,315,378**, of which invertebrates are **1,256,880** and vertebrates only **58,498**. Insects are the largest animal group.\n" +
        "- **Known plants:** **287,655**.\n" +
        "- **Prokaryotes** are missing from the charts: many monerans cannot be cultured in the laboratory, and ordinary taxonomic methods do not suit them.\n" +
        "- **India:** **8.1%** of the world's biodiversity on **2.4%** of the world's land, one of the **12 megadiversity** countries. About **45,000 plant** species and nearly **double that number of animals** are identified; by May's estimate that is only **22%** of India's natural wealth.",
      table: {
        columns: ["Group of known species", "Rank by number", "Book figure or comparison"],
        rows: [
          { cells: ["Animals", "1, the largest", "Roughly 1,315,378; insects lead"] },
          { cells: ["Plants", "2", "287,655"] },
          { cells: ["Fungi", "3", "Fewer than plants, more than protists"] },
          { cells: ["Protists", "4", "Fewer than fungi, more than eubacteria"] },
          {
            cells: ["Eubacteria", "5, the smallest", "Fewest of the five"],
            noteAmber: "21 April 2026 Shift II: in increasing order the list starts with eubacteria and ends with animals.",
            pyqExampleId: "339a01bd-c771-4d20-941d-34876deba345",
          },
        ],
      },
      pyqExampleId: "fb63a4ef-f24d-4de8-ada7-0603b4d9cd72",
      selfCheckExample: {
        prompt: "Take Robert May's estimate of 7 million species and the 1.8 million known in the chart. Roughly what fraction of all species is known?",
        steps: [
          "Fraction known = 1.8 million ÷ 7 million.",
          "1.8 ÷ 7 ≈ 0.26.",
        ],
        answer: "About a quarter (roughly 26%) of the estimated species are known.",
      },
      practiceSet: [
        { prompt: "Who gave the estimate of about 7 million species on earth?", answer: "Robert May" },
        { prompt: "What share of the world's biodiversity does India hold?", answer: "8.1%" },
        { prompt: "Why are prokaryotes left out of the charts of known species?", answer: "Many cannot be cultured in the laboratory and ordinary taxonomic methods do not suit them" },
        { prompt: "Among known animals, are vertebrates or invertebrates more numerous?", answer: "Invertebrates (about 1,256,880 against 58,498 vertebrates)" },
      ],
      traps: [
        {
          title: "Plants are second, not first",
          body: "Forests look green, so a hurried student picks **plants** for the most known species. **Animals** come first by a wide margin; plants are second.",
        },
        {
          title: "Eubacteria, not protists, are the fewest",
          body: "In an increasing order or an 'INCORRECT statement' question, the list starts with **eubacteria**, then protists. A statement that puts protists below eubacteria is the false one.",
        },
      ],
    },
  ],
};
