import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESR_PARAGRAPH_NOTE: SubtopicNote = {
  subtopicName: "Ordering Sentences in a Paragraph",
  title: "Ordering Sentences in a Paragraph",
  oneLineDefinition:
    "Four jumbled sentences P, Q, R and S put in order by finding the sentence that must open, the words that tie one sentence to the next, and the order in which the steps of a task happen.",
  whyItMatters:
    "Ten questions in the bank, all from the 2025 shifts, with eight EASY and two MODERATE. Three are settled by the one sentence that can open, three by a pronoun or a pointer word that ties two sentences together, and four by the order of the steps of a task. Three of the ten keys keep the printed order P, Q, R, S.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslesrpa-opener",
      name: "Find the one sentence that can open",
      intuition:
        "The first sentence of a paragraph has to make sense with nothing before it. So it names its person or thing in full: a teacher by name, a village with its river, a new bridge with what it joins. A sentence that starts with he, it or this is leaning on something said earlier, so it cannot come first. Find the opener and most options are gone before you read further.",
      definition:
        "1. Read only the first few words of each sentence. Strike as an opener any sentence that begins with a pronoun (he, she, it, they, his), a pointer (this, these, such) or a time link (after that, then, finally).\n" +
        "2. Of the sentences left, the opener names the subject in full: a person by name or by job, a thing with its description.\n" +
        "3. Watch the little words a and the. A noun first appears with a or an (a small station); a later sentence calls it the station. A sentence that says the project or the restoration is usually pointing back.\n" +
        "4. When every sentence says she or he, the opener is often a background sentence about the place or the object (a book handed down for centuries), and the actions follow it.\n" +
        "- **Fast route:** look at the first letter of each of the four options. Usually only one or two options start with a sentence that can open; test only those.",
      authoredExample: {
        prompt:
          "Rearrange the sentences: P. She now runs a bakery that sells two hundred loaves a day. Q. Meera Joshi lost her office job when her company closed in 2019. R. With her savings, she rented a small shop near the bus stand. S. At first, she baked bread at home for her neighbours. (a) QSRP (b) SQRP (c) PQSR (d) QRSP",
        steps: [
          "P, R and S all say she. Only Q names the person, Meera Joshi, so Q opens. That leaves (a) and (d).",
          "S says at first, the earliest stage after the job was lost, so it comes straight after Q.",
          "The shop came later, paid for with her savings (R), and P says what she does now, so it closes: Q, S, R, P.",
        ],
        answer: "(a) QSRP",
      },
      selfCheckExample: {
        prompt:
          "Rearrange the sentences: P. Its old waiting room still has the original wooden benches. Q. A small railway station stands at the foot of the hill near our village. R. The station was built in 1902 by a British engineer. S. Today only two trains stop there each day. (a) QRPS (b) RQPS (c) PQRS (d) SQRP",
        steps: [
          "P starts with its, R says the station and S says there, so all three point back to something already named.",
          "Q brings in a small railway station with a, so Q opens. Only (a) starts with Q.",
          "Check the rest: R gives when the station was built, P describes its waiting room, and S closes with today.",
        ],
        answer: "(a) QRPS",
      },
      practiceSet: [
        {
          prompt: "Can the sentence \"They were all sold within a week.\" open a paragraph?",
          answer: "No. They needs a noun named in an earlier sentence.",
        },
        {
          prompt:
            "Which of these can open a paragraph: \"The farmer then sold the crop in the town market\" or \"A young farmer in Nashik grew grapes on two acres\"?",
          answer: "The second. It names the farmer in full with a, while the first says the farmer and then, which point back.",
        },
        {
          prompt:
            "In a set of four sentences, three begin with \"She\" and one begins \"Priya, a nurse at the city hospital, ...\". Which sentence most likely opens?",
          answer: "The one that names Priya, since the three she sentences need her name before them.",
        },
        {
          prompt: "A sentence begins \"After that, he locked the door.\" Can it be the first sentence of the paragraph?",
          answer: "No. After that points back to an earlier action.",
        },
      ],
      pyqExampleId: "cce1a105-fed2-4868-9882-cf1758336d48",
      traps: [
        {
          title: "Opening with the first action",
          body:
            "When every sentence says she or he, the opener may not be the first thing the person did. A sentence giving the background of the place or object (a book with a long history) often opens, and the actions follow it.",
        },
        {
          title: "Opening with a noun that says the",
          body:
            "A sentence that says the restoration, the project or the station is usually the second mention of something. The first mention, often with a or an, or with a full description, comes before it.",
        },
        {
          title: "Striking the printed order",
          body:
            "Three of the ten keys in this bank are P, Q, R, S, exactly as printed. Never strike an option only because it keeps the printed order; check its opener and links like any other.",
        },
        {
          title: "A name after its pronoun",
          body:
            "If an order puts \"She trained every morning at the stadium\" before the sentence that names the athlete, it is wrong. The name comes first and the pronoun after it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslesrpa-links",
      name: "Pronouns and pointer words tie two sentences",
      intuition:
        "Words like they, this and such each look back at something. Ask what the word points to, and the sentence that names it must come before. One pair fixed this way, such as Q before S, strikes every option that breaks the pair.",
      definition:
        "- **Pronouns** (he, she, it, they, his, its, their) point back to a noun already named. Match the number: they and them need a plural (works of art), it needs a singular (the system).\n" +
        "- **Pointers** (this, these, such, that) with a noun repeat an idea just mentioned. \"This slight dimming\" must come after the sentence that first mentions a dimming.\n" +
        "- **Echoes in other words:** a sentence may sum up the one before without repeating its words. \"Expert cooperation\" picks up \"historians and preservationists collaborated\".\n" +
        "- **Fast route:** find one pair that must sit together and strike every option that splits it or reverses it. Then check the opener of what is left.",
      authoredExample: {
        prompt:
          "Rearrange the sentences: P. These tiny holes let extra water drain out quickly. Q. Riya bought clay pots for her balcony garden. R. She noticed that each pot had small holes at the bottom. S. Because of them, the roots of her plants never rot. (a) QRPS (b) QPRS (c) RQPS (d) PRQS",
        steps: [
          "Q names Riya, and R's she needs that name, so Q comes before R. That strikes (c) and (d).",
          "These tiny holes in P points back to the small holes first mentioned in R, so R comes straight before P. That strikes (b).",
          "S closes: because of them (the holes that drain water), the roots stay healthy. Q, R, P, S.",
        ],
        answer: "(a) QRPS",
      },
      selfCheckExample: {
        prompt:
          "Rearrange the sentences: P. They also help food stay fresh for longer. Q. Spices like turmeric and cloves have been used in Indian kitchens for centuries. R. Such spices give a dish its colour and smell. S. For these reasons, they are still found in almost every home. (a) QRPS (b) QPRS (c) RPQS (d) QSRP",
        steps: [
          "Q names the spices, so it opens; R's such spices points back to Q.",
          "P's also adds a second use, so it follows the first use in R.",
          "S sums up with for these reasons, so it closes: Q, R, P, S.",
        ],
        answer: "(a) QRPS",
      },
      practiceSet: [
        {
          prompt:
            "One sentence ends with \"a list of twenty rare birds\" and another begins \"This list was sent to the forest office.\" Which of the two comes first?",
          answer: "The one ending with a list of twenty rare birds, since this list points back to it.",
        },
        {
          prompt:
            "In \"They were all painted by hand\", which noun from an earlier sentence can they refer to: the old temple or the wooden toys?",
          answer: "The wooden toys, since they needs a plural noun.",
        },
        {
          prompt: "Two sentences must sit together as R then P. Which options can you strike at once?",
          answer: "Every option in which P does not come straight after R.",
        },
        {
          prompt: "What does such in \"Such crops need very little water\" tell you about the sentence before it?",
          answer: "That sentence named or described the crops.",
        },
      ],
      pyqExampleId: "15701dc4-5d6e-431b-9c3b-81c362be45d3",
      traps: [
        {
          title: "A plural pronoun for a singular noun",
          body:
            "They and them point to more than one thing. If the only earlier noun is singular (the old man), they must point to a plural noun named somewhere else, such as his works of art.",
        },
        {
          title: "Putting a this sentence first",
          body:
            "A sentence that begins with this, these or such plus a noun always follows the sentence that brings that noun in. It can never open the paragraph.",
        },
        {
          title: "Splitting a fixed pair",
          body:
            "Once a pointer fixes two sentences side by side, an option that puts a third sentence between them is wrong, however well its opener fits.",
        },
        {
          title: "Missing a link made in other words",
          body:
            "The later sentence may not repeat the earlier word at all. Calling a project a triumph of cooperation picks up a sentence about people working together, so read for the idea as well as the word.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslesrpa-steps",
      name: "The steps of a task in time order",
      intuition:
        "Many CHSL sets follow one person through a job: building a shelter, repainting a car, making a dance, working with data. Every sentence starts with he or she, so the pronouns cannot help. Ask instead what must already be done for each step to happen, and put the finished result last.",
      definition:
        "1. Name the task in a few words (repainting a car, building a shelter).\n" +
        "2. For each sentence, ask what must already exist for it to happen. The old paint is sanded off before the windows are masked; the frame is made before it is covered.\n" +
        "3. Preparation comes first: collecting the tools, listening to the song, extracting the raw data.\n" +
        "4. The finished result, or how people received it, closes: the car looked new, the dancers performed it, the findings were presented.\n" +
        "5. Time words settle a close call: first, before, then, after that, finally.\n" +
        "- **Fast route:** fix the first step and the result, then keep the option that has both in place.",
      authoredExample: {
        prompt:
          "Rearrange the sentences: P. He cut the vegetables into small pieces. Q. The guests praised the soup and asked for a second bowl. R. He boiled the pieces with water, salt and spices for twenty minutes. S. He washed the vegetables he had bought that morning. (a) SPRQ (b) PSRQ (c) SRPQ (d) QSPR",
        steps: [
          "The task is making soup, and all of P, R and S begin with he, so follow the steps.",
          "Washing comes before cutting, and R boils the pieces that P cut, so S, P, R.",
          "Q is the result, the guests' praise, so it closes: S, P, R, Q.",
        ],
        answer: "(a) SPRQ",
      },
      selfCheckExample: {
        prompt:
          "Rearrange the sentences: P. She uploaded the edited video to her channel. Q. She recorded a cooking lesson on her phone. R. Within a day, the video had ten thousand views. S. She cut out the mistakes and added music. (a) QSPR (b) SQPR (c) QPSR (d) PSQR",
        steps: [
          "Recording comes first (Q), then editing (S), since you cut mistakes out of something already recorded.",
          "Uploading the edited video (P) comes after the editing.",
          "R, the views, is the result and closes: Q, S, P, R.",
        ],
        answer: "(a) QSPR",
      },
      practiceSet: [
        {
          prompt:
            "In a paragraph about planting a tree, which comes first: \"He watered the young plant every evening\" or \"He dug a pit in the corner of the garden\"?",
          answer: "He dug a pit in the corner of the garden.",
        },
        {
          prompt: "All four sentences of a set begin with \"She\". Can the pronouns alone decide the order?",
          answer: "No. Follow the order of the steps of the task instead.",
        },
        {
          prompt:
            "In a paragraph about a student's science fair project, where does \"The judges gave her project the first prize\" go?",
          answer: "At the end, since it is the result of all the steps.",
        },
        {
          prompt:
            "In a paragraph about making a dance, which comes first: \"She taught the steps to her group\" or \"She made up the steps to the music\"?",
          answer: "She made up the steps to the music. The steps must exist before she can teach them.",
        },
      ],
      pyqExampleId: "fed46712-63da-4a02-b5d3-d224edd442ba",
      traps: [
        {
          title: "Putting the result in the middle",
          body:
            "The finished outcome (the car looked brand new, the shelter kept out the rain) comes after the last step. An option that places it second or third is wrong.",
        },
        {
          title: "Working on something not yet made",
          body:
            "A sentence that covers the structure, cleans the data or boils the pieces needs the step that made the structure, the data or the pieces before it.",
        },
        {
          title: "Putting the preparation after the work",
          body:
            "Getting ready comes first: listening to the song before making the moves, collecting the tools before the repair. A preparation sentence placed after the main work breaks the order.",
        },
        {
          title: "Choosing an order printed twice",
          body:
            "SSC has printed two options with the same order (R, Q, S, P twice in one question). A question has one answer, so two identical options cannot both be right: strike them both and choose among the rest.",
        },
      ],
    },
  ],
};
