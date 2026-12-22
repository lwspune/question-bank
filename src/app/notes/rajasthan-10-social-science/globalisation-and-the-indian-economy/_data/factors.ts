import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GL_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors that Have Enabled Globalisation",
  title: "Factors that Have Enabled Globalisation",
  oneLineDefinition:
    "Two things made globalisation possible: rapid improvement in technology, above all transport and information technology, and the liberalisation of foreign trade and investment from about 1991.",
  whyItMatters:
    "3 questions, all one-mark parts of Section A. A 2024 MCQ asked on what a tax is imposed as a trade barrier, a 2024 one-line answer asked the main factor that stimulated globalisation, and a 2026 blank asked which process rapid improvement in technology has stimulated.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgl-tech-push",
      name: "Technology: the main push behind globalisation",
      intuition:
        "A magazine for London readers can be designed and printed in Delhi, paid for in seconds and flown back. None of that is possible without fast transport, the internet and phones. That is why technology comes first.",
      definition:
        "- **Rapid improvement in technology** has been one major factor that stimulated the globalisation process.\n" +
        "- In the past **fifty years**, transport technology has made **faster delivery of goods** over long distances possible **at lower costs**.\n" +
        "- **Information and communication technology (IT):** telecommunications, computers and the Internet let people contact each other around the world, get information instantly and communicate from remote areas. Satellite communication helps this.\n" +
        "- The Internet lets us send instant e-mail and talk across the world at **negligible cost**.",
      table: {
        columns: ["Technology", "What it did for globalisation"],
        rows: [
          { cells: ["Containers", "Loaded intact onto ships, railways, planes and trucks; cut port handling costs and sped up exports"] },
          { cells: ["Cheaper air transport", "Much greater volumes of goods carried by airlines"] },
          {
            cells: ["Telecommunications", "Telegraph, telephone including mobiles, and fax link people across the world instantly"],
            noteAmber: "Board 2024 and 2026 both asked for technology as the factor that stimulated globalisation.",
            pyqExampleId: "f0630d14-22e7-42e9-b1d5-91d04b682892",
          },
          { cells: ["Computers and the Internet", "Share information on almost anything; e-mail, voice-mail and e-banking at negligible cost"] },
        ],
      },
      selfCheckExample: {
        prompt: "How did containers help the transport of goods?",
        steps: [
          "Goods are packed in containers that can be loaded whole onto ships, trains, planes and trucks.",
          "This cut port handling costs and raised the speed at which exports reach markets.",
        ],
        answer: "They cut port handling costs and made exports reach markets faster.",
      },
      practiceSet: [
        {
          prompt: "In the book's IT example, which two cities are linked to produce a news magazine?",
          answer: "London, where it is read, and Delhi, where it is designed and printed.",
        },
        { prompt: "What is e-banking?", answer: "Paying money from one bank to another instantly through the Internet." },
      ],
      pyqExampleId: "f0630d14-22e7-42e9-b1d5-91d04b682892",
      traps: [
        {
          title: "Only transport counts as technology",
          body: "The book gives two kinds: transport (containers, cheaper air freight) and information and communication technology. Name both if the answer has room.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxgl-opening-up",
      name: "Liberalisation of foreign trade and investment",
      intuition:
        "A young plant is fenced in until it can stand on its own. India fenced its new industries with trade barriers after Independence, and took most of the fence down around 1991 when it judged they could face world competition.",
      definition:
        "- After **Independence** the Indian government put barriers on foreign trade and foreign investment to **protect producers within the country** from foreign competition. Industries were just coming up in the **1950s and 1960s**.\n" +
        "- India then allowed imports of only **essential items** such as machinery, fertilisers and petroleum. All developed countries also protected their producers in their early stages.\n" +
        "- **Starting around 1991**, India made far-reaching changes: it decided Indian producers should compete with producers around the globe, as competition would improve their quality. Powerful international organisations supported this.\n" +
        "- Barriers on foreign trade and foreign investment were removed to a large extent.\n" +
        "- **Liberalisation** means removing barriers or restrictions set by the government. Businesses can then decide freely what to import or export.",
      formula: {
        label: "Barrier, then liberalisation",
        latex: "\\text{Tax on imports (barrier)} \\xrightarrow{\\text{remove}} \\text{Liberalisation}",
      },
      authoredExample: {
        prompt: "Why did India put barriers on foreign trade after Independence, and why did it remove them later?",
        steps: [
          "Industries were just coming up in the 1950s and 1960s, and competition from imports would not have let them grow. So barriers protected producers within the country.",
          "Around 1991 the government felt Indian producers should compete with producers around the globe, because competition would push them to improve quality.",
          "So the barriers were removed to a large extent.",
        ],
        answer: "Barriers protected young Indian industries; they were removed around 1991 so that competition would improve Indian producers.",
      },
      selfCheckExample: {
        prompt: "What is meant by liberalisation?",
        steps: ["The government removes the barriers or restrictions it had set on trade and investment."],
        answer: "Removing barriers or restrictions set by the government.",
      },
      practiceSet: [
        {
          prompt: "Name three essential items India allowed to be imported in its early years.",
          answer: "Machinery, fertilisers and petroleum.",
        },
        {
          prompt: "Starting around which year did India make far-reaching changes in its trade policy?",
          answer: "1991",
        },
      ],
      pyqExampleId: "4ba4c140-fc04-4ac5-9906-1efef60cc4de",
      traps: [
        {
          title: "Barriers were always wrong",
          body: "The book says barriers were necessary after Independence to protect new industries, and that developed countries did the same in their early stages.",
        },
        {
          title: "Picking the tax on exports",
          body: "The trade barrier in the book is a tax on imports. It makes foreign goods dearer, so fewer come into the country.",
        },
      ],
    },
  ],
};
