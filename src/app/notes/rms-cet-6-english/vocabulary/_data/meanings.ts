import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_VO_MEANINGS_NOTE: SubtopicNote = {
  subtopicName: "Word Meanings",
  title: "Word Meanings",
  oneLineDefinition:
    "A synonym means the same, an antonym means the opposite; words that sound alike, one-word names, rhymes and animal sounds are tested by fitting the word into a sentence.",
  whyItMatters:
    "Thirty questions are here: twenty EASY, nine MODERATE and one HARD. Twenty-three ask for a synonym or an antonym, often with the word shown in a sentence; seven ask for a word that sounds like another, one word for a phrase, a rhyme or an animal's sound.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6vome-synonyms",
      name: "Synonyms and antonyms",
      intuition:
        "Put each option in place of the word. A synonym keeps the sentence's meaning; an antonym turns it around. Options usually include the opposite, so watch which one the question asks for.",
      definition:
        "- **Synonym**: a word with the same or nearly the same meaning (big and large).\n" +
        "- **Antonym**: a word with the opposite meaning (big and small).\n" +
        "- When the word is in a **sentence**, choose the meaning that fits that sentence.\n" +
        "- **All of the above** is right when every listed word is a synonym.",
      table: {
        columns: ["Word", "Synonym", "Antonym"],
        rows: [
          { cells: ["brave", "bold", "cowardly"] },
          { cells: ["rapid", "quick", "slow"] },
          { cells: ["generous", "giving", "mean"] },
          { cells: ["permit", "allow", "forbid"] },
          { cells: ["vast", "huge", "tiny"] },
          { cells: ["accept", "receive", "refuse"] },
          { cells: ["cheerful", "happy", "gloomy"] },
          { cells: ["difficult", "hard", "easy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give a synonym of 'rapid'.",
        steps: ["Read the table."],
        answer: "Quick",
      },
      practiceSet: [
        { prompt: "Give an antonym of 'generous'.", answer: "Mean" },
        { prompt: "Give a synonym of 'permit'.", answer: "Allow" },
        { prompt: "Choose the synonym of 'glad': sad, happy, angry, tired.", answer: "Happy" },
        { prompt: "Choose the antonym of 'arrive': reach, come, depart, enter.", answer: "Depart" },
      ],
      pyqExampleId: "35532437-4fd4-4de6-8082-9b4d19c69e17",
      traps: [
        {
          title: "The opposite is always among the options",
          body: "A synonym question nearly always lists the antonym too. Read again whether the question wants the same or the opposite.",
        },
        {
          title: "Close but not the same",
          body: "Two options may both be near in meaning. Put each in the sentence and keep the one that fits best.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6vome-usage",
      name: "Sound-alikes, one-word names and sounds",
      intuition:
        "Some words sound alike but mean different things; the sentence tells you which one fits. Other questions give a description and ask for the one word that names it.",
      definition:
        "- **Accept** = take; **except** = leaving out; **expect** = think will happen.\n" +
        "- **Affect** is a verb (to change something); **effect** is usually a noun (the result).\n" +
        "- **One word** names: a cardiologist treats the heart, a dentist the teeth, a dermatologist the skin; a granary stores grain, a hangar stores aircraft.\n" +
        "- **Rhyming** words share the ending sound: cat, hat, mat.",
      table: {
        columns: ["Animal", "Sound"],
        rows: [
          { cells: ["Lion", "roars"] },
          { cells: ["Dog", "barks"] },
          { cells: ["Snake", "hisses"] },
          { cells: ["Horse", "neighs"] },
          { cells: ["Bird", "chirps"] },
          { cells: ["Elephant", "trumpets"] },
          { cells: ["Owl", "hoots"] },
          { cells: ["Frog", "croaks"] },
        ],
      },
      selfCheckExample: {
        prompt: "Fill the blank: 'A horse ___.'",
        steps: ["Read the table."],
        answer: "neighs",
      },
      practiceSet: [
        { prompt: "Fill with accept, except or expect: 'I ___ your apology.'", answer: "accept" },
        { prompt: "One word for a doctor who treats teeth.", answer: "Dentist" },
        { prompt: "Give a word that rhymes with 'cake'.", answer: "Lake (or make, bake)" },
        { prompt: "Fill with affect or effect: 'Noise can ___ your sleep.'", answer: "affect" },
      ],
      pyqExampleId: "294a2b84-2d1c-4fa3-b2b2-119c0226766a",
      traps: [
        {
          title: "Rhyme means the same ending sound",
          body: "Cat and cup start alike but do not rhyme. Rhymes share the last sound: cat, bat, flat.",
        },
        {
          title: "Hangar and hanger",
          body: "A hangar is a shed for aircraft; a hanger holds clothes. Sound-alike spellings carry different meanings.",
        },
      ],
    },
  ],
};
