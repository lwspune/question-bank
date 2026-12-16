import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RC_IDEAS_NOTE: SubtopicNote = {
  subtopicName: "Statements, Inference and Poems",
  title: "Statements, Inference and Poems",
  oneLineDefinition:
    "Some questions ask which statement is true, untrue or not mentioned, and some ask what the writer means without saying it; a short poem adds feeling, the title's meaning and the rhyme scheme.",
  whyItMatters:
    "9 questions are here: 3 EASY and 6 MODERATE, the hardest page of the chapter. Four ask which statement is untrue, not mentioned or an inappropriate reason, one asks what a line implies, and four are on a short poem (its central idea, the feeling in a stanza, the title and the rhyme scheme).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rcid-statements",
      name: "True, untrue and not mentioned",
      intuition:
        "With a 'which is NOT true' question, three options agree with the passage and one does not. Check every option against its line, and the odd one out is the answer. The commonest untrue option swaps two details the passage gives together.",
      definition:
        "- Underline **NOT**, **untrue**, **does not talk about** or **inappropriate** in the question: you are looking for the odd one out.\n" +
        "- Check **each** option against its line; do not stop at the first one that looks fine.\n" +
        "- **Respectively** matches items in order: 'A and B died of X and Y respectively' means A died of X and B of Y.\n" +
        "- 'Does not talk about' means the topic is **absent**, not just unclear.\n" +
        "- An untrue statement often **swaps** two details, **adds** a word like always or only, or gives a reason the passage never gives.",
      table: {
        columns: ["Passage says", "Untrue statement", "What went wrong"],
        rows: [
          { cells: ["Ravi and Sita won gold and silver respectively.", "Ravi won silver.", "the two details are swapped"] },
          { cells: ["Some students walk to school.", "All students walk to school.", "a word like all is added"] },
          { cells: ["The shop closed in 2019.", "The shop closed because of a fire.", "a reason the passage never gives"] },
          { cells: ["The article is about rainwater and wells.", "It talks about solar power.", "a topic not mentioned"] },
        ],
      },
      selfCheckExample: {
        prompt: "Passage: 'Amit and Neel bought a bat and a ball respectively.' Which is NOT true: (a) Amit bought a bat (b) Neel bought a bat (c) Neel bought a ball?",
        steps: ["Respectively matches in order: Amit, bat; Neel, ball."],
        answer: "(b) Neel bought a bat",
      },
      practiceSet: [
        { prompt: "Passage: 'Some birds in the park are parrots.' Is the statement 'All the birds in the park are parrots' true or untrue?", answer: "Untrue (the passage says some, not all)" },
        { prompt: "Passage: 'The talk was about clean water and healthy food.' Does the talk mention exercise?", answer: "No, exercise is not mentioned." },
        { prompt: "Passage: 'Leela and Joy live in Pune and Goa respectively.' Where does Joy live?", answer: "In Goa" },
        { prompt: "Passage: 'The bridge opened in 2020.' Is 'The bridge opened in 2020 because of heavy traffic' fully supported by the passage?", answer: "No, the passage gives no reason." },
      ],
      pyqExampleId: "b4fbf806-3a32-4338-85bb-7c0276f2e794",
      traps: [
        {
          title: "Misreading respectively",
          body: "Respectively pairs the lists in order. 'Lost her sister and mother to X and Y respectively' means the sister to X and the mother to Y.",
        },
        {
          title: "Choosing a true option",
          body: "In a NOT question, an option that matches the passage is wrong. Find the one that does not match.",
        },
        {
          title: "Not mentioned is not the same as false",
          body: "For 'does not talk about', pick the topic missing from the passage, even if it sounds related.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rcid-poems",
      name: "Inference, feeling and poems",
      intuition:
        "An inference is what the words show without saying it straight. Ask: what must be true for the writer to say this? In a poem, the speaker's actions show the feeling, the title can carry the writer's view, and the last words of the lines make the rhyme scheme.",
      definition:
        "- **Inference**: pick the answer the lines **show**, even when they do not state it. Danger described again and again shows a need to stay safe.\n" +
        "- **Feeling**: read what the speaker does and says. Slamming the window and wanting a noise to stop shows annoyance; jumping and cheering shows joy.\n" +
        "- **Central idea**: what the poem or passage is mostly about, usually clearest at the end.\n" +
        "- **First person**: the speaker says I or we.\n" +
        "- **Rhyme scheme**: give the same letter to lines whose last words rhyme. Lines rhyming in pairs make **aabb**; every other line makes **abab**.",
      table: {
        columns: ["Words or actions", "Feeling or idea shown"],
        rows: [
          { cells: ["slammed the window, wanted the noise to stop", "irritation"] },
          { cells: ["jumped and shouted with joy", "elation, great happiness"] },
          { cells: ["looked down on others, felt better than them", "arrogance"] },
          { cells: ["the fault must partly be in me", "the speaker blames himself"] },
          { cells: ["last words: cat, mat, sun, fun", "rhyme scheme aabb"] },
          { cells: ["last words: day, night, play, light", "rhyme scheme abab"] },
        ],
      },
      selfCheckExample: {
        prompt: "The last words of four lines of a poem are 'sky', 'tree', 'high' and 'free'. What is the rhyme scheme?",
        steps: ["sky and high rhyme (a), tree and free rhyme (b). They rhyme every other line."],
        answer: "abab",
      },
      practiceSet: [
        { prompt: "A poem's four lines end in 'rain', 'pain', 'go' and 'slow'. What is the rhyme scheme?", answer: "aabb" },
        { prompt: "A speaker says, 'I danced and sang when I heard the news.' What feeling is shown?", answer: "joy (elation)" },
        { prompt: "A poem says 'I walked alone'. In which person is it written?", answer: "first person" },
        { prompt: "A passage keeps describing storms, ice and falling rocks on a mountain. What does it show climbers must do above all?", answer: "stay alert and stay safe (survive)" },
      ],
      pyqExampleId: "c2ab3f52-e843-43c2-9946-489f27f3ab6b",
      traps: [
        {
          title: "The literal meaning of the title",
          body: "A title word such as 'minor' can show how the speaker sees something, not its real size. Read the title against the poem's ending.",
        },
        {
          title: "Counting rhymes by spelling",
          body: "Rhyme goes by sound: 'key' and 'me' rhyme though their spelling differs. Say the last words aloud.",
        },
        {
          title: "Reading beyond the passage",
          body: "An inference must follow from the lines. An option about something the passage never touches, such as costly equipment, is not a fair inference.",
        },
      ],
    },
  ],
};
