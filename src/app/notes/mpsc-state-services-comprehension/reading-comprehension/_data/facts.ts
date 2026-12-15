import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_FACTS_NOTE: SubtopicNote = {
  subtopicName: "Stated Facts and Details",
  title: "Stated Facts and Details",
  oneLineDefinition:
    "Questions whose answer is written in the passage: a name, a number, a date, a place or a plain claim, sometimes in other words, sometimes one small step away.",
  whyItMatters:
    "The largest single kind of question in the bank. Each one is a free mark if you find the right line and do not let what you already know overrule it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcfa-locate",
      name: "Find the line that answers",
      intuition:
        "Take the one key word of the question (a name, a year, a scheme), find it in the passage, and read the sentence around it. The answer sits there.",
      definition:
        "- Pick the **anchor**: the rarest word in the question, such as **PM-Kisan**, **Basov** or **coral**.\n" +
        "- Scan the passage for that word, then read the **whole sentence** and the one after it.\n" +
        "- Match the option to that sentence, word for word where you can.\n" +
        "- Most passages are printed in English and Marathi (मराठी): read whichever is quicker for you and check a doubtful word in the other.",
      table: {
        columns: ["Question", "The line that answers it"],
        rows: [
          { cells: ["First PM-Kisan instalment, December 2018 to March 2019, was worth", "Rs 14,055 crore, paid to about 70.2 million farmers"], pyqExampleId: "6d7829cc-fd7d-4d02-8b6f-b2943d6d4fb1" },
          { cells: ["Who got the Nobel Prize for the laser", "Townes, Basov and Prokhorov in 1958; the option names Basov and Prokhorov"], pyqExampleId: "b7193f7e-c17e-43fa-ad80-dc97d7a1e196" },
          { cells: ["After independence, states were reorganised mainly on the basis of", "Regional languages: the demand for linguistic states"], pyqExampleId: "3ce77ee8-6243-4038-9ae5-351de5d0ca19" },
          { cells: ["Where the largest concentration of coral reefs occurs", "Near the equator, where the water is warmest"], pyqExampleId: "cb51b736-4b04-4fb6-b599-247170ed5773" },
          { cells: ["George, the last Pinta tortoise, had high levels of genes of", "Pinta: the passage names the island"], pyqExampleId: "75f8403a-da26-487d-ac39-0c28fd2fcfdb" },
        ],
      },
      pyqExampleId: "6d7829cc-fd7d-4d02-8b6f-b2943d6d4fb1",
      selfCheckExample: {
        prompt: "A question asks in which year a scheme began. The passage gives two years: 2018 for the scheme and 2019 for its first review. How do you pick?",
        steps: [
          "Find the anchor word, the scheme's name, in the passage.",
          "Read the sentence it sits in: that sentence ties the scheme to its start.",
          "The other year belongs to a different event in a different sentence.",
        ],
        answer: "2018: the year in the sentence that says the scheme began.",
      },
      practiceSet: [
        { prompt: "What is the first thing to look for in the question before you read the passage again?", answer: "Its anchor word: the rarest name, number or term in it" },
      ],
      traps: [
        {
          title: "A number from the wrong sentence",
          body: "Passages on schemes and the economy carry several figures. The wrong options are often **real numbers from the same passage**, attached to a different year or group. Match the figure and its label together.",
        },
        {
          title: "What you know is not what it says",
          body: "On science and history passages an option can be **true in the world but not stated** in the passage, or the passage can say something your textbook words differently. MPSC marks by the passage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcfa-paraphrase",
      name: "The answer in other words",
      intuition:
        "The right option often says what the passage says without using its words. The wrong options borrow the passage's words but change the meaning.",
      definition:
        "- Read the passage line, then say it to yourself in **plain words**.\n" +
        "- Choose the option that keeps the **meaning**, even if it shares few words with the passage.\n" +
        "- Distrust an option that copies a phrase exactly but adds **always**, **only** or a new subject.",
      table: {
        columns: ["Question", "Passage says", "Option that keeps the meaning"],
        rows: [
          { cells: ["Gandhi's main contribution to political education", "The means are as important as the ends", "Our political end should be compatible with the means"], pyqExampleId: "909e2779-884c-432b-a425-47e41c4d2058" },
          { cells: ["When are essential oils fast acting", "They reach the blood faster by inhalation than through the skin or the mouth", "Inhaled"], pyqExampleId: "3e9ad087-5bfe-4a0c-8a81-3d53d489b788" },
          { cells: ["Is the standard of care fixed or not", "The law has fixed the standard of care", "Yes"], pyqExampleId: "9ae17f71-3b42-4d90-9b71-cd6b552b24c5" },
          { cells: ["Which part of a flower cannot be neglected in sexual reproduction", "Pollen grains are made by the stamens, the male organs", "Stamens"], pyqExampleId: "39f6c0f5-23d9-48f4-97ac-d127f23cb233" },
        ],
      },
      pyqExampleId: "909e2779-884c-432b-a425-47e41c4d2058",
      selfCheckExample: {
        prompt: "The passage says: 'No society can ever be self-sufficient.' Which option says the same: (a) Every society trades, (b) No one has everything they need, (c) Trade is harmful?",
        steps: [
          "Self-sufficient means having everything you need yourself.",
          "So 'not self-sufficient' means not having everything you need.",
          "(a) is a result, not the same claim; (c) is not in the line at all.",
        ],
        answer: "(b) No one has everything they need.",
      },
      practiceSet: [
        { prompt: "An option repeats six words of the passage exactly and adds the word 'only'. Is it likely right?", answer: "No: the added 'only' changes the claim; check it against the line" },
      ],
      traps: [
        {
          title: "The copied phrase",
          body: "An option built from the passage's own words feels safe. Read what it **claims**: a copied phrase with one word changed is the commonest wrong option in this paper.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcfa-step",
      name: "One step past the text",
      intuition:
        "Some answers are not printed but follow at once from what is: compare two dates, put a figure into a formula the passage gives, or turn longer into lower.",
      definition:
        "- **Compare**: the passage gives several dates or sizes; the question asks for the latest, the largest or the first.\n" +
        "- **Convert**: longer wavelength means lower frequency; a higher rank means a smaller number.\n" +
        "- **Compute**: science passages give a rule, such as equal equivalents in a titration (\\(N_1V_1 = N_2V_2\\)), and the question needs one line of arithmetic.\n" +
        "- Write the dates or figures on your rough sheet before you choose: it takes ten seconds and prevents a swap.",
      table: {
        columns: ["Question", "The step"],
        rows: [
          { cells: ["Which event is latest in human history, as the passage gives it", "Line up the dates: cave art about 18,000 years ago is the most recent"], pyqExampleId: "eb50a6be-2a23-4b52-8b42-3ab2b64aff5e" },
          { cells: ["Frequency of infrared light compared with violet light", "Infrared has the longer wavelength, so the lower frequency: less"], pyqExampleId: "54da1bc0-5109-4cc0-b0a0-914440ccc69e" },
          { cells: ["25 cm³ of 0.1 N HNO3 reacts with how much 0.25 N KOH", "25 × 0.1 = V × 0.25, so V = 10 cm³"], pyqExampleId: "cca09eb2-55a0-435b-ae6c-e052d63c23f6" },
          { cells: ["Light is generally measured in", "Its wavelengths are tiny, so nanometres and micrometres"], pyqExampleId: "5ec5a021-9ff2-4533-a24c-f5007fd004ed" },
        ],
      },
      pyqExampleId: "eb50a6be-2a23-4b52-8b42-3ab2b64aff5e",
      selfCheckExample: {
        prompt: "The passage says Homo erectus appeared about 1.9 million years ago and Homo habilis about 2.6 million years ago. Which came first?",
        steps: [
          "More years ago means earlier.",
          "2.6 million is more than 1.9 million.",
        ],
        answer: "Homo habilis came first.",
      },
      practiceSet: [
        { prompt: "Wavelength A is longer than wavelength B. Which has the higher frequency?", answer: "B, because frequency falls as wavelength grows" },
      ],
      traps: [
        {
          title: "Years ago runs backwards",
          body: "In dates given as **years ago**, the bigger number is the **earlier** event. Most wrong answers on evolution passages reverse this.",
        },
      ],
    },
  ],
};
