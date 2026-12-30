import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GW_PREMODERN_NOTE: SubtopicNote = {
  subtopicName: "The Pre-modern World",
  title: "The Pre-modern World",
  oneLineDefinition:
    "Long before modern times, goods, foods, faiths, people and germs moved between continents, along the silk routes, across the Indian Ocean and, from the sixteenth century, over the Atlantic to America.",
  whyItMatters:
    "37 questions, by far the biggest page of this chapter, and 35 of them are from board papers. The silk routes were asked in 2023, 2024, 2025 and 2026. Smallpox and the conquest of America came in 2023, 2025 and 2026. The Indian subcontinent in Indian Ocean trade came in 2024, 2025 and 2026. Expect MCQs, assertion-reason items and short answers of 2 or 3 marks.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxgw-silk-routes",
      name: "The silk routes: trade and culture together",
      intuition:
        "Think of one long chain of markets stretching across Asia. A trader rarely walked the whole chain, but cloth, coins and beliefs passed from hand to hand and reached places very far from where they started.",
      definition:
        "- **Contact was old.** As early as **3000 BCE** coastal trade linked the Indus valley civilisations with present-day **West Asia**. Cowries (seashells used as money) from the Maldives reached China and East Africa for more than a thousand years.\n" +
        "- The **silk routes** were several routes, over **land and sea**, joining the vast regions of Asia with one another and with Europe and northern Africa. They existed from before the Christian Era and thrived almost till the fifteenth century.\n" +
        "- The name comes from the **Chinese silk** carried westward.\n" +
        "- **Goods:** Chinese pottery and Indian and Southeast Asian textiles and spices went out; **gold and silver** came from Europe to Asia.\n" +
        "- **Ideas:** early Christian missionaries and, centuries later, Muslim preachers travelled these routes to Asia. **Buddhism** spread from eastern India in several directions through points on the routes.\n" +
        "- **Marco Polo's** Book of Marvels shows merchants from Venice and the East exchanging goods.",
      formula: {
        label: "A silk route answer",
        latex: "\\text{what the routes linked} \\rightarrow \\text{goods that moved} \\rightarrow \\text{ideas that moved}",
      },
      authoredExample: {
        prompt: "Show that the world was already connected before the sixteenth century. Give three pieces of evidence. (3 marks)",
        steps: [
          "Sea trade: as early as 3000 BCE, coastal trade joined the Indus valley civilisations with West Asia.",
          "Money: cowries from the Maldives travelled as far as China and East Africa.",
          "Germs: disease carrying germs can be traced travelling long distances as far back as the seventh century, and by the thirteenth century this was a clear link between societies.",
        ],
        answer: "Indus trade with West Asia, Maldive cowries in China and East Africa, and the travel of germs show that distant societies were already linked",
      },
      selfCheckExample: {
        prompt: "The routes were named after silk. Why is it wrong to think that only silk moved on them?",
        steps: [
          "The name only points to the importance of Chinese silk going west.",
          "Pottery, textiles and spices also moved, gold and silver came back, and religions travelled too.",
        ],
        answer: "Silk was one cargo among many, and beliefs travelled with the goods",
      },
      practiceSet: [
        { prompt: "Between which dates, roughly, did the silk routes flourish?", answer: "From before the Christian Era till almost the fifteenth century" },
        { prompt: "What were cowries used for?", answer: "They were seashells used as a form of currency" },
        { prompt: "Name two things besides goods that travellers, traders, priests and pilgrims carried in ancient times.", answer: "Any two of: money, values, skills, ideas, inventions, germs and diseases" },
      ],
      pyqExampleId: "718c4104-c56e-45c3-a46f-40dfcc8422b6",
      traps: [
        {
          title: "Silk routes read as one road",
          body: "There were several silk routes, and some were sea routes. Write routes over land and by sea.",
        },
        {
          title: "Europe said to send silk to Asia",
          body: "Silk went west from China. What flowed from Europe to Asia was gold and silver.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-food",
      name: "Food travels: noodles, potatoes and more",
      intuition:
        "What is on your plate has a long journey behind it. Many everyday foods did not grow in your part of the world five hundred years ago.",
      definition:
        "- Traders and travellers **carried new crops** to the lands they visited, so food is a good sign of long-distance cultural contact.\n" +
        "- Potatoes, soya, groundnuts, maize, tomatoes, chillies and sweet potatoes reached Europe and Asia only after **Christopher Columbus** reached the Americas. They came from the American Indians, the original people of America.\n" +
        "- **For 2 marks,** name two foods and say for each where it went from and where it went to.",
      table: {
        columns: ["Food", "Journey", "What it shows or did"],
        rows: [
          {
            cells: ["Noodles and spaghetti", "Believed to have gone west from China, or Arab traders took pasta to fifth century Sicily", "Possible contact between far places; the true origin may never be known"],
            noteAmber: "Board 2024 asked how food promoted contacts. Board 2026 asked for any two examples.",
            pyqExampleId: "8172e47a-45b5-4f10-a95a-fab7a166a861",
          },
          {
            cells: ["Potato", "America to Europe", "Europe's poor ate better and lived longer"],
            noteAmber: "Board 2025 asked, as an MCQ, which food changed the lives of Europe's poor.",
          },
          { cells: ["Maize, tomato, chilli, groundnut, soya, sweet potato", "America to Europe and Asia", "Foods unknown to our ancestors became common"] },
        ],
      },
      practiceSet: [
        { prompt: "Whose voyage opened the way for American crops to reach Europe and Asia?", answer: "Christopher Columbus, who came upon the Americas by accident" },
        { prompt: "What happened to Ireland's poorest peasants when disease destroyed the potato crop in the mid 1840s?", answer: "Hundreds of thousands died of starvation" },
      ],
      pyqExampleId: "8172e47a-45b5-4f10-a95a-fab7a166a861",
      traps: [
        {
          title: "Potato called an Indian or European crop",
          body: "The potato came from America. It reached Europe and Asia only after Columbus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-sea-routes",
      name: "Sea routes, the Indian Ocean and American silver",
      intuition:
        "Before the sixteenth century Europe and America did not know each other, and Europeans had no direct sea road to Asia. Two voyages changed both, and the world suddenly felt much smaller.",
      definition:
        "- The pre-modern world **shrank greatly in the sixteenth century**: European sailors found a **sea route to Asia** and crossed the western ocean to **America**.\n" +
        "- Long before that, the **Indian Ocean** had a bustling trade in goods, people, knowledge and customs. The **Indian subcontinent** was central to these flows.\n" +
        "- The Europeans **expanded** this trade and **redirected** some of it towards Europe.\n" +
        "- America, cut off for millions of years, now began to change trade and lives everywhere with its land, crops and minerals.\n" +
        "- Until well into the eighteenth century China and India were among the richest countries. As China turned inward and the Americas rose, the centre of world trade **moved west** and Europe became its centre.",
      table: {
        columns: ["Point", "What to write"],
        rows: [
          {
            cells: ["India before the Europeans", "A crucial point in the networks of Indian Ocean trade"],
            noteAmber: "Board 2024 and 2025 asked why the subcontinent mattered; 2026 asked it as assertion-reason.",
            pyqExampleId: "536354bd-77ef-4895-88a9-80f8b47d44c1",
          },
          {
            cells: ["Silver from Peru and Mexico", "Added to Europe's wealth and paid for its trade with Asia"],
            noteAmber: "Board 2026, assertion-reason.",
            pyqExampleId: "a42ef059-1b65-453c-a8c0-7b503fdbd8a9",
          },
          {
            cells: ["El Dorado", "The fabled city of gold that many expeditions set out to find in the seventeenth century"],
            noteAmber: "Board 2025 asked what it was famous as.",
            pyqExampleId: "916dd239-60ac-4c6a-8792-6dd99020639e",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which two sea discoveries shrank the world in the sixteenth century?", answer: "A sea route to Asia and the crossing of the western ocean to America" },
        { prompt: "Which part of the world became the centre of world trade as China's role declined?", answer: "Europe, as trade moved westwards" },
        { prompt: "Name the three flows that make up international economic exchange.", answer: "The flows of trade, labour and capital" },
      ],
      pyqExampleId: "536354bd-77ef-4895-88a9-80f8b47d44c1",
      traps: [
        {
          title: "Indian Ocean trade said to begin with Europeans",
          body: "It was busy for centuries before. Europeans entered it and turned part of it towards Europe.",
        },
        {
          title: "Silver traced to Europe's own mines",
          body: "The silver that financed Europe's Asian trade came mainly from present-day Peru and Mexico.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgw-germs",
      name: "Germs: the weapon that won America",
      intuition:
        "Your body learns to fight the diseases it has met. People who had never met smallpox had no defence at all, so it could empty a village faster than any army.",
      definition:
        "- Long-distance spread of disease germs can be traced to the **seventh century**; by the **thirteenth century** it was an unmistakable link between societies.\n" +
        "- The Portuguese and Spanish conquest of America was decisively under way by the **mid sixteenth century**.\n" +
        "- The conquerors' most powerful weapon was **not a military weapon**: it was **germs, above all smallpox**.\n" +
        "- America's original people, long isolated, had **no immunity**. Smallpox spread deep inland, **ahead of the Europeans**, and wiped out whole communities.\n" +
        "- Guns could be captured and turned against the invaders. Disease could not, and the conquerors were mostly immune.",
      formula: {
        label: "Why smallpox decided the conquest",
        latex: "\\text{long isolation} \\rightarrow \\text{no immunity} \\rightarrow \\text{smallpox kills communities} \\rightarrow \\text{conquest}",
      },
      authoredExample: {
        prompt: "Assertion (A): The original inhabitants of America could not resist smallpox. Reason (R): They had been isolated for a very long time and had no immunity to diseases from Europe. Choose: (A) both true and R explains A, (B) both true but R does not explain A, (C) A true, R false, (D) A false, R true.",
        steps: [
          "Check A: smallpox killed and decimated whole communities, so A is true.",
          "Check R: America was cut off from regular contact, and its people had no immunity. R is true.",
          "Ask whether R is the cause of A: lack of immunity is exactly why they could not resist.",
        ],
        answer: "(A): both are true and R explains A",
      },
      selfCheckExample: {
        prompt: "Why could the Americans not use the conquerors' strongest weapon against them?",
        steps: [
          "The strongest weapon was disease, not guns.",
          "A disease cannot be bought or captured, and the Europeans were mostly immune to it.",
        ],
        answer: "Germs cannot be seized and turned back, and the invaders were largely immune",
      },
      practiceSet: [
        { prompt: "In which century was the long-distance spread of germs already an unmistakable link between societies?", answer: "The thirteenth century" },
        { prompt: "Which disease did the Spanish carry to America that proved especially deadly?", answer: "Smallpox" },
        { prompt: "Did smallpox reach a region only after Europeans got there?", answer: "No. It often spread deep into the continent ahead of them" },
      ],
      pyqExampleId: "740654cf-4c79-406b-ae84-8875932d8118",
      traps: [
        {
          title: "Conquest credited to guns alone",
          body: "Superior firepower helped, but the book calls smallpox and other germs the most powerful weapon.",
        },
        {
          title: "Cholera or malaria written",
          body: "The disease named for the conquest of America is smallpox.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-leaving-europe",
      name: "Why Europe's people left, and what waited in America",
      intuition:
        "People do not cross an ocean in a small ship without a strong reason. Some were pushed by hunger and fear, and some were taken by force.",
      definition:
        "- Until the **nineteenth century**, poverty and hunger were common in Europe.\n" +
        "- Thousands therefore fled Europe for America. Give the reasons as separate points.\n" +
        "- By the **eighteenth century**, plantations in America worked by **slaves captured in Africa** were growing cotton and sugar **for European markets**.\n" +
        "- The Africans were **forced** to go. Never list slavery as a reason why Europeans migrated.",
      table: {
        columns: ["Reason or fact", "Detail"],
        rows: [
          {
            cells: ["Poverty and hunger", "Common in Europe until the nineteenth century"],
            noteAmber: "Board 2024, 2025 and 2026 asked why Europeans left for America.",
            pyqExampleId: "e4bc893a-cedf-4972-aea6-fd34f0335fc8",
          },
          { cells: ["Disease", "Cities were crowded and deadly diseases were widespread"] },
          { cells: ["Religion", "Conflicts were common and dissenters (people who refused accepted beliefs) were persecuted"] },
          {
            cells: ["American plantations", "Cotton and sugar grown by enslaved Africans, shipped to Europe"],
            noteAmber: "Board 2025 asked which market these crops were grown for.",
            pyqExampleId: "16d592fb-c4ad-40eb-ae1e-90e61dabf9b7",
          },
        ],
      },
      practiceSet: [
        { prompt: "Who is a dissenter?", answer: "A person who refuses to accept established beliefs and practices" },
        { prompt: "Which two crops did slave-worked American plantations grow by the eighteenth century?", answer: "Cotton and sugar" },
      ],
      pyqExampleId: "e4bc893a-cedf-4972-aea6-fd34f0335fc8",
      traps: [
        {
          title: "Slaves counted among European migrants",
          body: "Enslaved people were captured in Africa and carried by force. They do not explain why Europeans chose to leave.",
        },
      ],
    },
  ],
};
