import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_CP_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Consumer Rights and Responsibilities",
  title: "Consumer Rights and Responsibilities",
  oneLineDefinition:
    "Why consumer protection matters to consumers and to business, the six consumer rights, quality marks, and a consumer's own responsibilities.",
  whyItMatters:
    "This page has 7 questions from 2024 to 2026, 3 EASY and 4 MODERATE. Most describe a situation and ask which consumer right or which reason for consumer protection it shows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetscp-importance",
      name: "Importance of consumer protection",
      intuition:
        "A single buyer is weak against a large seller. Consumer protection matters to consumers because they can be cheated, and to business because a firm that cheats its buyers cannot last.",
      definition:
        "- **From the consumers' point of view:** consumer **ignorance** about their rights and remedies; consumers are **unorganised**; and **widespread exploitation** of consumers through unfair trade practices.\n" +
        "- **From the business point of view:** the **long-term interest of business** (satisfied customers come back); **business uses society's resources**, so it must serve society's interest; **social responsibility** (consumers are one of the stakeholders whose interest business must look after); **moral justification** (it is right to deal fairly); and **government intervention** (a business that exploits consumers invites government action).",
      table: {
        columns: ["Point of view", "Reasons"],
        rows: [
          { cells: ["Consumers", "Ignorance, being unorganised, widespread exploitation"] },
          { cells: ["Business", "Long-term interest, society's resources, social responsibility, moral justification, government intervention"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company deals fairly with its buyers because it fears that otherwise the government will pass stricter laws against the industry. Which reason for consumer protection is this?",
        steps: ["The firm acts to avoid action by the government."],
        answer: "Government intervention",
      },
      practiceSet: [
        { prompt: "Name the three reasons for consumer protection from the consumers' point of view.", answer: "Consumer ignorance, unorganised consumers and widespread exploitation" },
        { prompt: "Whose resources does a business use, according to the case for consumer protection?", answer: "Society's resources" },
        { prompt: "Why is it in the long-term interest of a business to protect consumers?", answer: "Satisfied customers keep buying and bring in others" },
      ],
      pyqExampleId: "17108fdc-83e6-4786-a826-2c81d157e588",
      traps: [
        {
          title: "Two points of view",
          body: "Consumer protection has reasons from the consumers' side and from the business side; keep the two lists apart.",
        },
        {
          title: "Government intervention is a reason too",
          body: "A business that ignores consumers may face government action, which is itself a reason for business to protect them.",
        },
        {
          title: "Consumers are unorganised",
          body: "Individual consumers rarely act together, which leaves them weak against large sellers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetscp-rights",
      name: "Consumer rights, quality marks and responsibilities",
      intuition:
        "The law gives every consumer six rights, from safe products to a hearing when things go wrong. In return, a consumer has responsibilities: to buy carefully and to speak up.",
      definition:
        "- **Right to safety:** protection against goods and services that are hazardous to life and health.\n" +
        "- **Right to be informed:** complete information about the product before buying, such as ingredients, date of manufacture, price and directions for use.\n" +
        "- **Right to choose:** freedom to choose from a **variety of products at competitive prices**; the 2019 Act words it as the **right to be assured** of such access.\n" +
        "- **Right to be heard:** the right to file a complaint and be heard when dissatisfied.\n" +
        "- **Right to seek redressal:** the right to get relief, such as replacement, removal of defect or compensation.\n" +
        "- **Right to consumer education:** the right to acquire knowledge and be a well-informed consumer.\n" +
        "- **Quality marks:** **ISI** for electrical goods, **Agmark** for agricultural products, **FPO** for processed fruit and vegetable products such as **jams, pickles and squashes**, and the **hallmark** for gold jewellery.\n" +
        "- **Consumer responsibilities:** be aware of the goods and their quality; buy only standardised goods; learn about the risks of products, follow the manufacturer's instructions and use them safely; read labels; be honest in dealings; **ask for a cash memo**; **file a complaint** in an appropriate consumer forum when there is a shortcoming, even if the amount is small; form consumer societies; and **respect the environment**.\n" +
        "- **Consumer organisations and NGOs**, not individual consumers, publish periodicals and reports to educate consumers.",
      table: {
        columns: ["Quality mark", "Used on"],
        rows: [
          { cells: ["ISI", "Electrical goods"] },
          { cells: ["Agmark", "Agricultural products"] },
          { cells: ["FPO", "Processed fruit and vegetable products"] },
          { cells: ["Hallmark", "Gold jewellery"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pressure cooker bursts because of a faulty valve and injures the user. Which consumer right was violated?",
        steps: ["The product was hazardous to life and health."],
        answer: "The right to safety",
      },
      practiceSet: [
        { prompt: "Which right is reinforced when a restaurant must list the ingredients of each dish?", answer: "The right to be informed" },
        { prompt: "Which quality mark appears on a jar of mixed fruit jam?", answer: "FPO" },
        { prompt: "Why should a consumer ask for a cash memo?", answer: "It is the proof of purchase needed to file a complaint" },
      ],
      pyqExampleId: "e1dcafb8-1944-4008-81ee-bad5947ce116",
      traps: [
        {
          title: "Agmark is for farm produce",
          body: "Agmark is the quality mark for agricultural products such as honey or spices, not for electrical goods.",
        },
        {
          title: "Informed comes before buying",
          body: "The right to be informed is about details given before purchase, such as ingredients and date of manufacture.",
        },
        {
          title: "Publishing is for organisations",
          body: "Publishing periodicals on consumer problems is work of consumer organisations, not a responsibility of each consumer.",
        },
        {
          title: "Small amounts still count",
          body: "A responsible consumer files a complaint even when the amount lost is small.",
        },
      ],
    },
  ],
};
