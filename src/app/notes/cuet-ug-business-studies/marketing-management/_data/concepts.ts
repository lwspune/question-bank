import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_MM_CONCEPTS_NOTE: SubtopicNote = {
  subtopicName: "Marketing Concepts and the Marketing Mix",
  title: "Marketing Concepts and the Marketing Mix",
  oneLineDefinition:
    "What can be marketed, the functions of marketing, the five marketing philosophies, the four Ps of the marketing mix, and pricing.",
  whyItMatters:
    "This page has 11 questions from every year 2023 to 2026, 10 EASY and 1 MODERATE. Four came from one 2024 case about a snack chain, each asking which element of the marketing mix a line shows.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsmm-philosophies",
      name: "Marketing, its functions and philosophies",
      intuition:
        "Marketing is everything a firm does to find out what buyers want and get it to them at a profit. Over time, firms have changed what they put first: output, quality, selling, the customer, and finally society.",
      definition:
        "- **What can be marketed:** physical products, services (such as online trading), ideas (such as family planning), persons, places (such as a tourist city), experiences, events (such as a fashion show), organisations and properties.\n" +
        "- **Functions of marketing:** gathering and analysing market information, marketing planning, product designing and development, standardisation and grading, packaging and labelling, **branding**, customer support services, **pricing**, promotion, physical distribution, transportation and **warehousing**.\n" +
        "- **Production concept:** availability and cheapness; profit through volume of production.\n" +
        "- **Product concept:** when supply grew, buyers looked for **quality, performance and features**, so firms focused on continuous product improvement.\n" +
        "- **Selling concept:** buyers will not buy enough unless persuaded, so firms focus on aggressive selling and promotion.\n" +
        "- **Marketing concept:** start from the **customer's needs** and achieve **profit through customer satisfaction**.\n" +
        "- **Societal marketing concept:** satisfy customers while also looking after the **long-term welfare of society** and the environment.\n" +
        "- **States of demand:** when demand is more than the firm can or wants to handle, it is **overfull demand**, and the manager reduces it for a time by **demarketing** (less promotion, higher prices).",
      table: {
        columns: ["Philosophy", "Focus"],
        rows: [
          { cells: ["Production", "Quantity and low cost"] },
          { cells: ["Product", "Quality and features"] },
          { cells: ["Selling", "Persuading buyers"] },
          { cells: ["Marketing", "Customer needs"] },
          { cells: ["Societal marketing", "Customers and society"] },
        ],
      },
      selfCheckExample: {
        prompt: "A detergent maker reformulates its powder so it does not harm rivers, even though customers never asked for it. Which marketing philosophy is this?",
        steps: ["It looks after the welfare of society and the environment as well as customers."],
        answer: "The societal marketing concept",
      },
      practiceSet: [
        { prompt: "Which philosophy aims at profit through customer satisfaction?", answer: "The marketing concept" },
        { prompt: "Is warehousing a function of marketing?", answer: "Yes" },
        { prompt: "Under which category of things that can be marketed does a tourist city fall?", answer: "Places" },
      ],
      pyqExampleId: "025030d5-e971-466f-ba75-9048b06640a3",
      traps: [
        {
          title: "Tendering is not marketing",
          body: "Inviting bids for a supply is a purchasing activity; it is not one of the functions of marketing.",
        },
        {
          title: "Demarketing cuts demand on purpose",
          body: "When demand is more than the firm can handle, the manager reduces it for a time, for example by raising prices.",
        },
        {
          title: "Societal goes beyond the customer",
          body: "The societal marketing concept adds the welfare of society and the environment to customer satisfaction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsmm-mix",
      name: "The marketing mix",
      intuition:
        "The marketing mix is the set of four things a firm controls to win buyers: what it sells, what it charges, where it sells and how it tells people about it.",
      definition:
        "- The **marketing mix** is the set of marketing tools a firm uses to pursue its objectives: the **four Ps**: **product, price, place and promotion**.\n" +
        "- **Product:** anything of value offered to the market for exchange, whether a good, a service or an idea; it covers quality, features, packaging and branding.\n" +
        "- **Price:** the amount of money customers pay to get the product.\n" +
        "- **Place (physical distribution):** making the product **available to customers at the right time and place**. It has two parts: **channels of distribution** (such as wholesalers and retailers) and **physical distribution**, whose components are **order processing, transportation, warehousing and inventory control**.\n" +
        "- **Promotion:** informing and persuading customers, through advertising, personal selling, sales promotion and public relations.",
      table: {
        columns: ["P", "Decides"],
        rows: [
          { cells: ["Product", "What is offered"] },
          { cells: ["Price", "What the customer pays"] },
          { cells: ["Place", "Where and when it is available"] },
          { cells: ["Promotion", "How customers learn of it"] },
        ],
      },
      selfCheckExample: {
        prompt: "A shoe brand starts selling through an online store as well as its own showrooms so that customers in small towns can buy it. Which element of the marketing mix is this?",
        steps: ["It makes the product available in more places."],
        answer: "Place (physical distribution)",
      },
      practiceSet: [
        { prompt: "Name the four Ps of the marketing mix.", answer: "Product, price, place and promotion" },
        { prompt: "Name the four components of physical distribution.", answer: "Order processing, transportation, warehousing and inventory control" },
        { prompt: "Which element of the marketing mix includes advertising?", answer: "Promotion" },
      ],
      pyqExampleId: "1092bb40-a279-420b-b177-8595bc0104dd",
      traps: [
        {
          title: "Place, not placement",
          body: "The fourth P is place; placement is a step of staffing, not part of the marketing mix.",
        },
        {
          title: "Place has two parts",
          body: "Place covers both the channels of distribution and the physical movement of goods.",
        },
        {
          title: "Warehousing serves place",
          body: "Storing goods until they are needed is part of physical distribution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsmm-pricing",
      name: "Pricing and its factors",
      intuition:
        "A price must cover costs, suit what buyers will pay, stand up against rivals and serve what the firm is trying to achieve.",
      definition:
        "- **Factors affecting price:** **product cost** (it sets the lower limit), the **utility and demand** of the product (it sets the upper limit), the **extent of competition**, government and legal regulations, **pricing objectives** and the marketing methods used.\n" +
        "- **Pricing objectives:** a firm that wants to **maximise profit in the short run** charges the maximum price it can; one that wants profit in the **long run** keeps prices lower to build the market. A firm aiming at **product quality leadership** normally charges **higher** prices to cover the cost of quality. **Survival** in hard times may mean any price that covers costs.\n" +
        "- A firm with better quality than its rivals can charge a higher price.",
      table: {
        columns: ["Factor", "Effect on price"],
        rows: [
          { cells: ["Product cost", "Sets the lower limit"] },
          { cells: ["Utility and demand", "Sets the upper limit"] },
          { cells: ["Stiff competition", "Keeps price down"] },
          { cells: ["Quality leadership", "Supports a higher price"] },
        ],
      },
      selfCheckExample: {
        prompt: "A new company with a costly product sees no rival in the market for the next few months and wants quick returns. What price should it charge?",
        steps: ["It aims at short-run profit and faces no competition."],
        answer: "A high price, close to the maximum buyers will pay",
      },
      practiceSet: [
        { prompt: "Which factor sets the lower limit of price?", answer: "Product cost" },
        { prompt: "Which factor sets the upper limit of price?", answer: "Utility and demand" },
        { prompt: "Does stiff competition push price up or down?", answer: "Down" },
      ],
      pyqExampleId: "bb3d97bc-5512-40ab-94a7-123230a3777e",
      traps: [
        {
          title: "Cost is the floor",
          body: "In the long run a price must at least cover the cost of the product, so cost sets the lower limit.",
        },
        {
          title: "Demand is the ceiling",
          body: "No buyer pays more than the product is worth to him, so utility and demand set the upper limit.",
        },
        {
          title: "Law can limit price",
          body: "For some essential goods the government fixes or controls the price, whatever the firm would like.",
        },
      ],
    },
  ],
};
