import type { SubtopicNote } from "@/app/notes/_types";

export const C2_EN_RC_POEM_NOTE: SubtopicNote = {
  subtopicName: "Poem",
  title: "Poem",
  oneLineDefinition:
    "A poem question asks what a line says, which figure of speech it uses, its rhyme scheme or kind of poem, or the poem's theme and the poet's tone, and each is answered from the lines.",
  whyItMatters:
    "43 questions, all from Paper II: five each from August 2023, January 2024 and July 2024, ten from the two December 2024 papers and eighteen from the three 2026 papers. Twenty-three are easy, seventeen moderate and three hard. Every paper's Language I section sets one poem. Most questions ask what a line means or refers to; the rest ask for the figure of speech in a line (personification, simile, alliteration, metaphor, transferred epithet), the theme or tone, and the rhyme scheme or the kind of poem.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2ercpo-lines",
      name: "What a line says",
      intuition:
        "A poem says a lot in few words. Read the line you are asked about together with the lines around it, and the meaning opens up.",
      definition:
        "- Find the line the question names. Read the **line before and the line after** it: a poem often finishes a thought over two or three lines.\n" +
        "- **Pointing words** (it, he, they, their) refer to something named just before. Go back and find it.\n" +
        "- Many words in a poem are **figurative**. 'Velvet grass' is grass as soft as velvet; a 'crippled' caged bird is one that cannot fly free. Choose the meaning the poem gives, not the first meaning in the dictionary.\n" +
        "- For **statements** about a poem, check each one against the lines. If the poem never says it, it is wrong.\n" +
        "- For 'which is NOT found in the poem', tick what the poem names; the option it never names is the answer.",
      authoredExample: {
        prompt:
          "Poem: 'The old oak stands beside the lane, / It spreads its arms to catch the rain; / Beneath its shade the cattle rest, / And robins build a mossy nest.' In line 2, 'It' refers to:",
        options: ["the lane", "the rain", "the oak", "the cattle"],
        steps: [
          "'It' points back to something named just before.",
          "Line 1 names the oak and the lane. The thing that 'spreads its arms' (its branches) can only be the tree.",
          "The rain comes after 'It', and the cattle come later, so neither is meant.",
        ],
        answer: "the oak",
      },
      selfCheckExample: {
        prompt:
          "Poem: 'My garden is a quiet room / Where I can sit and think.' Does the poet's garden have walls?",
        steps: [
          "Calling the garden a 'room' is figurative.",
          "It means the garden feels as calm and private as a room, not that it is built like one.",
        ],
        answer: "No. It only feels as quiet and private as a room",
      },
      practiceSet: [
        { prompt: "Poem: 'The moon, a silver coin, hung low.' Is the moon really a coin?", answer: "No. The line pictures the moon as round and shining like a coin." },
        { prompt: "Poem: 'The kettle sang upon the stove, and then it fell asleep.' What does 'it' refer to?", answer: "The kettle" },
        { prompt: "A poem says the boy watched the cat. A statement says the boy fed the cat. Is the statement correct?", answer: "No. The poem never says it." },
        { prompt: "Poem: 'The river sings to the stones in the valley as it runs.' To whom does the river sing?", answer: "To the stones. The valley is where it sings, not whom it sings to." },
      ],
      pyqExampleId: "a0bd2730-98fb-48aa-b319-ec0e434f230e",
      traps: [
        {
          title: "Where is not who",
          body: "In 'talks to itself on the tops of the hills', the hills are the place. Read each part of the line for its own job before you choose.",
        },
        {
          title: "The dictionary meaning",
          body: "'Curled' in 'the water round you curled' means lying all round the Earth, not bent into curls. Take the meaning the line needs.",
        },
        {
          title: "Adding to the poem",
          body: "A statement that sounds natural (the rabbit is hiding in a burrow) is wrong when the poem only says the rabbit sits still. Judge by the lines, not by what animals usually do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2ercpo-devices",
      name: "Figures of speech",
      intuition:
        "Each figure of speech has one simple sign. Learn the sign, and you can name the device in any new line.",
      definition:
        "- **Simile** uses 'like' or 'as' to compare. **Metaphor** compares without them: it says one thing **is** another.\n" +
        "- **Personification** gives a human action or feeling to a thing, an animal or an idea (the wind talks, Love asks for a flower).\n" +
        "- **Alliteration** repeats the same opening consonant **sound** in words close together.\n" +
        "- **Transferred epithet** moves a feeling word from a person or creature to a thing near it (a sleepless night: the person did not sleep, the night did not).\n" +
        "- **Anaphora** repeats the same word or words at the start of lines or sentences. **Hyperbole** exaggerates. **Oxymoron** puts two opposite words side by side.\n" +
        "- A line can carry two devices. When a question names two lines, find the device in each line separately, then find the option with both in that order.",
      table: {
        columns: ["Device", "How to spot it", "Example"],
        rows: [
          {
            cells: ["Simile", "Compares two things using 'like' or 'as'", "Her smile was bright as the sun."],
            pyqExampleId: "52fcc743-54c9-421d-b785-c4c86ca97950",
            noteAmber: "Paper II, 14 December 2024: a pen 'snug as a gun' is a simile.",
          },
          {
            cells: ["Metaphor", "Says one thing is another, with no 'like' or 'as'", "The classroom was a zoo."],
          },
          {
            cells: ["Personification", "Gives a human action or feeling to a thing, animal or idea", "The wind whispered through the trees."],
            pyqExampleId: "ade2dbfa-d33b-4afd-af42-43b28f6bfed0",
            noteAmber: "Paper II, August 2023: Love comes to Flora and asks for a flower.",
          },
          {
            cells: ["Alliteration", "Repeats the same opening consonant sound in nearby words", "Big brown bears bounced by."],
            pyqExampleId: "f8d3ec1a-c584-4765-9196-b0b7ca9c6390",
            noteAmber: "Paper II, 15 December 2024: 'Whiter', 'Waving', 'When' and 'winds' in one stanza.",
          },
          {
            cells: ["Transferred epithet", "Moves a feeling word from a person to a thing beside them", "She spent a sleepless night."],
          },
          {
            cells: ["Anaphora", "Repeats the same word or words at the start of lines", "Every day I wait, every day I hope."],
          },
          {
            cells: ["Hyperbole", "Exaggerates for effect", "I have told you a million times."],
          },
          {
            cells: ["Oxymoron", "Puts two opposite words together", "There was a deafening silence."],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the figure of speech in: 'The stars danced in the sky.'",
        steps: [
          "Dancing is a human action.",
          "Giving a human action to a thing is personification.",
        ],
        answer: "Personification",
      },
      practiceSet: [
        { prompt: "Name the device: 'silent sobs and sad songs'.", answer: "Alliteration (the s sound)" },
        { prompt: "Name the device: 'as busy as a bee'.", answer: "Simile" },
        { prompt: "Name the device: 'Time is a thief.'", answer: "Metaphor" },
        { prompt: "Name the device: 'He gave an angry shout and slammed the door with an impatient hand.' (look at 'impatient hand')", answer: "Transferred epithet: the man is impatient, not his hand." },
      ],
      pyqExampleId: "b06bfdcb-4920-4de1-9a7f-4099e377767c",
      traps: [
        {
          title: "Simile or metaphor: look for like or as",
          body: "If the comparison uses 'like' or 'as', it is a simile. If it says one thing simply is another, it is a metaphor. Calling a butterfly's feeding tube its 'drinking straws' is a metaphor.",
        },
        {
          title: "Alliteration is about sound",
          body: "'Cat' and 'kite' begin with the same k sound, so they alliterate; 'city' and 'cat' begin with the same letter but different sounds, so they do not.",
        },
        {
          title: "Transferred epithet or personification",
          body: "In a transferred epithet the thing does nothing: only the feeling word has moved to it. In personification the thing acts like a person (the wind talks, the spade sings).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpo-form",
      name: "Rhyme scheme and kind of poem",
      intuition:
        "A rhyme scheme is just a label for the last sound of each line. Same sound, same letter.",
      definition:
        "- Give the end sound of the **first line asked about** the letter **a**. Each new end sound gets the next letter (b, c, d). A line that rhymes with an earlier line takes that line's letter.\n" +
        "- Rhyme goes by **sound**, not spelling: 'do' and 'you' rhyme; 'cough' and 'though' do not.\n" +
        "- Common patterns: **aabb** (pairs of rhyming lines, couplets), **abab** (alternate lines rhyme), **abba** (the outer pair and the inner pair rhyme), **abcb** (only lines 2 and 4 rhyme).\n" +
        "- Kinds of poem: a **fable** is a short story, often with animals that talk and act like people, that ends in a lesson; a **sonnet** is a poem of fourteen lines; an **epic** is a long story poem about heroes and great deeds; a **lyric** is a short poem of personal feeling.",
      authoredExample: {
        prompt:
          "Poem: 'The kite climbs high above the hill, / It dips and dances in the breeze, / Then floats across the tops of trees, / And rests at last, so calm and still.' What is the rhyme scheme?",
        options: ["aabb", "abab", "abba", "abcb"],
        steps: [
          "Line 1 ends in 'hill': call it a.",
          "Line 2 ends in 'breeze', a new sound: b.",
          "Line 3 ends in 'trees', which rhymes with 'breeze': b.",
          "Line 4 ends in 'still', which rhymes with 'hill': a.",
          "The scheme is abba.",
        ],
        answer: "abba",
      },
      selfCheckExample: {
        prompt: "Four lines end in 'door', 'sky', 'floor' and 'high'. What is the rhyme scheme?",
        steps: [
          "door = a, sky = b.",
          "floor rhymes with door = a; high rhymes with sky = b.",
        ],
        answer: "abab",
      },
      practiceSet: [
        { prompt: "Four lines end in 'tree', 'bee', 'cold', 'gold'. Rhyme scheme?", answer: "aabb" },
        { prompt: "Four lines end in 'rain', 'sun', 'lane', 'fun'. Rhyme scheme?", answer: "abab" },
        { prompt: "Four lines end in 'night', 'day', 'play', 'light'. Rhyme scheme?", answer: "abba" },
        { prompt: "A short verse story in which a lion and a mouse talk, ending with a lesson about kindness. What kind of poem is it?", answer: "A fable" },
      ],
      pyqExampleId: "d01a4550-615c-4d9d-b62c-5c3b532bbb20",
      traps: [
        {
          title: "Start again at a",
          body: "When the question asks for lines 5 to 8, label line 5 as a, even if it rhymes with an earlier stanza. The scheme is for the lines asked.",
        },
        {
          title: "Spelling is not sound",
          body: "Say the end words aloud in your head. 'Sea' and 'be' rhyme though they are spelt differently.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2ercpo-theme",
      name: "Theme and tone",
      intuition:
        "The theme is what the whole poem is about; the tone is how the poet feels about it. Both come from the words the poet chooses again and again.",
      definition:
        "- **Theme**: the central idea or lesson of the whole poem. Look at what the poem keeps returning to, and at the last lines, where poets often make their point.\n" +
        "- **Tone**: the poet's feeling or attitude: joyful, nostalgic (remembering the past with warm longing), admiring, full of wonder, sad, angry.\n" +
        "- Find the **feeling words** and the **pictures** the poem uses. Leaping, flashing and 'happy at midnight' point to joy; memories of a parent at work, told with warmth, point to nostalgia and admiration.\n" +
        "- A speaker's **attitude to a person or job** shows in what he wants or praises: a child who wants to do a job when he grows up looks at it with wonder.\n" +
        "- Reject options that **contradict** the poem, fit only one line, or add a lesson the poem does not give.\n" +
        "- If the lines never say what someone feels, 'the poem does not make it clear' can be the right answer.",
      authoredExample: {
        prompt:
          "Poem: 'I left the farm when I was ten, / But still I hear the rooster call; / I see my mother at the well, / And smell the hay stacked by the wall.' What is the tone of these lines?",
        options: ["Angry", "Nostalgic", "Fearful", "Mocking"],
        steps: [
          "The speaker left long ago but 'still' hears, sees and smells the farm.",
          "The memories are gentle and loving: his mother, the hay.",
          "Remembering the past with warm longing is nostalgia. Nothing in the lines is angry, afraid or mocking.",
        ],
        answer: "Nostalgic",
      },
      selfCheckExample: {
        prompt:
          "A poem tells of a tiny seed pushing through hard ground until it flowers. Its last line is 'Small things, if patient, grow.' What is its theme?",
        steps: [
          "The poem returns again and again to the seed's slow struggle.",
          "The last line states the point: patience lets even small things succeed.",
        ],
        answer: "With patience and effort, even the small can grow and succeed",
      },
      practiceSet: [
        { prompt: "A poem is full of words like 'leaping', 'laughing' and 'bright'. What is its likely tone?", answer: "Joyful" },
        { prompt: "What does 'nostalgic' mean?", answer: "Remembering the past with warm longing" },
        { prompt: "A theme option fits only one stanza of a four-stanza poem. Is it the theme?", answer: "No. The theme covers the whole poem." },
        { prompt: "A poem describes a cold, snowy winter morning in cheerful, playful words. Is its tone sad because the subject is winter?", answer: "No. Tone comes from the poet's words and feeling, not from the subject." },
      ],
      pyqExampleId: "6bc51d64-085a-4b2f-b2c1-cdfbf9d21826",
      traps: [
        {
          title: "Too narrow, or a lesson the poem never gives",
          body: "'Birds should be given good food' adds an idea the caged-bird poem never raises, and 'Birds should be kept in a cage' contradicts it. The theme is the poem's own point about freedom.",
        },
        {
          title: "Subject is not tone",
          body: "A poem about digging or a lamplighter can carry admiration and wonder. Read the feeling in the words, not the topic.",
        },
      ],
    },
  ],
};
