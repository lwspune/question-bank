import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_RE_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The French Revolution and the Idea of the Nation",
  title: "The French Revolution and the Idea of the Nation",
  oneLineDefinition:
    "Sorrieu's prints of 1848 showed a dream of a world of free nations, and the French Revolution of 1789 first turned that idea into practice: the people, not the king, made up the nation.",
  whyItMatters:
    "1 question so far: in 2025 the board asked what utopian means, as the OR of the 2-mark Question 9. The page also teaches what the French revolutionaries and Napoleon changed, because every later page of the chapter builds on it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxre-sorrieu",
      name: "Sorrieu's dream of a world of nations",
      intuition:
        "Picture an artist drawing his hope for the future: every people of the world marching side by side as a free nation, each with its own flag. It is a beautiful picture, but the world did not turn out like that. A picture of a perfect society that will probably never exist is called utopian.",
      definition:
        "- In **1848** the French artist **Frédéric Sorrieu** prepared a series of **four prints**. They showed his dream of a world made up of \"democratic and social Republics\".\n" +
        "- The first print shows the peoples of Europe and America, men and women of all ages and social classes, marching in a long train and offering homage to the **statue of Liberty**.\n" +
        "- **Utopian:** a vision of a society that is so ideal that it is unlikely to actually exist.\n" +
        "- **Absolutist:** a government or system of rule with no restraints on the power used. In history it means a monarchy that was centralised, militarised and repressive.\n" +
        "- A 2-mark answer on utopian gives the meaning in one sentence and then an example: Sorrieu's prints of a world of democratic and social republics.",
      table: {
        columns: ["What the print shows", "What it stands for"],
        rows: [
          { cells: ["Liberty as a woman holding the torch of Enlightenment and the Charter of the Rights of Man", "Liberty, the way artists of the French Revolution showed her"] },
          { cells: ["Broken pieces lying on the ground in front", "The symbols of absolutist institutions, now destroyed"] },
          { cells: ["Peoples grouped by their flags and national dress", "A world made up of distinct nations"], noteAmber: "Board 2025 asked what utopian means: this grouping of the whole world into free nations is Sorrieu's utopian vision." },
          { cells: ["The United States and Switzerland leading the procession", "They were already nation-states"] },
          { cells: ["France, with the revolutionary tricolour, just reaching the statue", "The country where the idea of the nation was first put into practice"] },
          { cells: ["Germany following, with a black, red and gold flag", "Not yet a united nation: the flag stood for the liberal hope of uniting the German-speaking states under a democratic constitution"] },
          { cells: ["Christ, saints and angels in the sky", "Fraternity (brotherhood) among the nations of the world"] },
        ],
      },
      practiceSet: [
        { prompt: "How many prints were in Frédéric Sorrieu's series, and in which year did he prepare them?", answer: "Four prints, in 1848" },
        { prompt: "Which two countries lead the procession in Sorrieu's first print, and why?", answer: "The United States and Switzerland, because they were already nation-states" },
        { prompt: "What is an absolutist government?", answer: "A government with no restraints on its power; in history, a centralised, militarised and repressive monarchy" },
      ],
      pyqExampleId: "d6d27a41-7704-4d02-b4dd-9436e0b6dabd",
      traps: [
        {
          title: "Utopian means a model country that exists",
          body: "Utopian is a society so ideal that it is unlikely ever to exist. Writing \"a perfect country\" without \"unlikely to exist\" loses the key half of the meaning.",
        },
        {
          title: "Sorrieu taken as German, or Germany as already united",
          body: "Sorrieu was a French artist. When he made the print, the Germans were not yet a united nation; their flag showed a hope, not a fact.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxre-collective-identity",
      name: "How France built a nation, and what Napoleon carried abroad",
      intuition:
        "Before 1789 a French person belonged to the king. The Revolution said the opposite: the people are the nation. To make people feel like one family, the revolutionaries gave them one flag, one language, one set of laws and one system of weights. Napoleon then took many of these rules into the lands he conquered.",
      definition:
        "- The first clear expression of nationalism came with the **French Revolution in 1789**. Power (sovereignty) passed from the monarchy to a body of French citizens.\n" +
        "- **Measures for a collective identity:** the ideas of **la patrie** (the fatherland) and **le citoyen** (the citizen); a new flag, the **tricolour**, in place of the royal standard; the Estates General elected by active citizens and renamed the **National Assembly**; new hymns, oaths and martyrs remembered in the name of the nation.\n" +
        "- A **centralised administration** made uniform laws for all citizens. Internal customs duties and dues were abolished and one system of **weights and measures** was adopted.\n" +
        "- Regional dialects were discouraged. **French as spoken and written in Paris** became the common language of the nation.\n" +
        "- The revolutionaries said France's mission was to free the peoples of Europe from despotism. Students and the educated middle classes set up **Jacobin clubs**, and French armies moved into Holland, Belgium, Switzerland and much of Italy in the 1790s.\n" +
        "- **The Civil Code of 1804 (the Napoleonic Code):** it did away with all privileges based on birth, established equality before the law and secured the right to property. It was taken to the regions under French control.\n" +
        "- In the Dutch Republic, Switzerland, Italy and Germany, Napoleon simplified administrative divisions, **abolished the feudal system** and freed peasants from serfdom and manorial dues. In towns, guild restrictions were removed, and transport and communication improved.\n" +
        "- **Mixed reactions:** at first the French armies were welcomed in places such as Holland, Switzerland, Brussels, Mainz, Milan and Warsaw. The welcome turned to hostility because there was no political freedom, and because of **higher taxes, censorship and forced conscription** into the French armies.",
      formula: {
        label: "A 4-point answer on collective identity",
        latex: "\\text{la patrie, le citoyen} + \\text{tricolour} + \\text{National Assembly} + \\text{uniform laws, weights and one language} \\rightarrow \\text{a sense of one nation}",
      },
      authoredExample: {
        prompt: "Describe four measures the French revolutionaries introduced to create a sense of collective identity among the French people.",
        steps: [
          "They spread the ideas of la patrie (the fatherland) and le citoyen (the citizen): a united community with equal rights under a constitution.",
          "A new French flag, the tricolour, replaced the former royal standard.",
          "The Estates General was elected by active citizens and renamed the National Assembly; new hymns were composed, oaths taken and martyrs remembered in the nation's name.",
          "A centralised administration made uniform laws, internal customs duties were abolished, one system of weights and measures was adopted, and French as spoken in Paris became the common language.",
        ],
        answer: "Ideas of la patrie and le citoyen, the tricolour, the National Assembly with new hymns and oaths, and uniform laws, weights and measures and language",
      },
      selfCheckExample: {
        prompt: "Name three things the Napoleonic Code did.",
        steps: [
          "It ended all privileges that came from birth.",
          "It made everyone equal before the law.",
          "It secured the right to property.",
        ],
        answer: "It did away with privileges based on birth, established equality before the law and secured the right to property",
      },
      practiceSet: [
        { prompt: "In which year was the Napoleonic Code (Civil Code) issued?", answer: "1804" },
        { prompt: "Give two reasons why people in the lands conquered by France turned against French rule.", answer: "Any two: increased taxation, censorship, forced conscription into the French armies, and no political freedom" },
        { prompt: "Which form of French became the common language of the nation after the Revolution?", answer: "French as it was spoken and written in Paris" },
      ],
      traps: [
        {
          title: "Napoleon brought democracy",
          body: "Napoleon brought back monarchy and destroyed democracy in France. What he spread was a more rational, efficient administration, not political freedom.",
        },
        {
          title: "The tricolour was the royal flag",
          body: "The tricolour was the NEW flag of the Revolution. It replaced the former royal standard.",
        },
      ],
    },
  ],
};
