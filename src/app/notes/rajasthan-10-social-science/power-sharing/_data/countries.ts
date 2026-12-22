import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PS_COUNTRIES_NOTE: SubtopicNote = {
  subtopicName: "Belgium and Sri Lanka",
  title: "Belgium and Sri Lanka: The Two Countries",
  oneLineDefinition:
    "The chapter opens with two small democracies, Belgium in Europe and the island of Sri Lanka, each home to more than one language group.",
  whyItMatters:
    "4 questions, all one-mark parts: a fill in the blank on the capital of Belgium in 2024 and again in 2026, and a neighbour of Belgium asked twice, as a one-line answer in 2024 and as an MCQ in 2025. Know the map facts of Belgium cold.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxps-neighbours",
      name: "Where Belgium is and who its neighbours are",
      intuition:
        "Belgium is a small European country with land on every side but the sea. Four countries touch it, and the paper likes to ask for one of them, so learn all four as a set.",
      definition:
        "- **Belgium** is a small country in **Europe**. Its area is smaller than the Indian state of **Haryana**.\n" +
        "- It shares borders with four countries: **France, the Netherlands, Germany and Luxembourg**.\n" +
        "- Its population is a little over **one crore**, which is about half the population of Haryana.\n" +
        "- **Sri Lanka** is an **island nation** just south of India, only a few kilometres from the coast of **Tamil Nadu**. Its people number about **two crore**, roughly as many as Haryana's.\n" +
        "- Both countries have people of different languages. The book calls such a mix complex ethnic composition.",
      table: {
        columns: ["Country", "Shares a border with Belgium?"],
        rows: [
          {
            cells: ["France", "Yes"],
            noteAmber: "Board 2025 asked which of France, Britain, Spain and Italy borders Belgium. Only France does.",
            pyqExampleId: "d9e5c7a8-ff5f-4dca-8905-372f294a99b2",
          },
          { cells: ["The Netherlands", "Yes"] },
          { cells: ["Germany", "Yes"] },
          { cells: ["Luxembourg", "Yes"] },
          { cells: ["Britain, Spain, Italy", "No, none of them is on the book's list of four"] },
        ],
        caption: "The four neighbours named in the book are France, the Netherlands, Germany and Luxembourg.",
      },
      practiceSet: [
        { prompt: "In which continent is Belgium?", answer: "Europe" },
        { prompt: "Which of the two countries in the chapter is an island: Belgium or Sri Lanka?", answer: "Sri Lanka" },
        { prompt: "Which Indian state lies a few kilometres from Sri Lanka?", answer: "Tamil Nadu" },
        { prompt: "About how many people live in Sri Lanka?", answer: "About two crore" },
      ],
      selfCheckExample: {
        prompt: "Write two ways in which Belgium can be compared with Haryana.",
        steps: [
          "Area: Belgium is smaller in area than Haryana.",
          "People: Belgium has a little over one crore people, about half as many as Haryana.",
        ],
        answer: "Belgium is smaller than Haryana in area and has about half its population",
      },
      pyqExampleId: "d9e5c7a8-ff5f-4dca-8905-372f294a99b2",
      traps: [
        {
          title: "Choosing Britain as a neighbour",
          body: "Britain is close to Belgium but across the sea, so it does not share a border. The four land neighbours are France, the Netherlands, Germany and Luxembourg.",
        },
        {
          title: "Making Belgium the island",
          body: "Sri Lanka is the island near India. Belgium is a European country with land borders on four sides.",
        },
        {
          title: "Giving only one neighbour when two are asked",
          body: "Read the brackets in the question. \"Any one\" needs one name; \"any two\" needs two. Writing the full list of four is always safe.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxps-brussels",
      name: "The language groups of Belgium and the puzzle of Brussels",
      intuition:
        "Belgium's capital is Brussels. A group can be the bigger one in the whole country and still be the smaller one in the capital, and in Belgium that is exactly what happened.",
      definition:
        "- **Brussels** is the capital of Belgium.\n" +
        "- Across the country: Dutch is the language of the **Flemish region**, home to **59 per cent** of Belgians. French is the language of the **Wallonia region**, home to **40 per cent**. German is spoken by the last **1 per cent**.\n" +
        "- Inside Brussels the picture is reversed: French speakers are **80 per cent** and Dutch speakers **20 per cent**.\n" +
        "- Though fewer in number, the French-speaking community was the richer and stronger one. The Dutch speakers gained from economic growth and schooling only later, which made them bitter.\n" +
        "- Tension between the two communities rose through the **1950s and 1960s** and was worst in Brussels.\n" +
        "- **Ethnic group:** people joined by a shared culture who believe they come from common ancestors, because they look alike, share customs, or both. They may still follow different religions or hold different nationalities.",
      table: {
        columns: ["Fact", "Belgium as a whole", "Brussels, the capital"],
        rows: [
          {
            cells: ["Name of the capital", "Brussels", "Also chosen as the headquarters of the European Union"],
            noteAmber: "Board 2026 asked the name of Belgium's capital as a fill in the blank, as the 2024 paper had.",
            pyqExampleId: "41c8c83c-c55a-47af-bcad-57cbbc4a0158",
          },
          { cells: ["Dutch speakers", "59 per cent, in the Flemish region", "20 per cent"] },
          { cells: ["French speakers", "40 per cent, in the Wallonia region", "80 per cent"] },
          { cells: ["Who is the majority?", "Dutch speakers", "French speakers"] },
        ],
      },
      practiceSet: [
        { prompt: "Which language do most people of the Flemish region speak?", answer: "Dutch" },
        { prompt: "What share of the people of Brussels speak French?", answer: "80 per cent" },
        { prompt: "In which two decades did tension grow between the Dutch and French speakers?", answer: "The 1950s and the 1960s" },
        { prompt: "Must members of one ethnic group follow the same religion?", answer: "No, they need not" },
      ],
      selfCheckExample: {
        prompt: "Why did the Dutch speakers of Belgium feel unhappy even though they were the larger group?",
        steps: [
          "The French speakers were the smaller group but were richer and more powerful.",
          "The Dutch speakers got the benefit of economic development and education much later.",
          "In the capital they were also outnumbered by French speakers.",
        ],
        answer: "The smaller French-speaking group was richer and stronger, and the Dutch speakers had gained development and education late",
      },
      pyqExampleId: "41c8c83c-c55a-47af-bcad-57cbbc4a0158",
      traps: [
        {
          title: "Using the country shares for Brussels",
          body: "Dutch speakers are 59 per cent of all Belgians but only 20 per cent of Brussels. Keep the two sets of numbers apart.",
        },
        {
          title: "Pairing Wallonia with Dutch",
          body: "Wallonia is French-speaking; the Flemish region is Dutch-speaking. Learn each region with its language.",
        },
        {
          title: "Forgetting the German speakers",
          body: "Belgium has three language groups, not two. Dutch and French are the big ones, but about 1 per cent of Belgians speak German.",
        },
      ],
    },
  ],
};
