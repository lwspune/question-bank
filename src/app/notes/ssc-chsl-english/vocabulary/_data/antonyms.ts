import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EVO_ANTONYMS_NOTE: SubtopicNote = {
  subtopicName: "Antonyms",
  title: "Antonyms",
  oneLineDefinition:
    "Picking the option that means the opposite of a given word, alone or underlined in a sentence whose meaning it must reverse.",
  whyItMatters:
    "Fifty-seven questions in the bank, 34 from the 2024 shifts and 23 from the 2025 shifts, which makes it the biggest page in the chapter; 37 are EASY and 19 MODERATE. In almost every one, two or three of the four options are synonyms of the given word, so crossing those out first leaves very little to decide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslevoan-sentence",
      name: "Antonyms in a sentence: strike out the synonyms first",
      intuition:
        "An antonym question hides its key among words that mean the same as the given word. If you strike those out first, you are left with one or two options, and the sentence tells you which one turns its meaning around cleanly.",
      definition:
        "The steps:\n" +
        "- **Say the word's meaning in the sentence.** 'The army advanced' means it moved forward.\n" +
        "- **Strike out every option that means the same** (or nearly): these are the commonest bait.\n" +
        "- **Strike out the unrelated words**, often look-alikes (expecting, expounding, expanding beside covering).\n" +
        "- **Put the last option into the sentence.** The new sentence must make sense and say the reverse. In the 'change the meaning' format SSC asks for exactly this.\n" +
        "- **Choose the direct opposite over a milder one.** For ecstasy (overwhelming joy), depression is the opposite; disappointment is only a small sadness.\n\n" +
        "Sentence words SSC has asked, with the keyed opposite: friendly and hostile, equivocal and explicit, compete and support, hamper and help, important and trivial, haughty and modest, dearth and abundance, advanced and retreated, contempt and admiration, covering and exposing, ecstasy and depression, celebrated and inglorious, lawful and illicit, fertile and barren (asked both ways), support and refute, joyless and blissful.",
      authoredExample: {
        prompt:
          "Select the ANTONYM of the underlined word.\nThe minister gave a \\(\\underline{\\text{vague}}\\) answer that told the reporters nothing.\n(a) hazy (b) unclear (c) precise (d) loud",
        steps: [
          "In the sentence, vague means not clear, so the answer told them nothing.",
          "Hazy and unclear mean the same as vague: strike them out.",
          "Loud is about sound, not clarity: strike it out.",
          "Precise remains. 'A precise answer' reverses the meaning and still makes sense.",
        ],
        answer: "(c) precise",
      },
      pyqExampleId: "2dd42bbe-6595-4e36-afd9-65b7ef98cae4",
      selfCheckExample: {
        prompt:
          "Select the ANTONYM of the underlined word.\nThe old bridge was \\(\\underline{\\text{sturdy}}\\) enough to carry loaded trucks.\n(a) strong (b) solid (c) flimsy (d) tall",
        steps: [
          "Sturdy means strongly built. Strong and solid are synonyms: strike them out.",
          "Tall is about height. Flimsy (weak, easily broken) is the opposite.",
        ],
        answer: "(c) flimsy",
      },
      practiceSet: [
        {
          prompt: "Choose the antonym of the underlined word: The climbers began to \\(\\underline{\\text{ascend}}\\) the hill at dawn. (a) climb (b) descend (c) rise (d) walk",
          answer: "(b) descend",
          method: "Climb and rise are synonyms of ascend; walk is unrelated.",
        },
        {
          prompt: "Choose the antonym of the underlined word: He was \\(\\underline{\\text{reluctant}}\\) to speak at the meeting. (a) unwilling (b) hesitant (c) eager (d) silent",
          answer: "(c) eager",
          method: "Unwilling and hesitant mean the same as reluctant.",
        },
        {
          prompt: "Fill the blank with the antonym of the underlined word: A few guests were \\(\\underline{\\text{punctual}}\\), but most arrived ______. (a) early (b) late (c) together (d) happy",
          answer: "(b) late",
          method: "Punctual means on time; its reverse is late.",
        },
      ],
      traps: [
        {
          title: "A milder feeling is not the opposite",
          body: "For a strong word, choose the equally strong reverse. Ecstasy (overwhelming joy) is opposed by depression, not by disappointment, which is only a mild sadness.",
        },
        {
          title: "The opposite of compete is support, not attack",
          body: "To compete is to strive against a rival, so attack is close to it in spirit. The reverse is to work alongside and help, which SSC keyed as support.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevoan-plain",
      name: "Common opposites asked alone",
      intuition:
        "These are everyday words, and most students know them. Marks are lost only when the eye jumps to an option that is strongly linked to the word, which is very often its synonym. Learn each word with its keyed opposite and with the near-synonym SSC put beside it.",
      definition:
        "Groups that make these easier to remember:\n" +
        "- **Size and amount:** enormous and minute, abundance and scarcity, cramped and spacious, amplify and reduce.\n" +
        "- **Worth and importance:** important and trivial, trivial and essential, merit and fault, glory and shame, futile and effective.\n" +
        "- **Rules and judgement:** forbidden and allowed, lenient and strict, innocent and guilty, innocuous and harmful, adverse and propitious.\n" +
        "- **Time and energy:** transient and permanent, sluggish and rapid, retired and active, apathy and enthusiasm.\n" +
        "- **People and feeling:** enemy and friend, generous and mean, timid and audacious, intimate and distant, abandon and adopt.",
      table: {
        columns: ["Word", "Meaning", "SSC's opposite", "Synonym used as bait", "Asked in"],
        rows: [
          { cells: ["Cramped", "Having too little room", "Spacious", "Crammed", "2024"] },
          { cells: ["Transient", "Lasting a short time", "Permanent", "Transitory", "2024"] },
          { cells: ["Forbidden", "Not allowed", "Allowed", "Banned", "2024"] },
          { cells: ["Enormous", "Very large", "Minute", "Tremendous", "2024"] },
          { cells: ["Abundance", "A very large quantity", "Scarcity", "Prosperity", "2024"] },
          { cells: ["Abandon", "Give up or leave behind", "Adopt", "Surrender", "2024"] },
          { cells: ["Lenient", "Mild in punishing", "Strict", "Kind", "2024"] },
          { cells: ["Timid", "Easily frightened", "Audacious", "Resolute (a weaker opposite)", "2024"] },
          { cells: ["Enemy", "A person who opposes you", "Friend", "Attacker", "2024"] },
          { cells: ["Sluggish", "Slow and inactive", "Rapid", "Lethargic", "2024"] },
          { cells: ["Innocent", "Not guilty", "Guilty", "Righteous", "2024"] },
          { cells: ["Adverse", "Unfavourable, harmful", "Propitious", "Critical (unrelated)", "2024"] },
          { cells: ["Generous", "Ready to give freely", "Mean", "Considerate", "2024"] },
          { cells: ["Merit", "A good quality", "Fault", "Result (unrelated)", "2024"] },
          { cells: ["Important", "Of great value", "Trivial", "Significant", "2024"] },
          { cells: ["Trivial", "Of little importance", "Essential", "Vain (unrelated)", "2024"] },
          { cells: ["Glory", "Great honour and fame", "Shame", "Honour", "2024"] },
          { cells: ["Amplify", "Make larger or stronger", "Reduce", "Magnify", "2025"] },
          { cells: ["Futile", "Producing no result", "Effective", "Pointless", "2025"] },
          { cells: ["Retired", "Having stopped working", "Active", "Idle", "2025"] },
          { cells: ["Intimate", "Very close, personal", "Distant", "Familiar", "2025"] },
          { cells: ["Apathy", "Lack of interest or feeling", "Enthusiasm", "Indifference", "2025"] },
          { cells: ["Innocuous", "Harmless", "Harmful", "Benign", "2025"] },
        ],
      },
      pyqExampleId: "47d2b3da-bbfd-4674-b66b-d2117793682a",
      selfCheckExample: {
        prompt: "Choose the antonym of 'lenient'. (a) Gentle (b) Strict (c) Kind (d) Noisy",
        steps: [
          "Lenient means mild in punishing or judging. Gentle and kind are close to it.",
          "Strict is the reverse; noisy is unrelated.",
        ],
        answer: "(b) Strict",
      },
      practiceSet: [
        { prompt: "Give the antonym SSC keyed for 'transient'.", answer: "Permanent" },
        { prompt: "Give the antonym SSC keyed for 'adverse'.", answer: "Propitious (favourable)" },
        { prompt: "Which is the antonym of 'apathy': enthusiasm or indifference?", answer: "Enthusiasm (indifference is a synonym)" },
        { prompt: "Give the antonym SSC keyed for 'abandon'.", answer: "Adopt" },
      ],
      traps: [
        {
          title: "Trivial was asked both ways",
          body: "SSC asked the antonym of important (trivial) and the antonym of trivial (essential). Learn the pair in both directions, since the key changes with the given word.",
        },
        {
          title: "Propitious, not averse, sits opposite adverse",
          body: "Adverse conditions are unfavourable, so the reverse is propitious (favourable, likely to bring success). Do not be pulled by a look-alike such as averse, which describes an unwilling person, not a situation.",
        },
        {
          title: "Minute here means tiny",
          body: "Read as 'my-NEWT', minute means very small, the opposite of enormous. Do not reject it because you read it as a unit of time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevoan-rare",
      name: "Harder opposites from the 2025 shifts",
      intuition:
        "Every one of these seventeen came from the 2025 shifts, set as a bold word or a short 'What is the antonym of ...?' line. The three bait options are usually all synonyms of each other, so if you can see that three options agree, the fourth is the opposite even when the given word is new to you.",
      definition:
        "Groups that help:\n" +
        "- **Speech:** garrulous (talkative) and quiet, laconic (using few words) and wordy, tacit (unspoken) and explicit.\n" +
        "- **Secret and known:** surreptitious and overt, esoteric and common, veracity and falsehood, chicanery and honesty.\n" +
        "- **Mood and state:** sanguine (hopeful) and melancholic, somnolent (sleepy) and awake, felicitous and unfortunate.\n" +
        "- **Quality and harm:** sublime and mediocre, deleterious and harmless, noisome (foul-smelling) and fragrant.\n" +
        "- **People and money:** parsimonious and generous, reprobate and virtuous, disgracers and honorees, concomitant (going together) and separate.",
      table: {
        columns: ["Word", "Meaning", "SSC's opposite", "Synonym used as bait", "Asked in"],
        rows: [
          { cells: ["Noisome", "Having an offensive smell", "Fragrant", "Rancid", "2025"] },
          { cells: ["Concomitant", "Occurring together with", "Separate", "Related", "2025"] },
          { cells: ["Parsimonious", "Extremely unwilling to spend", "Generous", "Frugal", "2025"] },
          { cells: ["Esoteric", "Known only to a few", "Common", "Arcane", "2025"] },
          { cells: ["Sublime", "Of the highest excellence", "Mediocre", "Exalted", "2025"] },
          { cells: ["Disgracers", "People who bring shame", "Honorees", "Insulters", "2025"] },
          { cells: ["Felicitous", "Apt; fortunate", "Unfortunate", "Appropriate", "2025"] },
          { cells: ["Surreptitious", "Done in secret", "Overt", "Furtive", "2025"] },
          { cells: ["Veracity", "Truthfulness", "Falsehood", "Accuracy", "2025"] },
          { cells: ["Somnolent", "Sleepy, drowsy", "Awake", "Lethargic", "2025"] },
          { cells: ["Deleterious", "Harmful", "Harmless", "Toxic", "2025"] },
          { cells: ["Tacit", "Understood without being said", "Explicit", "Implicit", "2025"] },
          { cells: ["Garrulous", "Too talkative", "Quiet", "Loquacious", "2025"] },
          { cells: ["Laconic", "Using very few words", "Wordy", "Clipped", "2025"] },
          { cells: ["Sanguine", "Hopeful and cheerful", "Melancholic", "Buoyant", "2025"] },
          { cells: ["Chicanery", "Trickery to deceive", "Honesty", "Subterfuge", "2025"] },
          { cells: ["Reprobate", "An immoral person", "Virtuous", "Rakish", "2025"] },
        ],
      },
      pyqExampleId: "bebc265e-92e6-40db-9de2-710f070aed85",
      selfCheckExample: {
        prompt: "Choose the antonym of 'laconic'. (a) Brief (b) Terse (c) Wordy (d) Clipped",
        steps: [
          "Laconic means using very few words. Brief, terse and clipped all agree with it.",
          "The odd one out is wordy, the opposite.",
        ],
        answer: "(c) Wordy",
      },
      practiceSet: [
        { prompt: "Give the antonym SSC keyed for 'sanguine'.", answer: "Melancholic" },
        { prompt: "What does 'noisome' mean, and what is its opposite?", answer: "Foul-smelling; its opposite is fragrant" },
        { prompt: "Give the antonym SSC keyed for 'tacit'.", answer: "Explicit" },
        { prompt: "Give the antonym SSC keyed for 'parsimonious'.", answer: "Generous" },
      ],
      traps: [
        {
          title: "Noisome has nothing to do with noise",
          body: "Noisome means foul-smelling. A student who reads it as noisy will hunt for a word like silent, but SSC's opposite was fragrant.",
        },
        {
          title: "Implicit is a synonym of tacit, not its opposite",
          body: "Tacit and implicit both mean understood without being said. The opposite is explicit, stated clearly. Implicit and explicit look like a pair, so the eye wrongly grabs either.",
        },
        {
          title: "Sanguine is not about blood here",
          body: "In modern use sanguine means hopeful and cheerful. Its opposite is melancholic, so do not hunt for a word about blood or colour.",
        },
      ],
    },
  ],
};
