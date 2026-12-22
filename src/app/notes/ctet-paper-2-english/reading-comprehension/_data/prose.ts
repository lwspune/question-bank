import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_RC_PROSE_NOTE: SubtopicNote = {
  subtopicName: "Prose Passage",
  title: "Prose Passage",
  oneLineDefinition:
    "A prose passage question is answered from the lines of the passage: find the line, match its meaning, and judge every statement only by what the passage says.",
  whyItMatters:
    "107 questions, all from Paper II: fourteen from August 2023, fifteen from January 2024, thirteen from July 2024, twenty-four from the two December 2024 papers and forty-one from the three 2026 papers. Sixty-five are easy and forty-two moderate. Every paper sets three prose passages (one in Language I, two in Language II). Fact questions come most often, then sets of statements and Assertion and Reason items, the main idea or a phrase's implied meaning, NOT questions, and now and then a sequence of events.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2ercpr-detail",
      name: "Finding the detail",
      intuition:
        "The answer to a fact question is written in the passage. Your job is to find the line, not to remember the story.",
      definition:
        "- Pick the **key word** in the question: a name, a number, a place, or a cause word such as 'why' or 'because'.\n" +
        "- **Scan** for that word or a word that means the same. Read its sentence, plus the sentence before and the one after.\n" +
        "- Match the **meaning** of that sentence to an option. The right option often says it in other words.\n" +
        "- Answer **only from the passage**. An option that is true in real life but not in the passage is wrong.\n" +
        "- Watch **cause and effect**. 'Why did this happen?' wants the reason the passage gives, not another event from the same paragraph.\n" +
        "- Words such as **only**, **all** and **always** make an option wrong unless the passage says them too.",
      authoredExample: {
        prompt:
          "Passage: 'Every winter the village pond froze, and the children skated on it after school. One year the ice cracked under a heavy cart, and the elders stopped all skating until the cold grew stronger.' Why did the elders stop the skating?",
        options: [
          "The children skated after school",
          "The ice had cracked under a heavy cart",
          "The winter was too long",
          "The pond had dried up",
        ],
        steps: [
          "The key word is 'stopped'. Scan for it: 'the elders stopped all skating'.",
          "Read the same sentence: the stop came after 'the ice cracked under a heavy cart'. That is the reason.",
          "Option A is a fact from the passage but not the reason. Options C and D are not in the passage at all.",
        ],
        answer: "The ice had cracked under a heavy cart",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'Meera saved her pocket money for six months to buy a bicycle, because the bus to her school was always late.' Why did Meera want a bicycle?",
        steps: [
          "The cause word is 'because'. The words after it give the reason.",
          "The reason is the late school bus, not the saving of money, which is how she got the bicycle.",
        ],
        answer: "Because the bus to her school was always late",
      },
      practiceSet: [
        { prompt: "Passage: 'The museum opens at ten, but on Mondays it stays shut for cleaning.' On which day can you not visit the museum?", answer: "Monday" },
        { prompt: "Passage: 'Ravi missed the train because his alarm did not ring.' What made Ravi miss the train?", answer: "His alarm did not ring." },
        { prompt: "The passage says 'The farmers grew rice and wheat.' An option says 'The farmers grew only rice.' Is the option right?", answer: "No. The word 'only' makes it wrong." },
        { prompt: "Passage: 'Bees visit flowers for nectar, and in doing so they carry pollen from one flower to another.' What do bees carry from flower to flower?", answer: "Pollen" },
      ],
      pyqExampleId: "578e56c9-c494-471c-9653-a3759d93bd0d",
      traps: [
        {
          title: "Passage words, wrong link",
          body: "An option can copy words from the passage and still be wrong, because it gives an effect as the cause or joins two facts the passage keeps apart. Check the link, not only the words.",
        },
        {
          title: "No outside knowledge",
          body: "If the passage says birds come 'from various parts of the world', an option naming one country is wrong, even if that country is true in real life.",
        },
        {
          title: "Only and all",
          body: "An option that narrows the passage ('to improve their leadership skills only') or widens it ('all social media') is wrong when the passage says neither.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpr-statements",
      name: "Statement sets and Assertion and Reason",
      intuition:
        "A statement set is two or three small true or false questions. Decide each one alone before you look at the options.",
      definition:
        "- Mark each statement **T** (the passage says it), **F** (the passage says the opposite) or **not stated** (the passage says nothing). A statement that is not stated is incorrect.\n" +
        "- Check the **small words**: always or occasionally, a majority or a few, all or some, before or after. One changed word turns a true line false.\n" +
        "- Watch **reversals**: 'success needs teamwork' is not the same as 'teamwork needs success'.\n" +
        "- Then find the option that matches your marks. Two marks usually leave only one option.\n" +
        "- **Assertion and Reason**: first decide if A is true, then if R is true. Only when both are true, ask whether R explains A. Join them with 'because' (A because R). If the passage supports that sentence, R explains A.\n" +
        "- A true Reason can still fail to explain A. A false Reason explains nothing.",
      authoredExample: {
        prompt:
          "Passage: 'The town library opens at nine and closes at six. Children under ten must come with an adult. Most visitors come at the weekend.' Statements: (a) The library closes at six. (b) Children under ten may come alone. (c) Few people visit at the weekend. Which is correct?",
        options: [
          "Only (a) is correct",
          "(a) and (b) are correct",
          "(b) and (c) are correct",
          "(a), (b) and (c) are all correct",
        ],
        steps: [
          "(a): the passage says it closes at six. T.",
          "(b): children under ten 'must come with an adult', so they may not come alone. F.",
          "(c): 'most visitors come at the weekend', so 'few' reverses it. F.",
          "Only (a) is true. Only option A matches.",
        ],
        answer: "Only (a) is correct",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The village well dried up in May, so the women walked two kilometres to the river for water.' Assertion (A): The women walked to the river for water. Reason (R): The well had dried up. Choose the right relation.",
        steps: [
          "A is stated: they walked to the river. True.",
          "R is stated: the well dried up. True.",
          "Test with because: 'The women walked to the river because the well had dried up.' The passage's 'so' links them exactly this way.",
        ],
        answer: "Both A and R are true, and R is the correct explanation of A",
      },
      practiceSet: [
        { prompt: "Passage: 'Some birds fly south in winter.' Statement: 'All birds fly south in winter.' True or false?", answer: "False. 'Some' is not 'all'." },
        { prompt: "A statement describes something the passage never mentions. Should you mark it correct?", answer: "No. A statement that is not stated counts as incorrect." },
        { prompt: "Passage: 'Good teamwork needs trust.' Statement: 'Trust needs good teamwork.' Does the statement match the passage?", answer: "No. It reverses the link." },
        { prompt: "The Assertion is true and the Reason is false. Can R be the correct explanation of A?", answer: "No. A false Reason cannot explain anything." },
      ],
      pyqExampleId: "b81f073f-3467-4021-ac23-4dad6dd6ee1f",
      traps: [
        {
          title: "One word flips it",
          body: "'Determined people succeed occasionally' is false when the passage says they 'will always succeed'. Read every quantity and time word in a statement against the passage.",
        },
        {
          title: "Both true is not enough",
          body: "In Assertion and Reason, two true statements can be unrelated. A reason that comes after the event in the passage cannot explain it. Test with 'because' before you choose 'R explains A'.",
        },
        {
          title: "The reversed link",
          body: "If the passage says success needs harmonious negotiation and negotiation needs self-control, the statement 'negotiation is needed for self-control' turns the chain round and is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpr-not",
      name: "NOT and incorrect questions",
      intuition:
        "In a NOT question three options are in the passage. Find those three, and the one left over is your answer.",
      definition:
        "- Underline **NOT**, **incorrect**, **not true** or **except** in the question. Many wrong answers come from forgetting it halfway through.\n" +
        "- Check each option against the passage and tick the ones it states. The **odd one out** is the answer.\n" +
        "- The odd one is often an option that **reverses** a fact (the passage says 'never lose heart', the option says 'lose heart'), adds a **detail never mentioned**, or **swaps** two things (a morning activity listed among the afternoon ones).\n" +
        "- In a 'which combination' question, check every letter in the option. One wrong letter rules the whole option out.",
      authoredExample: {
        prompt:
          "Passage: 'At the fair there were swings, a puppet show and stalls selling bangles. The magic show was cancelled because of the rain.' Which of these could visitors NOT enjoy at the fair?",
        options: ["The swings", "The puppet show", "The magic show", "The bangle stalls"],
        steps: [
          "The question asks for what visitors could NOT enjoy.",
          "Tick what the passage offers: swings, the puppet show, bangle stalls.",
          "The magic show 'was cancelled'. It is the odd one out.",
        ],
        answer: "The magic show",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The hostel serves breakfast at seven, lunch at one and dinner at eight.' Which statement is not true? (A) Breakfast is at seven. (B) Lunch is at one. (C) Dinner is at nine.",
        steps: [
          "(A) and (B) match the passage.",
          "(C) says nine, but the passage says eight. It is the statement that is not true.",
        ],
        answer: "(C) Dinner is at nine",
      },
      practiceSet: [
        { prompt: "In a NOT question with four options, how many options does the passage usually support?", answer: "Three" },
        { prompt: "The passage says 'never give up after a rejection'. In a question asking which advice the writer does NOT give, is the option 'give up after a rejection' the answer?", answer: "Yes. It reverses the advice, so it is the advice not given." },
        { prompt: "Passage: 'The shop sells mangoes, bananas and guavas.' Which fruit is not sold there: guavas or grapes?", answer: "Grapes" },
        { prompt: "Name three words in a question that tell you it is a NOT question.", answer: "Any three of: not, incorrect, not true, except, false." },
      ],
      pyqExampleId: "d495227c-a9ed-45e3-9af2-9cbc7f662fee",
      traps: [
        {
          title: "Forgetting the NOT",
          body: "After reading four long options it is easy to pick the first one the passage supports. Read the question again before you mark.",
        },
        {
          title: "The reversed fact looks familiar",
          body: "'To be dejected by rejection' uses the passage's own idea of rejection, which is why it feels right. The passage says the opposite, so it is the advice not given.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpr-inference",
      name: "Main idea and implied meaning",
      intuition:
        "Some answers are not written in one line. You put two clues together, like a detective, but every clue must come from the passage.",
      definition:
        "- **Main idea** ('The passage talks about'): choose the option that covers the whole passage. Reject one that fits only one paragraph (too narrow) or one so wide it could fit any passage (too broad).\n" +
        "- **Implied meaning of a phrase**: put each option in place of the phrase and keep the one that fits the sentences around it. 'Ordinary people became journalists' about people posting news online means they reported the news, not that they took jobs at newspapers.\n" +
        "- **Relationships and reasons**: look for clue words (my daughter, my friend, because, so) and for two sentences placed side by side.\n" +
        "- A good inference is **supported**: you can point to the lines that lead to it. If you need facts from outside the passage, it is a guess.\n" +
        "- Strong feeling words in options (traumatised, furious) are wrong unless the passage shows that feeling.",
      authoredExample: {
        prompt:
          "Passage: 'Grandfather opened the old tin box and smiled at the faded photographs. He held one close and, his voice soft, told us about the river near the house where he grew up.' The passage mainly shows that Grandfather:",
        options: [
          "is angry about the past",
          "enjoys remembering his childhood",
          "wants to sell the photographs",
          "lives near a river now",
        ],
        steps: [
          "Collect the clues: he smiled, held a photograph close, spoke softly about the house where he grew up.",
          "Together they show warm memories. That is option B.",
          "A has no support (he smiles). C is never said. D misreads the river: it was near his childhood home, not his home now.",
        ],
        answer: "He enjoys remembering his childhood",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'Anu packed her umbrella and pulled on her rubber boots before she left for school.' What can you infer about the weather?",
        steps: [
          "Two clues: an umbrella and rubber boots.",
          "Both are things people take when it rains.",
        ],
        answer: "It was raining, or rain was expected",
      },
      practiceSet: [
        { prompt: "An option fits only the last paragraph of a three-paragraph passage. Can it be the main idea?", answer: "No. It is too narrow." },
        { prompt: "'He is still finding his feet in the new job.' What does 'finding his feet' imply?", answer: "He is still getting used to the new job." },
        { prompt: "Passage: 'Two friends with almost nothing in common stayed close for thirty years.' Which is better supported: (a) they shared every hobby, or (b) their friendship held them together?", answer: "(b) their friendship held them together" },
        { prompt: "May an inference rest on a fact that is not in the passage?", answer: "No. Every clue must come from the passage." },
      ],
      pyqExampleId: "26436e22-c7f6-40ac-bac6-22cc7b7363c6",
      traps: [
        {
          title: "Too narrow, too broad",
          body: "For 'The passage talks about', an option naming one example from the passage is too narrow, and one like 'how people live today' is too broad. Pick the subject every paragraph shares.",
        },
        {
          title: "Reading a figurative phrase literally",
          body: "'I was transported to the time when I was her age' means she remembered her childhood, not that she travelled in time. Read such phrases in their sentence.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpr-sequence",
      name: "Arranging events in order",
      intuition:
        "Put the events where the passage puts them. Find each sentence in the passage; do not trust your memory of the story.",
      definition:
        "- For each event, find its sentence and note where it sits in the passage. Write the letters in that order.\n" +
        "- **Time words** help: first, then, soon, after that, later, in a moment, fifteen minutes later.\n" +
        "- A **chain of causes** follows the passage's linking words: 'which', 'in turn', 'so', 'as a result'. Each event leads to the next.\n" +
        "- **Eliminate**: once you know the first event, cross out every option that starts with another letter. Then check the last event.",
      authoredExample: {
        prompt:
          "Passage: 'Leela woke before sunrise and fed the hens. After breakfast she walked to the market, where she sold the eggs. On the way back it began to rain, so she waited under a tree.' Arrange: (a) She sold the eggs. (b) She fed the hens. (c) She waited under a tree. (d) She walked to the market.",
        options: ["(b), (d), (a), (c)", "(d), (b), (a), (c)", "(b), (a), (d), (c)", "(a), (b), (d), (c)"],
        steps: [
          "The first event is feeding the hens (b). Only options A and C start with (b).",
          "She walked to the market (d) before she sold the eggs there (a). Option A has (d) before (a); option C does not.",
          "Waiting under the tree (c) comes last, on the way back. Option A ends with (c).",
        ],
        answer: "(b), (d), (a), (c)",
      },
      selfCheckExample: {
        prompt:
          "Passage: 'The river flooded the fields, the crops were ruined, and food prices rose.' Put in order: (p) food prices rose, (q) the fields flooded, (r) the crops were ruined.",
        steps: [
          "The flood comes first, then the ruined crops, then the rise in prices.",
          "Each event causes the next.",
        ],
        answer: "(q), (r), (p)",
      },
      practiceSet: [
        { prompt: "Name three time words that show order in a passage.", answer: "Any three of: first, then, soon, after that, later, next." },
        { prompt: "Passage: 'The bell rang and the children ran out. Then the gate was locked.' Which happened last?", answer: "The gate was locked." },
        { prompt: "You know event (c) comes first. What do you do with options that begin with (a)?", answer: "Cross them out." },
        { prompt: "Passage: 'Heavy rain closed the road, so the bus was late, and the students missed the first class.' Put in order: missed the first class, the bus was late, rain closed the road.", answer: "Rain closed the road, the bus was late, the students missed the first class." },
      ],
      pyqExampleId: "e78cd768-f60f-4a63-91fd-d0ddef16f04b",
      traps: [
        {
          title: "Memory order is not passage order",
          body: "Find each event in the passage. A story you half remember is often reordered by the most exciting event.",
        },
        {
          title: "Effect before cause",
          body: "In a chain of causes, an option that starts with the last effect (less nutrition, higher prices) is wrong. The cause that starts the chain comes first.",
        },
      ],
    },
  ],
};
