import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_TE_TRADE_NOTE: SubtopicNote = {
  subtopicName: "Trade and Its Geographical Factors",
  title: "Trade and Its Geographical Factors",
  oneLineDefinition:
    "What trade is, the geographical and other factors that make countries trade, how wholesale and retail trade are classified, and why transport is its backbone.",
  whyItMatters:
    "Seventeen questions, five from board papers: a true or false on types of international trade and a note on transport in trade (both 2024), an essay on factors affecting trade (2025), and a classification diagram and a reason on geographical diversity (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgte-trade-factors",
      name: "Factors affecting trade",
      intuition:
        "No country has everything. Differences in land, climate, people and skills give each something to sell and something to buy.",
      definition:
        "**Trade** is the **voluntary exchange** of goods and services between two or more parties. The **barter system** was its first form. **Bilateral** and **multilateral** trade are the main types of **international** trade, which grows from **specialisation** and happens when it is mutually beneficial.\n\n" +
        "- **Natural resources**: soil, minerals, forests and water are unevenly spread. **Gulf countries** export oil and import grains.\n" +
        "- **Climate**: snowy countries export meat and woollens; tropical countries export bananas, rice, cocoa, tea and coffee. **Sri Lanka** exports tea; the **UK** grows none but imports it from India and Sri Lanka.\n" +
        "- **Population**: size and standard of living set demand; India and Asia export **IT** skills.\n" +
        "- **Culture**: Chinese porcelain, Iranian carpets, Indonesian Batik, Kashmiri shawls.\n" +
        "- **Economic cost**: a country imports what is cheaper to buy than to produce.\n" +
        "- **Specialisation**: **Israel** exports dry-farming expertise.\n" +
        "- **Government policies**: free trade, or trade to keep good relations.\n\n" +
        "**Classification** (Fig. 6.1): **wholesale trade** (urban wholesale markets, rural mandis) and **retail trade** (rural periodic markets, stores, street peddling; urban chain stores, shops, malls; the **PDS** in both).",
      table: {
        columns: ["Factor", "Example"],
        rows: [
          { cells: ["Natural resources", "Gulf countries export oil, import grains"], pyqExampleId: "a5281456-1119-4b59-813b-2af8793ea66d" },
          { cells: ["Climate", "Sri Lanka exports tea to the UK"], pyqExampleId: "a8f466fa-8013-4369-8d20-b4a98c8e5e2d" },
          { cells: ["Culture", "Iranian carpets, Kashmiri shawls"] },
          { cells: ["Specialisation", "Israel's dry-farming expertise"], pyqExampleId: "52004fb3-6a8e-433c-b81f-00a30fbdc6d5" },
        ],
      },
      pyqExampleId: "7e546d52-f0a0-4161-8884-fdc6c61eff43",
      selfCheckExample: {
        prompt: "The UK grows no tea but drinks a lot of it. Which factor of trade does this show?",
        steps: ["Ask what stops tea growing in the UK."],
        answer: "Climate: tea cannot be grown there, so it is imported from countries like India and Sri Lanka.",
      },
      practiceSet: [
        { prompt: "What was the earliest form of trade?", answer: "The barter system" },
        { prompt: "Name the two main types of international trade.", answer: "Bilateral and multilateral trade" },
        { prompt: "Give one cultural product that is traded worldwide.", answer: "Any one of Chinese porcelain, Iranian carpets, Batik prints and Kashmiri shawls" },
      ],
      traps: [
        {
          title: "Trade can happen in the same crop",
          body: "Two countries growing the same crop may still trade if one produces it **more efficiently**: trade reflects differences in productivity, not only in what is grown.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgte-trade-transport",
      name: "Transport and trade",
      intuition:
        "A sale is not complete until the goods arrive. A country with no coast must borrow a neighbour's port to trade.",
      definition:
        "**Transportation** is a very important tertiary activity for trade. **Ports, sea transport and air transport** carry it.\n\n" +
        "- Goods must physically reach the buyer, so trade cannot happen without transport.\n" +
        "- Most world trade goes by **sea**; air carries perishable and valuable goods.\n" +
        "- A **landlocked** country has no port and must trade through its neighbours' ports, by road, rail or river.\n" +
        "- Where countries produce different things, trade, transport, communication and banking all follow.",
      table: {
        columns: ["Situation", "How trade is carried"],
        rows: [
          { cells: ["Coastal country", "Through its own ports by sea"] },
          { cells: ["Landlocked country", "Through a neighbour's port by road, rail or river"], pyqExampleId: "339d1e1a-ef81-4995-b4e2-bfc18da6237d" },
          { cells: ["Perishable goods", "By air"] },
        ],
      },
      pyqExampleId: "b69bb138-cc0c-42d3-a145-1eae743f00d2",
      selfCheckExample: {
        prompt: "A country has no coastline. How can it export its goods overseas?",
        steps: ["It must reach the sea somewhere."],
        answer: "By sending them by road, rail or river to a neighbouring country's port.",
      },
      practiceSet: [
        { prompt: "By which mode does most world trade travel?", answer: "By sea" },
        { prompt: "Why is transport essential to trade?", answer: "Goods must physically reach the buyer" },
        { prompt: "Name two tertiary activities that follow when countries produce different goods.", answer: "Any two of trade, transport, communication and banking" },
      ],
      traps: [
        {
          title: "Name the role, not just the mode",
          body: "In a note on transport in trade, say **what transport does** (moves goods to buyers, links producers and markets), not only that ships and aircraft exist.",
        },
      ],
    },
  ],
};
