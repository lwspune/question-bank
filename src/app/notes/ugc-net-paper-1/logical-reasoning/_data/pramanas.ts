import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_LR_PRAMANAS_NOTE: SubtopicNote = {
  subtopicName: "Indian logic: pramanas",
  title: "Indian logic: pramanas",
  oneLineDefinition:
    "A pramāṇa is a means of valid knowledge; the Indian schools accept between one and six of them, from perception alone to perception, inference, comparison, testimony, postulation and non-cognition.",
  whyItMatters:
    "6 questions, from five of the 20 shifts, each the fourth or fifth logic question of its shift. They ask you to name the pramāṇa at work (comparison, postulation), what verbal testimony includes, the four forms of non-existence, the conditions of sentence meaning and what a word means for each school.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnlrpr-six",
      name: "The six pramāṇas and the schools that accept them",
      intuition:
        "Each pramāṇa is a different road to knowing: seeing, reasoning, comparing, being told by someone reliable, assuming the one fact that resolves a puzzle, and noticing that something is not there.",
      definition:
        "- **How many each school accepts:** Cārvāka one (perception); Vaiśeṣika and the Buddhists two (perception and inference); Sāṃkhya and Yoga three (adding testimony); Nyāya four (adding comparison); Prābhākara Mīmāṃsā five (adding postulation); Bhāṭṭa Mīmāṃsā and Advaita Vedānta six (adding non-cognition).\n" +
        "- **Śabda** is the word of an **āpta**, a reliable person who knows the truth and does not wish to deceive. It is **vaidika** (scripture) or **laukika** (the word of trustworthy people). Not every teacher's word counts, and it is not limited to commands.\n" +
        "- **Abhāva** (non-existence), known through non-cognition, has four forms. **Prāgabhāva:** a thing's absence before it is made (it has no beginning but ends when the thing appears). **Pradhvaṃsābhāva:** its absence after it is destroyed (it begins and never ends). **Atyantābhāva:** absolute absence at all times. **Anyonyābhāva:** mutual absence, 'this is not that'.",
      table: {
        columns: ["Pramāṇa", "English", "How it gives knowledge", "Classic example"],
        rows: [
          { cells: ["Pratyakṣa", "Perception", "Contact of a sense with its object", "Seeing a pot before you"] },
          { cells: ["Anumāna", "Inference", "From a mark known to go with something", "Fire on the hill from its smoke"] },
          {
            cells: ["Upamāna", "Comparison", "Knowing an object by its likeness to one already known", "Knowing a gavaya (wild ox) as the animal said to look like a cow"],
            pyqExampleId: "20eaddef-b44c-453c-8cf2-b5559ee3f440",
            noteAmber: "4 September 2024, Shift 2.",
          },
          { cells: ["Śabda", "Verbal testimony", "The word of a reliable person or of scripture", "Learning of a far country from a trusted traveller"] },
          {
            cells: ["Arthāpatti", "Postulation (presumption)", "Assuming the one fact that explains an apparent conflict", "A man who never eats by day yet grows fat must eat at night"],
            pyqExampleId: "1ff18d4f-156e-4b18-81e0-6357d1613e5a",
            noteAmber: "29 August 2024, Shift 1.",
          },
          {
            cells: ["Anupalabdhi", "Non-cognition", "Knowing an absence from the failure to perceive what would be perceived", "Knowing there is no pot on the floor"],
            pyqExampleId: "08bc3176-d38d-4470-8c73-f53c08808c45",
            noteAmber: "23 August 2024, Shift 1: the four forms of non-existence matched to examples.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A traveller who has never seen a zebra is told it looks like a horse with black and white stripes. Later, at a zoo, he sees such an animal and knows at once that it is a zebra. Which pramāṇa is at work, and which of Nyāya and Vaiśeṣika accepts it as separate?",
        steps: [
          "He knows the new animal through its likeness to one already described: that is comparison, upamāna.",
          "Nyāya counts upamāna as its fourth pramāṇa; Vaiśeṣika accepts only perception and inference.",
        ],
        answer: "Upamāna (comparison); Nyāya accepts it as a separate pramāṇa.",
      },
      practiceSet: [
        { prompt: "Ravi is alive, and he is not at home. You conclude that he is somewhere outside. Which pramāṇa?", answer: "Arthāpatti (postulation)" },
        { prompt: "Which school accepts perception as the only pramāṇa?", answer: "Cārvāka" },
        { prompt: "How many pramāṇas does Nyāya accept?", answer: "Four: perception, inference, comparison and testimony" },
        { prompt: "A pot is broken. Which form of non-existence does the pot now have?", answer: "Pradhvaṃsābhāva (posterior non-existence)" },
      ],
      pyqExampleId: "bfe8d167-b3f4-42b7-bc01-d6c97580dad9",
      traps: [
        {
          title: "Postulation is not inference or perception",
          body: "When two known facts seem to clash (no eating by day, yet gaining weight) and you accept the one unseen fact that removes the clash (eating at night), the pramāṇa is arthāpatti, postulation. Nobody saw it, so it is not perception.",
        },
        {
          title: "Prior and posterior absence",
          body: "Prāgabhāva is the absence BEFORE a thing exists and ends when it is made; pradhvaṃsābhāva is the absence AFTER it is destroyed and never ends. 'The jar no longer exists' is posterior; 'this is not that' is mutual absence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnlrpr-sabda",
      name: "Word and sentence meaning",
      intuition:
        "A string of words gives knowledge only when the words need one another, fit together, come close together and carry the speaker's intended sense.",
      definition:
        "- Indian theories of verbal knowledge (**śābdabodha**) set four conditions for a sentence to give meaning: **ākāṅkṣā**, **yogyatā**, **āsatti** (also called sannidhi) and **tātparya**.\n" +
        "- **What a word means:** for the **Mīmāṃsakas**, a word primarily means the **universal** (jāti, the class character). For **Nyāya**, a word means the individual, its form and the universal together (vyakti, ākṛti and jāti), not the universal alone.",
      table: {
        columns: ["Condition", "English", "What it requires", "Fails in"],
        rows: [
          { cells: ["Ākāṅkṣā", "Expectancy", "Each word needs others to complete the sense", "'Cow, horse, man, elephant' said as a list"] },
          { cells: ["Yogyatā", "Compatibility", "The meanings fit together without contradiction", "'Wet the garden with fire'"] },
          { cells: ["Āsatti (sannidhi)", "Proximity", "The words come close together in time", "Words spoken an hour apart"] },
          { cells: ["Tātparya", "Intention", "The speaker's intended meaning is grasped", "'Bring the saindhava' read as horse at a meal, when salt is meant"] },
        ],
      },
      selfCheckExample: {
        prompt: "\"Feed the stone with milk\" is grammatical, yet it gives no valid knowledge. Which condition of sentence meaning does it fail, and why?",
        steps: [
          "Each word does need the others, and they come close together, so expectancy and proximity are met.",
          "But a stone cannot be fed: the meanings do not fit together.",
          "Fitness of the meanings to one another is yogyatā.",
        ],
        answer: "Yogyatā (compatibility)",
      },
      practiceSet: [
        { prompt: "A list \"table, river, seven, blue\" gives no sentence meaning. Which condition is missing?", answer: "Ākāṅkṣā (expectancy)" },
        { prompt: "Which condition requires the words to be uttered close together in time?", answer: "Āsatti (sannidhi)" },
        { prompt: "For the Mīmāṃsakas, what does a word primarily mean?", answer: "The universal (jāti), the class character" },
        { prompt: "For Nyāya, does a word mean the universal alone?", answer: "No. It means the individual, its form and the universal together." },
      ],
      pyqExampleId: "f7833074-7888-4b29-8944-5b1284952ca8",
      traps: [
        {
          title: "Proximity is not expectancy",
          body: "Āsatti is about words being near each other in time; ākāṅkṣā is about words needing each other to make sense. A grammatical sentence said slowly over an hour has expectancy but lacks proximity.",
        },
      ],
    },
  ],
};
