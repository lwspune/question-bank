import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EVO_SYNONYMS_NOTE: SubtopicNote = {
  subtopicName: "Synonyms",
  title: "Synonyms",
  oneLineDefinition:
    "Picking the option that means the same as a given word, whether the word stands alone or sits underlined inside a sentence.",
  whyItMatters:
    "Forty questions in the bank, 24 from the 2024 shifts and 16 from the 2025 shifts, and 32 of them are EASY. Seventeen of the forty set the word inside a sentence, so the sentence itself often tells you the meaning if you read it before the options.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslevosy-context",
      name: "A synonym inside a sentence: make your own word first",
      intuition:
        "When the word sits in a sentence, the sentence has already done half the work. Cover the options, read the line, and say in your own words what the underlined word must mean there. Then the right option is the one that matches your word, not the one that merely sounds clever.",
      definition:
        "The steps, in this order:\n" +
        "- **Read the whole sentence first.** Ask what the underlined (or bracketed) word is doing: describing a person, a thing, an action?\n" +
        "- **Make your own word.** Before looking, think of a plain word that would fit the slot with the same meaning.\n" +
        "- **Put each option into the slot.** Drop any option that turns the sentence around (an opposite) and any that changes what is being said.\n" +
        "- **Beware the option that fits but does not match.** A word can sit happily in the sentence and still not mean the underlined word. 'Happiness' fits 'filled with ___' but is not a synonym of amazement.\n\n" +
        "Sentence pairs SSC has asked: spacious and roomy, reliable and dependable, conspicuous and noticeable, vivacious and energetic, calculating and manipulative, ghastly and gruesome, shamefacedly and embarrassedly, sarcasm and mockery, self-possessed and composed, obtainable and accessible, remarkable and astounding, antique and ancient, danger and hazard, amazement and astonishment, parade and procession, swap and exchange, clever and intelligent.",
      authoredExample: {
        prompt:
          "Select the synonym of the underlined word.\nThe guide gave a \\(\\underline{\\text{lucid}}\\) account of how the fort was built, and even the children followed it.\n(a) muddled (b) clear (c) lengthy (d) costly",
        steps: [
          "Read the sentence: even the children followed the account, so it was easy to understand.",
          "Own word before the options: 'easy to follow', that is, clear.",
          "Muddled is the opposite. Lengthy and costly could describe an account but say nothing about how easy it was to follow.",
          "Clear matches the word we made, so it is the synonym.",
        ],
        answer: "(b) clear",
      },
      pyqExampleId: "3b9bfc0c-a311-461b-b0a9-2ffc0085f497",
      selfCheckExample: {
        prompt:
          "Select the synonym of the underlined word.\nThe shop sells only \\(\\underline{\\text{genuine}}\\) leather bags, never plastic copies.\n(a) fake (b) real (c) heavy (d) cheap",
        steps: [
          "The sentence contrasts the bags with plastic copies, so genuine means not a copy.",
          "Fake is the opposite; heavy and cheap fit the slot but change the meaning.",
        ],
        answer: "(b) real",
      },
      practiceSet: [
        {
          prompt: "Choose the synonym of the underlined word: The judge stayed \\(\\underline{\\text{impartial}}\\) and listened to both sides equally. (a) fair (b) biased (c) angry (d) silent",
          answer: "(a) fair",
          method: "Listening to both sides equally means taking no side. Biased is the opposite.",
        },
        {
          prompt: "Choose the synonym of the underlined word: The village is so \\(\\underline{\\text{remote}}\\) that the bus comes only once a week. (a) crowded (b) faraway (c) modern (d) noisy",
          answer: "(b) faraway",
          method: "A bus once a week tells you the place is far from everything.",
        },
        {
          prompt: "Choose the synonym of the underlined word: Ravi was \\(\\underline{\\text{frugal}}\\) and saved every rupee he could. (a) thrifty (b) careless (c) wealthy (d) lazy",
          answer: "(a) thrifty",
          method: "Saving every rupee describes a careful spender. Wealthy fits the slot but does not mean careful.",
        },
      ],
      traps: [
        {
          title: "An option that fits the slot is not always a synonym",
          body: "SSC often adds an option that makes a sensible sentence but has a different meaning (happiness for amazement, darkness for parade). Check the meaning of the underlined word, not only whether the sentence reads well.",
        },
        {
          title: "Calculating is not the same as cold",
          body: "In a line like 'a cold and calculating woman', cold already covers lack of feeling. Calculating adds scheming to get what one wants, so its synonym is manipulative, not callous or unsympathetic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevosy-plain",
      name: "Common words asked on their own",
      intuition:
        "Most of these are words you meet in newspapers. SSC sets them with one option that means the reverse, so the quickest check is to ask of each option: same, opposite, or unrelated?",
      definition:
        "How SSC builds these four options:\n" +
        "- **One synonym** (the key).\n" +
        "- **One opposite** placed as bait: awful beside wonderful, public beside confidential, stay beside abscond.\n" +
        "- **Two unrelated words**, sometimes chosen because they look or sound like the given word (applied and allied beside appalled).\n\n" +
        "So once you have found the opposite and the look-alikes, the key is usually the only word left.",
      table: {
        columns: ["Word", "Meaning", "SSC's answer", "Bait option", "Asked in"],
        rows: [
          { cells: ["Wonderful", "Extremely good", "Amazing", "Awful", "2024"] },
          { cells: ["Magnificent", "Grand and impressive", "Splendid", "Humble", "2024"] },
          { cells: ["Confidential", "Meant to be kept private", "Secret", "Public", "2024"] },
          { cells: ["Competent", "Able to do a job well", "Qualified", "Unskilled", "2024"] },
          { cells: ["Interpret", "Explain the meaning of", "Clarify", "Complicate", "2024"] },
          { cells: ["Retract", "Take back a statement or offer", "Revoke", "Implement", "2024"] },
          { cells: ["Indigenous", "Native to a place", "Aboriginal", "Artificial", "2024"] },
          { cells: ["Abscond", "Run away secretly, often from the law", "Flee", "Stay", "2024"] },
          { cells: ["Alert", "Watchful, quick to notice", "Vigilant", "Dull", "2024"] },
          { cells: ["Injustice", "Unfair treatment", "Discrimination", "Equality", "2024"] },
          { cells: ["Appalled", "Shocked and disgusted", "Disgusted", "Applied", "2024"] },
          { cells: ["Erudite", "Having great learning", "Educated", "Humble", "2024"] },
          { cells: ["Surrender", "Give in, give up control", "Yield", "Resist", "2025"] },
          { cells: ["Eternal", "Lasting for ever", "Infinite", "Fleeting", "2025"] },
        ],
      },
      pyqExampleId: "d1d965ab-a998-4447-aaf5-88bf96cbc138",
      selfCheckExample: {
        prompt: "Choose the synonym of 'retract'. (a) Withdraw (b) Carry out (c) Repeat (d) Print",
        steps: [
          "To retract is to take back something said or offered.",
          "Carry out is close to the opposite (SSC's bait was implement); repeat and print are unrelated.",
        ],
        answer: "(a) Withdraw",
      },
      practiceSet: [
        { prompt: "Give the synonym SSC keyed for 'indigenous'.", answer: "Aboriginal (native to a place)" },
        { prompt: "Give a one-word synonym of 'abscond'.", answer: "Flee" },
        { prompt: "Which of these is the synonym of 'alert': vigilant or dull?", answer: "Vigilant" },
        { prompt: "Give the synonym SSC keyed for 'erudite'.", answer: "Educated (having great learning)" },
      ],
      traps: [
        {
          title: "Appalled has nothing to do with applying",
          body: "Appalled means shocked and disgusted. SSC put applied and allied beside it because they look alike. Read the meaning, not the shape of the word.",
        },
        {
          title: "Humble is not a synonym of erudite or magnificent",
          body: "Humble was the bait beside both words. An erudite person is learned, which says nothing about modesty, and magnificent means grand, close to the opposite of humble.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevosy-rare",
      name: "Harder words asked alone",
      intuition:
        "The 2025 shifts added rare words in bold with no sentence to help (pellucid, palimpsestic, epistemic). You cannot work these out on the day, so learn each one with a single partner word. Eight of these nine came from the 2025 shifts.",
      definition:
        "Ways to get a rare word in a few seconds:\n" +
        "- **Learn the pair, not a long definition.** Turgid and inflated, abrogate and repeal: one partner word each is enough to spot the key.\n" +
        "- **Use the odd one out.** When three options share one sense (concise, simple and plain beside turgid), the fourth option is usually the key.\n" +
        "- **Watch the related but wrong.** A palimpsest is writing that was partly erased but still shows through, so erased is the trap and layered is the answer.",
      table: {
        columns: ["Word", "Meaning", "SSC's answer", "Bait option", "Asked in"],
        rows: [
          { cells: ["Provenance", "The place of origin of an object, its recorded history", "Origin", "Fabrication", "2025"] },
          { cells: ["Epistemic", "To do with knowledge", "Knowledge-related", "Physical", "2025"] },
          { cells: ["Palimpsestic", "Having layers, with older traces still visible", "Layered", "Erased", "2025"] },
          { cells: ["Pellucid", "Perfectly clear, easy to see through or understand", "Clear", "Obscure", "2025"] },
          { cells: ["Turgid", "Swollen; of writing, pompous", "Inflated", "Concise", "2025"] },
          { cells: ["Abrogate", "Cancel a law or agreement officially", "Repeal", "Enact", "2025"] },
          { cells: ["Diffident", "Shy, lacking confidence", "Timid", "Confident", "2025"] },
          { cells: ["Querulous", "Complaining in a whining way", "Complaining", "Contented", "2025"] },
          { cells: ["Sceptical", "Doubtful, not easily convinced", "Incredulous", "Garrulous", "2024"] },
        ],
      },
      pyqExampleId: "b68a3133-411f-45bc-a2b9-242ecfa2c234",
      selfCheckExample: {
        prompt: "Choose the synonym of 'abrogate'. (a) Introduce (b) Cancel (c) Support (d) Discuss",
        steps: [
          "To abrogate a law is to cancel or repeal it officially.",
          "Introduce and support point the other way; discuss is unrelated.",
        ],
        answer: "(b) Cancel",
      },
      practiceSet: [
        { prompt: "Give the synonym SSC keyed for 'turgid'.", answer: "Inflated" },
        { prompt: "Give a one-word synonym of 'diffident'.", answer: "Timid (shy, lacking confidence)" },
        { prompt: "What does 'provenance' mean?", answer: "The origin of something, where it came from" },
        { prompt: "Which of these means 'querulous': complaining or contented?", answer: "Complaining" },
      ],
      traps: [
        {
          title: "Diffident is not different",
          body: "Diffident means shy and unsure of oneself, so its synonym is timid. It is not a spelling of different, and confident is its opposite.",
        },
        {
          title: "Sceptical is not stoic",
          body: "A sceptical person doubts what is said, so the synonym is incredulous. Stoic means bearing pain without complaint, a different idea that SSC placed beside it.",
        },
      ],
    },
  ],
};
