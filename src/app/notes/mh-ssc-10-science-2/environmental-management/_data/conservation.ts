import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_EM_CONSERVATION_NOTE: SubtopicNote = {
  subtopicName: "Environmental Conservation",
  title: "Environmental Pollution and Conservation",
  oneLineDefinition:
    "Pollution harms air, water and soil and in the end every living thing, so the environment must be conserved: through laws, through people's movements, and through each person's own role.",
  whyItMatters:
    "31 questions, twenty-two of them from board papers. The board asked the effects of radioactive pollution (2020, 2024), the need of environmental conservation (2024), short notes on it (2023, 2026), the year of the Forest (Conservation) Act (2023), the story of Jadav Molai Payeng (2022), the roles of My Role in Environment (2020, 2025) and the meaning of conservation symbols (2019, 2022, 2024). Older papers asked the 3R mantra and water saving (2016) and population explosion (2018).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2em-pollution",
      name: "Environmental pollution and radioactive pollution",
      intuition:
        "Pollution is any harmful change in the air, water or soil around us. Its last and worst effect falls on living things, which is why conservation has become the need of the hour.",
      definition:
        "- **Environmental pollution:** an unnecessary and unacceptable change in the surroundings due to natural events or human activities, that is, direct or indirect changes in the physical, chemical and biological properties of air, water and soil that harm humans and other living beings.\n" +
        "- **Reasons:** population explosion, fast industrialisation, indiscriminate use of natural resources, deforestation and unplanned urbanisation.\n" +
        "- **Types:** air, water, sound, soil, thermal and light pollution. The ultimate adverse effect of all of them is on the existence of all living organisms.\n" +
        "- **Radioactive pollution** has natural and artificial causes: **UV and IR radiations are natural**; **X-rays and the radiations from atomic energy plants are artificial**.\n" +
        "- **Chernobyl, Windscale and Three Mile Island** are the major radiation mishaps of the world; thousands of people were affected for a long time.\n" +
        "- **Effects of radiation (the book's four):** cancerous ulceration from high X-ray radiation, destruction of body tissues, genetic changes, and harm to vision.\n" +
        "- Board 2019 set a modern landfill site and board 2026 the precautions while spraying pesticides among this chapter's questions. This book teaches them in the Microbiology chapter and in Cell Biology and Biotechnology, so revise them there.",
      table: {
        columns: ["Pollution", "What the book gives"],
        rows: [
          { cells: ["Air pollution: components", "Gases: \\(\\text{CO}_2\\), CO, hydrocarbons, sulphur, \\(\\text{NO}_x\\), hydrogen sulphide. Solids: dust, ash, carbon, lead, asbestos"] },
          { cells: ["Water pollution: sources", "Industrial wastes, domestic waste, sewage, chemicals discharged from industries, pesticides used in agriculture"] },
          { cells: ["Soil pollution: effects", "Soil erosion, retarded growth of plants and crops, nutritional deficiency"] },
          { cells: ["Radioactive pollution: effects", "Cancerous ulceration, destruction of tissues, genetic changes, harm to vision"] },
          {
            cells: ["Reasons for all pollution", "Population explosion, fast industrialisation, indiscriminate use of natural resources, deforestation, unplanned urbanisation"],
            noteAmber: "Board 2018 asked how population explosion depletes natural resources: more people need more food, land, water and fuel, and resources are limited.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these radiations into natural and artificial: X-rays, UV rays, IR rays, radiations from an atomic energy plant.",
        steps: [
          "The book names UV and IR radiations as natural.",
          "X-rays and the radiations from atomic energy plants are made by people, so they are artificial.",
        ],
        answer: "Natural: UV and IR rays. Artificial: X-rays and atomic energy plant radiations",
      },
      practiceSet: [
        { prompt: "Name any four types of pollution.", answer: "Any four of air, water, sound, soil, thermal and light pollution" },
        { prompt: "Name two major radiation mishaps of the world.", answer: "Any two of Chernobyl, Windscale and Three Mile Island" },
        { prompt: "Give two sources of water pollution.", answer: "Any two of industrial wastes, domestic waste, sewage, chemicals from industries and pesticides used in agriculture" },
        { prompt: "Why is overcoming pollution a powerful way of environmental management?", answer: "Pollution is a main cause of environmental problems, it harms all living things, and its causes are human activities that people can control" },
      ],
      pyqExampleId: "78cd7535-db40-460e-99d9-0a1d2a4ad1b3",
      traps: [
        {
          title: "Calling X-rays natural",
          body: "X-rays and atomic plant radiations are artificial; only UV and IR radiations are natural.",
        },
        {
          title: "Inventing effects of radiation",
          body: "Write the book's four: cancerous ulceration, destruction of tissues, genetic changes and harm to vision. Boards 2020 and 2024 asked them.",
        },
        {
          title: "Naming the pollution only",
          body: "A pollution answer needs its cause and its effect on living things, not just the name of the type.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-need",
      name: "Need of conservation, laws and people who led the way",
      intuition:
        "The Earth is not ours to use up. We hold it on lease for the next generations, so we must hand it back in good shape, and laws and people's movements help us do that.",
      definition:
        "- **Need of environmental conservation:** to **maintain the balance in nature** and to **solve the natural and artificial problems**. When natural factors and artificial polluted factors harm the environment, imbalance results and the existence of biotic factors is affected.\n" +
        "- We have got this Earth **on lease from our future generations**, not as an ancestral property from our ancestors. Human existence is impossible without nature, so it is our basic responsibility to preserve nature without disturbing its balance.\n" +
        "- **Humans have an important place:** with intelligence, memory and imagination they dominated nature and kept snatching from it, so they disturbed the balance, and **only humans can conserve and improve it**.\n" +
        "- Conservation must become an **effective public movement**. Values like a positive attitude and affection towards the environment should be built in children through education.\n" +
        "- **UNEP** was established in **1972**; India's Ministry of Environment and Forests has run awareness programmes since **1985**.\n" +
        "- **Jadav Molai Payeng** of Assam planted 20 bamboo plantlets after a Brahmaputra flood killed many snakes, and kept planting for 30 years: a forest over **1360 acres** at Kokilamukh, Jorhat district, now called **Molai Jungle**. He received the **Padmashree**. A single determined person can establish a new forest.\n" +
        "- The book asks you to find out about the **Chipko Movement**; the Chipko Centre, Tehri Garhwal, is one of its voluntary organisations.\n" +
        "- Board 2016 asked the **3R mantra** (Reduce, Reuse, Recycle) and ways to save water. The present book does not teach them, so give them less time: reduce what you use, reuse articles, recycle waste; close taps, repair leaks and reuse water.",
      table: {
        columns: ["Law or rule", "What it does"],
        rows: [
          { cells: ["Wildlife Protection Act, 1972", "Clause 49 A bans trading of rare animals; 49 B bans articles made from the skin or organs of wild animals; 49 C makes disclosure of the stock of artefacts from rare wild animals compulsory"] },
          {
            cells: ["Forest (Conservation) Act, 1980", "Land reserved for forest conservation cannot be used for any other purpose; mining needs the central government's permission; breaking it can mean 15 days' imprisonment"],
            pyqExampleId: "1a630bdb-6aed-461c-836b-dc54d012f6c8",
          },
          { cells: ["Environmental (Protection) Act, 1986", "Controls pollution and punishes those harming the environment; no release of pollutants beyond the permissible limit; up to five years' imprisonment or a fine up to Rs. 1 lakh"] },
          { cells: ["National Green Tribunal, 2010", "Set up for effective implementation of environment-related laws"] },
          { cells: ["Other rules in the book", "Sound Pollution (Control and Prevention) Rule, 2000; Biomedical Waste (Management and Handling) Rule, 1998; E-waste (Management and Handling) Rule, 2011"] },
        ],
      },
      selfCheckExample: {
        prompt: "Explain the statement that we have got the Earth on lease from our future generations and not as an ancestral property.",
        steps: [
          "An ancestral property is ours to use up; something on lease belongs to someone else and must be returned in good condition.",
          "Human existence is impossible without nature.",
          "So we must use nature without disturbing its balance and hand it on to the generations after us.",
        ],
        answer: "The Earth belongs to future generations too, so we must conserve it and pass it on undamaged",
      },
      practiceSet: [
        { prompt: "In which year was UNEP established?", answer: "1972" },
        { prompt: "Which body was set up in 2010 to enforce environment laws?", answer: "National Green Tribunal" },
        { prompt: "What is the punishment for releasing pollutants beyond the permissible limit under the Environmental (Protection) Act?", answer: "Up to five years' imprisonment or a fine up to Rs. 1 lakh" },
        { prompt: "Which award did Jadav Molai Payeng receive?", answer: "Padmashree" },
      ],
      pyqExampleId: "e6e98957-1dc9-43a0-9e7f-ab2c1d5b8005",
      traps: [
        {
          title: "Mixing the years of the laws",
          body: "Wildlife Protection 1972, Forest (Conservation) 1980, Environmental (Protection) 1986, National Green Tribunal 2010. A match-the-pair item turns on the year.",
        },
        {
          title: "Filling the need chart with actions",
          body: "The need chart wants reasons (to maintain the balance in nature, to solve problems, to keep resources for the future), not actions such as planting trees.",
        },
        {
          title: "Half the lease statement",
          body: "Say both halves: an ancestral property could be used up, a lease must be returned in good condition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-roles",
      name: "My role in the environment: six roles",
      intuition:
        "Conservation is not one job. You can save what is left, stop new harm, repair old harm or spread the word, and the book names six such roles.",
      definition:
        "- The book's chart **My Role in Environment** gives six roles. You can be a conservator, organiser, guide, plant-friend and so on.\n" +
        "- A 'which role would you perform, give two actions' question wants the role named and **two concrete actions** under it.\n" +
        "- Many people come together voluntarily, and institutes at state, national and international level do this work: the Bombay Natural History Society (Mumbai), the Centre for Environment Education (Ahmadabad), IUCN (Gland, Switzerland) and the World Wildlife Fund (New York) are some.\n" +
        "- **Green Peace** is the world's largest organisation in environmental work, with more than 25 lakh members from 26 countries.",
      table: {
        columns: ["Role", "What it means in the book", "Two actions you can write"],
        rows: [
          {
            cells: ["Conservation", "Conserving the available resources", "Switch off unneeded lights and fans; repair leaking taps"],
            pyqExampleId: "69a2dfaf-9414-4ff4-8096-103998ff8de2",
          },
          {
            cells: ["Awareness", "Education, guidance, awareness, imitation, organisation, participation", "Hold a poster show on saving trees; tell neighbours how to save water"],
            pyqExampleId: "189417eb-3fe9-4bbd-ab36-28a570161c09",
          },
          {
            cells: ["Prevention", "Preventing possible harms, designing new plans, avoiding factors harmful to the environment", "Refuse plastic carry bags; stop garbage being thrown into rivers"],
            pyqExampleId: "24eb0b94-938a-4fcd-909a-cd4ef610bc32",
          },
          { cells: ["Preservation", "Preserving whatever is left over, remedies to prevent further loss, preserving unknown regions", "Protect an old tree or a sacred grove; keep a local pond clean"] },
          {
            cells: ["Production", "Reviving the harmed factors of the environment, attempting innovation", "Plant saplings on bare land; use solar energy at home"],
            pyqExampleId: "58e11fe9-408e-4970-9246-394756a13605",
          },
          {
            cells: ["Control", "Preventing the harm, stopping harmful activities, changing the mindset", "Keep vehicles serviced; keep wet and dry waste apart"],
            pyqExampleId: "c92bf4e0-db0a-4198-97df-583b235a1e3e",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A student plants saplings on a bare hillside and looks after them for years. Which role is this, and what does the book say that role means?",
        steps: [
          "The student is bringing back a harmed part of the environment.",
          "The book's role for reviving harmed factors of the environment is Production.",
        ],
        answer: "Production: reviving the harmed factors of the environment and attempting innovation",
      },
      practiceSet: [
        { prompt: "Which role includes education, guidance and participation?", answer: "Awareness" },
        { prompt: "Which role includes preserving unknown regions?", answer: "Preservation" },
        { prompt: "Which is the world's largest organisation engaged in environmental activities?", answer: "Green Peace" },
      ],
      pyqExampleId: "612e56b5-8f3c-4f69-9281-ff122c9ccc92",
      traps: [
        {
          title: "A role without actions",
          body: "Each role earns its marks only with two concrete actions under it; board 2020 asked five roles, two actions each.",
        },
        {
          title: "Mixing Prevention and Control",
          body: "Prevention stops harm before it starts and designs new plans; Control stops harmful activities already going on and changes the mindset.",
        },
        {
          title: "Mixing Conservation and Preservation",
          body: "Conservation saves the resources still available; Preservation keeps what is left over and unknown regions from further loss.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2em-symbols",
      name: "Conservation symbols and your role",
      intuition:
        "A symbol says a whole message in one picture. Say what the picture shows, put its message into words, then add what you yourself will do.",
      definition:
        "- The book shows symbols and asks their meaning in relation to environmental conservation. A full answer has three parts: **what the picture shows, its message, and your role**.\n" +
        "- The book's 'Always remember' lines help with the message: Destroying a plant is to destroy everything. Practice afforestation to conserve environment. Forest is wealth. Provident use of paper is prevention of deforestation. Pure air, pure water is key to healthy life.",
      table: {
        columns: ["Symbol", "Message", "My role"],
        rows: [
          {
            cells: ["A person putting waste into a dustbin", "Do not litter; use the dustbin", "Throw waste only into a dustbin and keep wet and dry waste apart"],
            pyqExampleId: "e3a8ec33-fd1b-4f31-96d2-f14c07641a68",
          },
          { cells: ["A leaf with an electric plug", "Green (eco-friendly) energy", "Switch off appliances not in use; prefer solar energy"] },
          {
            cells: ["A bicycle", "Use a bicycle, a vehicle that burns no fuel and makes no smoke", "Cycle or walk for short trips"],
            pyqExampleId: "82b92bf7-a165-40ab-be04-aeb2ad3df4d3",
          },
          { cells: ["Two hands holding a water drop", "Save water", "Close taps, repair leaks, reuse water"] },
          { cells: ["Three arrows chasing one another", "Recycle", "Send paper, plastic, glass and metal for recycling"] },
          { cells: ["A water drop at a tap", "Do not let water run to waste", "Close the tap after use"] },
          { cells: ["A solar panel", "Use solar energy", "Use solar water heaters and solar lamps"] },
        ],
      },
      selfCheckExample: {
        prompt: "A symbol shows three green arrows chasing one another in a triangle. Write its meaning and your role.",
        steps: [
          "The arrows go round and round: used material comes back into use.",
          "So the message is recycling.",
          "My role: keep dry and wet waste apart and send paper, plastic, glass and metal for recycling.",
        ],
        answer: "Recycle waste; I will separate waste and send it for recycling",
      },
      practiceSet: [
        { prompt: "What does a solar panel symbol ask you to do?", answer: "Use solar energy instead of polluting sources" },
        { prompt: "Complete the book's line: Provident use of paper is ...", answer: "prevention of deforestation" },
        { prompt: "Complete the book's line: Pure air, pure water is ...", answer: "key to healthy life" },
      ],
      pyqExampleId: "2c748722-3591-44fc-b918-104d6764eb0a",
      traps: [
        {
          title: "Meaning without the role",
          body: "When the question says 'write your role accordingly', the meaning alone earns half; add one thing you will do for each symbol.",
        },
        {
          title: "Naming the picture only",
          body: "'A water drop' is not a meaning. Write the message: save water, do not waste it.",
        },
      ],
    },
  ],
};
