import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_RC_REASONS_NOTE: SubtopicNote = {
  subtopicName: "Reasons and Causes",
  title: "Reasons and Causes",
  oneLineDefinition:
    "Questions that ask why something happened, what caused it, or what it led to, with the reason given somewhere in the passage.",
  whyItMatters:
    "A why question has one reason the passage gives and several that sound reasonable. Only the one the passage links to the event scores.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsrcre-because",
      name: "Find the link word",
      intuition:
        "Passages state a cause with a link word: because, as, since, so, due to, led to, resulted in. Find the event, then the link word beside it.",
      definition:
        "- Find the **event** the question names in the passage.\n" +
        "- Look in that sentence and the next for a **link word**: **because**, **as**, **since**, **due to**, **so**, **led to**, **resulted in** (Marathi: **कारण**, **म्हणून**, **त्यामुळे**).\n" +
        "- The words after the link word are the reason. Choose the option that says them.\n" +
        "- When the passage gives **several** reasons and the options list them one by one, the answer is often **All of the above**. Check each one before you choose it.",
      table: {
        columns: ["Question", "The reason the passage gives"],
        rows: [
          { cells: ["Trade is as old as human society because", "No man, and no society, can ever be self-sufficient"], pyqExampleId: "3d0b832d-2913-4e5a-9d87-d30339472bde" },
          { cells: ["Why Galileo's astronomy became dangerous", "It challenged the ideas about the world that the powerful took for granted"], pyqExampleId: "082a9618-b518-4742-a61b-08f5b035a600" },
          { cells: ["Women could join the national movement because", "Non-violence was part of the movement, so the mass of people could take part"], pyqExampleId: "345f39bb-c41a-471b-bbb5-779f13392de9" },
          { cells: ["Why Fundamental Rights are mostly negative", "The framers knew the cost of a positive duty on the State"], pyqExampleId: "bc62705c-1f63-4747-b2db-7d2a9c8e05f6" },
          { cells: ["The industrial revolution led to the plundering of nature because", "Three reasons, each in the passage: All of the above"], pyqExampleId: "c96ff854-05cc-46f7-a2f5-2ee44c1f3389" },
        ],
      },
      pyqExampleId: "3d0b832d-2913-4e5a-9d87-d30339472bde",
      selfCheckExample: {
        prompt: "The passage says: 'As prices fell, farmers produced less.' A question asks why farmers produced less. Options: (a) bad weather, (b) falling prices, (c) new laws. Which is the passage's reason?",
        steps: [
          "The event is that farmers produced less.",
          "The link word is 'as', and the words after it are 'prices fell'.",
          "Weather and laws may be real causes elsewhere, but this passage gives prices.",
        ],
        answer: "(b) Falling prices.",
      },
      practiceSet: [
        { prompt: "Name three link words that introduce a reason.", answer: "Because, as, since, due to, so (any three)" },
      ],
      traps: [
        {
          title: "Effect for cause",
          body: "A wrong option often gives what **followed** the event, not what caused it. Check the direction: the cause comes before the link word 'so' and after the link word 'because'.",
        },
        {
          title: "All of the above, too fast",
          body: "**All of the above** is right only if every option is a reason the passage gives. One option from outside the passage makes it wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsrcre-science",
      name: "Causes in science passages",
      intuition:
        "Science passages explain how something works. The why question asks you to follow that explanation one step, using the passage's own rule.",
      definition:
        "- Find the **rule** the passage states, such as 'back emf opposes the supply voltage' or 'corals need water above 18°C'.\n" +
        "- Apply it to the case in the question: what is different in this case?\n" +
        "- The answer is the **condition** the rule names, not a general fact about the topic.",
      table: {
        columns: ["Question", "Rule in the passage", "Reason"],
        rows: [
          { cells: ["Why the current is very large when a motor is switched on", "Back emf opposes the supply and grows with rotation", "At first there is no back emf"], pyqExampleId: "deeb77bd-e810-4451-9fa8-ba7d1a96d09b" },
          { cells: ["Why there are no coral reefs along the west coast of continents", "Corals need water above about 18°C", "Cool ocean currents along those coasts"], pyqExampleId: "bd37c72b-5b09-4eca-b882-add611326e0e" },
          { cells: ["Why a laser differs from common light sources", "Directional, intense and of a narrow frequency range", "All three: All of the above"], pyqExampleId: "fa2feaa1-be9f-443b-b224-16e6a1652094" },
        ],
      },
      pyqExampleId: "deeb77bd-e810-4451-9fa8-ba7d1a96d09b",
      selfCheckExample: {
        prompt: "A passage says plants lose water through open stomata. Why do plants lose less water at night, when stomata close?",
        steps: [
          "The rule: water is lost through open stomata.",
          "At night the stomata close.",
        ],
        answer: "Because closed stomata let less water out.",
      },
      practiceSet: [
        { prompt: "In a science why question, what do you look for first in the passage?", answer: "The rule that explains how the thing works" },
      ],
      traps: [
        {
          title: "A true fact that is not the cause",
          body: "Options in science passages are often correct science that does not answer the why. The answer is the condition the passage's rule names.",
        },
      ],
    },
  ],
};
