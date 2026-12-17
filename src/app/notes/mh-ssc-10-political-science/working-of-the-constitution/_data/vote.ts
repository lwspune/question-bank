import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_WC_VOTE_NOTE: SubtopicNote = {
  subtopicName: "Right to Vote",
  title: "Right to Vote: Adult Suffrage and the Voting Age of 18",
  oneLineDefinition:
    "The Constitution gave every adult man and woman an equal right to vote, first at 21 years and later at 18, which made India the largest democracy in the world.",
  whyItMatters:
    "Six questions, four of them from board papers: the voters' age (2025), the effects of lowering the voting age from 21 to 18 (2024), and a fill in the blank on the essence of democracy (2020 and 2022). The exercise adds the largest democracy as a true or false item.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspwc-adult-suffrage",
      name: "Adult suffrage and the voting age",
      intuition:
        "Before independence, many rules kept people from voting. The Constitution swept them away and gave the vote equally to every adult, man or woman.",
      definition:
        "The Indian Constitution made the provision of the **right to vote for adults**.\n" +
        "- In the **pre-independence period** several provisions existed which **restricted** the right to vote.\n" +
        "- All such provisions were **cancelled after independence**.\n" +
        "- The Constitution guaranteed **adult suffrage** by giving the right to vote **equally to both men and women** above the age of **21 years**.\n" +
        "- The voting age was later **reduced from 21 to 18**.\n\n" +
        "So today the voters' age decided by the Constitution is **18 years**.",
      table: {
        columns: ["Stage", "Right to vote"],
        rows: [
          { cells: ["Before independence", "Several provisions restricted the right to vote"] },
          { cells: ["After independence", "Restrictions cancelled; equal vote for men and women above 21 years"] },
          { cells: ["Later change", "Voting age reduced from 21 to 18 years"], pyqExampleId: "a95529cc-af9b-475c-9e7c-cc1321d24579", noteAmber: "Board 2025 asked the voters' age as a fill in the blank." },
        ],
      },
      pyqExampleId: "a95529cc-af9b-475c-9e7c-cc1321d24579",
      selfCheckExample: {
        prompt: "What happened, after independence, to the old provisions which restricted the right to vote?",
        steps: [
          "Before independence several provisions restricted the right to vote.",
          "After independence all such provisions were cancelled and adult suffrage was guaranteed.",
        ],
        answer: "They were all cancelled, and the Constitution gave the right to vote equally to men and women.",
      },
      practiceSet: [
        { prompt: "What was the first voting age fixed by the Indian Constitution?", answer: "21 years" },
        { prompt: "Did the Constitution give women the right to vote on the same terms as men?", answer: "Yes, the right to vote was given equally to both men and women" },
        { prompt: "What is the term for giving every adult the right to vote?", answer: "Adult suffrage" },
      ],
      traps: [
        {
          title: "21 first, 18 later",
          body: "Do not write that the Constitution began with 18. It first gave the vote at **21 years**; the age was **later reduced to 18**. A question on today's voters' age wants 18.",
        },
        {
          title: "Essence of democracy is a different question",
          body: "A blank on \"the essence of democracy\" is answered on the Decentralisation page: the book says **decentralisation of power is central to democratic government**. Adult suffrage is what made India the largest democracy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspwc-age-effects",
      name: "Effects of lowering the voting age",
      intuition:
        "Lowering the age to 18 brought crores of young people into politics at once. That changed not only how many people vote but also what kind of parties compete.",
      definition:
        "**Effects of reducing the voting age from 21 to 18:**\n" +
        "- It gave the **young generation** in India the opportunity of **political participation**.\n" +
        "- With adult suffrage, it made India the **largest democracy in the world**: India has the **largest number of voters** of any democratic nation.\n" +
        "- The change is **not only quantitative but also qualitative**: **new political parties** are emerging with the **active support of young voters**.\n" +
        "- These parties **represent various expectations** of people and **compete** in the political sphere.",
      table: {
        columns: ["Kind of effect", "What changed"],
        rows: [
          { cells: ["Participation", "Young generation got a chance to take part in politics"], pyqExampleId: "420cb7bb-b680-4cca-88cf-95e85ce68e21", noteAmber: "Board 2024 asked these effects as a short answer." },
          { cells: ["Quantitative", "Largest number of voters; India the largest democracy"] },
          { cells: ["Qualitative", "New parties emerging with support of young voters, representing various expectations"] },
        ],
      },
      pyqExampleId: "420cb7bb-b680-4cca-88cf-95e85ce68e21",
      selfCheckExample: {
        prompt: "Why does the book call the change in voting age qualitative as well as quantitative?",
        steps: [
          "Quantitative: the number of voters grew, making India's electorate the largest of any democracy.",
          "Qualitative: new political parties emerged with the active support of young voters.",
          "These parties represent various expectations of people and compete in the political sphere.",
        ],
        answer: "It increased the number of voters, and it also changed politics, as new parties backed by young voters began to represent new expectations.",
      },
      practiceSet: [
        { prompt: "Which section of people got the opportunity of political participation when the voting age was reduced?", answer: "The young generation" },
        { prompt: "With whose active support are new political parties emerging, according to the book?", answer: "Young voters" },
        { prompt: "True or false: India has the largest number of voters compared to any other democratic nation.", answer: "True" },
      ],
      traps: [
        {
          title: "Give both kinds of effect",
          body: "A short answer that gives only \"more voters\" loses marks. Add the **qualitative** effect: new parties backed by young voters, representing various expectations of people.",
        },
      ],
    },
  ],
};
