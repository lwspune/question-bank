import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_MM_PRODUCT_NOTE: SubtopicNote = {
  subtopicName: "Product, Packaging and Promotion",
  title: "Product, Packaging and Promotion",
  oneLineDefinition:
    "What a buyer gets from a product, branding, packaging and labelling, and the tools of promotion from advertising to publicity.",
  whyItMatters:
    "This page has 10 questions from every year 2023 to 2026, 9 EASY and 1 MODERATE. Three came from one 2025 case about a café, on its branding, packaging and labels.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsmm-product",
      name: "Product, branding, packaging and labelling",
      intuition:
        "A buyer pays for more than the thing itself: what it does, how it makes him feel and what it says about him. Branding, packaging and labels shape all of these.",
      definition:
        "- **Benefits a buyer gets from a product:** **functional** (what it does), **psychological** (satisfaction, confidence) and **social** (acceptance among others).\n" +
        "- **Branding:** giving a product a name, sign or symbol. A **brand name** is the part that can be spoken; a **brand mark** is the part that is recognised but not spoken, such as a symbol; a **trademark** is a brand or part of a brand given **legal protection**.\n" +
        "- **Packaging:** designing and producing the container or wrapper. Levels: **primary** (the immediate container), **secondary** (extra layers) and **transportation** packaging.\n" +
        "- **Why packaging matters:** rising **standards of health and sanitation**; the popularity of **self-service outlets**, where the package must sell the product; **innovational opportunities**; and **product differentiation**.\n" +
        "- **Functions of packaging:** product identification, **product protection**, facilitating use and product promotion.\n" +
        "- **Labelling:** designing the label on the package. A label **describes the product and specifies its contents**, identifies the product or brand, grades it, helps promote it and provides information required by law.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Brand name", "The part that can be spoken"] },
          { cells: ["Brand mark", "A symbol or design, not spoken"] },
          { cells: ["Trademark", "A brand with legal protection"] },
          { cells: ["Primary package", "The immediate container"] },
        ],
      },
      selfCheckExample: {
        prompt: "A toothpaste tube is sold inside a cardboard box, and dozens of boxes are packed in a large carton for the truck. What is the cardboard box?",
        steps: ["The tube is the immediate container; the box is an extra layer."],
        answer: "Secondary packaging",
      },
      practiceSet: [
        { prompt: "Name the three benefits a buyer gets from a product.", answer: "Functional, psychological and social" },
        { prompt: "Which part of a brand gets legal protection?", answer: "The trademark" },
        { prompt: "Why do self-service outlets make packaging important?", answer: "With no salesperson, the package itself must attract and inform the buyer" },
      ],
      pyqExampleId: "3cd43727-870e-488d-b9d6-7857eb534e4c",
      traps: [
        {
          title: "A brand mark is not spoken",
          body: "The symbol or design of a brand is the brand mark; the spoken part is the brand name.",
        },
        {
          title: "Every trademark is a brand",
          body: "A trademark is simply a brand, or part of one, that has been registered and given legal protection.",
        },
        {
          title: "Three levels of packaging",
          body: "Packaging has primary, secondary and transportation levels; the carton used for shipping is transportation packaging.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsmm-promotion",
      name: "Promotion and its tools",
      intuition:
        "Promotion tells customers about the product and persuades them to buy. Each tool works differently: some are paid and impersonal, some face to face, some short bursts, some free.",
      definition:
        "- **Advertising:** a **paid**, **impersonal** form of communication by an identified sponsor. **Merits:** mass reach, enhances customer satisfaction and confidence, expressiveness, economy, and **flexibility**.\n" +
        "- **Criticisms of advertising:** it adds to cost, it **undermines social values**, it **encourages the sale of inferior products**, and some advertisements are in **bad taste**.\n" +
        "- **Personal selling:** oral, face-to-face presentation to prospective customers; a **two-way** communication.\n" +
        "- **Sales promotion:** **short-term incentives** to encourage buying, such as **discounts, free gifts, cash backs**, free samples, contests and product combinations.\n" +
        "- **Public relations:** building good relations with the public; **publicity** is its **non-paid** form, such as a news report about the product.",
      table: {
        columns: ["Tool", "Paid?", "Nature"],
        rows: [
          { cells: ["Advertising", "Paid", "Impersonal, mass reach"] },
          { cells: ["Personal selling", "Paid", "Face to face, two-way"] },
          { cells: ["Sales promotion", "Paid", "Short-term incentives"] },
          { cells: ["Publicity", "Not paid", "News about the product"] },
        ],
      },
      selfCheckExample: {
        prompt: "A newspaper prints a story on a local start-up's new electric scooter, and the start-up pays nothing for it. Which tool of promotion is this?",
        steps: ["It is communication about the product that is not paid for."],
        answer: "Publicity",
      },
      practiceSet: [
        { prompt: "Which tool of promotion is two-way communication?", answer: "Personal selling" },
        { prompt: "Is a free sample advertising or sales promotion?", answer: "Sales promotion" },
        { prompt: "Name one merit of advertising.", answer: "Any one of: mass reach, customer confidence, expressiveness, economy, flexibility" },
      ],
      pyqExampleId: "ca76aa7c-f874-48a8-8b16-635c6d99adf9",
      traps: [
        {
          title: "Publicity is not paid",
          body: "Advertising is paid for by the sponsor; publicity is news about the product that the firm does not pay for.",
        },
        {
          title: "Sales promotion is short term",
          body: "Discounts and gifts are meant to push sales for a short period, not to build a brand over years.",
        },
        {
          title: "Personal selling is two-way",
          body: "In personal selling the buyer can ask questions and the seller can adjust; advertising is one-way.",
        },
        {
          title: "Advertising is impersonal",
          body: "An advertisement speaks to many people at once and to no one in particular.",
        },
      ],
    },
  ],
};
