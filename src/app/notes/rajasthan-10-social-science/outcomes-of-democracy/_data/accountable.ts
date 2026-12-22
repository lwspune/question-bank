import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_OD_ACCOUNTABLE_NOTE: SubtopicNote = {
  subtopicName: "Accountable, Responsive and Legitimate Government",
  title: "Accountable, Responsive and Legitimate Government",
  oneLineDefinition:
    "The most basic outcome of democracy is a government that answers to the citizens, attends to their needs, and is accepted as the people's own government.",
  whyItMatters:
    "1 question, a written answer in 2023: why democracy is considered an accountable, responsive and legitimate government. Explain each of the three words with its own point.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxod-three-words",
      name: "Accountable, responsive, legitimate: one point each",
      intuition:
        "A class monitor chosen by the class must explain her actions to the class (accountable), listen to what the class needs (responsive), and is accepted because the class chose her (legitimate).",
      definition:
        "- **Accountable:** people have the right to **choose their rulers** and to **control** them. The government must answer to the citizens through **regular, free and fair elections**, open public debate on policies, and the citizens' **right to information**.\n" +
        "- **Transparency:** decisions are taken by **norms and procedures**, so a citizen can check whether a decision followed the right procedure. This is often missing in a non-democratic government.\n" +
        "- **Responsive:** the government should be attentive to the **needs and expectations** of the people. The book admits democracies often fall short here and are not free of corruption, though non-democracies are no better.\n" +
        "- **Legitimate:** a democratic government may be **slow, less efficient**, not always very responsive or clean, but it is the **people's own government**. That is why support for democracy is overwhelming all over the world.\n" +
        "- **Slow but worth it:** democracy is based on **deliberation and negotiation**, so some delay is bound to happen. But because procedures are followed, its decisions are more acceptable and may be more effective.",
      authoredExample: {
        prompt: "\"A democratic government is slow in taking decisions.\" Explain why this delay is still worth it.",
        steps: [
          "Democracy is based on deliberation and negotiation, so it takes time to follow procedures.",
          "Because the procedures are followed, the people accept the decision more readily.",
          "A fast decision that the people do not accept may run into trouble, so the cost of time is worth paying.",
        ],
        answer: "The delay comes from following procedures, which makes decisions more acceptable and more effective",
      },
      selfCheckExample: {
        prompt: "What is transparency in a democratic government?",
        steps: [
          "Decisions are taken according to norms and procedures.",
          "A citizen has the right and the means to examine how a decision was made.",
        ],
        answer: "The citizen's right and means to examine whether a decision followed the correct procedures",
      },
      practiceSet: [
        { prompt: "Name two practices that show a government is accountable to the people.", answer: "Any two: regular, free and fair elections; open public debate on major policies; citizens' right to information" },
        { prompt: "In which respect is democratic government certainly better than its alternatives, according to the book?", answer: "It is legitimate government, the people's own government" },
        { prompt: "On which two ideas is democratic decision making based?", answer: "Deliberation and negotiation" },
      ],
      pyqExampleId: "0810a2fc-46fb-4693-9574-8712c41946ba",
      traps: [
        {
          title: "Explaining only one of the three words",
          body: "The question names three ideas. Give accountable, responsive and legitimate a point each, or the answer loses marks.",
        },
        {
          title: "Claiming democracies are free of corruption",
          body: "The book says democracy is not free of corruption. What it can say is that non-democracies are no less corrupt.",
        },
        {
          title: "Calling slowness a failure",
          body: "Delay in a democracy comes from deliberation. The book treats it as a cost worth paying, because the decisions are more acceptable.",
        },
      ],
    },
  ],
};
