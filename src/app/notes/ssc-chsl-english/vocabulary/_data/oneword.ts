import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EVO_ONEWORD_NOTE: SubtopicNote = {
  subtopicName: "One-Word Substitution",
  title: "One-Word Substitution",
  oneLineDefinition:
    "Replacing a phrase such as 'a person who collects coins' with the single word that means it.",
  whyItMatters:
    "Twenty-one questions in the bank, every one of them from the 2025 shifts, and 15 are EASY. Most describe a person by what they study, collect or believe, and the options are usually close cousins (astrologer and astronomer, philatelist and numismatist), so one root or one key detail decides the answer.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslevoow-roots",
      name: "Build the word from its parts",
      intuition:
        "Many one-word answers are made of two pieces you already know: astro (star) plus logy (study) gives astrology. If you can split the options into their parts, you can often reject three of them without ever having learnt the word.",
      definition:
        "Pieces that settle many SSC options:\n" +
        "- **-logist, -logy:** one who studies, the study of (sociologist, mineralogist, psychology).\n" +
        "- **-phile:** one who loves (bibliophile, a lover of books).\n" +
        "- **-cide:** killing (foeticide, homicide, insecticide).\n" +
        "- **astro:** star (astronomer studies the stars; astrologer reads fate in them).\n" +
        "- **bio:** life. **graph:** writing. **auto:** self. So a biography is a written life, and an autobiography is one's own.\n" +
        "- **socio:** society. **anthropo:** human beings. **psycho:** the mind. **minera:** minerals.\n\n" +
        "The method: split each option, read what its parts say, and keep the one whose parts match every detail of the phrase.",
      authoredExample: {
        prompt:
          "Choose the one-word substitute for: the killing of one's own brother.\n(a) Homicide (b) Fratricide (c) Suicide (d) Genocide",
        steps: [
          "Every option ends in -cide (killing), so the first part must decide.",
          "Homicide is the killing of a person in general, suicide is killing oneself, and genocide is killing a whole people.",
          "Fratricide joins frater (brother) and -cide, which matches 'one's own brother'.",
        ],
        answer: "(b) Fratricide",
      },
      selfCheckExample: {
        prompt: "Choose the one-word substitute for: the study of the mind and behaviour. (a) Sociology (b) Psychology (c) Biology (d) Astrology",
        steps: [
          "All four end in -logy, the study of. Socio is society, bio is life, astro is stars.",
          "Psycho means the mind, so psychology fits.",
        ],
        answer: "(b) Psychology",
      },
      practiceSet: [
        { prompt: "What is the one-word substitute for 'a substance that kills insects'?", answer: "Insecticide", method: "Insect plus -cide (killing)." },
        { prompt: "What do you call a life story that a person writes about himself?", answer: "Autobiography", method: "Auto (self) plus bio (life) plus graph (writing)." },
        { prompt: "Which part of 'bibliophile' means 'one who loves'?", answer: "-phile" },
      ],
      traps: [
        {
          title: "Astrologer and astronomer share a root, not a job",
          body: "Both begin with astro (star). An astronomer studies stars and space as a science; an astrologer believes the stars control human affairs. SSC asked both in the 2025 shifts, each with the other as bait.",
        },
        {
          title: "A general word loses to the exact one",
          body: "For 'a person who loves collecting coins', collector is true but too general. SSC keys the exact word (numismatist). When one option is a plain umbrella word, look for the specific one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevoow-people",
      name: "People by what they study, do or believe",
      intuition:
        "Twelve of the twenty-one questions name a kind of person. The wrong options are almost always people in the same field, so learn each word with the neighbour it is confused with.",
      definition:
        "Pairs to keep apart:\n" +
        "- **Collectors:** a numismatist collects coins; a philatelist collects stamps; a bibliophile loves and collects books.\n" +
        "- **Scientists:** a sociologist studies society; an anthropologist studies human beings and their cultures as a whole; a mineralogist studies minerals; a paleontologist studies fossils.\n" +
        "- **Beliefs:** an apostate abandons his religion; a heretic disagrees with its teaching but stays in it; a conservative keeps things as they are; a reactionary wants to go back to an earlier time; an anarchist rejects all authority.",
      table: {
        columns: ["One word", "Who it is", "Option that misleads", "What that one is", "Asked in"],
        rows: [
          { cells: ["Numismatist", "Collects or studies coins", "Philatelist", "Collects stamps", "2025"] },
          { cells: ["Mechanic", "Repairs and maintains machines", "Engineer", "Designs and builds machines", "2025"] },
          { cells: ["Astrologer", "Believes the stars control human affairs", "Astronomer", "Studies stars as a science", "2025"] },
          { cells: ["Astronomer", "Studies the stars and space", "Astrologer", "Reads fate in the stars", "2025"] },
          { cells: ["Gemologist", "Identifies and grades gemstones", "Jeweller", "Makes or sells jewellery", "2025"] },
          { cells: ["Bibliophile", "Loves and collects books", "Bookworm", "Loves reading", "2025"] },
          { cells: ["Sociologist", "Studies human society", "Anthropologist", "Studies humans and their cultures as a whole", "2025"] },
          { cells: ["Conservative", "Supports the status quo, resists change", "Reactionary", "Wants to return to an earlier state", "2025"] },
          { cells: ["Mineralogist", "Studies rocks and minerals", "Paleontologist", "Studies fossils", "2025"] },
          { cells: ["Apostate", "Abandons his religion", "Heretic", "Holds views against his religion's teaching", "2025"] },
          { cells: ["Anarchist", "Rejects all authority and rules", "Conformist", "Follows the rules", "2025"] },
          { cells: ["Expert", "Has great knowledge or skill in one field", "Novice", "A beginner", "2025"] },
        ],
      },
      pyqExampleId: "e09d259e-2efe-40da-818f-36167b889033",
      selfCheckExample: {
        prompt: "Choose the one-word substitute for: a person who collects stamps. (a) Numismatist (b) Philatelist (c) Bibliophile (d) Gemologist",
        steps: [
          "A numismatist collects coins, a bibliophile books, a gemologist works with gemstones.",
          "A stamp collector is a philatelist.",
        ],
        answer: "(b) Philatelist",
      },
      practiceSet: [
        { prompt: "What is a person who studies fossils called?", answer: "A paleontologist" },
        { prompt: "What is a person who supports the status quo and opposes change called?", answer: "A conservative" },
        { prompt: "What is the one word for 'a person who rejects all authority'?", answer: "Anarchist" },
        { prompt: "Who studies human society: a sociologist or an archaeologist?", answer: "A sociologist (an archaeologist studies the human past through its remains)" },
      ],
      traps: [
        {
          title: "A conservative is not a reactionary",
          body: "A conservative wants to keep things as they are. A reactionary wants to undo change and go back to an earlier state. 'Supports the status quo' fits only the conservative.",
        },
        {
          title: "A heretic has not left his religion",
          body: "An apostate abandons his religion. A heretic holds beliefs against its accepted teaching but has not left it. 'A person who abandons his religion' is an apostate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevoow-things",
      name: "Things, acts and feelings",
      intuition:
        "The rest name a document, a medicine, a procession, a crime or a feeling. As with people, the bait is a word from the same family (biography beside autobiography, signature beside autograph), so the deciding detail is usually one word of the phrase: 'by someone else', 'famous', 'funeral'.",
      definition:
        "Find the deciding detail in the phrase:\n" +
        "- **'Written by someone else'** makes it a biography, not an autobiography or a memoir.\n" +
        "- **'A famous person's signature'** is an autograph; any signature is just a signature.\n" +
        "- **'For a funeral'** turns a procession into a cortege; a parade celebrates.\n" +
        "- **'Calming'** makes a medicine a sedative; a stimulant excites and an analgesic relieves pain.\n" +
        "- **'Persistent'** turns asking into importuning; coercing is forcing by threats.",
      table: {
        columns: ["One word", "What it is", "Option that misleads", "What that one is", "Asked in"],
        rows: [
          { cells: ["Hatred", "A strong feeling of dislike", "Affection", "A feeling of liking", "2025"] },
          { cells: ["Biography", "A life story written by someone else", "Autobiography", "A life story written by oneself", "2025"] },
          { cells: ["Autograph", "A famous person's signature", "Signature", "Anyone's name written by hand", "2025"] },
          { cells: ["Sedative", "A medicine that calms or soothes", "Stimulant", "A substance that excites", "2025"] },
          { cells: ["Cortege", "A funeral procession", "Parade", "A procession for celebration or display", "2025"] },
          { cells: ["Foeticide", "Killing of an unborn baby", "Homicide", "Killing of a person", "2025"] },
          { cells: ["Melodrama", "Writing built on exaggerated emotion", "Romanticism", "A movement stressing imagination and nature", "2025"] },
          { cells: ["Importune", "Pester with persistent requests", "Coerce", "Force by threats", "2025"] },
          { cells: ["Reverent", "Showing deep respect", "Polite", "Having good manners", "2025"] },
        ],
      },
      pyqExampleId: "82f40b3b-6011-4ba3-9fff-e669b967e504",
      selfCheckExample: {
        prompt: "Choose the one-word substitute for: a medicine that has a calming effect. (a) Stimulant (b) Analgesic (c) Sedative (d) Antibiotic",
        steps: [
          "A stimulant excites, an analgesic relieves pain, an antibiotic fights bacteria.",
          "A calming medicine is a sedative.",
        ],
        answer: "(c) Sedative",
      },
      practiceSet: [
        { prompt: "What is a life story written by someone else called?", answer: "A biography" },
        { prompt: "What is the one word for 'to pester someone with persistent requests'?", answer: "Importune" },
        { prompt: "What is a famous person's signature, given to an admirer, called?", answer: "An autograph" },
        { prompt: "What is the one word for 'showing deep respect'?", answer: "Reverent" },
      ],
      traps: [
        {
          title: "Cortege is not a parade",
          body: "Both are processions, but a cortege is solemn, usually at a funeral. A parade is for celebration or display, and a carnival is a festival.",
        },
        {
          title: "Reverent is deeper than polite",
          body: "Polite and courteous describe good manners. Deferential means yielding to another's view. 'Showing deep respect' asks for reverent.",
        },
      ],
    },
  ],
};
