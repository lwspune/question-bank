import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_OE_WASTE_NOTE: SubtopicNote = {
  subtopicName: "Waste Management",
  title: "Biodegradable Waste and Managing Garbage",
  oneLineDefinition:
    "Substances that bacteria and other decomposers can break down are biodegradable; those they cannot, such as plastics, glass and DDT, are non-biodegradable and persist and harm the environment, so waste is reduced, segregated, composted, reused and recycled.",
  whyItMatters:
    "31 questions, twenty-three of them from the board papers. Sorting waste into biodegradable and non-biodegradable was asked every year from 2022 to 2026, often as a one-mark MCQ listing everyday items; how our lifestyle adds to waste and how to dispose of it came in 2022, 2025 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsoe-biodegradable",
      name: "Biodegradable and non-biodegradable substances",
      intuition:
        "Bury a banana peel and a plastic bag and dig them up after a month. The peel is gone, eaten by microbes; the bag looks the same, because no microbe has the enzymes to digest it.",
      definition:
        "- **Biodegradable** substances are broken down by **biological processes** (bacteria and other decomposers): vegetable peels, paper, wood, cotton, leather, wool, cow dung, garden waste.\n" +
        "- **Non-biodegradable** substances are **not** broken down by biological processes: plastics, polythene, glass, metals such as aluminium cans, DDT, polyester, ball pen refills.\n" +
        "- Some substances are non-biodegradable because decomposers' **enzymes are specific**: they break down only certain substances, and none act on plastics.\n" +
        "- Non-biodegradable substances **persist** for a long time and harm the ecosystem: they pollute soil and water, choke drains, are swallowed by animals, and some enter food chains (biological magnification).\n" +
        "- Even all-biodegradable waste has an impact if it is produced faster than it can be broken down: it rots, smells and breeds germs.",
      table: {
        columns: ["Biodegradable", "Non-biodegradable"],
        rows: [
          { cells: ["Vegetable and fruit peels", "Polythene bags, plastic"] },
          { cells: ["Paper, cardboard, newspaper", "Glass bottles"] },
          { cells: ["Cotton, wool, leather, wood", "Aluminium cans, iron nails"] },
          { cells: ["Garden waste, cow dung", "DDT, polyester, ball pen refills"] },
        ],
      },
      practiceSet: [
        { prompt: "Define biodegradable substances and give two examples.", answer: "Substances broken down by biological processes; vegetable peels, paper" },
        { prompt: "Why are some substances non-biodegradable?", answer: "Decomposers' enzymes are specific, and none can break these substances down" },
        { prompt: "Classify: glass bottle, cotton cloth, polythene bag, wooden spoon.", answer: "Biodegradable: cotton cloth, wooden spoon; non-biodegradable: glass bottle, polythene bag" },
        { prompt: "Give two harmful effects of non-biodegradable waste.", answer: "It persists and pollutes soil and water; it can enter food chains and harm animals (also chokes drains)" },
      ],
      pyqExampleId: "86c2a04b-2bc1-4373-a3fa-4a2843e623f3",
      traps: [
        {
          title: "Leather and cotton taken as non-biodegradable",
          body: "Leather, cotton, wool, silk and wood come from living things and decomposers break them down. Check every item in an option: one biodegradable item rules the group out (board 2025 MCQs).",
        },
        {
          title: "Biodegradable means harmless",
          body: "Biodegradable waste still harms the environment when there is too much of it or it is not disposed of properly; it is just shorter-lived.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsoe-waste-management",
      name: "How our lifestyle adds to waste, and what to do",
      intuition:
        "Most of the rubbish from a modern home is packaging and things used once. Using less, sorting what is left, and sending each kind to the right place shrinks the pile.",
      definition:
        "- **Changes in lifestyle** have greatly increased waste: a **use-and-throw** attitude, more **disposable** items (cups, plates), and **packaged** food.\n" +
        "- **Changes in packaging** have made much of our waste **non-biodegradable**: plastic in place of paper, cloth and clay.\n" +
        "- **Better choices**: a clay **kulhad** is biodegradable and better than a disposable paper or plastic cup; **jute** or **cloth bags** in place of polythene; reusable utensils.\n" +
        "- **Managing waste at home**: **segregate** wet (biodegradable) from dry (non-biodegradable) waste; **compost** kitchen waste; send plastic, glass and metal for **recycling**; **reuse** containers.\n" +
        "- **Before disposal**: treat **sewage** and **industrial waste** before releasing them into water bodies.\n" +
        "- **Environment-friendly habits**: carry a cloth bag, switch off unused lights and fans, walk or cycle short distances.",
      table: {
        columns: ["Waste", "Best way to deal with it"],
        rows: [
          { cells: ["Kitchen waste", "Compost it"] },
          { cells: ["Plastic bottles", "Send for recycling"] },
          { cells: ["Metal scrap", "Sell or send for recycling"] },
          { cells: ["Sewage, industrial waste", "Treat before release"] },
        ],
      },
      practiceSet: [
        { prompt: "Give two ways in which our lifestyle increases waste.", answer: "Use-and-throw habits with disposable items; more packaged food" },
        { prompt: "Which is better for the environment, a kulhad or a disposable paper cup? Why?", answer: "A kulhad: it is made of clay and is biodegradable (paper cups are often plastic-lined)" },
        { prompt: "Suggest two ways to reduce waste at home.", answer: "Segregate wet and dry waste and compost the wet; reuse and recycle containers" },
        { prompt: "Why are jute bags better than polythene bags?", answer: "Jute is biodegradable and the bags can be reused many times" },
      ],
      pyqExampleId: "ef3e3b48-b555-4921-a057-0bfdcaa44e8a",
      traps: [
        {
          title: "Organic farming listed as harmful",
          body: "Lifestyle, attitude and packaging changes increase waste; organic farming avoids chemical fertilisers and pesticides, so it is the one that does no damage (board 2026 MCQ).",
        },
        {
          title: "A good practice picked as harmful",
          body: "Minimising CFCs, reusing utensils and segregating waste protect the environment; excessive use of disposable cups and plates harms it (board 2025 MCQ).",
        },
      ],
    },
  ],
};
