import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_ACQUISITION_NOTE: SubtopicNote = {
  subtopicName: "Learning and Acquisition",
  title: "Learning and Acquisition",
  oneLineDefinition:
    "A child acquires a language naturally by hearing and using it for meaning, and learns a language consciously when it is taught as a subject; the theories of Skinner, Chomsky, Piaget and Vygotsky explain how this happens, and a child's home languages are a resource for both.",
  whyItMatters:
    "50 questions, all from Paper II, across the eight sittings from August 2023 to 1 March 2026: seven from 2023, twenty-three from the four 2024 papers and twenty from the three 2026 papers. The papers ask you to sort a child's languages into acquired and learnt, to match a theorist to his idea (habit formation, the language acquisition device, the zone of proximal development), to name bilingual behaviour (code-switching, code-mixing, subtractive bilingualism, diglossia), to tell BICS from CALP, and to name the motivation or strategy in a learner's words.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2eplac-acquisition",
      name: "Acquisition, learning and comprehensible input",
      intuition:
        "A child picks up the language of the street the way she picks up a game: by playing it. A language studied from a book is learnt like a lesson.",
      definition:
        "- **Language acquisition** is natural and mostly unconscious. It happens through meaningful exposure: the mother tongue at home, a language picked up from neighbours or playmates.\n" +
        "- **Language learning** is conscious and formal. It happens when a language is studied in school, with attention to its rules.\n" +
        "- Stephen **Krashen** said learners acquire a language when they understand **input** (the language they hear or read for its meaning) that is a little above their present level. He called this **comprehensible input**, or i + 1.\n" +
        "- Acquisition speeds up in a **print-rich** environment (labels, charts, notices, books) where children meet language every day.\n" +
        "- The **early years** are a sensitive period for language. Delaying exposure makes new languages harder to acquire later.\n" +
        "- Stages of early speech: **pre-linguistic** (crying, cooing, babbling, before the first words), then the **holophrastic** or one-word stage (about 12 to 18 months, one word carries a whole sentence, like 'milk!'), then **telegraphic** speech (two or more content words, like 'daddy go').",
      authoredExample: {
        prompt:
          "Meena's mother tongue is Bengali. Her family moved to Pune, where she picked up Marathi from her playmates. At school she studies Sanskrit as a subject. Which statement is correct?",
        options: [
          "Bengali and Marathi are acquired; Sanskrit is learnt",
          "Only Bengali is acquired; Marathi and Sanskrit are learnt",
          "All three are learnt",
          "Sanskrit is acquired; Bengali and Marathi are learnt",
        ],
        steps: [
          "Ask of each language: did she pick it up naturally through use, or study it formally?",
          "Bengali came from home and Marathi from play. Both came naturally, so both are acquired.",
          "Sanskrit is studied in class with attention to its rules, so it is learnt.",
          "Picking up a language outside the home still counts as acquisition: the place does not matter, the natural way does.",
        ],
        answer: "(A) Bengali and Marathi are acquired; Sanskrit is learnt",
      },
      selfCheckExample: {
        prompt:
          "A Class VI teacher reads her learners a long legal document in English with no pictures, no explanation and no task. Most of them understand almost nothing. Is this comprehensible input?",
        steps: [
          "Comprehensible input is a little above the learners' level and can still be understood with support.",
          "This text is far above their level and comes with no support, so they cannot understand it.",
          "Input that is not understood does not help acquisition.",
        ],
        answer: "No. It is too far above their level to be comprehensible input.",
      },
      practiceSet: [
        { prompt: "Is language acquisition conscious or mostly unconscious?", answer: "Mostly unconscious: it happens through natural, meaningful use." },
        { prompt: "Crying, cooing and babbling belong to which stage of language development?", answer: "The pre-linguistic stage" },
        { prompt: "A child of two says 'mummy go'. Which stage of speech is this?", answer: "Telegraphic speech" },
        { prompt: "Why do labels, charts and notices on classroom walls help language growth?", answer: "A print-rich environment lets children meet and use language every day, which speeds up learning." },
      ],
      pyqExampleId: "517a78cc-b865-4c16-9a79-73453f9c8375",
      traps: [
        {
          title: "School is not the test, the way is",
          body: "A language picked up from neighbours or friends is acquired even though it is not the mother tongue. A language studied as a subject is learnt, whoever teaches it.",
        },
        {
          title: "Input must be understandable",
          body: "Input far above the learners' level is not comprehensible input. Krashen's i + 1 is a little above, with support to understand it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplac-theories",
      name: "Theories of how children get language",
      intuition:
        "Skinner says the world trains the child, Chomsky says the child is born ready, Vygotsky says the child grows through talk with others.",
      definition:
        "- **Behaviourism** (B. F. Skinner): language is a **habit** formed by imitation, practice and reinforcement. A sound followed by a pleasant response is repeated. This is **operant conditioning**.\n" +
        "- **Nativism** (Noam Chomsky): children are born with an **innate** capacity for language, the **Language Acquisition Device** (LAD). This is the **innateness hypothesis**. It explains why every child acquires language fast from limited input.\n" +
        "- **Cognitivism**: learners exposed to language form and test rules in their minds, so **errors are evidence that learning is taking place**.\n" +
        "- **Piaget**: thought develops first and language reflects it. **Vygotsky**: language, learnt in social interaction, shapes thought. Their key difference is the **relationship between language and thought**.\n" +
        "- **Vygotsky's** terms: social interaction, **scaffolding**, the **zone of proximal development** (the gap between what a child can do alone and with help from an adult or a more capable peer).\n" +
        "- **Constructivism**: learning is an active search for meaning and is **socially constructed**. Teaching starts from what learners are trying to make sense of, in real-world settings, not a fixed sequence of drills.",
      table: {
        columns: ["Theory", "How language comes", "Key words"],
        rows: [
          {
            cells: ["Behaviourism (Skinner)", "Imitation, practice and reward build habits", "Habit formation, reinforcement, operant conditioning"],
            pyqExampleId: "13b2a6f2-35ef-4093-bf83-d29377a4a946",
            noteAmber: "Paper II, 1 March 2026: repeating sounds that bring a pleasant response is operant conditioning.",
          },
          {
            cells: ["Nativism (Chomsky)", "An inborn readiness for language", "Language acquisition device, innateness hypothesis"],
          },
          {
            cells: ["Social constructivism (Vygotsky)", "Talk with adults and peers", "Scaffolding, zone of proximal development"],
            pyqExampleId: "f3fc5b80-8ad2-41b9-ab06-1d83ecfa7543",
            noteAmber: "Paper II, 7 February 2026: the gap between doing alone and doing with help is the zone of proximal development.",
          },
          {
            cells: ["Piaget against Vygotsky", "Piaget: thought first; Vygotsky: language shapes thought", "Relationship between language and thought"],
            pyqExampleId: "ef941336-27ed-4cb8-b1e6-6ecf379ef6c1",
            noteAmber: "Paper II, 1 March 2026: the significant difference is how each sees language and thought.",
          },
          {
            cells: ["Constructivism", "Learners build meaning actively, with others", "Search for meaning, real-world settings"],
            pyqExampleId: "9313ff10-eacb-4cf9-a2c2-9b6d422dd4d7",
            noteAmber: "Paper II, 8 February 2026: 'learning is a search for meaning' is constructivism.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher says: 'When a child says \"I goed home\", it shows she is working out the rule for the past tense.' Which view of language learning is this?",
        steps: [
          "The error is treated as a sign of a rule the child has formed, not as a bad habit.",
          "Seeing errors as evidence of learning is the cognitivist view.",
        ],
        answer: "The cognitivist view",
      },
      practiceSet: [
        { prompt: "Which theorist proposed the Language Acquisition Device?", answer: "Noam Chomsky" },
        { prompt: "Which school of thought says language is learnt through habit formation?", answer: "Behaviourism" },
        { prompt: "Is the Language Acquisition Device a term from Vygotsky's theory?", answer: "No. It is Chomsky's. Vygotsky's terms are social interaction, scaffolding and the zone of proximal development." },
        { prompt: "According to constructivism, is learning an individual trait or socially constructed?", answer: "Socially constructed" },
      ],
      pyqExampleId: "e58603bb-f30a-4b62-b26a-6730d600ebe6",
      traps: [
        {
          title: "Drill belongs to the behaviourists",
          body: "An option that pairs the innateness hypothesis with drilling or habit formation mixes two opposite theories. Chomsky rejected habit formation.",
        },
        {
          title: "Both Piaget and Vygotsky see the child as active",
          body: "Options about active learners or meaning-making are points where the two agree. They differ on language and thought.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplac-bilingual",
      name: "Bilingual behaviour and the home language",
      intuition:
        "A child who knows two languages carries two toolboxes. Good schooling adds a new box; poor schooling throws the old one away.",
      definition:
        "- **Additive bilingualism**: a new language is added while the first language and culture keep growing. Schools should follow it because it **values the child's language and culture**.\n" +
        "- **Subtractive bilingualism**: the new language **replaces** the first one, which is slowly lost.\n" +
        "- **Code-switching**: moving from one language or style to another depending on the person or situation. A monolingual speaker also code-switches when moving from formal to informal speech.\n" +
        "- **Code-mixing**: putting words of two languages into the same sentence. Only a bilingual can do it, and bilingual children do it often and naturally.\n" +
        "- **Translingual ability**: using all the languages one knows freely as one resource, choosing them by listener and place.\n" +
        "- **Diglossia**: two varieties of a language living side by side in one community, each with its own social uses.\n" +
        "- **Interlingual identification**: the learner judges that something in the mother tongue and something in the new language are similar.\n" +
        "- The mother tongue **supports** second language learning; it is a resource, not an obstacle. Exposure to two languages gives children an **advantage**. India's language policy aims at **mother tongue based multilingualism**. International Mother Language Day is **21 February**.",
      table: {
        columns: ["Term", "What happens", "Example"],
        rows: [
          {
            cells: ["Subtractive bilingualism", "The new language replaces the first", "A child stops speaking Bhojpuri once she learns English"],
            pyqExampleId: "11f5a7d0-7e86-4c9a-beeb-5d7ddc022163",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Additive bilingualism", "A new language is added, the first keeps growing", "A Tamil-speaking child adds English and keeps Tamil"],
            pyqExampleId: "c5875f92-fb59-478d-b431-149c1db9ea7c",
            noteAmber: "Paper II, July 2024: it values the culture and language of the child.",
          },
          {
            cells: ["Code-switching", "Moving between languages or styles by situation", "Hindi with friends, English when the teacher asks"],
            pyqExampleId: "a96c3e3b-fbe4-4f14-9136-03723a7ccfde",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["Code-mixing", "Two languages inside one sentence", "'Mujhe new pencil chahiye'"],
            pyqExampleId: "fd9022ba-e252-4d6c-a33f-7da248de9736",
            noteAmber: "Paper II, 1 March 2026: a bilingual child is the most likely to code-mix.",
          },
          {
            cells: ["Translingual ability", "All known languages used freely as one resource", "Four languages at home, three at school"],
            pyqExampleId: "3d4e2f0c-4f67-46ac-96d8-7eb22952c6a0",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a village, people use a formal variety of their language for prayers and official letters and an everyday variety at home and in the market. What is this called?",
        steps: [
          "Two varieties of one language exist side by side.",
          "Each has its own social uses. That is diglossia.",
        ],
        answer: "Diglossia",
      },
      practiceSet: [
        { prompt: "Does knowledge of the mother tongue interfere with or support second language learning?", answer: "It supports it." },
        { prompt: "Can a monolingual speaker code-switch?", answer: "Yes, by moving between formal and informal styles of the same language." },
        { prompt: "On which date is International Mother Language Day observed?", answer: "21 February" },
        { prompt: "What does India's Three Language Formula try to promote?", answer: "Mother tongue based multilingualism" },
      ],
      pyqExampleId: "fe22b9fb-7f9c-4905-b5c0-b0f1b2b4d3bf",
      traps: [
        {
          title: "Switching and mixing are different",
          body: "Code-switching moves from one language or style to another across turns or situations. Code-mixing puts two languages into one sentence.",
        },
        {
          title: "Two languages do not confuse children",
          body: "Options saying exposure to two languages confuses a child or puts her at a disadvantage are wrong. It is an advantage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplac-nature",
      name: "Nature of language, BICS and CALP",
      intuition:
        "Chatting in the canteen and explaining photosynthesis in class are both English, but the second needs a different, harder kind of English.",
      definition:
        "- Language is **symbolic**, **social** and **systematic** (rule-governed). It is **never static**: it keeps changing.\n" +
        "- Properties shared by all languages are **language universals**. Human language is handed down from one generation to the next by **cultural transmission**, not by birth.\n" +
        "- **Language socialization**: children learn to use language in socially fitting ways, and through it build friendships and become members of their community.\n" +
        "- Jim **Cummins** separated two kinds of proficiency. **BICS** (Basic Interpersonal Communication Skills) is everyday, face-to-face language, helped by context and set phrases. **CALP** (Cognitive Academic Language Proficiency) is the academic language of subjects such as science and mathematics.\n" +
        "- **Systemic competence**: understanding that language works as a system and applying that. Grammar is only one part of the system.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["BICS", "Everyday conversational language, face to face"],
            pyqExampleId: "ee8d0030-3ed8-40d7-8a85-881510eede26",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["CALP", "Academic language of the content areas"],
            pyqExampleId: "5156b775-b0e9-46e9-8931-01d01cedb063",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Cultural transmission", "Language passed from one generation to the next"],
            pyqExampleId: "b3cb80eb-8d8a-44f9-9e4b-ff6c68967c88",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Language universals", "Properties common to all languages"],
            pyqExampleId: "9265a1ae-de3c-43a8-8a7f-db54ea2e7642",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Systemic competence", "Understanding and applying that language works as a system"],
            pyqExampleId: "b0e955a9-cf4f-4a58-a420-8c38c0c84567",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A new learner chats easily with classmates at lunch but struggles to explain the steps of a science experiment in class. Which kind of proficiency does she still need to build?",
        steps: [
          "Lunch-time chat is everyday language: BICS, which she has.",
          "Explaining a science experiment needs academic subject language: CALP.",
        ],
        answer: "CALP (Cognitive Academic Language Proficiency)",
      },
      practiceSet: [
        { prompt: "Is 'language is static' a characteristic of language?", answer: "No. Language keeps changing." },
        { prompt: "A teacher helps learners use English for daily purposes with set phrases like 'May I come in?'. What is she building?", answer: "BICS" },
        { prompt: "Through what process do children build friendships and community ties with language?", answer: "Language socialization" },
        { prompt: "Who proposed the BICS and CALP distinction?", answer: "Jim Cummins" },
      ],
      pyqExampleId: "44ae2a6d-2de8-4f0d-9ea3-f418bc3643a2",
      traps: [
        {
          title: "Subject language is CALP",
          body: "The language a teacher and students use to explain and discuss subject matter is CALP, even when it is spoken. BICS is social, everyday talk.",
        },
        {
          title: "A system is more than grammar",
          body: "Systemic competence covers sounds, words, sentences and their use. An option that limits it to a grammatical system is too narrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplac-motivation",
      name: "Motivation, learning styles and strategies",
      intuition:
        "Why a learner studies a language (a job or a friendship) and how she studies it (by moving, by looking up words) both shape how fast she learns.",
      definition:
        "- **Instrumental motivation** (Gardner and Lambert): learning a language for a practical gain, such as a job, an exam or a promotion.\n" +
        "- **Integrative motivation**: learning a language to come closer to its speakers and become part of their community.\n" +
        "- **Learning styles**: some learners remember language best by moving and handling things (**kinaesthetic**), some by seeing, some by hearing.\n" +
        "- **Cognitive strategies** work directly on the material: linking new forms with what one already knows, practising, using reference materials. **Metacognitive strategies** are about one's own learning: planning, monitoring and checking it.",
      table: {
        columns: ["What the learner says or does", "Name"],
        rows: [
          {
            cells: ["'I am learning German to get a job in Germany.'", "Instrumental motivation"],
            pyqExampleId: "a0fb6420-3a96-4acd-9786-1175918f02d3",
            noteAmber: "Paper II, December 2024 (14 Dec): Indians who learn a language abroad for work show instrumental motivation.",
          },
          {
            cells: ["'I want to talk with my Tamil neighbours like one of them.'", "Integrative motivation"],
          },
          {
            cells: ["'I remember words best when I handle and describe objects.'", "Kinaesthetic learning style"],
            pyqExampleId: "6c900ae5-cd06-44b0-8930-5700d46943e8",
            noteAmber: "Paper II, August 2023: picking an object from a bag with eyes covered and describing it.",
          },
          {
            cells: ["'If I don't know a word, I look it up.'", "Consulting reference materials"],
            pyqExampleId: "0c1ab5a8-122b-46f3-b6b5-5dc02ccb648d",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["'I plan my week and check what I still find hard.'", "Metacognitive strategy"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Priya learns Japanese because she wants to make friends with Japanese students and share their way of life. Which motivation is this?",
        steps: [
          "She is not after a job or a mark.",
          "Wanting to come closer to the speakers and their community is integrative motivation.",
        ],
        answer: "Integrative motivation",
      },
      practiceSet: [
        { prompt: "Learning English to clear a job interview is which kind of motivation?", answer: "Instrumental motivation" },
        { prompt: "Is planning and monitoring one's own learning a cognitive or a metacognitive strategy?", answer: "A metacognitive strategy" },
        { prompt: "A learner checks a dictionary for an unknown word. Name the strategy.", answer: "Consulting reference materials" },
        { prompt: "Which motivation aims at becoming part of the community that speaks the language?", answer: "Integrative motivation" },
      ],
      pyqExampleId: "b002b4ea-71f6-458d-8975-d43cb6ce2044",
      traps: [
        {
          title: "Linking to old learning is cognitive",
          body: "Connecting a new form with what one already knows works on the material itself, so it is a cognitive strategy. Metacognitive means thinking about one's own learning.",
        },
        {
          title: "Living in a place does not make it integrative",
          body: "Learning the local language abroad mainly to work there is instrumental. Integrative means wanting to belong to the speakers' community.",
        },
      ],
    },
  ],
};
