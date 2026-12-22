import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RD_PLANNING_NOTE: SubtopicNote = {
  subtopicName: "Resource Planning",
  title: "Resource Planning",
  oneLineDefinition:
    "Resource planning is the careful, step by step use of resources so that every region gets what it needs and nothing is wasted for the future.",
  whyItMatters:
    "2 questions. The 2023 paper asked, for 3 marks, the steps of resource planning. The 2025 paper asked, in one mark, about the book Small is Beautiful.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxrd-three-steps",
      name: "The three steps of resource planning in India",
      intuition:
        "Before cooking for a wedding you first check what is in the store, then fix who cooks what and with which utensils, and finally fit the menu to the whole function. Resource planning works the same way for a country.",
      definition:
        "- **Why plan:** India's resources are spread unevenly. Jharkhand, Chhattisgarh and Madhya Pradesh are rich in minerals and coal, while Arunachal Pradesh has plenty of water but lacks infrastructure.\n" +
        "- **Step 1: identify and list** the resources of every region, by surveying, mapping and estimating how much there is and of what quality.\n" +
        "- **Step 2: build a planning structure** with the right technology, skills and institutions to carry out the plans.\n" +
        "- **Step 3: match** the resource development plans with the country's overall development plans.\n" +
        "- India has worked on these goals since the First Five Year Plan after Independence.\n" +
        "- Unequal use leads to problems: resources run out to satisfy a few people's greed, society splits into rich and poor, and the world faces global warming, ozone depletion, pollution and land degradation.",
      formula: {
        label: "Resource planning in three steps",
        latex: "\\text{inventory} \\rightarrow \\text{planning structure} \\rightarrow \\text{match with national plans}",
      },
      authoredExample: {
        prompt: "Why is resource planning important in a country like India? Give an example.",
        steps: [
          "India has enormous variety in the resources its regions hold.",
          "Some regions are rich in some resources but short of others; some are self-sufficient and some face a severe shortage.",
          "Example: Jharkhand, Chhattisgarh and Madhya Pradesh are rich in minerals and coal, but Arunachal Pradesh, rich in water, lacks infrastructure.",
          "Planning makes sure each region's resources are used wisely and shortages are met.",
        ],
        answer: "Because India's resources are unevenly spread, planning is needed so that rich and short regions balance each other and resources are used wisely.",
      },
      selfCheckExample: {
        prompt: "Name three global ecological problems caused by careless use of resources.",
        steps: ["The book names global warming, ozone layer depletion, environmental pollution and land degradation."],
        answer: "Global warming, ozone layer depletion and environmental pollution (or land degradation).",
      },
      practiceSet: [
        { prompt: "From which plan onward has India worked towards resource planning?", answer: "The First Five Year Plan" },
        { prompt: "Which state has plenty of water but lacks infrastructure?", answer: "Arunachal Pradesh" },
        { prompt: "What is done in surveying and mapping during resource planning?", answer: "Resources are identified and their amount and quality are estimated and measured." },
      ],
      pyqExampleId: "b6eaed26-a1d5-4eae-b56a-e48fa777a902",
      traps: [
        {
          title: "Only two steps",
          body: "A 3-mark answer needs all three steps: the inventory, the planning structure, and matching with national plans. One mark goes to each.",
        },
        {
          title: "Planning means only listing",
          body: "Making the list is only the first step. The plan also needs technology, skill and institutions to be carried out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxrd-conservation-milestones",
      name: "Thinkers and milestones of resource conservation",
      intuition:
        "Long before climate change was in the news, thinkers warned that greed, not need, would empty the earth. Each milestone in this table is a step where the world took that warning more seriously.",
      definition:
        "- **Sustainable development:** development that does not harm the environment and does not cut into what future generations will need.\n" +
        "- **Gandhiji:** \"There is enough for everybody's need and not for anybody's greed.\" He blamed greedy, selfish people and exploitative modern technology for resource depletion, and wanted **production by the masses** in place of mass production.\n" +
        "- **Agenda 21**, signed at Rio in 1992, aims at global sustainable development and asks every local government to draw up its own local Agenda 21.",
      table: {
        columns: ["Year", "Milestone", "What it stands for"],
        rows: [
          { cells: ["1968", "Club of Rome", "First argued for resource conservation in a systematic way at the international level"] },
          {
            cells: ["1974", "Schumacher's book Small is Beautiful", "Gandhian philosophy presented again: small, need-based production"],
            noteAmber: "Board 2025 asked about Small is Beautiful: name the author and its Gandhian idea.",
          },
          { cells: ["1987", "Brundtland Commission Report", "Introduced sustainable development; published as Our Common Future"] },
          {
            cells: ["1992", "Earth Summit, Rio de Janeiro (Brazil)", "Over 100 heads of state; adopted Agenda 21 and signed declarations on climate change and biological diversity"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which report introduced the idea of sustainable development, and in which book was it published?",
        steps: ["The Brundtland Commission Report of 1987 introduced the concept.", "It was published as the book Our Common Future."],
        answer: "The Brundtland Commission Report (1987), published as Our Common Future.",
      },
      practiceSet: [
        { prompt: "In which year did the Club of Rome argue for resource conservation?", answer: "1968" },
        { prompt: "What is the main aim of Agenda 21?", answer: "To achieve global sustainable development." },
        { prompt: "What did Gandhiji want in place of mass production?", answer: "Production by the masses" },
      ],
      pyqExampleId: "10ab31f3-b136-4850-a807-ffbd73070d92",
      traps: [
        {
          title: "The year of Small is Beautiful",
          body: "Schumacher's book was first printed in 1973, and the NCERT book links it to 1974. The mark is for the author, Schumacher, and its Gandhian idea.",
        },
        {
          title: "Rio as the birth of sustainable development",
          body: "The term came from the Brundtland Report of 1987. Rio in 1992 adopted Agenda 21 to put it into practice.",
        },
      ],
    },
  ],
};
