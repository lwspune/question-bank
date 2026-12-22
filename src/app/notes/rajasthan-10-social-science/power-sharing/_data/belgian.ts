import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_PS_BELGIAN_NOTE: SubtopicNote = {
  subtopicName: "Accommodation in Belgium",
  title: "Accommodation in Belgium: The Belgian Model",
  oneLineDefinition:
    "Belgium rewrote its constitution so that no language community could rule alone, and one of the new layers it built was the community government.",
  whyItMatters:
    "3 questions, all one-mark parts. The MCQs of 2023 and 2024 both asked in which country the community government was set up (Belgium), and 2026 asked what a veto means. Learn each part of the Belgian model in its exact words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxps-model-parts",
      name: "The parts of the Belgian model",
      intuition:
        "Belgium's leaders did not let the bigger group win. They accepted that the country has different regions and cultures, and built rules so that every community has a share in power.",
      definition:
        "- Belgium's leaders accepted that the country's regions differ and its cultures are diverse.\n" +
        "- They changed the constitution **four times, from 1970 to 1993**, until they had a plan that let all the communities stay in one country.\n" +
        "- **Equal ministers:** by the constitution, Dutch speakers and French speakers get the same number of ministers in the central government.\n" +
        "- **Special laws:** such a law passes only if most members of **every** language group back it.\n" +
        "- **State Governments:** the two regions got their own State Governments, which took over many central powers. The book stresses that they are **not subordinate** to the centre.\n" +
        "- **Brussels:** the capital has its own government, with equal seats for the two communities.\n" +
        "- **Community government:** a third tier, beside the central and state governments. Each language community (Dutch, French or German-speaking) elects one, wherever its members live, and it decides **cultural, educational and language** questions.\n" +
        "- The result: civic strife and a split of the country on language lines were avoided. **Brussels** was later chosen as the headquarters of the **European Union**.",
      table: {
        columns: ["Level or rule", "Who shares power in it"],
        rows: [
          { cells: ["Central government", "Equal numbers of Dutch and French-speaking ministers"] },
          { cells: ["State governments of the two regions", "Each region runs its own government, not under the centre"] },
          { cells: ["Brussels government", "Both communities, with equal representation"] },
          {
            cells: ["Community government", "Each language community elects its own, for culture, education and language"],
            noteAmber: "Board 2024 and Board 2023 both asked the country where this government exists. It is Belgium, never Sri Lanka.",
            pyqExampleId: "ad770165-3a01-4581-b78b-55ec4e623851",
          },
        ],
        caption: "The French speakers accepted equal seats in Brussels because the Dutch speakers had accepted equal seats in the central government.",
      },
      practiceSet: [
        { prompt: "Between which years did Belgium amend its constitution four times?", answer: "Between 1970 and 1993" },
        { prompt: "On which matters can the community government of Belgium decide?", answer: "Cultural, educational and language-related matters" },
        { prompt: "Which European body has its headquarters in Brussels?", answer: "The European Union" },
        { prompt: "Which three language communities can each elect a community government in Belgium?", answer: "The Dutch, French and German-speaking communities" },
      ],
      selfCheckExample: {
        prompt: "State any two elements of the Belgian model.",
        steps: [
          "The number of Dutch and French-speaking ministers in the central government is equal.",
          "Many central powers were given to the State Governments of the two regions, which are not under the Central Government.",
        ],
        answer: "Equal Dutch and French ministers at the centre, and strong State Governments that are not subordinate to the centre",
      },
      pyqExampleId: "ad770165-3a01-4581-b78b-55ec4e623851",
      traps: [
        {
          title: "Placing the community government in Sri Lanka or India",
          body: "The community government belongs to Belgium. Sri Lanka chose majority rule and built nothing like it.",
        },
        {
          title: "Thinking a region elects the community government",
          body: "It is elected by the members of one language community wherever they live in Belgium, not by the people of one region.",
        },
        {
          title: "Calling Belgium's State Governments junior to the centre",
          body: "The book says the State Governments are not subordinate to the Central Government.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxps-veto",
      name: "Veto: the power to block a decision",
      intuition:
        "A veto is a kind of stop button. Whoever holds it can say no, and the decision cannot go ahead. Belgium's special laws give every language group a stop button of this kind.",
      definition:
        "- **Veto:** the power to reject or block a decision or a law, even when others are in favour of it.\n" +
        "- In Belgium, special laws need a majority of members from **each** linguistic group. So if one group says no, the law cannot pass.\n" +
        "- The book's words for the result: no single community can make decisions **unilaterally** (on its own).",
      formula: {
        label: "How the Belgian rule works",
        latex: "\\text{a majority in EACH language group} \\Rightarrow \\text{special law passes}",
      },
      authoredExample: {
        prompt: "How do Belgium's special laws stop one community from deciding alone?",
        steps: [
          "A special law must win the backing of most members in every language group, not just most members overall.",
          "If the members of one group refuse, the law cannot pass, so each group can block it.",
          "So no single community can make decisions unilaterally.",
        ],
        answer: "Each language group must agree, so either group can block a special law and no community can decide alone",
      },
      selfCheckExample: {
        prompt: "What does the word unilaterally mean in the sentence: no single community can make decisions unilaterally?",
        steps: [
          "Uni means one.",
          "A unilateral decision is taken by one side alone, without the others agreeing.",
        ],
        answer: "By one side alone, without the agreement of the others",
      },
      practiceSet: [
        { prompt: "Can one language group alone pass a special law in Belgium?", answer: "No, it needs a majority from each language group" },
        { prompt: "In Belgium, who can stop a special law from passing?", answer: "Any one language group, if most of its members oppose the law" },
      ],
      pyqExampleId: "db4bc52a-fa59-4263-8f35-af5dd31f8ecb",
      traps: [
        {
          title: "Defining veto as a vote in favour",
          body: "A veto is a power to say no and stop a decision. It is not a vote that helps a decision pass.",
        },
        {
          title: "Saying the Dutch majority decides alone",
          body: "Even though Dutch speakers are the majority in Belgium, special laws need the French speakers' members to agree too.",
        },
      ],
    },
  ],
};
