import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_EVO_SPELLING_NOTE: SubtopicNote = {
  subtopicName: "Spelling",
  title: "Spelling",
  oneLineDefinition:
    "Finding the correctly or wrongly spelt word among four, inside a sentence, or in one part of a sentence, and knowing the letter rule behind it.",
  whyItMatters:
    "Fifty-six questions in the bank, 18 from the 2024 shifts and 38 from the 2025 shifts, and 45 of them are EASY. The errors repeat a small set of patterns (a letter doubled or not, a vowel changed, a silent letter lost, a wrong ending), so learning the patterns pays more than learning words one by one.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslevosp-spot",
      name: "Spotting the error in a sentence or a segment",
      intuition:
        "When the misspelt word hides in a sentence, you do not need to check every word. Short everyday words are almost never the target. Go straight to the longest or least common word, and test it against its root.",
      definition:
        "The formats SSC uses, and the fast move for each:\n" +
        "- **An underlined misspelt word, four spellings to choose from.** Build the word from its root: re + consider, under + rated, scandal + ous.\n" +
        "- **A sentence split into parts or segments.** Skip the small words; check only the long ones.\n" +
        "- **Four sentences using the same word.** Six questions, all from the 2025 shifts, did this. Three sentences spell the word one way and one differs, so compare the four spellings letter by letter; the odd one out is the error.\n\n" +
        "Rules that settle most of these:\n" +
        "- **i before e, except after c:** piece, field, grief; but receive, ceiling.\n" +
        "- **Keep the root whole:** under + rated has two r's; re + consider keeps 'consider'.\n" +
        "- **Double the last consonant when the stress falls on it:** occur becomes occurred, refer becomes referred.",
      authoredExample: {
        prompt:
          "Which sentence contains a misspelt word?\n(a) She will definitely come tomorrow.\n(b) He is definately going to be late.\n(c) It is definitely true.\n(d) We definitely agree with you.",
        steps: [
          "All four sentences use the same word, so compare only that word.",
          "Three spell it d-e-f-i-n-i-t-e-l-y; option (b) has '-ately'.",
          "Check against the root: the word comes from 'definite', so it keeps '-ite-'. Option (b) is wrong.",
        ],
        answer: "(b)",
      },
      pyqExampleId: "e5d35c5d-e0fc-462d-8c8f-f984157e179a",
      selfCheckExample: {
        prompt: "Identify the segment that contains a spelling error: The goverment / announced a new / scheme for / small farmers.",
        steps: [
          "The short words are fine; the long words are 'goverment', 'announced', 'scheme' and 'farmers'.",
          "The root is 'govern', plus '-ment', so the word is government. The first segment has the error.",
        ],
        answer: "The goverment (correct spelling: government)",
      },
      practiceSet: [
        { prompt: "Correct the spelling: occured", answer: "occurred", method: "The stress falls on '-cur', so the r doubles before '-ed'." },
        { prompt: "Correct the spelling: beleive", answer: "believe", method: "i before e when there is no c before it." },
        { prompt: "Correct the spelling: reciept", answer: "receipt", method: "After c, the e comes first." },
        { prompt: "Correct the spelling: unnecesary", answer: "unnecessary", method: "Keep the root whole: un + necessary (one c, double s)." },
      ],
      traps: [
        {
          title: "Do not read every word",
          body: "In a sentence or segment question, a short common word is very rarely the misspelt one. Checking every word wastes time; go to the long and rare words first.",
        },
        {
          title: "Receive breaks the rule only because of the c",
          body: "i before e is the usual order (believe, piece). After c it turns round (receive, ceiling). 'Recieve' was SSC's misspelling in the 2024 shifts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevosp-double",
      name: "Doubled and single letters",
      intuition:
        "Many spelling errors in the bank are a letter that should be doubled and is not, or one doubled that should not be. Ask of each long word: which letter here is doubled, and which is single?",
      definition:
        "Patterns to fix in memory:\n" +
        "- **From the root:** commend has two m's, so commendation does too; omit has one m, so omission does too.\n" +
        "- **Two pairs in one word:** accessories (cc and ss), questionnaire (nn), recession (ss only).\n" +
        "- **Single where you expect double:** adulteration (one d, one l), illusion keeps its ll but has one s.",
      table: {
        columns: ["Correct spelling", "SSC's wrong form", "Letter rule", "Asked in"],
        rows: [
          { cells: ["Commendation", "Comendation", "Double m, as in commend", "2024"] },
          { cells: ["Illusion", "Ilusion", "Double l, then -sion", "2024"] },
          { cells: ["Omission", "Ommision", "One m, double s, from omit", "2024"] },
          { cells: ["Recession", "Recission", "One c, then double s", "2025"] },
          { cells: ["Questionnaire", "Questionair", "Double n, ending -aire", "2025"] },
          { cells: ["Accessories", "Accesories", "Double c and double s", "2025"] },
          { cells: ["Adulteration", "Addulturation", "One d, one l, then -teration", "2025"] },
        ],
      },
      pyqExampleId: "d3fc104b-7fcb-4177-aa25-105db4badc11",
      selfCheckExample: {
        prompt: "Choose the correctly spelt word. (a) Comission (b) Omission (c) Ommission (d) Omision",
        steps: [
          "Omission comes from omit, which has one m, and takes a double s.",
          "Only (b) has one m and two s's. (Commission, a different word, has two m's.)",
        ],
        answer: "(b) Omission",
      },
      practiceSet: [
        { prompt: "How many m's in 'commendation'?", answer: "Two" },
        { prompt: "Correct the spelling: accesories", answer: "accessories" },
        { prompt: "Correct the spelling: recesion", answer: "recession" },
        { prompt: "Which letters are doubled in 'questionnaire'?", answer: "Only the n" },
      ],
      traps: [
        {
          title: "Omission and commission do not match",
          body: "Commission has two m's; omission has one, because it comes from omit. Copying the double m from one to the other is a common slip.",
        },
        {
          title: "Questionnaire is not 'questionair'",
          body: "The word keeps its French ending: a double n and '-aire'. Questionair and questionere were SSC's wrong forms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevosp-vowels",
      name: "Vowels, endings and silent letters",
      intuition:
        "The other common errors keep the letters' count right but change a vowel, pick the wrong ending, or drop a letter you do not hear. Saying the word slowly in syllables usually exposes the wrong vowel; the silent letters you simply have to learn.",
      definition:
        "The patterns:\n" +
        "- **A vowel that changes from the root:** pronounce loses its o in pronunciation; humour loses its u in humorous; maintain becomes maintenance.\n" +
        "- **Endings:** perseverance (-ance, not -ence); curable (drop the e of cure, then -able); advertisement (keep the e of advertise before -ment).\n" +
        "- **Silent letters:** gnaw (g), psychology (p), arraign (g, as in campaign), cholera (h after c).\n" +
        "- **Letters that are not there:** privilege has no d; refrigerator has no d, though fridge does.\n" +
        "- **From another word:** minuscule comes from minus, not mini; sacrilegious comes from sacrilege, not religious.",
      table: {
        columns: ["Correct spelling", "SSC's wrong form", "Letter rule", "Asked in"],
        rows: [
          { cells: ["Advertisement", "Advertisment", "Keep the e of advertise", "2024"] },
          { cells: ["Encroach", "Encraoch", "-oach, as in coach", "2024"] },
          { cells: ["Marijuana", "Marijuena", "Ends -uana", "2024"] },
          { cells: ["Pronunciation", "Pronounciation", "The o of pronounce drops", "2024"] },
          { cells: ["Enthusiasm", "Enthusiam", "Ends -siasm", "2025"] },
          { cells: ["Jaundice", "Jaundise", "Ends -dice", "2025"] },
          { cells: ["Perseverance", "Perseverence", "Ends -ance", "2025"] },
          { cells: ["Palate", "Palete", "Ends -ate", "2025"] },
          { cells: ["Minuscule", "Miniscule", "minu-, from minus", "2025"] },
          { cells: ["Humorous", "Humorious", "humour drops its u, then -ous", "2025"] },
          { cells: ["Gnawing", "Knawing", "Silent g", "2025"] },
          { cells: ["Rancorous", "Rancoros", "Ends -orous", "2025"] },
          { cells: ["Quarantine", "Quarentine", "qua-ran-tine", "2025"] },
          { cells: ["Curable", "Cureable", "Drop the e of cure before -able", "2025"] },
          { cells: ["Sacrilegious", "Sacreligious", "From sacrilege, not religious", "2025"] },
          { cells: ["Secretariat", "Secretarite", "Ends -iat", "2025"] },
          { cells: ["Maintenance", "Maintainance", "main-te-nance, unlike maintain", "2025"] },
          { cells: ["Jovial", "Joviel", "Ends -ial", "2025"] },
          { cells: ["Psychology", "Psycology", "Silent p, then ch", "2025"] },
          { cells: ["Arraign", "Arrain", "Silent g, as in campaign", "2025"] },
          { cells: ["Privilege", "Priviledge", "No d anywhere", "2025"] },
          { cells: ["Refrigerator", "Refridgerator", "No d, though fridge has one", "2025"] },
          { cells: ["Cholera", "Chorlla", "ch sounds like k; one l", "2025"] },
        ],
      },
      pyqExampleId: "7d44309b-c857-4f56-a209-8691da2b133f",
      selfCheckExample: {
        prompt: "Choose the correctly spelt word. (a) Pronounciation (b) Pronunciation (c) Pronunsiation (d) Pronuntiation",
        steps: [
          "The verb is pronounce, but the noun drops the o: pro-nun-ci-a-tion.",
          "Only (b) has that form.",
        ],
        answer: "(b) Pronunciation",
      },
      practiceSet: [
        { prompt: "Correct the spelling: perseverence", answer: "perseverance" },
        { prompt: "Which is right: minuscule or miniscule?", answer: "Minuscule (from minus)" },
        { prompt: "Correct the spelling: refridgerator", answer: "refrigerator" },
        { prompt: "Which letter is silent in 'arraign'?", answer: "The g" },
      ],
      traps: [
        {
          title: "Maintain does not give maintainance",
          body: "The verb is maintain, but the noun is maintenance: the 'ai' becomes 'e'. Maintainance, maintanence and maintanance were all SSC's wrong forms.",
        },
        {
          title: "Sacrilegious is not about religion",
          body: "It comes from sacrilege, so the i comes before the l and the e after it: sac-ri-le-gious. Spelling it like religious (sacreligious) is the trap.",
        },
        {
          title: "Privilege has no d",
          body: "Priviledge was SSC's wrong form in the 2025 shifts, and privvilege in the 2024 shifts. The word is p-r-i-v-i-l-e-g-e: single letters throughout.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslevosp-long",
      name: "Long and borrowed words in a blank",
      intuition:
        "The 2025 shifts added a new format: a sentence with a blank and four spellings of one long, rare word (stoichiometric, chiaroscuro, grandiloquence). Break the word into the pieces it is built from; the wrong forms nearly always swap two vowels or drop one.",
      definition:
        "How to break them:\n" +
        "- **Science words** join known pieces: stoichio + metric, strati (layer) + graphic, hemoglobin + o + pathy.\n" +
        "- **Borrowed words** keep their own spelling: chiaroscuro (Italian chiaro, light, + scuro, dark), jejune, insouciant (French).\n" +
        "- **Latin builds:** grandiloquence is grandis (grand) + loqui (speak), so the middle is '-ilo-'.",
      table: {
        columns: ["Correct spelling", "SSC's wrong form", "How it is built", "Asked in"],
        rows: [
          { cells: ["Hemoglobinopathy", "Hemaglobinopathy", "hemoglobin + o + pathy", "2025"] },
          { cells: ["Stoichiometric", "Stiochiometric", "stoi + chio + metric", "2025"] },
          { cells: ["Stratigraphic", "Stratographic", "strati (layer) + graphic", "2025"] },
          { cells: ["Chiaroscuro", "Chairoscuro", "chiaro (light) + scuro (dark)", "2025"] },
          { cells: ["Insouciant", "Insocant", "in-sou-ci-ant", "2025"] },
          { cells: ["Jejune", "Jejuen", "j-e-j-u-n-e", "2025"] },
          { cells: ["Grandiloquence", "Grandilquence", "grand + i + loquence", "2025"] },
        ],
      },
      pyqExampleId: "d2859d39-54ca-4cc5-b8d1-9a62d799699b",
      selfCheckExample: {
        prompt: "Fill in the blank with the correctly spelt word: The painting is famous for its ________ of light and shade. (a) chairoscuro (b) chiaroscuro (c) chiaroscouro (d) chiarscuro",
        steps: [
          "The word is chiaro (light) plus scuro (dark).",
          "Only (b) keeps 'chia-' and '-scuro' unchanged.",
        ],
        answer: "(b) chiaroscuro",
      },
      practiceSet: [
        { prompt: "Correct the spelling: stratographic", answer: "stratigraphic", method: "strati (layer) + graphic." },
        { prompt: "Correct the spelling: jejuen", answer: "jejune" },
        { prompt: "Correct the spelling: stiochiometric", answer: "stoichiometric" },
      ],
      traps: [
        {
          title: "Chiaroscuro starts with 'chia', not 'chai'",
          body: "The Italian chiaro (light) gives 'chia-'. Chairoscuro and chairoscouro, which swap the vowels, were SSC's wrong forms.",
        },
        {
          title: "Stratigraphic takes an i, not an o",
          body: "It comes from strata (layers of rock), with the joining vowel i: stratigraphic. Stratographic looks natural but is wrong.",
        },
      ],
    },
  ],
};
