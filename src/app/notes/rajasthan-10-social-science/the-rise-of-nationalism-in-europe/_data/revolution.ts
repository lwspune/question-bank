import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_RE_REVOLUTION_NOTE: SubtopicNote = {
  subtopicName: "The French Revolution and the Idea of the Nation",
  title: "The French Revolution and the Idea of the Nation",
  oneLineDefinition:
    "A nation-state is one where most citizens, not only the rulers, feel a shared identity. The French Revolution of 1789 first put this idea into practice, and Napoleon's Civil Code of 1804 carried its rules into the lands France conquered.",
  whyItMatters:
    "3 questions. Two were one-mark blanks: the French artist who made a series of four prints in 1848 (2025) and the usual name of the Civil Code of 1804 (2026). The third was a 3-mark answer in 2024: describe Napoleon's code briefly. Learn the names exactly, and learn the code's changes as separate points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxre-four-prints",
      name: "Sorrieu's four prints and what a nation is",
      intuition:
        "Before cameras, an artist could put a whole dream on one sheet of paper. In 1848 a French artist drew all the peoples of the world walking side by side as free nations. Nobody lived in such a world at that time, and that is why his picture is called utopian.",
      definition:
        "- **Frédéric Sorrieu**, a **French** artist, made a series of **four prints** in **1848**. They showed his dream of a world of \"democratic and social Republics\".\n" +
        "- In the first print, men and women of all ages and classes from **Europe and America** walk in a long line and pay homage to the **statue of Liberty**.\n" +
        "- Each people carries its own **flag** and wears its own **national dress**, so the world is shown as a set of separate nations.\n" +
        "- **Utopian:** a picture of a society so ideal that it is unlikely ever to exist. **Absolutist:** rule with no limit on its power; in history, a monarchy that was centralised, militarised and repressive.\n" +
        "- **Nation-state:** a state in which most of the citizens, and not only the rulers, share a sense of common identity and a common history or descent. This feeling was not always there; it was built through the struggles of leaders and ordinary people.\n" +
        "- The French philosopher **Ernst Renan**, in an 1882 lecture called \"What is a Nation?\", said a nation is not made by one language, race, religion or territory. It is made by a shared past of effort and sacrifice and a common will in the present. He called a nation's existence \"a daily plebiscite\".",
      table: {
        columns: ["In Sorrieu's first print", "What it means"],
        rows: [
          {
            cells: ["Liberty, a woman holding the torch of Enlightenment in one hand and the Charter of the Rights of Man in the other", "The ideals of the French Revolution, shown as a woman"],
            noteAmber: "Board 2025 asked the artist as a blank: Frédéric Sorrieu, a French artist, 1848.",
          },
          { cells: ["Smashed remains lying on the ground in front", "The symbols of absolutist rule, now broken"] },
          { cells: ["The United States and Switzerland, far ahead of the statue", "Countries that were already nation-states in 1848"] },
          { cells: ["France, carrying the tricolour, just reaching the statue", "The country of the Revolution of 1789"] },
          { cells: ["The German peoples next, with a black, red and gold flag", "Germans were not yet united; the flag was the liberal hope of 1848 for one German nation-state under a democratic constitution"] },
          { cells: ["Austria, the Two Sicilies, Lombardy, Poland, England, Ireland, Hungary and Russia behind them", "The other peoples of Europe joining the march"] },
          { cells: ["Christ, saints and angels watching from the sky", "Brotherhood (fraternity) among the nations of the world"] },
        ],
      },
      practiceSet: [
        { prompt: "Which flag do the German peoples carry in Sorrieu's first print, and what did it stand for?", answer: "A black, red and gold flag: the liberal hope of uniting the German-speaking states into one nation-state under a democratic constitution" },
        { prompt: "What is a plebiscite?", answer: "A direct vote in which all the people of a region are asked to accept or reject a proposal" },
        { prompt: "According to Ernst Renan, is a nation formed by a common language or race?", answer: "No. He said it is formed by a shared heroic past and a common will in the present: a large-scale solidarity" },
      ],
      pyqExampleId: "e9b0d6a6-a97e-4e9e-89fe-366383a32faf",
      traps: [
        {
          title: "Sorrieu taken as a German painter",
          body: "Frédéric Sorrieu was a French artist. In a blank, write his full name: Frédéric Sorrieu.",
        },
        {
          title: "The prints dated 1789",
          body: "1789 is the year the French Revolution began. Sorrieu made his prints much later, in the year of the revolutions led by the liberal middle classes across Europe.",
        },
        {
          title: "Utopian written as just \"perfect\"",
          body: "Utopian means so ideal that it is unlikely ever to exist. Leave out \"unlikely to exist\" and you lose half the meaning.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxre-patrie",
      name: "How the revolutionaries made the French feel like one people",
      intuition:
        "A team plays better when every player wears the same shirt and sings the same song. The French revolutionaries did this for a whole country: one flag, one assembly, one language and one set of laws, so that people felt they belonged to France and not to a king.",
      definition:
        "- In 1789 France was a full territorial state under an **absolute monarch**. The Revolution moved **sovereignty** (supreme power) from the king to a **body of French citizens**. From then on the people would make up the nation and shape its future.\n" +
        "- **La patrie** (the fatherland) and **le citoyen** (the citizen): the idea of a united community with equal rights under a constitution.\n" +
        "- The **tricolour** became the new flag in place of the royal standard.\n" +
        "- The **Estates General**, now elected by the body of active citizens, was renamed the **National Assembly**. New hymns were written, oaths taken and martyrs remembered, all in the name of the nation.\n" +
        "- One central administration made **uniform laws** for all citizens. **Internal customs duties** and dues were removed, and **one system of weights and measures** was used everywhere.\n" +
        "- Regional dialects were discouraged. **French as spoken and written in Paris** became the common language.\n" +
        "- The revolutionaries declared that France had a duty to set Europe's peoples free from despots. In other European cities, students and the educated middle classes set up **Jacobin clubs**. These clubs prepared the way for the French armies, which entered Holland, Belgium, Switzerland and much of Italy in the 1790s.",
      formula: {
        label: "From king's subjects to one French people",
        latex: "\\text{power to the citizens} \\rightarrow \\text{flag, assembly, hymns} + \\text{same laws and weights} + \\text{one language} \\rightarrow \\text{collective identity}",
      },
      authoredExample: {
        prompt: "What did the transfer of sovereignty in the French Revolution mean? How did the idea of the nation then spread beyond France?",
        steps: [
          "Before 1789 supreme power lay with an absolute monarch. The Revolution passed it to a body of French citizens.",
          "So the people, and not the king, would now make up the nation and decide its future.",
          "The revolutionaries declared it was France's mission to free the peoples of Europe from despotism and help them become nations.",
          "Students and the educated middle classes in other European cities set up Jacobin clubs, and in the 1790s French armies moved into Holland, Belgium, Switzerland and much of Italy, carrying nationalism abroad.",
        ],
        answer: "Power passed from the king to the citizens; the idea spread through Jacobin clubs and the French armies of the 1790s",
      },
      selfCheckExample: {
        prompt: "Why did the French revolutionaries discourage regional dialects?",
        steps: [
          "They wanted every citizen to share one identity.",
          "So French as spoken and written in Paris was made the common language of the whole nation.",
        ],
        answer: "To give the whole nation one common language, the French of Paris",
      },
      practiceSet: [
        { prompt: "What do la patrie and le citoyen mean?", answer: "The fatherland and the citizen" },
        { prompt: "What new name was given to the Estates General?", answer: "The National Assembly" },
        { prompt: "Which flag replaced the royal standard in revolutionary France?", answer: "The tricolour" },
      ],
      traps: [
        {
          title: "Sovereignty kept by the king",
          body: "The Revolution took supreme power away from the monarch and gave it to a body of French citizens. That transfer is the whole point of the idea of the nation.",
        },
        {
          title: "Jacobin clubs started by French soldiers",
          body: "Students and other educated middle-class people set up Jacobin clubs in European cities. Their work prepared the way for the French armies that came later.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxre-civil-code",
      name: "Napoleon's Civil Code of 1804",
      intuition:
        "Napoleon took away the people's power in France and ruled as a monarch, yet he kept many of the Revolution's rules for running the state. Think of a strict headmaster who runs the school very well but never lets the students vote.",
      definition:
        "- By going back to monarchy, Napoleon **destroyed democracy** in France. But in running the state he used revolutionary ideas to make the system **more rational and efficient**.\n" +
        "- The **Civil Code of 1804** is usually called the **Napoleonic Code**. It was taken to the regions under French control.\n" +
        "- **For a 3-mark answer** on the code, give three separate points: what it did for the law, what it changed in the villages of the conquered lands, and what it changed in the towns.\n" +
        "- Reactions were mixed. At first the French armies were welcomed as bringers of liberty in Holland and Switzerland and in cities like Brussels, Mainz, Milan and Warsaw.\n" +
        "- The welcome turned to anger when people saw that the new rules came without political freedom, along with **higher taxes, censorship and forced conscription** into the French armies.",
      table: {
        columns: ["Area", "What the code or Napoleon changed"],
        rows: [
          {
            cells: ["Birth and privilege", "All privileges based on birth were ended"],
            noteAmber: "Board 2026 asked, as a blank, the usual name of the Civil Code of 1804: the Napoleonic Code.",
            pyqExampleId: "ab9c76da-3b79-477b-b1e8-5820afc916ad",
          },
          { cells: ["The law", "Everyone was made equal before the law"] },
          { cells: ["Property", "The right to property was made secure"] },
          { cells: ["Government", "Administrative divisions were made simpler in the Dutch Republic, Switzerland, Italy and Germany"] },
          { cells: ["Villages", "The feudal system was abolished; peasants were freed from serfdom and manorial dues"] },
          { cells: ["Towns", "Guild restrictions were removed"] },
          { cells: ["Trade and travel", "Transport and communication improved; businessmen saw that uniform laws, standard weights and measures and one currency would help trade"] },
        ],
      },
      practiceSet: [
        { prompt: "Name three burdens of French rule that turned the conquered people against it.", answer: "Higher taxes, censorship and forced conscription into the French armies (with no political freedom)" },
        { prompt: "Name two cities where the French armies were at first welcomed as bringers of liberty.", answer: "Any two of Brussels, Mainz, Milan and Warsaw" },
        { prompt: "Did Napoleon bring democracy to France?", answer: "No. He went back to monarchy and destroyed democracy; what he improved was the administration" },
      ],
      pyqExampleId: "9353368c-a1c4-4b75-90ed-6d0ce5bb9d4b",
      traps: [
        {
          title: "The Civil Code dated 1789",
          body: "1789 is when the French Revolution began. The Civil Code came fifteen years later, under Napoleon.",
        },
        {
          title: "Only the legal points written",
          body: "Equality before the law is one point. A full answer also gives the end of feudalism and serfdom in the villages and the end of guild restrictions in the towns.",
        },
        {
          title: "French rule welcomed to the end",
          body: "The welcome was only at first. Higher taxes, censorship and forced conscription soon turned people against the French.",
        },
      ],
    },
  ],
};
