import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RE_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The French Revolution and the Idea of the Nation",
  title: "The French Revolution and the Idea of the Nation",
  oneLineDefinition:
    "Power moved from the king to the citizens of France, the revolutionaries taught people to feel like one nation, and French armies and Napoleon carried these changes across Europe.",
  whyItMatters:
    "This page has 20 questions. Eighteen came from board papers of 2023 to 2026, most of them as 5-mark answers. They ask how the revolutionaries built a sense of belonging, why 1789 was the first clear expression of nationalism, how the Revolution affected other countries and what the Napoleonic Code did.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxre-sorrieu-dream",
      name: "Sorrieu's picture of a world of republics",
      intuition:
        "Before the chapter tells its history, it shows you a hope. A French artist drew the world as he wished it to be: free peoples walking together, each under its own flag, with the old signs of royal power lying broken.",
      definition:
        "- In **1848** the French artist **Frédéric Sorrieu** made a set of **four prints** of a world made of **democratic and social republics**.\n" +
        "- The vision is **utopian**: a society so ideal that it is unlikely to exist in real life.\n" +
        "- An **absolutist** government is one with no limit on its power. The broken objects in the print stand for such rule.\n" +
        "- The chapter uses the print to introduce the **nation-state**: a state in which most citizens, and not only the rulers, share a sense of common identity and history.",
      table: {
        columns: ["What the first print shows", "What it means"],
        rows: [
          {
            cells: ["Men and women of all ages and classes marching past a Statue of Liberty", "The peoples of Europe and America honour freedom"],
            pyqExampleId: "b6c08df7-7132-4e9f-b98c-020f6da6da79",
            noteAmber: "Board 2023 asked Sorrieu's dream of democratic and social republics.",
          },
          { cells: ["Liberty holds the torch of Enlightenment and the Charter of the Rights of Man", "Reason and rights guide the new world"] },
          { cells: ["Broken symbols on the ground", "Absolutist institutions have fallen"] },
          { cells: ["Peoples grouped by flag and national dress", "Each nation is a distinct group"] },
          { cells: ["The United States and Switzerland lead", "They were already nation-states"] },
          { cells: ["Christ, saints and angels look down", "Brotherhood among the nations"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the word utopian mean?", answer: "A vision of a society so ideal that it is unlikely to exist" },
        { prompt: "Name the two things the Statue of Liberty carries in Sorrieu's print.", answer: "The torch of Enlightenment and the Charter of the Rights of Man" },
        { prompt: "What makes a nation-state different from a state ruled only by a king's power?", answer: "Most citizens, not only the rulers, share a sense of common identity and shared history" },
      ],
      pyqExampleId: "b6c08df7-7132-4e9f-b98c-020f6da6da79",
      traps: [
        {
          title: "Germany shown as a country that already existed",
          body: "The German peoples in the print carry a black, red and gold flag, but no united German nation existed then. The flag expressed a liberal hope.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-collective-identity",
      name: "How the revolutionaries made people feel French",
      intuition:
        "A new country of equals needs more than a new law. People must share words, a flag, songs, rules and a language. The revolutionaries changed all of these, so that a farmer in one corner and a shopkeeper in another could both say, this nation is ours.",
      definition:
        "The first clear expression of nationalism came with the **French Revolution of 1789**. France was already a territorial state, but under an **absolute monarch**. The Revolution moved **sovereignty** (the highest power) from the king to the French citizens and said the people would now make up the nation and shape its destiny.\n" +
        "- **Ideas:** la patrie (the fatherland) and le citoyen (the citizen), a united community with equal rights under a constitution.\n" +
        "- **Symbols:** the **tricolour** replaced the royal flag; new hymns, oaths and honour to martyrs, all in the name of the nation.\n" +
        "- **Politics:** the Estates General, elected by **active citizens**, was renamed the **National Assembly**.\n" +
        "- **Administration:** one central system with **uniform laws** for all citizens.\n" +
        "- **Economy:** internal customs duties ended; one system of **weights and measures**.\n" +
        "- **Language:** regional dialects were discouraged; French as spoken in Paris became the common language.",
      formula: {
        label: "Writing a long answer on national identity",
        latex: "\\text{start: power passes to the citizens} \\rightarrow \\text{ideas} \\rightarrow \\text{flag and songs} \\rightarrow \\text{laws, money, language}",
      },
      authoredExample: {
        prompt: "Why is 1789 linked with the first clear expression of nationalism? Answer in five points.",
        steps: [
          "France was a territory under an absolute monarch before the Revolution.",
          "The Revolution transferred sovereignty from the monarch to a body of French citizens.",
          "It proclaimed that the people would constitute the nation and decide its future.",
          "Shared ideas and symbols, such as la patrie, le citoyen and the tricolour, bound people together.",
          "Uniform laws, one system of weights and measures and a common language made the nation real in daily life.",
        ],
        answer: "In 1789 power passed from a king to the citizens, who were then taught through ideas, symbols and common rules to see themselves as one nation.",
      },
      selfCheckExample: {
        prompt: "What kind of state was France when the Revolution broke out, and who ruled it?",
        steps: [
          "France was already a full-fledged territorial state.",
          "It was under the rule of an absolute monarch.",
        ],
        answer: "A territorial state ruled by an absolute monarch",
      },
      practiceSet: [
        { prompt: "What did the terms la patrie and le citoyen mean?", answer: "The fatherland and the citizen" },
        { prompt: "Who elected the Estates General during the Revolution?", answer: "The body of active citizens" },
        { prompt: "What happened to regional dialects under the revolutionaries?", answer: "They were discouraged, and French as spoken in Paris became the common language" },
      ],
      pyqExampleId: "8845c857-5d4c-45cc-9f6d-2d3d4d011b55",
      traps: [
        {
          title: "Listing only the flag and the songs",
          body: "A long answer needs symbols and also administration, money matters and language. Give one point to each.",
        },
        {
          title: "Saying the Revolution created the French state",
          body: "France was already a territorial state in 1789. What changed was who held sovereignty: the citizens in place of the monarch.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxre-revolution-abroad",
      name: "The Revolution beyond France",
      intuition:
        "News travels, and so do armies. First, students and educated people in other cities formed clubs. Then French soldiers marched in, saying they came to set people free. Many cheered at first and grew angry later.",
      definition:
        "- The revolutionaries declared that it was the **mission** of the French nation to free the peoples of Europe from **despotism** and help them become nations.\n" +
        "- Students and other members of the educated middle classes set up **Jacobin clubs**. Their campaigns prepared the way for the French armies.\n" +
        "- In the **1790s** the armies moved into **Holland, Belgium, Switzerland and much of Italy**. With the revolutionary wars, they carried the idea of nationalism abroad.\n" +
        "- At first the French were welcomed in places such as **Holland, Switzerland, Brussels, Mainz, Milan and Warsaw**. Soon people turned hostile because of **heavier taxes, censorship and forced conscription** (compulsory army service), with no political freedom.",
      formula: {
        label: "Effect of the Revolution on Europe",
        latex: "\\text{clubs} \\rightarrow \\text{French armies} \\rightarrow \\text{nationalism spreads} \\rightarrow \\text{welcome turns into anger}",
      },
      authoredExample: {
        prompt: "Why did the welcome given to French armies in many places turn into hostility?",
        steps: [
          "The French were first seen as bringers of liberty in places such as Holland and Switzerland.",
          "The new administration did not bring political freedom.",
          "Taxes were raised.",
          "Censorship was imposed.",
          "Men were forced into the French army to conquer the rest of Europe.",
        ],
        answer: "Political freedom did not follow, and higher taxes, censorship and conscription seemed heavier than the gains of better administration.",
      },
      selfCheckExample: {
        prompt: "Which clubs prepared the way for French armies, and who set them up?",
        steps: [
          "They were called Jacobin clubs.",
          "Students and other members of the educated middle classes set them up.",
        ],
        answer: "Jacobin clubs, set up by students and the educated middle classes",
      },
      practiceSet: [
        { prompt: "What did the revolutionaries say was the mission of the French nation?", answer: "To liberate the peoples of Europe from despotism" },
        { prompt: "Put in order: the French Revolution, Napoleon's invasion of Italy, the Vienna settlement.", answer: "French Revolution (1789), invasion of Italy (1797), Vienna settlement (1815)" },
      ],
      pyqExampleId: "49326649-a5b8-4e39-b033-7b3a181532c1",
      traps: [
        {
          title: "Writing only the good side",
          body: "An impact question is fuller with both sides: the idea of the nation spread, and French rule also brought taxes, censorship and conscription.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxre-napoleonic-code",
      name: "Napoleon's Civil Code and administration",
      intuition:
        "Napoleon ended democracy in France, yet he kept some ideas of the Revolution in the way government worked. Think of it as removing old, uneven rules and writing one clear rule book that applied in the lands he controlled.",
      definition:
        "- The **Civil Code of 1804** is usually known as the **Napoleonic Code**.\n" +
        "- It was **exported to the regions under French control**.\n" +
        "- Napoleon returned to **monarchy**, so democracy ended, but in administration he used revolutionary principles to make the system **rational and efficient**.\n" +
        "- Businessmen and small producers saw that uniform laws, standard weights and measures and a **common currency** would help goods and capital move between regions.\n" +
        "- For an assertion about the Code, check each statement against the table: it removed manorial dues, it did not add them.",
      table: {
        columns: ["Area", "Change made"],
        rows: [
          {
            cells: ["Law", "Privileges based on birth ended; equality before the law; the right to property secured"],
            pyqExampleId: "824a6654-0123-4264-832e-17e77e23bcb0",
            noteAmber: "Board 2025 asked how the Code made administration rational and efficient.",
          },
          { cells: ["Divisions", "Administrative divisions simplified in the Dutch Republic, Switzerland, Italy and Germany"] },
          { cells: ["Villages", "Feudal system abolished; peasants freed from serfdom and manorial dues"] },
          { cells: ["Towns", "Guild restrictions removed"] },
          { cells: ["Movement", "Transport and communication improved"] },
        ],
      },
      practiceSet: [
        { prompt: "What did Napoleon remove to help trades in the towns?", answer: "The guild restrictions in towns" },
        { prompt: "Why did businessmen welcome uniform weights and a common currency?", answer: "They made it easier to move and exchange goods and capital from one region to another" },
        { prompt: "Did Napoleon keep democracy in France?", answer: "No. He returned to monarchy and destroyed democracy, though he used revolutionary ideas in administration" },
      ],
      pyqExampleId: "824a6654-0123-4264-832e-17e77e23bcb0",
      traps: [
        {
          title: "Napoleon as a democrat",
          body: "Napoleon destroyed democracy in France. Say he brought revolutionary principles only into administration.",
        },
        {
          title: "Manorial dues imposed",
          body: "The Code and Napoleon's reforms freed peasants from serfdom and manorial dues. An option saying dues were imposed is wrong.",
        },
      ],
    },
  ],
};
