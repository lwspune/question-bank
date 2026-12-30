import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_OD_ACCOUNTABLE_NOTE: SubtopicNote = {
  subtopicName: "Accountable, Responsive and Legitimate Government",
  title: "Accountable, Responsive and Legitimate Government",
  oneLineDefinition:
    "The most basic outcome expected of democracy is a government that answers to citizens, attends to their needs and is accepted as their own.",
  whyItMatters:
    "31 questions, the largest part of the chapter, 28 of them from board papers of 2022 to 2026. The board asks you to explain the three words, transparency, deliberation and the comparison with dictatorship.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxod-three-words",
      name: "Accountable, responsive, legitimate",
      intuition:
        "Three questions test a government: can we question it, does it listen to us, and is it ours by right? The three words answer them in that order.",
      definition:
        "Democracy must first give people the right to **choose their rulers** and to keep **control** over them, and a chance to take part in decisions that affect them.\n" +
        "To check this outcome, look for regular, free and fair elections, open public debate on major policies and laws, and the citizens' right to information about the government.",
      table: {
        columns: ["Quality", "Meaning", "Seen in"],
        rows: [
          {
            cells: ["Accountable", "Rulers have to answer to citizens", "Free and fair elections, right to information"],
            noteAmber: "Board 2022 asked you to justify all three words together.",
            pyqExampleId: "53a92b2c-73fe-4a79-953e-821738c0344d",
          },
          { cells: ["Responsive", "Government attends to needs and expectations", "Open debate, representatives taking up people's problems"] },
          { cells: ["Legitimate", "It is the people's own government", "Rulers elected by the people, wide support for the system"] },
        ],
      },
      selfCheckExample: {
        prompt: "Citizens use their votes to replace a government that ignored a water shortage. Which quality is shown first and foremost?",
        steps: ["The rulers had to answer for their conduct and were removed.", "This is accountability."],
        answer: "Accountability.",
      },
      practiceSet: [
        { prompt: "What is the most basic outcome of democracy?", answer: "A government that is accountable to citizens and responsive to their needs and expectations." },
        { prompt: "Name the practice that lets citizens find out about the government and how it works.", answer: "The citizens' right to information." },
      ],
      pyqExampleId: "53a92b2c-73fe-4a79-953e-821738c0344d",
      traps: [
        {
          title: "Explaining only one word of three",
          body: "When the question joins accountable, responsive and legitimate, give at least one clear point under each and label it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-transparency",
      name: "Transparency",
      intuition:
        "If you can see how a decision was made, you can ask why. If you cannot see, you can only guess.",
      definition:
        "- Decisions in a democracy rest on **norms and procedures**.\n" +
        "- A citizen who wants to know whether a decision was taken through the correct procedures has the **right and the means** to examine the process. This is **transparency**.\n" +
        "- It is often missing from a non-democratic government.\n" +
        "- In the NCERT case of Nannu, a slum dweller's lost ration card was ignored for three months. A Right to Information application brought action within a week.",
      formula: {
        label: "How openness works",
        latex: "\\text{Procedure} \\rightarrow \\text{Right to examine} \\rightarrow \\text{Officials must answer}",
      },
      authoredExample: {
        prompt: "A road contract in your area goes to an unknown firm. How does transparency help a citizen? Answer in three points.",
        steps: [
          "A contract has to follow set rules and procedures.",
          "The citizen has the right and the means to ask for the record and check whether they were followed.",
          "Knowing this, officials are pressed to act properly and can be held to account if they did not.",
        ],
        answer: "The citizen can check the procedure, which keeps officials answerable.",
      },
      selfCheckExample: {
        prompt: "What changed for Nannu once he asked for the progress of his application and the names of the officials?",
        steps: ["His application under the Right to Information Act made officials answerable.", "His card was made and he was treated warmly."],
        answer: "Officials acted quickly, the card was made and he was treated with courtesy.",
      },
      practiceSet: [
        { prompt: "Define transparency in the sense used in this chapter.", answer: "A citizen's right and means to examine how a decision was taken." },
        { prompt: "Name the law Nannu used.", answer: "The Right to Information Act." },
      ],
      pyqExampleId: "9e80ee19-861c-40d5-9902-bb7185c678b2",
      traps: [
        {
          title: "Defining transparency as honesty",
          body: "Honesty is not the definition. Write that citizens can find out whether decisions followed the correct procedure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-deliberation",
      name: "Deliberation, negotiation and the cost in time",
      intuition:
        "A family that talks before buying a house takes longer than one person deciding alone, but fewer people regret it later.",
      definition:
        "- Non-democratic rulers need not bother about debate in assemblies, majorities or public opinion, so they can decide and act quickly.\n" +
        "- Democracy rests on **deliberation and negotiation**, so some delay is bound to happen.\n" +
        "- A quick decision may not be accepted by the people and may run into trouble.\n" +
        "- A decision taken after following procedures is likely to be **more acceptable and more effective**, so the cost in time is perhaps worth paying.",
      formula: {
        label: "Argument on delay",
        latex: "\\text{Delay} \\rightarrow \\text{Discussion} \\rightarrow \\text{Acceptance} \\rightarrow \\text{Effective decision}",
      },
      authoredExample: {
        prompt: "\"A dictator builds a dam in half the time.\" Why may this still not be the better way? Give three points.",
        steps: [
          "Speed is possible because the dictator need not consult an assembly or public opinion.",
          "People who were not heard may reject the decision, which then meets resistance.",
          "A democracy takes longer to hear them, and its decision is more likely to be accepted and to work.",
        ],
        answer: "Quick orders may fail for want of acceptance; a slower democratic decision can be more effective.",
      },
      selfCheckExample: {
        prompt: "Is delay in a democracy proof that it is inefficient? Give the reason in one line.",
        steps: ["Delay comes from discussion and procedure.", "These improve acceptance of the result."],
        answer: "No. The time spent makes the decision more acceptable and effective.",
      },
      practiceSet: [
        { prompt: "Why can non-democratic rulers act very fast?", answer: "They need not worry about debate in assemblies, majorities or public opinion." },
        { prompt: "On which two processes is democracy based?", answer: "Deliberation and negotiation." },
      ],
      pyqExampleId: "1f18fa59-433b-4ee8-9cde-ba82e0c22cc4",
      traps: [
        {
          title: "Calling democracy quick and efficient",
          body: "Do not claim speed. Admit the delay and then explain what it buys: acceptance and better results.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-legitimate",
      name: "Legitimacy and the contrast with dictatorship",
      intuition:
        "A government can be slow and still be yours. That right to call it our own is what a dictator cannot offer.",
      definition:
        "- A democratic government may be **slow**, less efficient, not always very responsive or clean.\n" +
        "- It is still the **people's own government**, and that makes it **legitimate**.\n" +
        "- This explains the overwhelming support for the idea of democracy.\n" +
        "For a distinction with dictatorship, compare the two on choice of rulers, accountability, rights and openness.",
      formula: {
        label: "Legitimacy answer",
        latex: "\\text{Chosen by people} \\rightarrow \\text{Their own government} \\rightarrow \\text{Accepted as rightful}",
      },
      authoredExample: {
        prompt: "Two governments build equally good schools. One was elected, one seized power. Why is only the first legitimate?",
        steps: [
          "Good work alone does not make a government the people's own.",
          "The first was chosen by the people, who can also remove it.",
          "The second rules without their consent and does not answer to them.",
        ],
        answer: "Legitimacy comes from the people choosing the government, not from the quality of a particular work.",
      },
      selfCheckExample: {
        prompt: "Name one thing a citizen can do with a democratic government that a subject of a dictator cannot.",
        steps: ["A democratic government answers to voters.", "So a citizen can help remove it at an election."],
        answer: "Vote it out of power.",
      },
      practiceSet: [
        { prompt: "Give two weaknesses a democratic government may have and still remain legitimate.", answer: "It may be slow and it may be less efficient." },
        { prompt: "Which feature of democratic government leads to overwhelming support for the idea?", answer: "It is the people's own government, so it is legitimate." },
      ],
      pyqExampleId: "545cc50a-13d6-4c73-bbfb-5fdd04415825",
      traps: [
        {
          title: "Tying legitimacy to good performance",
          body: "A legitimate government is one that is the people's own. It stays legitimate even when slow or imperfect.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxod-record",
      name: "Attentive government and the real record",
      intuition:
        "Hoping a government will listen is one thing. Checking whether it did is another, and the honest answer is mixed.",
      definition:
        "- We may expect a government that is **attentive** to people's needs and largely **free of corruption**.\n" +
        "- The record on these two is **not impressive**: democracies often frustrate people's needs and ignore the demands of a majority, and corruption exists.\n" +
        "- Nothing shows that non-democracies are less corrupt or more sensitive to people.\n" +
        "- Democracies have done better at holding regular free elections and allowing open debate, though many elections do not give everyone a fair chance.\n" +
        "- Their record on **sharing information** with citizens is not very good. Still they are much better than non-democratic regimes.",
      formula: {
        label: "Balanced verdict",
        latex: "\\text{Strength} \\rightarrow \\text{Shortcoming} \\rightarrow \\text{Better than the alternative}",
      },
      authoredExample: {
        prompt: "Assess the claim that democracies are free of corruption. Give three points.",
        steps: [
          "We may expect a democracy to be largely free of corruption, as people can question it.",
          "In practice corruption is common enough to show that democracy is not free of this evil.",
          "There is nothing to show that non-democracies are cleaner, so this is no reason to give up democracy.",
        ],
        answer: "The claim is false, but corruption is not a point in favour of dictatorship either.",
      },
      selfCheckExample: {
        prompt: "In which two areas have democracies had greater success?",
        steps: ["One is about voting, one about talk.", "Regular free elections and conditions for open public debate."],
        answer: "Setting up regular and free elections, and conditions for open public debate.",
      },
      practiceSet: [
        { prompt: "Where do most democracies fall short in elections?", answer: "They do not give everyone a fair chance." },
        { prompt: "How is the record of democracies on sharing information with citizens?", answer: "Not very good, though better than that of non-democratic regimes." },
      ],
      pyqExampleId: "45099537-1c56-4f76-b46f-47768289211a",
      traps: [
        {
          title: "Claiming a perfect record",
          body: "In an examine or assess question, include the weak side: needs ignored, corruption and unfair elections.",
        },
      ],
    },
  ],
};
