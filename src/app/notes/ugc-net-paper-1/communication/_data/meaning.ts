import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_CO_MEANING_NOTE: SubtopicNote = {
  subtopicName: "Meaning, types and characteristics of communication",
  title: "Meaning, types and characteristics of communication",
  oneLineDefinition:
    "Communication is the sharing of meaning: a sender encodes a message, a channel carries it, a receiver decodes it and answers with feedback, always inside some context.",
  whyItMatters:
    "36 questions, from 15 of the 20 shifts. The papers ask the stages of the communication process and their order, what the standard definitions say, the context and situation of communication (Hymes's SPEAKING units, the etic and emic approaches), the levels from intrapersonal to mass communication, concrete and abstract symbols, and terms from semiotics, narrative and rhetoric (Saussure, Peirce, discourse, clusters, the closed text).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugncomn-process",
      name: "The communication process and its definitions",
      intuition:
        "A message that nobody receives has not been communicated. Communication is finished only when meaning reaches someone and comes back as a response.",
      definition:
        "- **Communication** is the sharing of **meaning**. A receiver decodes a message to get at its meaning, and communication succeeds when the meaning received matches the meaning intended.\n" +
        "- Two standard definitions: the process of **sending, receiving and interpreting** messages, and **social interaction through messages** (George Gerbner). Private acts such as thinking, ideating or writing alone leave out the receiver, so they do not define communication.\n" +
        "- The three basic actions are **sending**, **receiving** and **interpreting**.\n" +
        "- The process runs in this order: the **sender** has an idea, **encodes** it into a message, **transmits** it through a channel, the **receiver** decodes it, and the receiver's **feedback** closes the loop.\n" +
        "- The message goes from sender to receiver; **feedback** goes from receiver back to sender. The **channel** only carries the message.\n" +
        "- The **receiver** is the one element without which the process cannot be completed.\n" +
        "- Communication is a **process**, not a fixed event: it is dynamic and **continuously evolving**.\n" +
        "- A **text** (a speech, a letter, a programme, a post) is a **product of social interaction**.\n" +
        "- Positive aspects: communication helps **create knowledge**, helps people **define their goals** and supports efforts to **change social norms**.\n" +
        "- In the Indian tradition **Devarshi Narada** is called the first communicator: he reports from the spot, mediates among the parties and works for the good of society.\n" +
        "- The **5 Ws** a complete message answers: who, what, when, where and why.",
      table: {
        columns: ["What the paper asks", "What to remember"],
        rows: [
          {
            cells: ["The three basic actions", "Sending, receiving and interpreting; reviewing and analysing are not core steps"],
            pyqExampleId: "84a32880-cc78-492a-9324-7854b237822c",
            noteAmber: "23 August 2024, Shift 1.",
          },
          {
            cells: ["Who sends what to whom", "The sender sends the message to the receiver; feedback goes back from the receiver; the channel sends nothing"],
            pyqExampleId: "9f87a3c6-7c7b-492c-a0f0-a5931dddfa9f",
            noteAmber: "22 August 2024, Shift 1.",
          },
          {
            cells: ["Without whom the process is incomplete", "The receiver"],
            pyqExampleId: "ea352ac5-f165-4211-901c-62fe9bb6bcdd",
            noteAmber: "22 August 2024, Shift 2.",
          },
          {
            cells: ["Correct definitions", "Sending, receiving and interpreting messages; social interaction through messages"],
            pyqExampleId: "2d334ec7-5f53-4dcd-9d2a-3af3751b5c02",
            noteAmber: "22 August 2024, Shift 2.",
          },
          {
            cells: ["What people want from a message", "Its meaning"],
            pyqExampleId: "1215f9ca-ecca-4f75-8fb2-9d0ff281afb3",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Communication is continuously", "Evolving, since it is a dynamic process"],
            pyqExampleId: "3c88bfe3-3986-4cac-bc86-cf5d0eeb034f",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["A text is a product of", "Social interaction"],
            pyqExampleId: "adcc72be-9558-401c-bf03-5b517cb8679b",
            noteAmber: "21 August 2024, Shift 2.",
          },
          {
            cells: ["Positive aspects", "Creates knowledge, defines human goals, supports changing social norms"],
            pyqExampleId: "c6ab0107-c73d-4856-bd6a-8a6d86d173fa",
            noteAmber: "3 September 2024, Shift 2.",
          },
          {
            cells: ["Why Narada is the first communicator", "He reports from the spot, mediates among the parties and thinks of society's good"],
            pyqExampleId: "61ad3a5e-f2af-4dc6-8bb5-9778ac10072b",
            noteAmber: "22 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher explains a new idea to her class. A student frowns and asks her to repeat the last point. In this exchange, who is the sender, who is the receiver, and what is the student's question?",
        steps: [
          "The teacher starts with the idea and puts it into words, so she is the sender.",
          "The student takes in and decodes the words, so he is the receiver.",
          "His frown and his question travel back from receiver to sender, so they are feedback.",
        ],
        answer: "The teacher is the sender, the student the receiver, and the question is feedback",
      },
      practiceSet: [
        { prompt: "Name the three basic actions of communication.", answer: "Sending, receiving and interpreting." },
        { prompt: "Whose definition calls communication social interaction through messages?", answer: "George Gerbner's." },
        { prompt: "Does the channel send anything back to the sender?", answer: "No. The channel only carries the message; feedback comes from the receiver." },
        { prompt: "Is communication a fixed event or a continuously evolving process?", answer: "A continuously evolving process." },
      ],
      pyqExampleId: "be69e9c8-3aa4-4725-af27-94fdc537d47a",
      traps: [
        {
          title: "Feedback runs from receiver to sender",
          body: "An option where the sender sends feedback to the receiver, or the channel sends the message to the sender, is false. The sender sends the message; the receiver answers with feedback.",
        },
        {
          title: "Private thinking is not a definition",
          body: "Lists such as 'ideating, searching and telling' or 'thinking, writing and channelising' leave out the receiver and shared meaning. Pick the definitions built on sending, receiving and interpreting, or on social interaction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomn-context",
      name: "Context, situation and the modes of communication",
      intuition:
        "The same words mean one thing at a wedding and another at a funeral. Where, when, with whom and in what tone you speak are part of the message.",
      definition:
        "- The setting in which communication takes place is its **environment**, or context. The general context (setting, occasion, participants and purpose) is the **communication situation**.\n" +
        "- Dell Hymes's **SPEAKING** model names the units of a communication event: **S**etting and scene, **P**articipants, **E**nds, **A**ct sequence, **K**ey, **I**nstrumentalities, **N**orms and **G**enre.\n" +
        "- In that model the physical situation is the **scene or setting**, the persons involved are the **participants**, the manner or tone is the **key** and the channels are the **instrumentalities**.\n" +
        "- The **etic** approach studies communication from outside a culture, with categories meant for all cultures, so it is **universal**. The **emic** approach studies a culture from inside, in its own terms, so it is culture-specific.\n" +
        "- Modes in the order they arose: **face-to-face**, **written**, **print**, **broadcasting**, **datacasting**.\n" +
        "- In ancient times communication was oral and face to face, in a society that was largely non-literate, rural and not mediated by print or broadcasting. The paper calls that environment **non-representative**.\n" +
        "- The rock paintings of **Bhimbetka** (Madhya Pradesh) are among the oldest records of human communication in India.\n" +
        "- Internet communication combines many sub-media and is marked by **multi-data networking**, **high fidelity realism** and **sophisticated reciprocity** (it is strongly interactive).\n" +
        "- Communication as a discipline draws on the social sciences and the humanities, **philosophy** among them.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          {
            cells: ["Environment", "The context in which communication takes place"],
            pyqExampleId: "09b12f87-9a45-49b4-9d8c-2e31bcc0d0c7",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["Communication situation", "The general context: setting, occasion, participants and purpose"],
            pyqExampleId: "e51a1806-4deb-4816-90be-eab12efe39f2",
            noteAmber: "21 August 2024, Shift 1.",
          },
          { cells: ["Scene or setting (Hymes)", "The physical situation"] },
          { cells: ["Participants (Hymes)", "The persons involved in the interaction"] },
          { cells: ["Key (Hymes)", "The manner or tone in which it is done"] },
          { cells: ["Instrumentalities (Hymes)", "The channels of communication"] },
          {
            cells: ["Etic approach", "Universal: studies a culture from outside"],
            pyqExampleId: "9d482e21-0e32-46d6-9b77-33dc36f8032d",
            noteAmber: "4 September 2024, Shift 1.",
          },
          { cells: ["Emic approach", "Culture-specific: studies a culture from inside"] },
          {
            cells: ["Modes in order", "Face-to-face, written, print, broadcasting, datacasting"],
            pyqExampleId: "f2a4db52-eb7a-494b-830a-aaf88c3c6644",
            noteAmber: "29 August 2024, Shift 1.",
          },
          {
            cells: ["Oldest record of communication in India", "The Bhimbetka rock paintings"],
            pyqExampleId: "133750ca-2378-4505-b262-fc2c67bf22b5",
            noteAmber: "22 August 2024, Shift 2.",
          },
          {
            cells: ["Features of Internet communication", "Multi-data networking, high fidelity realism, sophisticated reciprocity"],
            pyqExampleId: "1add96c1-e04f-4c5c-881e-feb6d5653df7",
            noteAmber: "28 August 2024, Shift 1: it is interactive and holds many sub-media.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A researcher compares how people greet each other in five countries, using one fixed list of categories (handshake, bow, embrace, spoken greeting) in every country. Is her approach etic or emic, and what is its character?",
        steps: [
          "She stands outside each culture and applies the same categories everywhere.",
          "Studying from outside with culture-general categories is the etic approach.",
          "Categories meant for all cultures make it universal in character.",
        ],
        answer: "Etic, and universal in character",
      },
      practiceSet: [
        { prompt: "In Hymes's SPEAKING model, what does the key stand for?", answer: "The manner or tone of the communication." },
        { prompt: "Which SPEAKING unit covers the channels used?", answer: "The instrumentalities." },
        { prompt: "Put in order: print, face-to-face, datacasting, written, broadcasting.", answer: "Face-to-face, written, print, broadcasting, datacasting." },
        { prompt: "Which approach studies a culture from inside, in its own terms?", answer: "The emic approach." },
      ],
      pyqExampleId: "c6fdc42a-607e-41f4-93d8-da8932bf1b3d",
      traps: [
        {
          title: "Etic is universal, not non-cultural",
          body: "The etic approach still studies culture; it uses categories meant for every culture. Options such as 'restrictive', 'mechanical' or 'non-cultural' are wrong.",
        },
        {
          title: "Context is the whole setting",
          body: "Historical background is only one part of a context. The name for the whole setting is the environment, and the general context is the communication situation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomn-types",
      name: "Levels, forms and symbols of communication",
      intuition:
        "Count the people. Talking to yourself, to one friend, to a team, to a hall and to a nation are five different levels.",
      definition:
        "- Levels by the number of people involved: **intrapersonal** (within oneself), **interpersonal** (between two people), **group**, **public** (one speaker before an audience), **mass** (through mass media to a vast, scattered audience).\n" +
        "- **Formal** communication follows official channels, such as taking part in a meeting. **Informal** communication is casual, such as a chat in the canteen.\n" +
        "- Examples the papers use: meditation or questioning oneself after a mistake is intrapersonal; an interview is interpersonal; a classroom is group communication; a newspaper is mass communication.\n" +
        "- **Verbal** communication uses words, spoken or written. **Non-verbal** communication uses gestures, facial expression, body language, paralanguage (pitch, tone, pace and volume) and symbols.\n" +
        "- A **concrete symbol** represents an object. An **abstract symbol** represents an idea or thought.\n" +
        "- On the Internet, **emoticons** (and emojis) stand in for gestures and facial expressions.",
      table: {
        columns: ["Level, form or symbol", "Example from the papers"],
        rows: [
          {
            cells: ["Intrapersonal", "Meditation; questioning oneself after a mistake"],
            pyqExampleId: "7e7c0de6-13e6-4bfa-b0b2-08003b91f468",
            noteAmber: "23 August 2024, Shift 1: interview, newspaper, classroom and meditation.",
          },
          { cells: ["Interpersonal", "An interview"] },
          { cells: ["Group", "A classroom"] },
          { cells: ["Public", "One speaker addressing a gathered audience"] },
          { cells: ["Mass", "A newspaper"] },
          {
            cells: ["Formal", "Taking part in a meeting"],
            pyqExampleId: "39399378-8aa1-4dd3-9d78-45206ab961f0",
            noteAmber: "22 August 2024, Shift 2: this paper pairs religious discourses with group communication.",
          },
          { cells: ["Informal", "A conversation in the canteen"] },
          {
            cells: ["Concrete symbol", "Represents an object"],
            pyqExampleId: "cd83f60c-a5b6-4207-8684-355874b045a2",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["Abstract symbol", "Represents an idea or thought"],
            pyqExampleId: "824ceb3b-1817-4347-9140-e990b3fc2301",
            noteAmber: "3 September 2024, Shift 1.",
          },
          {
            cells: ["Emoticon", "Substitutes for gestures in online text"],
            pyqExampleId: "35b10913-2c12-47a5-8360-bd1ddcf1549e",
            noteAmber: "28 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A manager sends a notice to all staff through the office's official channel. Later two clerks talk it over during their tea break. Name the form of each.",
        steps: [
          "A notice sent through the official channel follows the organisation's rules: formal.",
          "A casual talk over tea follows no official route: informal.",
        ],
        answer: "The notice is formal communication; the tea-break talk is informal",
      },
      practiceSet: [
        { prompt: "Which level of communication happens within one person?", answer: "Intrapersonal." },
        { prompt: "A dove that stands for peace: concrete or abstract symbol?", answer: "Abstract, since it stands for an idea." },
        { prompt: "A small picture of a bus on a road sign: concrete or abstract symbol?", answer: "Concrete, since it stands for an object." },
        { prompt: "Is a television news broadcast to the whole country group or mass communication?", answer: "Mass communication." },
      ],
      pyqExampleId: "e6e9b588-8a9d-43df-8ef7-916bf7ac97d3",
      traps: [
        {
          title: "Public comes between group and mass",
          body: "In an ordering question the levels grow with the number of people: intrapersonal, interpersonal, group, public, mass. Do not jump from group straight to mass.",
        },
        {
          title: "Concrete for things, abstract for ideas",
          body: "A symbol that stands for an object is concrete; one that stands for an idea or thought is abstract. Made-up names such as 'ideational' or 'explanatory' symbol are distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomn-signs",
      name: "Signs, narrative and rhetoric",
      intuition:
        "Every message is built from signs and arranged in a shape: a story, a pattern of key words, a type of text. The papers ask the names of these shapes.",
      definition:
        "- **Semiology** is Ferdinand de Saussure's science of signs in social life, built on the **signifier** (the form) and the **signified** (the concept). **Semantics** is the study of meaning in language generally.\n" +
        "- **Semiotics** in the tradition of Charles Sanders Peirce is a logical theory of signs (sign, object and interpretant; icon, index and symbol). Peirce called it the quasi-necessary, or formal, doctrine of signs, so his approach is **quasi-scientific**.\n" +
        "- A **narrative** is a sequential account told from a particular viewpoint. It has a **beginning, middle and end**, a **causal development** to the conclusion and **memorable phrases** that tell what happened, and it is set in space and time.\n" +
        "- Narrative theory separates the **story** (what happens) from the **discourse** (the actual words, written or spoken, and the images used to tell it).\n" +
        "- **Rhetorical structures** are **clusters** (key terms that recur together), **form**, **genre** and **narrative**. **Paralanguage** is a nonverbal cue, not a rhetorical structure.\n" +
        "- A **closed text** (Umberto Eco) is built to draw a single response; **orality** is communication through spoken, verbal expression.\n" +
        "- David Holmes, following medium theory, says the textual or behavioural qualities of communication are set by the architecture of the **medium**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Semiology (Saussure)", "The science of signs: signifier and signified"] },
          {
            cells: ["Semiotics (Peirce)", "A quasi-scientific, logical theory of signs"],
            pyqExampleId: "43234ffe-3b5a-4cb7-b27a-79122b8f8a51",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Narrative", "A sequential account told from a particular viewpoint"],
            pyqExampleId: "8b744b52-5cbf-4f30-8169-cc266299ef3f",
            noteAmber: "3 September 2024, Shift 2.",
          },
          {
            cells: ["Parts of a narration", "Beginning, middle and end; causal development; memorable phrases"],
            pyqExampleId: "07e6b544-204a-4c05-8a69-08945dbc4244",
            noteAmber: "3 September 2024, Shift 2: absence of space or time is not a feature.",
          },
          {
            cells: ["Discourse", "The actual words and images used to tell a story"],
            pyqExampleId: "28d8d498-1bce-4139-9081-e29f18017aa3",
            noteAmber: "21 August 2024, Shift 1.",
          },
          {
            cells: ["Rhetorical structures", "Clusters, form, genre and narrative"],
            pyqExampleId: "18e5be7e-3371-4ef0-9c2a-268053d11068",
            noteAmber: "21 August 2024, Shift 1: paralanguage is not one.",
          },
          {
            cells: ["Closed text (Eco)", "A text built to draw a single response"],
            pyqExampleId: "c872055f-2cd3-43c1-8a6e-030d0d158372",
            noteAmber: "29 August 2024, Shift 1: with orality as verbal expression and the cluster as a basic rhetorical structure.",
          },
          {
            cells: ["Drama, the western forms", "Tragedy, comedy, serious drama and melodrama"],
            pyqExampleId: "4a346f22-927b-4235-8c2c-d64a6daa15a0",
            noteAmber: "4 September 2024, Shift 2: character drama is not one of the four.",
          },
          {
            cells: ["Medium theory (David Holmes)", "The medium's architecture shapes the qualities of communication"],
            pyqExampleId: "707f8c90-e8c7-40e9-b2ae-532cb9b6c562",
            noteAmber: "29 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A critic writes two columns about a novel: one lists what happens to the characters, the other the words and images the novelist chose to tell it. What does narrative theory call each column?",
        steps: [
          "What happens, the events and the characters, is the story.",
          "How it is told, the actual words and images, is the discourse.",
        ],
        answer: "The first column is the story; the second is the discourse",
      },
      practiceSet: [
        { prompt: "Name Peirce's three classes of sign.", answer: "Icon, index and symbol." },
        { prompt: "In Umberto Eco's terms, what is a text built to draw only one reading called?", answer: "A closed text." },
        { prompt: "Is paralanguage a rhetorical structure?", answer: "No. It is the vocal, nonverbal side of speech." },
        { prompt: "Which two terms make up a sign in Saussure's semiology?", answer: "The signifier and the signified." },
      ],
      pyqExampleId: "ac8deec7-063a-4501-968a-f1186a336063",
      traps: [
        {
          title: "Semiology, semiotics, semantics",
          body: "Saussure's word is semiology; Peirce's tradition is semiotics; semantics is the study of meaning in language. Match the thinker to the word.",
        },
        {
          title: "A narrative is set in space and time",
          body: "Statements such as 'absence of spatial context' or 'exclusion of the time factor' are never features of narration.",
        },
      ],
    },
  ],
};
