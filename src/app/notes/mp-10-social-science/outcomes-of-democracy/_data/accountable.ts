import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_OD_ACCOUNTABLE_NOTE: SubtopicNote = {
  subtopicName: "Accountable, Responsive and Legitimate Government",
  title: "Accountable, Responsive and Legitimate Government",
  oneLineDefinition:
    "The most basic outcome of democracy is a government that is accountable to citizens, responsive to their needs and legitimate as the people's own government; it is slower than a dictatorship because it follows procedures, but its decisions are more acceptable.",
  whyItMatters:
    "4 questions, all 2-mark answers. The paper asked for the sources of information about the government (2024) and two outcomes of democracy (2025). In 2026 it asked the role of citizens in a democracy, with an OR on two reasons a democratic government takes time to decide.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxod-accountable",
      name: "Accountable, responsive and legitimate: what each word means",
      intuition:
        "In a democracy the people hire the government, the way a family hires a tutor. The family chooses the tutor, checks the work and can replace the tutor at the next chance. A government chosen and checked by its people in this way is accountable to them.",
      definition:
        "- **Accountable:** the government answers to the citizens. People have the **right to choose their rulers** and **control over the rulers**.\n" +
        "- **Responsive:** the government pays attention to the needs and expectations of the citizens.\n" +
        "- **Legitimate:** it is the **people's own government**. It may be slow, less efficient, not always responsive or clean, yet people support it because they elected it.\n" +
        "- **Citizens' role:** choose their representatives in elections, take part in decision making that affects them, and use the ways democracy gives them to hold the government accountable.\n" +
        "- **Record:** democracies often frustrate people's needs and are not free of **corruption**. But nothing shows that non-democracies are less corrupt or more sensitive to the people.\n" +
        "- **Support:** in South Asia most people wish to be ruled by representatives elected by them. Democracy's ability to **generate its own support** is itself an outcome.",
      authoredExample: {
        prompt: "Why is a democratic government called a legitimate government? Answer in two points.",
        steps: [
          "It is chosen by the people in elections, so it is the people's own government.",
          "Even when it is slow or less efficient, people support it because they elected it, and support for democracy is strong across the world.",
        ],
        answer: "Because the people elect it, it is their own government and has their support",
      },
      selfCheckExample: {
        prompt: "What does it mean to say that a democratic government is responsive?",
        steps: [
          "A responsive government listens to what the people need and expect.",
          "It acts on those needs instead of ignoring them.",
        ],
        answer: "It pays attention to and acts on the needs and expectations of the citizens",
      },
      practiceSet: [
        { prompt: "Give two outcomes of democracy other than an accountable government.", answer: "Accommodation of social diversity, and dignity and freedom of the citizens" },
        { prompt: "Is a democratic government free of corruption?", answer: "No. But non-democracies are not shown to be less corrupt" },
        { prompt: "What does accountable government mean?", answer: "A government that answers to the citizens, who choose and control their rulers" },
      ],
      pyqExampleId: "b13ad36b-05df-4d6c-a500-a50367428e8e",
      traps: [
        {
          title: "Accountable mixed up with efficient",
          body: "Accountable means the government answers to the people. It does not mean the government is fast. A democracy can be slow and still be accountable.",
        },
        {
          title: "Voting as the only role",
          body: "For two marks, add a second point after voting: citizens take part in decisions and hold the government accountable by questioning what it does.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxod-transparency",
      name: "Transparency and the right to information",
      intuition:
        "If a school announced exam results without showing anyone the marks, students would doubt them. When the marks sheet is open, anyone can check that the rules were followed. Open government works the same way.",
      definition:
        "- Democracy makes sure decisions follow **norms and procedures**.\n" +
        "- A citizen who wants to know whether a decision was taken through the correct procedures can find this out. She has the **right and the means** to examine how decisions are made.\n" +
        "- This is called **transparency**. It is often missing from a non-democratic government.\n" +
        "- Ways to judge a democracy on this outcome: **regular, free and fair elections**; **open public debate** on major policies and laws; and **citizens' right to information** about the government and how it works.\n" +
        "- **Record:** democracies have done well at holding regular, free elections and allowing open debate, but their record on **sharing information** with citizens is not very good.",
      table: {
        columns: ["Practice to look for", "What it gives the citizen", "How democracies have done"],
        rows: [
          { cells: ["Regular, free and fair elections", "A chance to choose and change the rulers", "Greater success, though not every election gives everyone a fair chance"] },
          { cells: ["Open public debate on major policies and laws", "A say before big decisions are made", "Conditions for open debate are mostly set up, but not every decision is debated"] },
          {
            cells: ["Right to information about the government", "A way to check that decisions followed the correct procedure", "Not a very good record of sharing information"],
            pyqExampleId: "4423c51b-b952-4045-80eb-998a074921f8",
            noteAmber: "Board 2024 asked for the sources of information about the government.",
          },
        ],
      },
      practiceSet: [
        { prompt: "What is transparency in a democracy?", answer: "The right and means of a citizen to examine how a decision was made and whether it followed the correct procedure" },
        { prompt: "Name two documents that show what the government knows about a family.", answer: "A ration card and a voter identity card" },
        { prompt: "Name two everyday sources from which a citizen learns about the work of the government.", answer: "Newspapers and television (or radio, the internet, the right to information)" },
      ],
      pyqExampleId: "4423c51b-b952-4045-80eb-998a074921f8",
      traps: [
        {
          title: "Transparency in a dictatorship",
          body: "Transparency is a feature of democracy. A non-democratic government often hides how its decisions are taken.",
        },
        {
          title: "Only one source",
          body: "A two-mark answer on sources of information needs two distinct sources, such as the newspaper and the citizen's right to information.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxod-delay",
      name: "Why a democratic government takes time to decide",
      intuition:
        "A family that talks to everyone before buying a house is slower than one person who buys on impulse. But the family's choice is the one everyone accepts and lives with happily. Democracy pays this cost of time on purpose.",
      definition:
        "- Non-democratic rulers need not bother about **deliberation in assemblies**, majorities or public opinion, so they can decide and act very quickly.\n" +
        "- Democracy is based on **deliberation and negotiation**, so some **delay** is bound to happen.\n" +
        "- A democratic government takes time to **follow procedures** before reaching a decision.\n" +
        "- Because it followed procedures, its decisions are **more acceptable** to the people and **more effective**.\n" +
        "- A fast decision that people do not accept may face problems later. So the **cost of time** that democracy pays is worth it.",
      authoredExample: {
        prompt: "Some people say democracy is inefficient because it is slow. Argue against this view in two points.",
        steps: [
          "A quick decision taken without asking the people may not be accepted, and then it faces problems.",
          "A democratic decision takes longer because it follows procedures, but that makes it more acceptable and more effective, so the time spent is worth it.",
        ],
        answer: "Slower decisions are more acceptable and more effective, so democracy's cost of time is worth paying",
      },
      selfCheckExample: {
        prompt: "Why can a dictator take decisions faster than a democratic government?",
        steps: [
          "A dictator need not hold debates in an assembly.",
          "He does not have to worry about majorities or public opinion.",
        ],
        answer: "He does not have to deliberate or win majorities and public opinion",
      },
      practiceSet: [
        { prompt: "On which two ideas is democracy based that cause some delay in decisions?", answer: "Deliberation and negotiation" },
        { prompt: "Name the cost that democracy pays for its acceptable decisions.", answer: "The cost of time" },
        { prompt: "Why are democratic decisions more effective?", answer: "Because they follow procedures, people accept them" },
      ],
      pyqExampleId: "671b8f84-d552-4917-b2b8-c57516974834",
      traps: [
        {
          title: "Slow means inefficient",
          body: "Delay in a democracy comes from following procedures, and it makes decisions acceptable. Do not write that democracy is useless because it is slow.",
        },
        {
          title: "Reasons without the word procedure",
          body: "A full answer names the cause: deliberation and negotiation, and following set procedures. A vague \"many people\" without these words loses the mark.",
        },
      ],
    },
  ],
};
