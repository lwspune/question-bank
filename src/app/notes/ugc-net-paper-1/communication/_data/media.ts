import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_CO_MEDIA_NOTE: SubtopicNote = {
  subtopicName: "Mass media and society",
  title: "Mass media and society",
  oneLineDefinition:
    "How mass media work and what they do to society: McLuhan's hot and cool media, the milestones of media history, the move from broadcast to interactive media, the functions and effects of mass communication, and media power.",
  whyItMatters:
    "59 questions, from 18 of the 20 shifts, the biggest page of the chapter. The papers ask McLuhan's hot and cool media (five items on that alone), arrange-in-order timelines of media inventions (eight of them), the first and second media ages and new-media thinkers, Lasswell's functions and the theories of media effects and audiences, and media power, propaganda and journalism. Most are match-the-list, choose-the-statements or arrange-in-order items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugncomd-mcluhan",
      name: "McLuhan's hot and cool media, and the mark of each medium",
      intuition:
        "A hot medium pours in detail and the audience sits back; a cool medium gives a sketch and the audience must fill it in.",
      definition:
        "- **Marshall McLuhan** (Understanding Media: The Extensions of Man, 1964): **the medium is the message** (a medium's form shapes society more than its content); media are **extensions of man**; electronic media turn the world into a **global village**. 'Pop culture prophet' was a press nickname for McLuhan, not a concept.\n" +
        "- A **hot medium** is **high definition**: it fills one sense with a lot of information, needs **little participation** and little effort to interpret. McLuhan's examples: the **photograph**, **radio**, **cinema** (film), print and the lecture.\n" +
        "- A **cool medium** is **low definition**: it gives a small amount of information, so the audience fills in the gaps with **high participation**. His examples: **speech**, the **telephone**, the **cartoon**, **television** and the seminar.\n" +
        "- Interaction and immediate feedback are features of cool, participatory media, not of hot ones.\n" +
        "- Other marks the papers ask: **radio** is the only purely acoustic mass medium; **print** is **asynchronous** (read at a time the reader chooses); the **Internet**'s mark is **interactivity** and it runs an **attention economy**; **FM radio** does **narrowcasting** to a local or niche audience; a **public speech** has a **synchronous audience**.\n" +
        "- **Television** differs from cinema by **liveness**, a peculiar presentness or 'nowness'. **Cinema** is a 'there and then' production. **Video-on-demand** is **invocational** (called up at will), and **datacasting** lacks liveness.\n" +
        "- In conventional media the point of production and the point of consumption are separated in time: **temporal separation**.",
      table: {
        columns: ["Medium", "Hot or cool", "Other mark the papers ask"],
        rows: [
          {
            cells: ["Photograph", "Hot", "High definition"],
            pyqExampleId: "4fbb7028-a6d9-4d49-bde6-f2c09168cfdc",
            noteAmber: "4 September 2024, Shift 1: photograph, radio and cinema are high definition.",
          },
          {
            cells: ["Radio", "Hot", "The only acoustic medium; FM radio narrowcasts"],
            pyqExampleId: "f8fb2ee2-f241-427b-862a-aac71aefc0f6",
            noteAmber: "30 August 2024, Shift 1: radio acoustic, print asynchronous, hot medium high intensity, Internet interactive.",
          },
          {
            cells: ["Cinema", "Hot", "A 'there and then' production"],
            pyqExampleId: "493c5408-ddb6-430a-872a-fe021f599e1c",
            noteAmber: "28 August 2024, Shift 1: with video-on-demand invocational and television 'nowness'.",
          },
          { cells: ["Print", "Hot", "Asynchronous"] },
          {
            cells: ["Television", "Cool", "Liveness, a peculiar presentness"],
            pyqExampleId: "ff8a6007-8122-4df1-aef1-bceeab3f47f3",
            noteAmber: "29 August 2024, Shift 1: the liveness differential sets it apart from cinema.",
          },
          { cells: ["Telephone", "Cool", "Low definition, high participation"] },
          {
            cells: ["Cartoon", "Cool", "Low definition: a few lines, the viewer completes the picture"],
            pyqExampleId: "c0d25758-b75c-461b-afd5-0c15d827fb45",
            noteAmber: "4 September 2024, Shift 2.",
          },
          {
            cells: ["Speech", "Cool", "A public speech has a synchronous audience"],
            pyqExampleId: "c6146d29-99c8-46f8-a3cf-44a7927cf6d9",
            noteAmber: "21 August 2024, Shift 2: with the attention economy (Internet) and narrowcasting (FM radio).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A professor gives a lecture that lays out every detail while the audience only listens. The next day she runs a seminar where the group must build the ideas themselves. In McLuhan's terms, which is hot and which is cool?",
        steps: [
          "The lecture fills the audience with complete detail and asks little of them: high definition, low participation, so hot.",
          "The seminar gives only a starting point and the group fills in the rest: low definition, high participation, so cool.",
        ],
        answer: "The lecture is hot; the seminar is cool",
      },
      practiceSet: [
        { prompt: "Which McLuhan phrase says that a medium's form shapes society more than its content?", answer: "The medium is the message." },
        { prompt: "Does a cool medium need high or low audience participation?", answer: "High participation." },
        { prompt: "Did McLuhan call radio or television the cool medium?", answer: "Television. Radio is hot." },
        { prompt: "In conventional media, what separates the point of production from the point of consumption?", answer: "Time: temporal separation." },
      ],
      pyqExampleId: "f11a530d-6913-4e4e-946a-c434fb2f5f48",
      traps: [
        {
          title: "Hot means much information, little participation",
          body: "In a list of features, high participation, low definition, interaction and immediate feedback belong to cool media. A hot medium gives a lot of information and asks little of the audience.",
        },
        {
          title: "Radio is hot, television is cool",
          body: "Both are broadcast media, so it is tempting to class them together. McLuhan put radio, photograph and cinema among hot media and television, telephone and cartoon among cool ones.",
        },
        {
          title: "A nickname is not a concept",
          body: "Global village, the medium is the message and the extensions of man are McLuhan's concepts. 'Pop culture prophet' is what the press called him.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomd-history",
      name: "Milestones of media history and mass media in India",
      intuition:
        "Timeline questions are won by dates, not by feel. Pin a rough date to each item, then read off the order.",
      definition:
        "- **Method for an arrange-in-order item:** put a rough date beside each item, order them, then check that the option you pick has the right first and last items.\n" +
        "- The invention of **print** made it possible to reach large, scattered audiences, which gave rise to **mass media**.\n" +
        "- **India:** the first printing press was set up by Portuguese Jesuits in **Goa** in 1556. **Hicky's Bengal Gazette** (Calcutta, 1780) was the first newspaper printed in India; the India Gazette followed later that year, Raja Ram Mohan Roy's Samvad Kaumudi came in 1821 and **Udant Martand** (1826) was the first Hindi newspaper.\n" +
        "- **Television in India** began on 15 September 1959 in Delhi as an experimental service for **education and awareness**, especially of rural people; the SITE experiment of 1975 to 1976 took educational television to villages.\n" +
        "- **Folk media** grow out of community life: Jatra, Ramleela and gatherings such as the Kumbh Mela. **Cinema** is a modern mass medium, not a folk tradition.\n" +
        "- Examples of Indian mass media: Radio Mirchi (FM), The Tribune (newspaper), CNBC (TV channel), Rediff.com (Internet).\n" +
        "- **Harold Innis** (The Bias of Communication, 1951): **time-biased** media are heavy and durable (stone, clay); **space-biased** media are light and portable and carry control across distance (papyrus, paper).",
      table: {
        columns: ["Development", "Date", "Remember"],
        rows: [
          { cells: ["Egyptian hieroglyphic writing", "About 3200 BCE", "Among the oldest writing systems"] },
          { cells: ["Acta Diurna, Rome's daily bulletins", "59 BCE", "The 'diurnals' of the papers"] },
          {
            cells: ["Gutenberg's movable-type printing press", "About 1440", "Mainz; credited with the printing revolution"],
            pyqExampleId: "6aad41cb-d1b8-4b32-9d1d-aa85d55ac897",
            noteAmber: "22 August 2024, Shift 1.",
          },
          {
            cells: ["First printing press in India", "1556", "Goa"],
            pyqExampleId: "4ca3bb88-e944-4dba-bed6-10b4209295e9",
            noteAmber: "23 August 2024, Shift 2.",
          },
          {
            cells: ["Hicky's Bengal Gazette", "1780", "First newspaper in India"],
            pyqExampleId: "f7a83ff9-96c7-4e6d-8ac9-4865bd2f82b3",
            noteAmber: "23 August 2024, Shift 1.",
          },
          {
            cells: ["Babbage's plan for a mechanical computer", "1820s to 1830s", "Before any electronic computer"],
            pyqExampleId: "9a06b3d6-c6a2-4ca1-b751-22d2c4b2eb7f",
            noteAmber: "4 September 2024, Shift 1: printing press, Babbage, film screening, television broadcast, then the British electronic computer.",
          },
          { cells: ["First photographs (Niépce, Daguerre)", "1820s to 1830s", "The camera"] },
          { cells: ["Morse's telegraph", "1844", "Before the telephone"] },
          { cells: ["Telephone (Bell), phonograph (Edison)", "1876, 1877", "Telephone first"] },
          { cells: ["Lumière brothers' public film screening", "1895", "Single-screen exhibition"] },
          {
            cells: ["Vitascope projector", "1896", "Led to the silent film era"],
            pyqExampleId: "204cbd9c-1435-4f65-b996-5e2933a47a33",
            noteAmber: "30 August 2024, Shift 2.",
          },
          { cells: ["Baird's television", "1920s", "Public television broadcasts followed"] },
          { cells: ["Penguin's mass-market paperbacks", "1935", "Before the TV remote of the 1950s"] },
          {
            cells: ["'War of the Worlds' radio broadcast", "1938", "Then Sputnik (1957), SixDegrees (1997), Facebook (2004), Twitter (2006)"],
            pyqExampleId: "a44f278f-e889-491b-b86f-b8d6129e35bc",
            noteAmber: "4 September 2024, Shift 2.",
          },
          {
            cells: ["Long playing (LP) record", "1948", "After magnetic tape, before the audio cassette (1963)"],
            pyqExampleId: "3178012e-b750-4395-8310-1cb8d62eb3b7",
            noteAmber: "29 August 2024, Shift 2: magnetic tape, LP, cassette, CD, MP3.",
          },
          {
            cells: ["Television in India", "1959", "Delhi; education and awareness"],
            pyqExampleId: "5b66a227-0093-4afc-9dd1-ff831e172114",
            noteAmber: "23 August 2024, Shift 2.",
          },
          { cells: ["Compact disc", "1982", "Then MP3 in the 1990s"] },
          {
            cells: ["Digital Audio Tape, then Hi8", "1987, 1989", "Then Digital Compact Cassette (1992), UMD (2004), Blu-ray (2006)"],
            pyqExampleId: "09905da1-724e-420e-a46b-cd4b495978dc",
            noteAmber: "30 August 2024, Shift 1: the paper prints the Digital Compact Cassette as 'Digital Compact Disc'.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Arrange in chronological order: (P) launch of Sputnik, (Q) the Acta Diurna, (R) Hicky's Bengal Gazette, (S) the compact disc, (T) Gutenberg's printing press.",
        steps: [
          "Date each item: Acta Diurna 59 BCE, Gutenberg about 1440, Hicky's Bengal Gazette 1780, Sputnik 1957, compact disc 1982.",
          "Order the dates from earliest to latest.",
        ],
        answer: "Q, T, R, P, S",
      },
      practiceSet: [
        { prompt: "Where and when was India's first printing press set up?", answer: "In Goa, in 1556." },
        { prompt: "Which was the first Hindi newspaper?", answer: "Udant Martand (1826)." },
        { prompt: "Is the Kumbh Mela a folk or a modern mass medium of communication?", answer: "A folk tradition of communication." },
        { prompt: "In Innis's terms, is papyrus a time-biased or a space-biased medium?", answer: "Space-biased: it is light and portable." },
      ],
      pyqExampleId: "77e65f5c-bb31-4a8a-bd01-d7d50e453955",
      traps: [
        {
          title: "Date every item before you order",
          body: "One item placed by guesswork makes several options look right. Write a rough date beside each item first; the first and last items usually settle the option.",
        },
        {
          title: "Telegraph, telephone, phonograph",
          body: "The telegraph (1840s) came first, the telephone (1876) a year before the phonograph (1877). Cable TV is late 1940s and MP3 the 1990s.",
        },
        {
          title: "Cinema is not folk media",
          body: "Jatra, Ramleela and community fairs are folk traditions; cinema is a technology-based mass medium.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomd-ages",
      name: "The first and second media ages, and new media",
      intuition:
        "The first media age is a tower that broadcasts to millions; the second is a net in which everyone both sends and receives.",
      definition:
        "- Mark Poster's **first media age** is the age of **broadcast**: one-way, **centred** (a few senders, many receivers), predisposed to **state control**, and an instrument of **stratification and inequality**. Early broadcast media were marked by **one-way communication**.\n" +
        "- The **second media age** was brought about by **interactive technologies**: it is **decentred**, two-way and many-way.\n" +
        "- The Internet is described in hopeful terms as **universalist**, **redemptive** and an **electronic assembly**.\n" +
        "- **Post-modern media** are **mobile**, **global** and marked by **simulation** (Jean Baudrillard); immobility and linearity describe older media.\n" +
        "- An **interactive society** rests on the integration of **multiple communication modes**. In an **information society** even relations inside a nuclear family are technologically **mediated**.\n" +
        "- **Cybernation** is the control of machines and processes by computers: the move towards automation.\n" +
        "- **Nicholas Negroponte** (Being Digital, 1995) describes the **post-information age**, in which information is highly **personalised**.\n" +
        "- Internet **portals** work like mass-circulation magazines, TV networks, sites of meta-aggregate content and users' home pages.\n" +
        "- Heavy Internet use is linked with **Internet addiction**, **depression**, **distraction** and **atomization** (isolation from community). **Media literacy** is a skill, not an effect of heavy use.\n" +
        "- The **media equation** (Byron Reeves and Clifford Nass): people treat computers and media as if they were real people and places; interactions with new media are natural and social, and people are polite to well-designed computers.\n" +
        "- Other new-media names: **Howard Rheingold** (The Virtual Community, 1993), **Manuel Castells** (the network society), **George Gilder** (Life After Television, 1990, on the telecomputer).",
      table: {
        columns: ["Feature", "First (broadcast) media age", "Second (interactive) media age"],
        rows: [
          {
            cells: ["Brought about by", "Radio and television broadcasting", "Interactive technologies such as the Internet"],
            pyqExampleId: "1056b23f-3e7f-4563-82ff-8f59a03d2add",
            noteAmber: "29 August 2024, Shift 2.",
          },
          {
            cells: ["Direction of flow", "One-way", "Two-way and many-way"],
            pyqExampleId: "b90a4420-5fce-4638-b002-daf10e13812e",
            noteAmber: "3 September 2024, Shift 1.",
          },
          { cells: ["Senders", "Centred: a few senders, many receivers", "Decentred: every user can send"] },
          { cells: ["Control", "Predisposed to state control", "Hard for a state to control"] },
          { cells: ["Effect on society", "An instrument of stratification and inequality", "Seen as democratising"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "On an online forum every member can post, reply and start a thread, and no single station decides what is carried. Which media age does it belong to? Give two of that age's features.",
        steps: [
          "Members both send and receive, so the flow is two-way and many-way.",
          "No single centre decides what is carried, so it is decentred.",
          "Two-way, decentred, interactive communication marks the second media age.",
        ],
        answer: "The second media age: decentred and two-way (many-way)",
      },
      practiceSet: [
        { prompt: "Who described the post-information age, in which information is highly personalised?", answer: "Nicholas Negroponte, in Being Digital." },
        { prompt: "What is cybernation?", answer: "The control of machines and processes by computers: automation." },
        { prompt: "Which two scholars proposed the media equation?", answer: "Byron Reeves and Clifford Nass." },
        { prompt: "Is media literacy an effect of heavy Internet use?", answer: "No. It is a skill of judging media critically." },
      ],
      pyqExampleId: "c3af3338-5f60-49d1-9545-42ce3bf91e2a",
      traps: [
        {
          title: "Decentred belongs to the second age",
          body: "In a list of broadcast-age features, 'decentred' and 'many-way communication' are the distractors. The broadcast age is centred, one-way, open to state control and a tool of inequality.",
        },
        {
          title: "Post-modern media are mobile and non-linear",
          body: "Immobility and linearity describe older, fixed, sequential media. Post-modern media are mobile, global and marked by simulation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomd-effects",
      name: "Functions, theories and audiences of mass communication",
      intuition:
        "Lasswell's question, who says what in which channel to whom with what effect, is the map of the whole field: each part has its own kind of study.",
      definition:
        "- The essential elements of **mass communication**: a **technological medium**, a **large**, scattered and anonymous **audience**, **professional communicators** and a formal **organisational structure**.\n" +
        "- **Harold Lasswell** (1948): who says what, in which channel, to whom, with what effect. Its parts are studied by control analysis (who), content analysis (what), media analysis (channel), **audience analysis** (to whom, the receivers' stage) and effect analysis.\n" +
        "- Lasswell's three **functions**: **surveillance** of the environment, **correlation** of the parts of society in responding to it, and **transmission of the social heritage**. Charles Wright added **entertainment**.\n" +
        "- **Normative theories** describe how a media system ought to work if it follows ideal values (authoritarian, libertarian, social responsibility, Soviet communist; later development and democratic-participant).\n" +
        "- Effects: the early **hypodermic needle** (magic bullet) idea of strong, direct effects gave way to **limited effects** (Paul Lazarsfeld, Joseph Klapper): personal influence and selective exposure filter the message, so the media mostly reinforce existing views.\n" +
        "- **Uses and gratifications**: audiences choose media expecting a reward. Audiences differ from one medium to another; inaccurate coverage can mislead even active audiences; **infotainment** can be a dysfunction.\n" +
        "- **Aberrant decoding** (Umberto Eco): a reading at variance with what the creator intended.\n" +
        "- People in a community develop patterned systems of **information distribution**: who tells whom, through which channels.\n" +
        "- The social sciences that built the field: **sociology**, **psychology** and **anthropology** (with political science).",
      table: {
        columns: ["Concept", "Meaning"],
        rows: [
          { cells: ["Lasswell's functions", "Surveillance, correlation, transmission of the social heritage"] },
          {
            cells: ["Essential elements", "Technological medium, large audience, professional communicators, organisational structure"],
            pyqExampleId: "b7304557-4f7c-4800-9307-73a3dc8ad5b1",
            noteAmber: "21 August 2024, Shift 1: 'electronic observation' is not one.",
          },
          {
            cells: ["Audience analysis", "The study of messages at the receivers' stage"],
            pyqExampleId: "fc894296-901e-4473-84ee-eaace967a966",
            noteAmber: "2 September 2024, Shift 1.",
          },
          {
            cells: ["Normative theory", "How a media system should work by ideal values"],
            pyqExampleId: "28f951b5-93b3-44e0-b523-91ee6cf78a38",
            noteAmber: "3 September 2024, Shift 2.",
          },
          {
            cells: ["Limited effects", "The media have little direct power over the audience"],
            pyqExampleId: "7dca6c57-e6bd-4744-b26d-5b7b686fd83e",
            noteAmber: "21 August 2024, Shift 2.",
          },
          {
            cells: ["Uses and gratifications", "Audiences consume media expecting a reward"],
            pyqExampleId: "83eecace-65c7-4dd6-9ab9-238cef1df93c",
            noteAmber: "28 August 2024, Shift 1: audiences are not uniform, and new media do offer variety.",
          },
          {
            cells: ["Audience imperialism", "Too much preference to audience activity"],
            pyqExampleId: "8fc0a7cd-2763-4265-b938-29b7f6acfeea",
            noteAmber: "27 August 2024, Shift 1: with catharsis, siloing and the early window.",
          },
          { cells: ["Catharsis", "Watching mediated aggression is said to reduce one's own aggression"] },
          { cells: ["Siloing", "Choosing news sources that match one's ideology"] },
          { cells: ["Early window", "Media expose children early to the adult world"] },
          {
            cells: ["Aberrant decoding", "A reading at variance with the creator's intention"],
            pyqExampleId: "a5f01ac9-5ecd-409d-aa98-1362f823621e",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Information distribution", "A community's patterned system of passing news along"],
            pyqExampleId: "51f05ba4-7b95-41f8-a5cf-f09d4cf9ace3",
            noteAmber: "2 September 2024, Shift 1.",
          },
          {
            cells: ["Parent disciplines", "Sociology, psychology and anthropology"],
            pyqExampleId: "fbbcc162-80dc-4626-8d35-d2472f328af0",
            noteAmber: "21 August 2024, Shift 2: not social medicine or defence studies.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A researcher counts, over one month of news bulletins, how often women appear as experts. Which part of Lasswell's formula is she studying, and what is that study called?",
        steps: [
          "She studies what the bulletins say, not who made them or who watched them.",
          "The 'says what' part of the formula is studied by content analysis.",
        ],
        answer: "The 'says what' part, through content analysis",
      },
      practiceSet: [
        { prompt: "Which function did Charles Wright add to Lasswell's three?", answer: "Entertainment." },
        { prompt: "Which approach holds that audiences pick media expecting a reward?", answer: "Uses and gratifications." },
        { prompt: "Which early model held that media messages act directly and strongly on a passive audience?", answer: "The hypodermic needle (magic bullet) model." },
        { prompt: "Which kind of analysis studies the 'in which channel' part of Lasswell's formula?", answer: "Media analysis." },
      ],
      pyqExampleId: "2a77dc52-c643-483f-bdb2-30d15dc08d71",
      traps: [
        {
          title: "Dysfunctions are not functions",
          body: "Detaching people from society or making messages with no thought of their moral effect are dysfunctions. The functions are surveillance, correlation and transmission of the social heritage, plus entertainment.",
        },
        {
          title: "Limited, not mass, effects",
          body: "The finding that media have little direct power over audiences is called limited effects. 'Mass effects' and 'regulated effects' are made-up distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugncomd-power",
      name: "Media power, ideology, propaganda and journalism",
      intuition:
        "Behind every channel stands an owner, an interest and a way of seeing. These terms name how media hold power and how they shape what we take for granted.",
      definition:
        "- Large conglomerates own newspapers, channels, studios and platforms together, so today's mass media exercise enormous **corporate power**.\n" +
        "- Ruling elites seek **societal intelligence** from media channels (what people think, which groups are restless) to preserve their power; they do not seek out voices of dissent.\n" +
        "- Profit logics of media industries: **synergy** (subsidiaries of one parent promote each other), **planned obsolescence** (products designed to go out of date), the **logic of safety** (copying a proven format) and **spectacle** (the pull towards the sensational).\n" +
        "- **Television** is the medium most criticised for **dumbing down** the news into infotainment.\n" +
        "- **Explanatory journalism** answers **why** (and how). **Citizen journalism** is news produced and spread by ordinary people. **New journalism** is the literary style of reporting of the 1960s and 1970s.\n" +
        "- Propaganda: **white** (an openly named source, largely accurate content), **black** (the true source hidden, strategic transmission of lies), **gray** (source and accuracy uncertain: it may or may not be false). **Disinformation** is deliberately false information.\n" +
        "- Critical thinkers: **Roland Barthes**, myth (Mythologies); **Pierre Bourdieu**, doxa (taken-for-granted beliefs); **Antonio Gramsci**, hegemony; **Jean Baudrillard**, simulation (Simulacra and Simulation).\n" +
        "- **False consciousness** (Marxist): people duped into accepting the ruling ideology. **Frames** are social constructs; **fandom** is an organised sub-culture; a **genre** is a class of messages sharing distinct characteristics.",
      table: {
        columns: ["Concept", "Field or thinker", "Meaning"],
        rows: [
          { cells: ["Myth", "Roland Barthes", "Meanings that make a culture's values look natural"] },
          { cells: ["Doxa", "Pierre Bourdieu", "A society's taken-for-granted beliefs"] },
          { cells: ["Hegemony", "Antonio Gramsci", "Rule through consent to the dominant ideas"] },
          { cells: ["Simulation", "Jean Baudrillard", "Media images and copies standing in for reality"] },
          {
            cells: ["False consciousness", "Marxist thought", "Being duped into accepting the prevailing ideology"],
            pyqExampleId: "c2f39d67-927f-4942-a429-320843c7cb2c",
            noteAmber: "30 August 2024, Shift 2: with frames, fandom and genre.",
          },
          {
            cells: ["Synergy", "Media industry", "Subsidiaries of one parent promote each other"],
            pyqExampleId: "c077853e-bbc2-4c71-8948-11c72ed4fe48",
            noteAmber: "29 August 2024, Shift 2: with planned obsolescence, the logic of safety and spectacle.",
          },
          {
            cells: ["Black propaganda", "Propaganda", "Lies, with the true source hidden"],
            pyqExampleId: "d231bd12-082e-4e30-a35c-692d5405b78f",
            noteAmber: "27 August 2024, Shift 2: gray propaganda 'may or may not be false' is the anchor pair.",
          },
          {
            cells: ["Citizen journalism", "Journalism", "News produced and spread by ordinary people"],
            pyqExampleId: "4baf6bfa-f3d3-4587-8c4a-1b00e5767d3f",
            noteAmber: "28 August 2024, Shift 1.",
          },
          {
            cells: ["Explanatory journalism", "Journalism", "Answers the 'why' questions"],
            pyqExampleId: "4a39b846-679a-4199-b101-b10029a7a50a",
            noteAmber: "27 August 2024, Shift 2.",
          },
          {
            cells: ["Dumbing down", "Media criticism", "Aimed above all at television"],
            pyqExampleId: "7cc39b7e-7d46-476a-94b1-88e18af19040",
            noteAmber: "28 August 2024, Shift 2.",
          },
          {
            cells: ["Corporate power", "Media ownership", "What today's mass media exercise"],
            pyqExampleId: "388c6444-71f2-4e1c-b382-1a7d8b8d8656",
            noteAmber: "28 August 2024, Shift 2.",
          },
          {
            cells: ["Societal intelligence", "Media and the state", "What ruling elites seek from media channels"],
            pyqExampleId: "9905a57d-5e80-4234-b2f6-6d4c28a799b7",
            noteAmber: "2 September 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A film studio keeps making sequels to one hit film, because repeating a proven success is less risky than trying a new idea. Which profit logic is this?",
        steps: [
          "The studio copies a format that has already worked.",
          "Choosing the proven over the new to avoid risk is the logic of safety.",
        ],
        answer: "The logic of safety",
      },
      practiceSet: [
        { prompt: "Which thinker is linked with hegemony?", answer: "Antonio Gramsci." },
        { prompt: "A news site explains the causes behind a sudden rise in prices. Which kind of journalism is this?", answer: "Explanatory journalism." },
        { prompt: "Propaganda from an openly named source using largely accurate facts is which colour?", answer: "White propaganda." },
        { prompt: "Who wrote Simulacra and Simulation?", answer: "Jean Baudrillard." },
      ],
      pyqExampleId: "f7b16a5c-a387-4530-ae55-44abccf458a4",
      traps: [
        {
          title: "Citizen journalism is not new journalism",
          body: "News made by ordinary people is citizen journalism. New journalism is a literary style used by professional writers in the 1960s and 1970s, and popular journalism means tabloid-style mass journalism.",
        },
        {
          title: "Elites manage dissent, they do not seek it",
          body: "To preserve power, ruling elites want societal intelligence from the media. 'Voices of dissent' is the tempting wrong option.",
        },
      ],
    },
  ],
};
