import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ESE_PREPOSITIONS_NOTE: SubtopicNote = {
  subtopicName: "Prepositions and Phrasal Verbs",
  title: "Prepositions and Phrasal Verbs",
  oneLineDefinition:
    "Some words fix the preposition after them, place and time choose theirs by the picture they describe, and a phrasal verb means what the pair means together.",
  whyItMatters:
    "Twenty-eight questions in the bank, 16 from the 2024 shifts and 12 from the 2025 shifts, the largest share of this chapter. Most of them change one small word, so the options look nearly the same and only the pair you have learnt tells them apart.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chsleseps-fixed",
      name: "Words that fix their preposition",
      intuition:
        "Many verbs and adjectives choose their own preposition, and no rule predicts which. Learn them as pairs, the way you learn a phone number.",
      definition:
        "- **Person or plan:** agree with a person, agree to a plan.\n" +
        "- **Verb + person + preposition:** prevent or stop someone from doing something; give something to someone.\n" +
        "- **Made of or made from:** made of when the material can still be seen (a chair made of wood), made from when it has been changed (paper made from wood).\n" +
        "- **Speed move:** say the pair in your head (married to, obliged to). A wrong option usually sounds wrong at once.",
      table: {
        columns: ["Word", "Takes", "Example"],
        rows: [
          { cells: ["agree", "with (a person), to (a plan)", "I agree with you; he agreed to the plan."] },
          { cells: ["obliged", "to (a person), for (the help)", "I am obliged to you for your help."] },
          { cells: ["married", "to", "She is married to a pilot."] },
          { cells: ["prevent, stop", "someone from + -ing", "Rain prevented us from playing."] },
          { cells: ["much (a large part)", "of", "He spent much of his salary on books."] },
          { cells: ["made", "of (material still seen), from (material changed)", "a ring made of gold; cheese made from milk"] },
          { cells: ["give", "something to someone", "Give the book to Asha."] },
          { cells: ["feel strongly or warmly", "about", "She feels strongly about clean streets."] },
          { cells: ["senior, junior", "to", "He is senior to me by a year."] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The guard stopped the boys ___ entering the hall. (a) to (b) from (c) for (d) by",
        steps: ["Stop, like prevent, takes someone + from + the -ing form.", "So it reads \"stopped the boys from entering\"."],
        answer: "(b) from",
      },
      practiceSet: [
        { prompt: "Which preposition: I agree ___ your father.", answer: "with" },
        { prompt: "Which preposition: She is married ___ an engineer.", answer: "to" },
        { prompt: "Which preposition: Butter is made ___ milk.", answer: "from (the milk is changed)" },
        { prompt: "Which preposition: I am obliged ___ my neighbour.", answer: "to" },
      ],
      pyqExampleId: "9747bd3e-7d87-4a63-bbe8-701369170426",
      traps: [
        {
          title: "Agree to a person",
          body: "Agree to is for a proposal or a plan. A person takes with: \"I agree with my brother\", \"I agree to his idea\".",
        },
        {
          title: "Made of for a changed material",
          body: "Paper, cheese and glass no longer look like what they came from, so they are made from it: \"Glass is made from sand\".",
        },
        {
          title: "Senior than",
          body: "Senior and junior compare without than. Write \"She is senior to me\", never \"senior than me\".",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chsleseps-place",
      name: "Place, time and number prepositions",
      intuition:
        "Picture the scene. Is the thing inside, above, at a point, or in the middle of others? Is the time a single point or a stretch? The picture picks the preposition.",
      definition:
        "- **In, at, over:** in a room (inside it), at a desk or a station (a point), over a city (above it).\n" +
        "- **Between and among:** between two, among more than two. A country with neighbours all round lies between or among them, never inside them.\n" +
        "- **Since and for:** since + a point of time (since Monday, since 2020); for + a stretch of time (for three weeks).\n" +
        "- **Till and until for time; up to or as far as for distance:** \"We walked up to the gate\".\n" +
        "- **Throughout:** for the whole of a time: \"It rained throughout the night\".\n" +
        "- **Fixed phrases SSC has asked:** after a long time; past the age of; out of a car, but off a bus; further up the valley; before bed.",
      authoredExample: {
        prompt:
          "Find the part with the error: (a) The prize money was divided (b) between the five winners (c) of the contest. (d) No error",
        steps: [
          "Between is for two. Here there are five winners.",
          "For more than two, the word is among: \"among the five winners\".",
        ],
        answer: "(b) between the five winners",
      },
      selfCheckExample: {
        prompt: "Choose the correct option: She has worked in this office ___ 2019. (a) for (b) since (c) from (d) by",
        steps: ["2019 is a point of time, not a stretch.", "A point of time with the present perfect takes since."],
        answer: "(b) since",
      },
      practiceSet: [
        { prompt: "Since or for: I have known him ___ ten years.", answer: "for" },
        { prompt: "Between or among: Share the sweets ___ the three children.", answer: "among" },
        { prompt: "Which preposition: The fan hangs ___ the bed, high above it.", answer: "over" },
        { prompt: "Which preposition: She stayed awake ___ the night, the whole of it.", answer: "throughout" },
      ],
      pyqExampleId: "de90964e-1046-4891-bb8f-55bc4309a5bc",
      traps: [
        {
          title: "Since with a stretch of time",
          body: "\"I have waited since three days\" pairs since with a stretch. Write \"for three days\", or name the point: \"since Monday\".",
        },
        {
          title: "Until for a distance",
          body: "Until marks a limit in time. For a limit in distance write up to or as far as: \"She walked up to the bridge\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chsleseps-phrasal",
      name: "Phrasal verbs SSC has asked",
      intuition:
        "A verb with a small word after it (call off, take off) can mean something neither word means alone. Learn the meaning of the pair, and learn the pair it is most often mixed up with.",
      definition:
        "- **The small word changes the meaning:** bring up a child, but bring about a change.\n" +
        "- **Speed move:** put the plain meaning (cancel, close down, depart) in place of the phrasal verb and check that the sentence still makes sense.",
      table: {
        columns: ["Phrasal verb", "Meaning", "Not to be mixed up with"],
        rows: [
          { cells: ["call off", "cancel", "call on (visit someone)"] },
          { cells: ["wind up", "close down (a business)", "wind down (relax slowly)"] },
          { cells: ["take off", "leave the ground (a plane)", "take down (write down)"] },
          { cells: ["bring about", "cause", "bring up (raise a child, or mention)"] },
          { cells: ["do away with", "get rid of", "do up (fasten, or repair)"] },
          { cells: ["add up to", "make a total of", "add on (include something extra)"] },
          { cells: ["ask for", "request", "ask after (enquire about someone's health)"] },
          { cells: ["come over", "visit someone's home", "come across (find by chance)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Choose the correct option: The match was ___ because of the storm. (a) called on (b) called off (c) called up (d) called at",
        steps: ["The storm stopped the match from being played, so it was cancelled.", "The phrasal verb meaning cancel is call off."],
        answer: "(b) called off",
      },
      practiceSet: [
        { prompt: "Which phrasal verb means \"cause\": bring up or bring about?", answer: "bring about" },
        { prompt: "Which phrasal verb means \"get rid of\"?", answer: "do away with" },
        { prompt: "What does \"The plane took off\" mean?", answer: "The plane left the ground." },
        { prompt: "Which phrasal verb means \"enquire about someone's health\"?", answer: "ask after" },
      ],
      pyqExampleId: "d9a08c9e-7c97-4c47-a2d4-8e62a5df6365",
      traps: [
        {
          title: "Bring up for a change",
          body: "Bring up means to raise a child or to mention a topic. A change is caused, so it is brought about: \"The new law brought about a change\".",
        },
        {
          title: "Of written for off",
          body: "\"They called of the meeting\" drops a letter. Cancelling is call off, with two f's.",
        },
      ],
    },
  ],
};
