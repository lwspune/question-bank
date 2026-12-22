import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RD_DEVELOPMENT_NOTE: SubtopicNote = {
  subtopicName: "Development of Resources",
  title: "Development of Resources and Sustainable Development",
  oneLineDefinition:
    "Careless use of resources led to depletion, inequality and ecological crises, so resources must be planned and conserved; sustainable development means growth today that does not harm the environment or the needs of future generations.",
  whyItMatters:
    "5 questions. Two are written answers on the meaning of sustainable development (2023, and sustainable economic development in 2026). Three are one-mark parts on dates: the Club of Rome blank (2024), the year of the Rio Earth Summit (2025) and a true or false on where the first Earth Summit met (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxrd-sustainable",
      name: "Sustainable development and resource planning",
      intuition:
        "Think of a well that a whole village shares. If one family pumps it dry for profit, everyone suffers now and the next generation gets nothing. Sustainable development is using the well so that it still fills up for the children who come later.",
      definition:
        "- **Problems from careless use:** resources were used up to satisfy the greed of a few people; resources piled up in a few hands, splitting society into haves and have nots; over use caused global ecological crises such as global warming, ozone layer depletion, pollution and land degradation.\n" +
        "- **Sustainable economic development:** development should take place without damaging the environment, and development in the present should not compromise with the needs of future generations.\n" +
        "- **Resource planning in India** has three steps: (i) identify the resources of every region and make an inventory by surveying, mapping and measuring them; (ii) build a planning structure with the right technology, skill and institutions; (iii) match the resource plans with the overall national development plans.\n" +
        "- India has worked at resource planning since the **First Five Year Plan**.\n" +
        "- Planning must be **balanced**, because regions differ: Jharkhand, Chhattisgarh and Madhya Pradesh are rich in minerals and coal; Arunachal Pradesh has plenty of water but little infrastructure; Rajasthan has solar and wind energy but little water.",
      authoredExample: {
        prompt: "Why is resource planning needed in India? Answer in three points.",
        steps: [
          "India has great variety in the availability of resources from region to region.",
          "Some regions are rich in one resource but short of another: Rajasthan has solar and wind energy but lacks water.",
          "So planning at the national, state, regional and local levels is needed to use resources wisely and in a balanced way.",
        ],
        answer: "Because resources are spread unevenly across India, balanced planning is needed for their judicious use",
      },
      selfCheckExample: {
        prompt: "Name the three steps of resource planning in India.",
        steps: [
          "First, identify the resources and prepare an inventory by surveying, mapping and measuring.",
          "Second, set up a planning structure with suitable technology, skill and institutions.",
          "Third, match the resource plans with the national development plans.",
        ],
        answer: "Identification and inventory, a planning structure, and matching with national plans",
      },
      practiceSet: [
        { prompt: "Name one global ecological crisis caused by over use of resources.", answer: "Global warming (or ozone layer depletion, pollution, land degradation)" },
        { prompt: "Which state is rich in solar and wind energy but short of water?", answer: "Rajasthan" },
        { prompt: "Since which plan has India worked at resource planning?", answer: "The First Five Year Plan" },
      ],
      pyqExampleId: "8163a7a6-6fc3-4a80-95f3-4ceaa2f948d4",
      traps: [
        {
          title: "Forgetting the future",
          body: "A definition that says only \"development without harming the environment\" is half an answer. Add that present development must not compromise the needs of future generations.",
        },
        {
          title: "Richer means developed",
          body: "Having resources is not enough for development. Regions rich in resources can stay backward without the right technology and institutions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxrd-milestones",
      name: "Milestones in resource conservation",
      intuition:
        "The idea of saving resources did not arrive in one day. It grew step by step, from Gandhiji's warning about greed to world leaders meeting in Brazil. The board loves these dates, so learn each year with its event.",
      definition:
        "- **Gandhiji:** \"There is enough for everybody's need and not for any body's greed.\" He blamed greedy people and the exploitative nature of modern technology for resource depletion, and wanted production by the masses in place of mass production.\n" +
        "- **Rio de Janeiro Earth Summit:** in June 1992 more than 100 heads of states met in Rio de Janeiro, Brazil, for the first International Earth Summit, on environmental protection and socio-economic development.\n" +
        "- The leaders signed the Declaration on Global Climatic Change and Biological Diversity, endorsed the global Forest Principles and adopted **Agenda 21**.\n" +
        "- **Agenda 21** aims at global sustainable development and fights environmental damage, poverty and disease through global co-operation. Every local government should draw up its own local Agenda 21.",
      table: {
        columns: ["Year", "Event", "What it did"],
        rows: [
          {
            cells: ["1968", "Club of Rome", "Advocated resource conservation in a systematic way for the first time, at the international level"],
            pyqExampleId: "fe24d78d-c8ed-474a-82d4-fcd5ec32ea71",
            noteAmber: "Board 2024 asked this year in a blank.",
          },
          { cells: ["1974", "Schumacher's book Small is Beautiful", "Presented Gandhian philosophy again"] },
          { cells: ["1987", "Brundtland Commission Report", "Introduced the concept of sustainable development; published as the book Our Common Future"] },
          {
            cells: ["June 1992", "First International Earth Summit, Rio de Janeiro, Brazil", "Adopted Agenda 21 for sustainable development in the 21st century"],
            pyqExampleId: "a5537f3e-163c-4027-a99e-7d3d4a88e146",
            noteAmber: "Board 2025 asked the year as an MCQ and Board 2026 asked the city as a true or false.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which report introduced the concept of sustainable development, and in which book was it published?",
        steps: [
          "The Brundtland Commission Report of 1987 introduced sustainable development as a way to conserve resources.",
          "It was published as a book named Our Common Future.",
        ],
        answer: "The Brundtland Commission Report (1987), published as Our Common Future",
      },
      practiceSet: [
        { prompt: "Who wrote the book Small is Beautiful?", answer: "Schumacher (1974)" },
        { prompt: "What is the name of the agenda adopted at the Rio Earth Summit?", answer: "Agenda 21" },
        { prompt: "Complete Gandhiji's words: There is enough for everybody's need and not for any body's ________.", answer: "greed" },
      ],
      pyqExampleId: "c2f4b97a-76d6-4472-a475-077615f4b040",
      traps: [
        {
          title: "Two dates swapped",
          body: "The Club of Rome came first and the Brundtland Report later. Learn the order: Club of Rome, then Schumacher, then Brundtland, then the Earth Summit.",
        },
        {
          title: "The wrong month or city",
          body: "The Earth Summit met in June, in Rio de Janeiro, Brazil. An MCQ may offer the same year with July, or a nearby year: read the month and the year.",
        },
        {
          title: "Agenda 21 as a place",
          body: "Agenda 21 is a declaration, an agenda for sustainable development in the 21st century. It is not a city or a meeting.",
        },
      ],
    },
  ],
};
