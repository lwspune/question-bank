import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_FW_COMMUNITIES_NOTE: SubtopicNote = {
  subtopicName: "Communities and Conservation",
  title: "Chipko, Joint Forest Management and Rajasthan's Village Conservation",
  oneLineDefinition:
    "Local people protect forests and wildlife themselves, through movements like Chipko, through Joint Forest Management with the Forest Department, and through village rules and beliefs, many of them in Rajasthan.",
  whyItMatters:
    "2 questions, both 1-mark very short answers: 2025 asked how you would carry out the Chipko movement in your own area, and 2026 asked the role of local communities in managing natural resources.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtxfw-chipko",
      name: "The Chipko movement and other people's movements",
      intuition:
        "When contractors came to cut the trees of their hills, village people stood in the way and held on to the trees. A tree that someone is hugging cannot be felled. That simple act grew into the Chipko movement, and it showed that ordinary people can save a forest.",
      definition:
        "- The **Chipko movement** began in the **Himalayas**. Villagers, many of them **women**, **hugged the trees** so that they could not be cut. The word chipko means to cling or hold on.\n" +
        "- It **resisted deforestation** in several areas and showed that **community afforestation with indigenous (native) species** can work very well.\n" +
        "- **Beej Bachao Andolan** (Tehri) and **Navdanya** are farmers' and citizens' groups. They showed that many kinds of crops can be grown **without synthetic chemicals** and still give a fair income.\n" +
        "- **How to write a \"do it in your area\" answer:** name the action (stop the cutting of trees), say who does it (the people of the area together), and add planting of native trees.",
      authoredExample: {
        prompt: "Write three points on the Chipko movement: where it took place, what the people did, and what it proved.",
        steps: [
          "Where: in the Himalayas.",
          "What the people did: villagers, many of them women, held on to the trees so that they could not be felled, and so stopped deforestation in several areas.",
          "What it proved: a community can raise forests itself, and planting native species works very well.",
        ],
        answer: "A Himalayan movement in which villagers hugged trees to stop felling, proving that community planting of native trees succeeds",
      },
      selfCheckExample: {
        prompt: "Name two groups of farmers and citizens that showed crops can be grown without synthetic chemicals, and say what else they proved.",
        steps: [
          "The two groups are the Beej Bachao Andolan of Tehri and Navdanya.",
          "They also proved that such farming of many different crops can still give a fair income.",
        ],
        answer: "Beej Bachao Andolan and Navdanya; such farming is also economically viable",
      },
      practiceSet: [
        { prompt: "In which region did the Chipko movement take place?", answer: "The Himalayas" },
        { prompt: "Where did the Beej Bachao Andolan work?", answer: "Tehri" },
        { prompt: "What does the word chipko mean?", answer: "To cling or hold on, as the villagers held on to the trees" },
      ],
      pyqExampleId: "114c61fb-cab0-44ca-9b3f-0379cc3e473e",
      traps: [
        {
          title: "Chipko placed in Rajasthan",
          body: "The Chipko movement was in the Himalayas. Rajasthan's examples are Sariska, the Alwar villages and the Bishnoi villages. Keep each with its own place.",
        },
        {
          title: "Beej Bachao Andolan as a tree movement",
          body: "Beej Bachao Andolan is about seeds and farming without chemicals, not about hugging trees. Do not write it as another name for Chipko.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxfw-local-communities",
      name: "How local communities manage forests and wildlife",
      intuition:
        "For many villages the forest is the source of food, fuel and fodder, so guarding it is guarding their own future. Some villages work with forest officers, some make their own rules, and some protect animals simply because their faith says so.",
      definition:
        "- Many forests are **home to traditional communities**. They join officials, or act on their own, because their **long-term livelihood** depends on the forest.\n" +
        "- **Sariska Tiger Reserve, Rajasthan:** villagers fought **mining** by citing the Wildlife Protection Act.\n" +
        "- **Alwar district, Rajasthan:** people of **five villages** declared **1,200 hectares** of forest the **Bhairodev Dakav Sonchuri**, with their own rules that **ban hunting** and keep outsiders out.\n" +
        "- **Joint Forest Management (JFM):** village bodies protect **degraded** forest land of the Forest Department. In return they get **non-timber forest produce** and a **share in the timber**. It began in **1988**, when **Odisha** passed the first resolution.\n" +
        "- **Sacred groves:** patches of forest left untouched as the forests of gods and goddesses. In **Bishnoi villages** of Rajasthan, blackbuck, nilgai and peacocks are part of village life and nobody harms them.\n" +
        "- The lesson: local communities must have a part in managing natural resources.",
      table: {
        columns: ["Example", "Where", "What the community does"],
        rows: [
          { cells: ["Fight against mining", "Sariska Tiger Reserve, Rajasthan", "Used the Wildlife Protection Act to oppose mining"] },
          { cells: ["Bhairodev Dakav Sonchuri", "Five villages of Alwar district, Rajasthan", "Own rules: no hunting, wildlife guarded from outsiders"] },
          {
            cells: ["Joint Forest Management", "First in Odisha, 1988", "Village bodies protect degraded forest and share its produce"],
            noteAmber: "Board 2026 asked the role of local communities: name two or three of these examples.",
          },
          { cells: ["Sacred groves", "Many parts of India", "Forest patches left untouched for the gods"] },
          { cells: ["Bishnoi villages", "Rajasthan", "Blackbuck, nilgai and peacocks are never harmed"] },
        ],
      },
      selfCheckExample: {
        prompt: "Under Joint Forest Management, what does a village get in return for guarding a degraded forest?",
        steps: [
          "It gets non-timber forest produce such as fruit, leaves and fodder.",
          "It also gets a share in the timber harvested after successful protection.",
        ],
        answer: "Non-timber forest produce and a share in the timber",
      },
      practiceSet: [
        { prompt: "How much forest did the five Alwar villages declare as the Bhairodev Dakav Sonchuri?", answer: "1,200 hectares" },
        { prompt: "Which state passed the first resolution for Joint Forest Management?", answer: "Odisha, in 1988" },
        { prompt: "Which animals are protected in and around Bishnoi villages?", answer: "Blackbuck, nilgai and peacocks" },
        { prompt: "What did the villagers of Sariska oppose?", answer: "Mining" },
      ],
      pyqExampleId: "c0ecf437-0756-4419-b250-26d6d354e9aa",
      traps: [
        {
          title: "JFM on all forests",
          body: "Joint Forest Management works mostly on DEGRADED forest land of the Forest Department, not on every forest.",
        },
        {
          title: "Only the government conserves",
          body: "A \"role of local communities\" answer must name what the PEOPLE did: village rules, the fight against mining, sacred groves. National parks set up by the government do not answer it.",
        },
      ],
    },
  ],
};
