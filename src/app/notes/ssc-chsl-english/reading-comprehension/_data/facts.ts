import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_ERC_FACTS_NOTE: SubtopicNote = {
  subtopicName: "Finding Facts in the Passage",
  title: "Finding Facts in the Passage",
  oneLineDefinition:
    "Questions whose answer is written in the passage: what it says about a thing, which detail belongs to which item, or the reason it gives. You find the sentence, then pick the option that says the same.",
  whyItMatters:
    "Seventeen questions in the bank, from ten of the fourteen passages, and every one is marked EASY. They are the safest marks in the English part, because the answer sits in one or two sentences; marks are lost only by picking an option that the passage warns against or gives to something else.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslercfa-scan",
      name: "Finding the sentence that holds the answer",
      intuition:
        "A fact question always carries a word you can hunt for: a name, a thing, an action. Spot that word in the passage, read its sentence, and the right option will be that sentence said in other words.",
      definition:
        "1. Underline the question's hunting word (\"experts\", \"surveillance\", \"NEP\").\n" +
        "2. Run your eye down the passage for that word or a form of it (\"suggest\" for \"suggestion\").\n" +
        "3. Read that whole sentence, and the next one if the first ends with a list or \"such as\".\n" +
        "4. Strike out options the passage does not say, then options that say the opposite.\n" +
        "- In SSC CHSL the wrong options are often the very habits the passage criticises, so an option can use the passage's topic and still be its reverse.\n" +
        "- **Fast route:** a CHSL passage comes with three or five questions. Read all of them first, then read the passage once, marking each answer line as you pass it.",
      authoredExample: {
        prompt:
          "Passage: \"Village ponds once stored rain for the dry months. Many were filled with soil to make room for roads. Planners now advise digging them out again and keeping drains clean.\" Question: According to the passage, what do planners now advise? (a) Filling ponds to build roads (b) Digging out ponds and keeping drains clean (c) Building new dams (d) Using tanker water",
        steps: [
          "Hunting word: planners. The third sentence says \"Planners now advise digging them out again and keeping drains clean\".",
          "Option (a) is what was done in the past, the thing the advice undoes. Dams and tankers are never mentioned.",
        ],
        answer: "(b) Digging out ponds and keeping drains clean",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"Long hours at a desk can stiffen the neck and back. Doctors recommend standing up every half hour and stretching for a minute.\" Question: What do doctors recommend? (a) Sitting for longer hours (b) Standing up every half hour and stretching (c) Buying a softer chair (d) Working only at night",
        steps: [
          "Hunting word: doctors. Their sentence says \"standing up every half hour and stretching for a minute\".",
          "Sitting for longer is the cause of the problem; the chair and night work are not in the passage.",
        ],
        answer: "(b) Standing up every half hour and stretching",
      },
      practiceSet: [
        { prompt: "In a reading passage, what should you read first to save time?", answer: "All the questions on the passage" },
        { prompt: "A question asks what the passage says about libraries. Which word do you hunt for in the passage?", answer: "Libraries (or library)" },
        { prompt: "An option describes the very habit a passage warns against. Is it likely to be the answer to \"what does the passage suggest\"?", answer: "No: it is the reverse of the suggestion." },
        { prompt: "The answer sentence ends with \"such as\". How much more of the passage should you read?", answer: "The rest of that sentence, and the next one if the list runs on" },
      ],
      pyqExampleId: "0539d2e3-d6a1-4b6f-b9c0-51f087b2fe20",
      traps: [
        {
          title: "Picking a sensible opinion instead of the passage's words",
          body:
            "An option can be good advice in real life and still be wrong, because the passage never says it. Every answer must be traced to a sentence you can point to.",
        },
        {
          title: "Choosing the problem when the question asks for the cure",
          body:
            "A passage on phone use lists the harms (checking notifications, endless scrolling) before it gives the advice. An option that repeats a harm is the opposite of the suggestion the question asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslercfa-owner",
      name: "Keeping each detail with what it belongs to",
      intuition:
        "Some passages walk through several items, each with its own job: metals in the body, parts of a design. The options then mix the jobs up. Before choosing, check that the detail in the option belongs to the item the question names.",
      definition:
        "1. When a passage lists items one after another, make a quick mental pair for each: item and its job.\n" +
        "2. Read the question's item, find its own sentence, and take the job from that sentence only.\n" +
        "3. Expect the other options to be the jobs of the neighbouring items.\n" +
        "- Watch for a sentence that splits one thing into parts (\"the centre shows X, while the patterns around it show Y\"): X and Y belong to different parts.\n" +
        "- **Fast route:** an option that is true of the passage but belongs to a different item is the most common wrong answer here, so cross it out first.",
      authoredExample: {
        prompt:
          "Passage: \"In a honeybee colony the queen lays the eggs, the worker bees collect nectar and build the comb, and the drones mate with a new queen.\" Question: According to the passage, what do the worker bees do? (a) Lay the eggs (b) Mate with a new queen (c) Collect nectar and build the comb (d) Guard the queen",
        steps: [
          "Pairs: queen to laying eggs, workers to nectar and comb, drones to mating.",
          "The question names the workers, so their pair is the answer. (a) and (b) belong to the queen and the drones; guarding is not mentioned.",
        ],
        answer: "(c) Collect nectar and build the comb",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"A tree's roots draw water from the soil, its trunk carries that water upward, and its leaves make food from sunlight.\" Question: What does the trunk do? (a) Draws water from the soil (b) Makes food from sunlight (c) Carries water upward (d) Stores seeds",
        steps: [
          "Pairs: roots to drawing water, trunk to carrying it up, leaves to making food.",
          "(a) is the roots' job and (b) the leaves'. Seeds are not mentioned.",
        ],
        answer: "(c) Carries water upward",
      },
      practiceSet: [
        { prompt: "A passage lists three items and the job of each. Where do you take the answer about one item from?", answer: "From that item's own sentence or clause only" },
        { prompt: "An option states something true in the passage, but about a different item. Is it the answer?", answer: "No: it belongs to another item." },
        { prompt: "A sentence says the centre of a pattern shows one thing while the lines around it show another. Do both ideas describe the centre?", answer: "No: one belongs to the centre and the other to the lines around it." },
      ],
      pyqExampleId: "650ebfe3-71db-4732-b3aa-ebde550238b2",
      traps: [
        {
          title: "Taking a neighbour's job",
          body:
            "In a list of metals, calcium builds bones and selenium protects cells; neither is iron's role. The wrong options in such a question are nearly always the other items' jobs, so read the named item's own clause.",
        },
        {
          title: "Merging the two halves of a split sentence",
          body:
            "When a sentence gives one meaning to a centre and another to what spreads from it, the two meanings are not interchangeable. Answer with the half that names the part the question asks about.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslercfa-reason",
      name: "Reasons and terms the passage explains",
      intuition:
        "A \"why\" question wants the cause the passage gives, not a cause you can imagine. A \"what is meant by\" question wants the passage's own explanation of a term. In both, the passage has written the answer, usually near the word itself.",
      definition:
        "- **Why questions:** look for \"to\", \"so that\", \"because\", \"whose ... \" or \"since\" near the question's subject. The words after them are the reason.\n" +
        "- **\"Primary reason\":** the passage names one cause before its examples. Choose that cause, not one of the examples, and never a cause it does not mention at all.\n" +
        "- **Meaning of a term** (\"climate justice\", \"the present definition\"): read the sentence that uses the term and the one after; the passage defines it by what it does or claims.\n" +
        "- **Words like \"limited\", \"narrow\", \"proactive\"** in the passage are what an option must keep; an option with the opposite word (\"broad\", \"reactive\") is out.",
      authoredExample: {
        prompt:
          "Passage: \"Farmers in the hills cut their slopes into steps, so that rainwater slows down and does not wash the soil away.\" Question: Why do the farmers cut their slopes into steps? (a) To make walking easier (b) To slow rainwater and stop the soil being washed away (c) To plant more trees (d) To mark the borders of their land",
        steps: [
          "The reason sits after \"so that\": rainwater slows down and the soil is not washed away.",
          "Walking, trees and borders are reasons a reader might guess, but the passage gives none of them.",
        ],
        answer: "(b) To slow rainwater and stop the soil being washed away",
      },
      selfCheckExample: {
        prompt:
          "Passage: \"Old buildings in the city are at risk mainly because their owners cannot afford repairs. Heavy rain and traffic add to the damage.\" Question: What is the primary reason old buildings are at risk? (a) Heavy rain (b) Traffic (c) Owners cannot afford repairs (d) Lack of laws",
        steps: [
          "\"Mainly because\" marks the primary reason: the owners cannot afford repairs.",
          "Rain and traffic are said to \"add to\" the damage, so they are lesser causes. Laws are never mentioned.",
        ],
        answer: "(c) Owners cannot afford repairs",
      },
      practiceSet: [
        { prompt: "In a passage, which words usually come just before the reason for an action?", answer: "\"To\", \"so that\", \"because\" or \"since\"" },
        { prompt: "A passage says a definition is \"limited\". An option calls it \"too broad\". Can that option be right?", answer: "No: broad is the opposite of limited." },
        { prompt: "A passage calls for \"proactive, not reactive\" steps. Which kind of option matches it?", answer: "One about acting early, before the harm happens" },
        { prompt: "A question asks for the primary reason. The passage names one main cause and then adds two smaller ones. Which do you choose?", answer: "The main cause it names first" },
      ],
      pyqExampleId: "dc6d07d0-ddf9-41bd-be0a-3f70c627c273",
      traps: [
        {
          title: "Answering a why question with a likely cause",
          body:
            "\"Children are often unsupervised\" sounds like a fair reason for accidents, but if the passage puts the risk down to their curiosity, curiosity is the answer. A reason the passage never states is wrong however sensible it is.",
        },
        {
          title: "Losing the passage's exact qualifier",
          body:
            "If the passage calls something narrow, an option calling it rigid, accurate or broad is a different claim. Keep the passage's own describing word when you match.",
        },
      ],
    },
  ],
};
