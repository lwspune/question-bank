import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GR_NOUNS_NOTE: SubtopicNote = {
  subtopicName: "Nouns, Pronouns and Gender",
  title: "Nouns, Pronouns and Gender",
  oneLineDefinition:
    "A noun names a person, place, thing or idea, and has a kind, a number and a gender; a pronoun stands in for a noun and changes its form with its job in the sentence.",
  whyItMatters:
    "Twenty-two questions are here: nineteen EASY, two MODERATE and one HARD. Sixteen are about nouns (the kind of noun, a group word, a plural, masculine and feminine forms) and six about pronouns (I or me, a reflexive pronoun, an indefinite pronoun and whose noun a pronoun stands for).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6grno-nouns",
      name: "Kinds of nouns, number and gender",
      intuition:
        "Ask what the word names. A particular name gets a capital letter (proper); a general name does not (common); a group of things is collective; something you cannot touch or see is abstract.",
      definition:
        "- **Proper noun**: a particular name, with a capital letter (Meena, Delhi, Ganga).\n" +
        "- **Common noun**: a general name (girl, city, river).\n" +
        "- **Collective noun**: a group (a flock of sheep, a bunch of keys).\n" +
        "- **Abstract noun**: an idea or feeling (honesty, joy, courage). Only people and living things can have qualities like honesty.\n" +
        "- **Plurals**: most add -s; -f or -fe often becomes -ves (leaf, leaves; knife, knives).\n" +
        "- **Gender**: masculine, feminine, common (both: teacher, child) and **neuter** (things: table, book).",
      table: {
        columns: ["Masculine", "Feminine"],
        rows: [
          { cells: ["king", "queen"] },
          { cells: ["horse", "mare"] },
          { cells: ["cock (rooster)", "hen"] },
          { cells: ["lion", "lioness"] },
          { cells: ["duke", "duchess"] },
          { cells: ["nephew", "niece"] },
          { cells: ["bull", "cow"] },
          { cells: ["tiger", "tigress"] },
        ],
        caption: "Collective nouns: a flock of birds, a school of fish, a pack of wolves, a bunch of grapes, a crowd of people.",
      },
      selfCheckExample: {
        prompt: "What kind of noun is 'courage'?",
        steps: ["You cannot touch or see it; it is a quality."],
        answer: "Abstract noun",
      },
      practiceSet: [
        { prompt: "What is the feminine of 'nephew'?", answer: "Niece" },
        { prompt: "Fill the collective noun: 'a ___ of wolves'.", answer: "pack" },
        { prompt: "What is the plural of 'knife'?", answer: "Knives" },
        { prompt: "Pick the proper noun: 'Arjun crossed the river near Nashik.'", answer: "Arjun (and Nashik)" },
      ],
      pyqExampleId: "4fe172df-a178-45db-8ec2-994b3fec3809",
      traps: [
        {
          title: "Each group has its own word",
          body: "Group words are not interchangeable: a flock of sheep, a swarm of bees, a pack of dogs. Learn each with its animal.",
        },
        {
          title: "Neuter is not common",
          body: "Common gender covers both male and female (student, baby). Neuter covers things with no gender at all (chair, pen).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6grno-pronouns",
      name: "Pronouns",
      intuition:
        "A pronoun changes form with its job. Doing the action: I, he, she, we, they. Receiving it or after a preposition: me, him, her, us, them. Test by removing the other person: 'Riya and I went' works because 'I went' works.",
      definition:
        "- **Subject** form does the action: I, he, she, we, they.\n" +
        "- **Object** form receives it, and follows to, with, for, of: me, him, her, us, them.\n" +
        "- **Reflexive** pronouns end in -self or -selves and point back to the subject: 'They hurt themselves.'\n" +
        "- **Indefinite** pronouns name no one in particular: someone, anybody, nobody, everyone, no one.\n" +
        "- A pronoun must match its noun: a boy is 'he' and 'his'; many people are 'they' and 'their'.",
      table: {
        columns: ["Subject", "Object", "Possessive", "Reflexive"],
        rows: [
          { cells: ["I", "me", "my, mine", "myself"] },
          { cells: ["he", "him", "his", "himself"] },
          { cells: ["she", "her", "her, hers", "herself"] },
          { cells: ["we", "us", "our, ours", "ourselves"] },
          { cells: ["they", "them", "their, theirs", "themselves"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'The coach praised Rahul and ___ (I / me).'",
        steps: ["Remove Rahul: 'The coach praised me.'"],
        answer: "me",
      },
      practiceSet: [
        { prompt: "Fill the blank: '___ and my brother play chess.' (I / me)", answer: "I" },
        { prompt: "Fill the blank: 'She made the card ___.'", answer: "herself" },
        { prompt: "Pick the indefinite pronoun: 'Somebody left the door open.'", answer: "Somebody" },
        { prompt: "Fill the blank: 'Sita lost ___ bag.' (her / their)", answer: "her" },
      ],
      pyqExampleId: "94ac4e94-0ac2-411d-a0fe-0a38e4a6cc70",
      traps: [
        {
          title: "Ourself is not a word",
          body: "With we, the reflexive is ourselves. With they, it is themselves, never theirselves.",
        },
        {
          title: "Pronouns after to and for",
          body: "After a preposition use the object form: 'for him', 'to us', 'with them'.",
        },
      ],
    },
  ],
};
