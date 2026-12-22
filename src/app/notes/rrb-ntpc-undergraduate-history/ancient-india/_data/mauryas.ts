import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_MAURYAS_NOTE: SubtopicNote = {
  subtopicName: "Buddhism, Jainism and the Mauryan Empire",
  title: "Buddhism, Jainism and the Mauryan Empire",
  oneLineDefinition:
    "The three baskets of the Buddhist canon and the Jain Kalpa Sutra, the Mauryan state as Megasthenes and the Arthashastra describe it, and Ashoka's edicts.",
  whyItMatters:
    "Nine questions in the bank, seven of them EASY. Three of them ask the same thing in different words: which basket of the Tipitaka holds the rules for monks. Get that one pairing right and a third of the page is safe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhanma-texts",
      name: "Buddhist and Jain texts",
      intuition:
        "Tipitaka means three baskets, and each basket holds one kind of thing: rules, teachings, philosophy. The Jain text RRB asks about is the one read aloud at Paryushana.",
      definition:
        "**The Buddhist Tipitaka** (in Pali) has three baskets:\n" +
        "- **Vinaya Pitaka:** the **rules of conduct for monks and nuns** of the sangha. It was recited by **Upali** at the first council at Rajagriha.\n" +
        "- **Sutta Pitaka:** the **Buddha's teachings**, recited by **Ananda**. Its collections (Nikayas) include the Anguttara Nikaya, and the **Jatakas** (stories of the Buddha's earlier lives) sit inside it.\n" +
        "- **Abhidhamma Pitaka:** the **philosophy** and analysis of the teachings.\n\n" +
        "**Jain texts:**\n" +
        "- The sacred texts of the Shvetambara Jains are the **Agamas**, in Prakrit (Ardhamagadhi). They were written down at the council of **Valabhi**.\n" +
        "- The **Kalpa Sutra**, ascribed to **Bhadrabahu**, tells the lives of the **24 Tirthankaras**, lists the line of later teachers and gives the rules for monks in the rainy season. It is read aloud during **Paryushana**.\n" +
        "- Rishabhanatha was the first Tirthankara, Parshvanatha the 23rd and Mahavira the 24th.\n\n" +
        "**Speed move:** the word 'rules' or 'conduct' in the stem points to the Vinaya; 'teachings' or 'sermons' to the Sutta; 'philosophy' to the Abhidhamma.",
      table: {
        columns: ["Text", "Religion", "What it holds"],
        rows: [
          { cells: ["Vinaya Pitaka", "Buddhist", "Rules for monks and nuns"], pyqExampleId: "577196a7-4535-4c2b-93b9-93f709c7e265" },
          { cells: ["Sutta Pitaka", "Buddhist", "The Buddha's teachings; includes the Jatakas"] },
          { cells: ["Abhidhamma Pitaka", "Buddhist", "Philosophy"] },
          { cells: ["Kalpa Sutra", "Jain (Shvetambara)", "Lives of the 24 Tirthankaras; read at Paryushana"], pyqExampleId: "84bf2221-c3c2-46f4-bb54-aa078bd0485d" },
        ],
      },
      pyqExampleId: "e2b82db2-4f77-4ecd-ad47-463efdc1cdac",
      selfCheckExample: {
        prompt: "In which basket of the Tipitaka are the Jataka stories found, and what are those stories about?",
        steps: [
          "The Jatakas are not a basket of their own.",
          "They sit inside the Sutta Pitaka.",
          "They tell of the Buddha's earlier lives.",
        ],
        answer: "The Sutta Pitaka; the Buddha's previous lives.",
      },
      practiceSet: [
        { prompt: "How many baskets make up the Tipitaka?", answer: "Three" },
        { prompt: "Which basket of the Tipitaka deals with philosophy?", answer: "The Abhidhamma Pitaka" },
        { prompt: "Which Jain text is read aloud during Paryushana?", answer: "The Kalpa Sutra" },
        { prompt: "To whom is the Kalpa Sutra ascribed?", answer: "Bhadrabahu" },
        { prompt: "Who was the 24th Jain Tirthankara?", answer: "Mahavira" },
      ],
      traps: [
        {
          title: "There is no Jataka Pitaka",
          body: "The three baskets are Vinaya, Sutta and Abhidhamma. The Jatakas are stories inside the Sutta Pitaka, so a Jataka Pitaka option is invented.",
        },
        {
          title: "Rules are Vinaya, not Sutta",
          body: "The Sutta Pitaka holds what the Buddha taught. The rules for living in the sangha are in the Vinaya Pitaka.",
        },
        {
          title: "Look-alike Jain names",
          body: "Kalpa-sutradham, Kalpa-samant and Kalpa-yoga are not texts. The real name is Kalpa Sutra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanma-state",
      name: "The Mauryan state and society",
      intuition:
        "Two sources describe the Mauryan state: a Greek visitor who saw it and an Indian handbook on how to run it. Each asked fact comes from one of the two.",
      definition:
        "- **Chandragupta Maurya** founded the empire in about 321 BCE with the help of **Chanakya** (Kautilya), capital **Pataliputra**.\n" +
        "- After a treaty with Chandragupta in about 303 BCE, the Greek king **Seleucus Nicator** sent **Megasthenes** as his ambassador to Chandragupta's court. Megasthenes wrote the **Indica**. Later, **Deimachus** came to the court of **Bindusara**.\n" +
        "- Megasthenes described a settled, farming society divided into **seven classes**: philosophers, farmers, soldiers, herdsmen, artisans, magistrates and councillors. Mauryan society had varnas and many occupations; it was neither tribal nor equal.\n" +
        "- Kautilya's **Arthashastra** describes two kinds of courts: **Dharmasthiya** for civil disputes between citizens, and **Kantakashodhana** ('removing thorns') for crimes and cases between the state and its people.\n" +
        "- The last Mauryan king, **Brihadratha**, was killed by his general **Pushyamitra Shunga** in about 185 BCE.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Greek ambassador to Chandragupta", "Megasthenes, sent by Seleucus; wrote the Indica"], pyqExampleId: "dabdcba0-bb05-4562-bc1f-059dd90d4ef1" },
          { cells: ["Greek envoy to Bindusara", "Deimachus"] },
          { cells: ["Society by Megasthenes", "Seven classes; settled and farming"], pyqExampleId: "a89bd23d-55db-45aa-936e-0d2145aae993" },
          { cells: ["Civil court (Arthashastra)", "Dharmasthiya"] },
          { cells: ["Criminal court (Arthashastra)", "Kantakashodhana"] },
        ],
      },
      pyqExampleId: "f0303f32-1424-473c-a12f-15456a8424a6",
      selfCheckExample: {
        prompt: "Who was the last Mauryan king, and who killed him to found a new dynasty?",
        steps: [
          "The last Mauryan king was Brihadratha.",
          "His general Pushyamitra killed him and founded the Shunga dynasty, in about 185 BCE.",
        ],
        answer: "Brihadratha; Pushyamitra Shunga.",
      },
      practiceSet: [
        { prompt: "Which book did Megasthenes write about India?", answer: "The Indica" },
        { prompt: "Into how many classes did Megasthenes divide Mauryan society?", answer: "Seven" },
        { prompt: "In which city was the Mauryan capital?", answer: "Pataliputra" },
        { prompt: "Which Greek envoy came to the court of Bindusara?", answer: "Deimachus" },
        { prompt: "Who wrote the Arthashastra?", answer: "Kautilya (Chanakya)" },
      ],
      traps: [
        {
          title: "Megasthenes came to Chandragupta, not Ashoka",
          body: "Megasthenes was at the court of Chandragupta Maurya. Bindusara's Greek visitor was Deimachus.",
        },
        {
          title: "Sabha and samiti are Vedic",
          body: "Those were assemblies of the Vedic tribe. The two Arthashastra courts are Dharmasthiya and Kantakashodhana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanma-edicts",
      name: "Ashoka's edicts",
      intuition:
        "Ashoka spoke to his people on rocks and pillars, in the everyday language of the time. The one edict to know by number is the one where he regrets the Kalinga war.",
      definition:
        "- Ashoka fought the **Kalinga war** in about 261 BCE. **Major Rock Edict XIII** describes the killing and suffering, his **remorse**, and his turn from war to conquest by **dhamma**.\n" +
        "- **Major Rock Edict I** bans the killing of animals for sacrifice.\n" +
        "- The edicts are in **Prakrit**, the spoken language, not Sanskrit. Most are in the **Brahmi** script; those in the north-west are in **Kharosthi**, and some near Kandahar in Greek and Aramaic.\n" +
        "- In them Ashoka calls himself **Devanampiya Piyadasi** (dear to the gods). **James Prinsep** first read the Brahmi script, in 1837.\n" +
        "- **Kharavela**'s Hathigumpha inscription in Kalinga is also in Prakrit. Long royal inscriptions in Sanskrit begin later, with Rudradaman's at Junagadh.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Edict on the Kalinga war", "Major Rock Edict XIII"] },
          { cells: ["Edict banning animal sacrifice", "Major Rock Edict I"] },
          { cells: ["Language of the edicts", "Prakrit"], pyqExampleId: "e97061c9-1a6d-47bc-9ffa-ea69c8b6367b" },
          { cells: ["Scripts", "Mostly Brahmi; Kharosthi in the north-west"] },
          { cells: ["First reader of Brahmi", "James Prinsep, 1837"] },
        ],
      },
      pyqExampleId: "83199c4c-18b0-4540-8c01-287c2003a0dd",
      selfCheckExample: {
        prompt: "In which script are Ashoka's edicts of the north-west written, and in which script are most of the others?",
        steps: [
          "The edicts in the north-west of the empire use Kharosthi.",
          "Most of the other edicts use Brahmi.",
        ],
        answer: "Kharosthi in the north-west; Brahmi elsewhere.",
      },
      practiceSet: [
        { prompt: "Which Major Rock Edict of Ashoka bans animal sacrifice?", answer: "Major Rock Edict I" },
        { prompt: "In which language are Ashoka's edicts written?", answer: "Prakrit" },
        { prompt: "Who first deciphered the Brahmi script?", answer: "James Prinsep" },
        { prompt: "What title does Ashoka use for himself in his edicts?", answer: "Devanampiya Piyadasi" },
      ],
      traps: [
        {
          title: "Pali is the language of the Tipitaka",
          body: "The Buddhist canon is in Pali, but Ashoka's edicts are in Prakrit. Do not carry one fact over to the other.",
        },
        {
          title: "Brahmi is a script, not a language",
          body: "When the question asks for a language, the answer is Prakrit. Brahmi and Kharosthi are the scripts it was written in.",
        },
      ],
    },
  ],
};
