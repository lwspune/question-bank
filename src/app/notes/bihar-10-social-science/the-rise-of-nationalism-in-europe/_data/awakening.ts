import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_RE_AWAKENING_NOTE: SubtopicNote = {
  subtopicName: "The Making of Nationalism in Europe",
  title: "The Making of Nationalism in Europe",
  oneLineDefinition:
    "The French Revolution taught Europe that a nation is its people; Napoleon's rule and the growing middle class spread the idea, and the Congress of Vienna tried and failed to put the old kings back for good.",
  whyItMatters:
    "4 questions. Two are long written answers: the causes and effects of the rise of nationalism (2024) and how nationalism grew out of political awakening (2025). The 2025 paper also asked the purpose of the Vienna Congress in a short answer and, as an MCQ, which dynasty it restored in France.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btxre-why-nationalism",
      name: "Why nationalism rose, and what it led to",
      intuition:
        "Before 1789 a peasant in France belonged to his lord and his king, not to a nation. The Revolution told him he was a citizen with rights, under one flag and one law. Once people heard that, kings across Europe could not make them forget it.",
      definition:
        "**Nationalism** is the feeling of unity and loyalty among people who share a land, a history, a language and a culture, together with the wish to rule themselves.\n" +
        "**Causes (write one a line):**\n" +
        "- **The French Revolution of 1789** moved sovereignty from the king to the citizens. It used the ideas of **la patrie** (the fatherland) and **le citoyen** (the citizen), a new **tricolour** flag, one set of laws, and French as the common language.\n" +
        "- **Napoleon's conquests** carried these ideas abroad. His **Civil Code of 1804** ended privileges of birth and set up equality before the law. Yet French rule, with its higher taxes and forced army service, made the conquered peoples feel their own nationhood.\n" +
        "- **The new middle class** of businessmen and professionals wanted one market, a constitution and an elected parliament. This is **liberalism** (from the Latin **liber**, free).\n" +
        "- **Romantic writers and artists** used folk songs, folk tales and the mother tongue to give people a shared past.\n" +
        "- **Repression after 1815** by the conservative order of the Congress of Vienna drove people into secret societies and revolt.\n" +
        "**Effects:**\n" +
        "- Greece won independence from the Ottoman Empire (recognised in 1832).\n" +
        "- Italy and Germany were united as nation-states by 1871.\n" +
        "- Old absolute monarchies grew weaker and constitutions spread.\n" +
        "- Late in the century nationalism turned narrow and joined with imperialism; rivalry in the Balkans led to the First World War in 1914.",
      formula: {
        label: "Shape of a long answer on causes and effects",
        latex: "\\text{answer} = \\text{meaning of nationalism} + \\text{4 or 5 causes} + \\text{3 or 4 effects}",
      },
      authoredExample: {
        prompt: "How did the French Revolution create a sense of collective identity among the French people? Write four points.",
        steps: [
          "It declared that the people, not the king, make up the nation and decide its future.",
          "The ideas of la patrie (the fatherland) and le citoyen (the citizen) stressed one community with equal rights under a constitution.",
          "A new tricolour flag replaced the royal standard, and the Estates General was renamed the National Assembly.",
          "One administration made uniform laws for all, internal customs duties were abolished, one system of weights and measures was adopted, and Parisian French became the common language.",
        ],
        answer: "People as the nation; la patrie and le citoyen; the tricolour and the National Assembly; uniform laws, no internal customs duties, common weights and measures and one language",
      },
      selfCheckExample: {
        prompt: "Give two ways in which Napoleon's rule helped spread national feeling in Europe, one by his reforms and one by opposition to him.",
        steps: [
          "By reform: his Civil Code ended privileges based on birth and gave equality before the law, and it was taken to the lands he ruled.",
          "By opposition: higher taxes, censorship and forced service in the French army made the conquered peoples resent French rule and think of their own nation.",
        ],
        answer: "His Civil Code spread equality before the law; resentment of French rule made peoples conscious of their own nationhood",
      },
      practiceSet: [
        { prompt: "What does the French word le citoyen mean?", answer: "The citizen" },
        { prompt: "In which year was the Napoleonic Code, also called the Civil Code, issued?", answer: "1804" },
        { prompt: "Which war in 1914 came out of nationalist and imperialist rivalry in Europe?", answer: "The First World War" },
      ],
      pyqExampleId: "f1375ce7-7d70-4198-a131-097d2f007fd4",
      traps: [
        {
          title: "Listing causes and forgetting effects",
          body: "When a question asks for causes AND effects, half the marks are for the effects. Write at least three effects, such as the unification of Italy and Germany and the freedom of Greece.",
        },
        {
          title: "Calling Napoleon a pure enemy of the nation idea",
          body: "Napoleon destroyed democracy in France, yet his Civil Code spread equality before the law. Both sides belong in the answer: his reforms spread the idea, and hatred of his rule made people want their own nation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxre-vienna-settlement",
      name: "The Congress of Vienna: who met and what they wanted",
      intuition:
        "Think of a cricket team that has just beaten a strong rival and now writes the rules so that the rival can never rise again. The kings who beat Napoleon met at Vienna and did just that: they brought back old royal houses and fenced France in.",
      definition:
        "- **When and who:** in **1815**, after Napoleon's defeat, **Britain, Russia, Prussia and Austria** met at Vienna. The meeting was hosted by the **Austrian Chancellor, Duke Metternich**.\n" +
        "- **Purpose:** to undo the changes of the Napoleonic wars, put the old monarchies back on their thrones and set up a **conservative order**, with a ring of states around France so that it could not expand again.\n" +
        "- **Conservatism** means keeping tradition, the monarchy, the Church and the old social order, and preferring slow change to quick change.\n" +
        "- The new regimes were **autocratic**: they banned criticism and used censorship on newspapers, books, plays and songs.",
      table: {
        columns: ["Decision of the Treaty of Vienna", "Effect"],
        rows: [
          {
            cells: ["The Bourbon dynasty was brought back in France", "The royal family the Revolution had removed ruled again"],
            noteAmber: "Board 2025 asked, as an MCQ, which dynasty the Congress restored in France: the Bourbon.",
          },
          { cells: ["France lost the lands it had taken under Napoleon", "France went back to its old borders"] },
          { cells: ["Netherlands with Belgium set up in the north; Genoa joined to Piedmont in the south", "Buffer states on the French border"] },
          { cells: ["Prussia gained land on its western frontier; Austria got northern Italy", "The winners grew stronger"] },
          { cells: ["Russia got part of Poland; Prussia part of Saxony", "Rewards in the east"] },
          {
            cells: ["The 39-state German confederation was left as it was", "Germany stayed divided"],
            noteAmber: "Board 2025 asked the purpose of the Vienna Congress in a short answer: write the year, the four powers, the host and the aim of restoring monarchies.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Who hosted the Congress of Vienna?", answer: "The Austrian Chancellor, Duke Metternich" },
        { prompt: "Which two new buffer arrangements did the Treaty of Vienna make on France's borders?", answer: "The kingdom of the Netherlands with Belgium in the north, and Genoa added to Piedmont in the south" },
        { prompt: "What is an autocratic government?", answer: "A government that rules with no limits on its power, does not allow criticism and controls the press" },
      ],
      pyqExampleId: "730f7532-eaf0-4204-b47b-fcaa3561a4f6",
      traps: [
        {
          title: "Habsburg or Romanov restored in France",
          body: "The Habsburgs ruled Austria and the Romanovs ruled Russia. The family put back on the French throne was the Bourbon.",
        },
        {
          title: "The Congress united Germany",
          body: "The Congress left Napoleon's confederation of 39 German states untouched. Its aim was to bring back old kings, not to build new nations.",
        },
      ],
    },
  ],
};
