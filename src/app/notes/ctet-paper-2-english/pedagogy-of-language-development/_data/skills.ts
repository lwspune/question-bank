import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_PL_SKILLS_NOTE: SubtopicNote = {
  subtopicName: "Language Skills",
  title: "Language Skills",
  oneLineDefinition:
    "The four skills of listening, speaking, reading and writing are learnt best together; reading means decoding print to reach meaning, writing grows through stages from brainstorming to publishing, and vocabulary grows from words we recognise to words we use.",
  whyItMatters:
    "49 questions, all from Paper II, across the eight sittings from August 2023 to 1 March 2026: six from 2023, twenty-four from the four 2024 papers and nineteen from the three 2026 papers. The papers ask you to name the kind of reading (skimming, scanning, extensive, critical), the pre-reading or while-reading activity, the stage of process writing or the type of writing, the signs of emergent literacy, receptive and productive skills and vocabulary, and the name of a dictation task.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2eplsk-reading",
      name: "Kinds of reading and the reading lesson",
      intuition:
        "How you read depends on why you read: a train timetable is scanned, a newspaper front page is skimmed, a novel is read extensively.",
      definition:
        "- **Reading** is **decoding written symbols to arrive at meaning**. Knowing letter-sound links and pronouncing words is not, by itself, reading.\n" +
        "- **Skimming**: reading quickly for the **general idea** or overview.\n" +
        "- **Scanning**: reading quickly to find **specific information** (a number in a contact list, a fact in a news item, the answer to a question on a passage).\n" +
        "- **Extensive reading**: reading **many books** beyond the textbook, such as novels, for **pleasure**, appreciation and overall understanding. Learning grammar is **not** its purpose.\n" +
        "- **Intensive reading**: close, detailed study of a short text.\n" +
        "- **Critical literacy**: reading to question how **power, identity and justice** are shown in a text.\n" +
        "- A reading lesson has stages. **Pre-reading** raises interest and activates prior knowledge: a **prediction task**, looking at the illustrations. **While-reading** happens with the text: reading to one another in pairs. **Post-reading** follows: summaries, word work, discussion.\n" +
        "- **Semantic cues** support **meaning-making** (context and sense). Decoding and pronunciation draw on letter-sound cues; grammatical form on syntactic cues.",
      table: {
        columns: ["Reading term", "What it means", "Example"],
        rows: [
          {
            cells: ["Skimming", "Quick reading for the overview", "Glancing through an article to know what it is about"],
            pyqExampleId: "26ff7533-ef5f-4627-8868-595842aeb961",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Extensive reading", "Reading widely for pleasure", "Reading a novel"],
            pyqExampleId: "c381ce03-a0ec-4cee-8122-47a959baac6b",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["Critical literacy", "Questioning power and identity in a text", "Asking whose voice a story leaves out"],
            pyqExampleId: "173ab8e1-0743-4bce-9d48-05c7557fc162",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Pre-reading", "Prepares learners before they read", "Predicting the story from its illustrations"],
            pyqExampleId: "6cef0ea0-48f4-49ce-93b2-fb46661051fc",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["While-reading", "Work done with the text itself", "Pairs reading the story to each other"],
            pyqExampleId: "f92fc64e-9421-4917-93a4-28ee70f9ee0b",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Before reading a lesson titled 'The Last Leaf', a teacher asks: 'What do you think this story will be about?' Which stage of the reading lesson is this, and what is the task called?",
        steps: [
          "The class has not read the text yet, so it is pre-reading.",
          "Guessing the content from the title is a prediction task.",
        ],
        answer: "Pre-reading: a prediction task",
      },
      practiceSet: [
        { prompt: "Reading a news article quickly to get its general idea is what kind of reading?", answer: "Skimming" },
        { prompt: "Is 'reading for learning grammar' a purpose of extensive reading?", answer: "No. Extensive reading is for pleasure, appreciation and overall understanding." },
        { prompt: "Is reading just knowing letter-sound relationships and pronouncing words?", answer: "No. Reading is decoding symbols to arrive at meaning." },
        { prompt: "What do semantic cues support in reading?", answer: "The meaning-making process" },
      ],
      pyqExampleId: "826ef32c-0f0b-4715-b47f-0e59f20e3678",
      traps: [
        {
          title: "Gist is skim, a fact is scan",
          body: "Reading for the overview is skimming. Reading to find one particular piece of information is scanning, even when the text is long.",
        },
        {
          title: "Summaries come after reading",
          body: "Summarising and paraphrasing need the text to be read first, so they are post-reading, never pre-reading activities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplsk-emergent",
      name: "Emergent literacy and early reading",
      intuition:
        "A child who 'reads' a favourite picture book from memory is already a reader in the making.",
      definition:
        "- **Emergent literacy** is what young children know about reading and writing **before formal reading**: that **print carries meaning**, early **phonological awareness**, and basic **alphabet knowledge**.\n" +
        "- **Print awareness** is part of it: how to **handle a book**, that print runs **left to right and top to bottom**, the difference between **letters and words**. Reading full sentences comes later.\n" +
        "- The **emergent reading stage**: a child retells a favourite story using the **pictures as cues**.\n" +
        "- **Phonemic awareness** is the oral ability to hear and work with the separate sounds in spoken words. Linking sounds to letters is **phonics**.\n" +
        "- Reading outcomes grow in steps: reading a few sentences of familiar words accurately, then short passages with intonation and pauses, then short passages fluently with voice modulation.\n" +
        "- Taking notes is a later **study skill**, not part of emergent literacy.",
      table: {
        columns: ["Sign", "Part of emergent literacy?"],
        rows: [
          {
            cells: ["Knowing that print carries meaning", "Yes"],
            pyqExampleId: "a1b70a05-218c-4cf7-ab18-1c24780a5675",
            noteAmber: "Paper II, 1 March 2026: taking notes is the one not related.",
          },
          {
            cells: ["Retelling a favourite story from its pictures", "Yes: the emergent reading stage"],
            pyqExampleId: "591200d3-40df-4b8e-aee8-4162f5f577fb",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          { cells: ["Basic alphabet knowledge", "Yes"] },
          { cells: ["Taking notes from a lecture", "No: a study skill"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arrange these reading outcomes in order of growth: (P) reads short passages fluently with voice modulation; (Q) reads a few sentences of familiar words accurately; (R) reads short passages accurately with pauses and intonation.",
        steps: [
          "The simplest is reading a few sentences of familiar words: Q.",
          "Next comes reading short passages accurately with pauses and intonation: R.",
          "Fluency with voice modulation comes last: P.",
        ],
        answer: "Q, R, P",
      },
      practiceSet: [
        { prompt: "Does print awareness include knowing that we read from left to right?", answer: "Yes" },
        { prompt: "What is the oral ability to hear and change the separate sounds in spoken words called?", answer: "Phonemic awareness" },
        { prompt: "Linking sounds to written letters is called what?", answer: "Phonics" },
        { prompt: "Is taking notes part of emergent literacy?", answer: "No. It is a later study skill." },
      ],
      pyqExampleId: "b2c3b976-f252-4aac-a6b4-4223cdc0b67f",
      traps: [
        {
          title: "Sound work is not letter work",
          body: "Phonemic awareness is about sounds in spoken words, with no letters needed. Relating phonemes to graphemes is phonics.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplsk-writing",
      name: "Process writing and types of writing",
      intuition:
        "Good writing is not born in one go. It is planned, drafted, mended and only then shown to the world.",
      definition:
        "- The **process approach** treats writing as stages. The order: **brainstorming, jotting down points, making an outline, drafting, editing, finalizing**. **Publishing**, the last stage, is when writers **formally share** their work with a wider audience. The **product approach** looks only at the final text.\n" +
        "- **Narrative** writing tells a story, often with the writer as a character. **Descriptive** paints a picture. **Expository** explains. **Persuasive** tries to convince. **Discursive** writing gives **arguments for and against** an issue.\n" +
        "- **Creative writing**: learners compose original texts, for example a story from five pictures.\n" +
        "- **Institutional writing** is formal writing in professional roles: curriculum vitae, business letters, reviews, reports. Notes of condolence, invitations and thanks are **social** writing.\n" +
        "- Business communication with customers is written as a **letter**. An email to a friend is **informal**.\n" +
        "- A **quotation** in an essay presents **another person's point of view**.\n" +
        "- Story elements: **setting** (time and place), **plot** (events), **theme** (central idea), **climax** (turning point).\n" +
        "- A text's **register** matches its field: a passage on the French Revolution and rights is in the **Social Science register**.",
      table: {
        columns: ["Writing type", "What it does", "Example task"],
        rows: [
          {
            cells: ["Discursive", "Gives arguments for and against", "Two points for and two against 'Printed books are no longer needed'"],
            pyqExampleId: "091fcd88-d8bc-4489-a698-9c25a6668746",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Narrative", "Tells a story, often as a character", "'The day I got lost at the fair'"],
            pyqExampleId: "ddddf632-9ef6-4058-8f81-5800735cc83a",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
          {
            cells: ["Institutional", "Formal, professional writing", "A curriculum vitae or a business letter"],
            pyqExampleId: "b3ecb425-9b9b-494e-abc0-cdb4557589c4",
            noteAmber: "Paper II, 8 February 2026: a note of condolence is NOT institutional.",
          },
          {
            cells: ["Letter to customers", "Business communication", "Replying to a customer's complaint"],
            pyqExampleId: "e674f435-5153-4e3a-ae8d-e0285dfd829e",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Creative", "An original, imaginative text", "A story built from five pictures"],
            pyqExampleId: "3391f3a9-3b91-4ac2-8a69-14b1463a39a8",
            noteAmber: "Paper II, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Put these stages of process writing in order: drafting, making an outline, brainstorming, editing, jotting down points, finalizing.",
        steps: [
          "First gather ideas (brainstorming) and record them (jotting down points).",
          "Then organise them (making an outline) before writing the draft (drafting).",
          "Mend the draft (editing) and complete it (finalizing).",
        ],
        answer: "Brainstorming, jotting down points, making an outline, drafting, editing, finalizing",
      },
      practiceSet: [
        { prompt: "Learning to write by going through stages of writing is called what?", answer: "The process approach to writing" },
        { prompt: "Which kind of writing explains information?", answer: "Expository writing" },
        { prompt: "What is the time and place of a story called?", answer: "The setting" },
        { prompt: "Is an email to a colleague who is also your friend formal or informal?", answer: "Informal" },
      ],
      pyqExampleId: "32643f72-5f45-4e38-92c5-08011e769944",
      traps: [
        {
          title: "Outline before draft",
          body: "An order that drafts first and outlines later, or edits before outlining, is wrong. Ideas are organised before the draft is written.",
        },
        {
          title: "Personal notes are social, not institutional",
          body: "Condolence notes, invitations and thank-you notes are social writing. Institutional writing is CVs, business letters, reports and reviews.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplsk-vocabulary",
      name: "Receptive and productive vocabulary",
      intuition:
        "You understand far more words than you use. The first set is your receptive vocabulary, the second your productive vocabulary.",
      definition:
        "- **Receptive (passive) vocabulary**: words we **recognise** when we hear or see them.\n" +
        "- **Productive (active) vocabulary**: words we **use** in speaking and writing. It is the smaller set.\n" +
        "- **Word web**: a word written in the centre and learners brainstorm connected words. Its main aim is **vocabulary**.\n" +
        "- **Thematic vocabulary**: collecting words and phrases around a theme (family, feelings, relationships).",
      table: {
        columns: ["Activity or term", "What it is"],
        rows: [
          {
            cells: ["Productive vocabulary", "Words used in speaking and writing"],
            pyqExampleId: "8631ca85-7fcd-41c8-b3bb-789ba9e112bd",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Word web", "Connected words around a central word"],
            pyqExampleId: "ec044bd2-f356-4a13-a8df-50f13b8bc43f",
            noteAmber: "Paper II, 7 February 2026: the major objective is improving vocabulary.",
          },
          {
            cells: ["Thematic vocabulary", "Words collected under given themes"],
            pyqExampleId: "2fb3ed11-b1bd-4e28-9fb9-1f085f5affd1",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Neha understands the word 'reluctant' whenever she reads it, but never uses it herself. In which part of her vocabulary is the word?",
        steps: [
          "She recognises and understands the word.",
          "She does not use it in speech or writing, so it is receptive, not productive.",
        ],
        answer: "Her receptive vocabulary",
      },
      practiceSet: [
        { prompt: "Which is larger for most learners: receptive or productive vocabulary?", answer: "Receptive vocabulary" },
        { prompt: "A teacher writes 'rain' in the centre of the board and learners add connected words. What is the activity?", answer: "A word web" },
        { prompt: "Learners collect words under the headings 'school', 'games' and 'food'. Name the activity.", answer: "Thematic vocabulary building" },
        { prompt: "Are the words a learner uses in her essays receptive or productive?", answer: "Productive" },
      ],
      pyqExampleId: "cedf075c-73de-439c-b25e-cafd446c7e1c",
      traps: [
        {
          title: "Recognise against use",
          body: "Words recognised on hearing or seeing are receptive. Words used in speaking and writing are productive. 'Lexis' just means the words of a language.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2eplsk-integrated",
      name: "Integrated skills and dictation tasks",
      intuition:
        "In real life we listen and then speak, read and then write. Skills taught together grow together.",
      definition:
        "- Language skills are best learnt in an **integrated** manner, not one at a time or by mechanical drills.\n" +
        "- **Receptive skills**: **listening and reading** (taking in language). **Productive skills**: **speaking and writing** (producing it).\n" +
        "- **Reading affects writing**: reading and writing are linked and develop together, not separately.\n" +
        "- Reading and writing help **critical thinking**, but critical thinking is a **higher-order skill**, not a sub-skill of reading and writing.\n" +
        "- **Project work** uses all four skills for one real purpose.\n" +
        "- **Mutual dictation**: a text is split between two partners, who take turns dictating their parts to each other and then put the whole text together. One paper (7 February 2026) called the half-and-half version **partial dictation**.\n" +
        "- **Running dictation**: the text is placed away from the desk; the runner reads a part, comes back and dictates it to the partner, who writes.\n" +
        "- **Note-taking** during a lecture is a **study skill**. **Prosody** is intonation, tone, stress and rhythm.",
      table: {
        columns: ["Task or term", "What happens", "Skills used"],
        rows: [
          {
            cells: ["Receptive skills", "Taking in language", "Listening and reading"],
            pyqExampleId: "fcb25226-c2d5-4c4d-8c70-3660a297a44c",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Project work", "Research, discussion, writing and presenting", "All four skills"],
            pyqExampleId: "504322d3-1f4e-4540-a936-edd126d26a84",
            noteAmber: "Paper II, December 2024 (14 Dec).",
          },
          {
            cells: ["Running dictation", "The runner reads the text far away and dictates it", "Reading, memory, speaking, listening, writing"],
            pyqExampleId: "b1836c93-cd73-4b38-b3c7-97d587f25356",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Mutual dictation", "Partners dictate their parts of a text to each other", "Speaking, listening, writing"],
            pyqExampleId: "c94f5d85-606a-410a-8a11-b2e8a059329f",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["Note-taking", "Capturing the main points of a lecture", "A study skill"],
            pyqExampleId: "57643a40-2481-48e0-a4b9-c338e3f92710",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Is this statement true: 'Speaking and writing are receptive skills'?",
        steps: [
          "In speaking and writing the learner produces language.",
          "Producing language makes them productive skills; the receptive skills are listening and reading.",
        ],
        answer: "False. Speaking and writing are productive skills.",
      },
      practiceSet: [
        { prompt: "Are language skills best learnt one at a time or in an integrated manner?", answer: "In an integrated manner" },
        { prompt: "Is critical thinking a sub-skill of reading and writing?", answer: "No. It is a higher-order thinking skill, though reading and writing help build it." },
        { prompt: "Intonation, tone, stress and rhythm are together called what?", answer: "Prosody" },
        { prompt: "In which dictation does one partner go to a text placed away from the desk and come back to dictate it?", answer: "Running dictation" },
      ],
      pyqExampleId: "118d4d81-99a4-480c-983c-0ad6dae61f5e",
      traps: [
        {
          title: "Count the skills in the option",
          body: "Every pair that mixes in speaking or writing is not 'receptive'. Only listening and reading are receptive.",
        },
        {
          title: "Reading and writing are not separate",
          body: "Options saying reading and writing develop independently are false. The ability to read feeds the ability to write.",
        },
      ],
    },
  ],
};
