import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_AH_HERITAGE_NOTE: SubtopicNote = {
  subtopicName: "Management of Cultural and Natural Heritage",
  title: "Management of Cultural and Natural Heritage: Types, UNESCO Lists and Heritage Projects",
  oneLineDefinition:
    "Cultural heritage (tangible and intangible) and natural heritage, the UNESCO World Heritage lists for India, and what heritage projects must take care of.",
  whyItMatters:
    "Fifteen questions, ten of them from board papers between 2020 and 2026: complete the table or timeline of World Natural Heritage Sites (2020, 2024), the concept map of tangible heritage (2022) and the tree of cultural heritage (2026), the UNESCO reason (2020, 2024), the wrong pair (2024, 2025) and Indian cultural sites by city (2026). This is the most asked page of the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshah-heritage-types",
      name: "Cultural and natural heritage",
      intuition:
        "Some heritage was made by people: a temple you can touch, or a festival song you can only hear and learn. Some heritage was made by nature: forests, animals and the land that keeps them alive.",
      definition:
        "**(a) Cultural Heritage** is in the form of **human creation**. It is of two types.\n\n" +
        "**1. Tangible Cultural Heritage:** ancient sites, buildings, artefacts, manuscripts, sculptures, paintings, etc.\n\n" +
        "**2. Intangible Cultural Heritage:**\n" +
        "- Oral traditions and their language\n" +
        "- Traditional knowledge\n" +
        "- Social customs and rituals of celebrating festivals\n" +
        "- Styles of performing arts\n" +
        "- Certain traditional skills\n" +
        "- Communities and groups who represent such traditions, customs and skills\n\n" +
        "**(b) Natural Heritage:** the concept gives importance to the thought of **biodiversity**. It includes (1) **fauna**, (2) **flora**, and (3) the **ecology and geomorphic characteristics** crucial for sustaining the flora and fauna of a region.\n\n" +
        "It is essential for the benefit of future generations to preserve our heritage. **UNESCO**, the global organisation, has announced directives to promote cultural and natural heritage; on the basis of those directives, sites and traditions are declared **World Heritage**. That is why the list of World Heritage Sites is announced by UNESCO.",
      table: {
        columns: ["Type", "Made by", "Includes"],
        rows: [
          { cells: ["Tangible cultural", "Human creation", "Ancient sites, buildings, artefacts, manuscripts, sculptures, paintings"], pyqExampleId: "7126eb0b-33d0-4d5e-8898-3fccb7358d71", noteAmber: "Board 2022 asked a concept map of tangible cultural heritage." },
          { cells: ["Intangible cultural", "Human creation", "Oral traditions, traditional knowledge, festival customs, performing arts, traditional skills"] },
          { cells: ["Natural", "Nature", "Fauna, flora, ecology and geomorphic characteristics"] },
        ],
      },
      pyqExampleId: "5786b019-985f-484f-bc3e-e5c4b0f7b67e",
      selfCheckExample: {
        prompt: "Sort these into tangible cultural, intangible cultural and natural heritage: a manuscript, the style of a folk dance, the flora of a forest.",
        steps: [
          "A manuscript is a physical object made by people, so it is tangible cultural heritage.",
          "A style of performing art cannot be touched, so it is intangible cultural heritage.",
          "Flora is part of nature, so it is natural heritage.",
        ],
        answer: "Manuscript: tangible cultural. Folk dance style: intangible cultural. Flora: natural.",
      },
      practiceSet: [
        { prompt: "Natural heritage gives importance to which thought?", answer: "Biodiversity" },
        { prompt: "Is a painting tangible or intangible cultural heritage?", answer: "Tangible" },
        { prompt: "Are the social customs and rituals of celebrating festivals tangible or intangible heritage?", answer: "Intangible" },
        { prompt: "What three things does natural heritage include?", answer: "Fauna, flora, and the ecology and geomorphic characteristics that sustain them" },
      ],
      traps: [
        {
          title: "Manuscripts are tangible",
          body: "A manuscript can be held in the hand, so it is **tangible** heritage. The **oral** tradition of a text, or the language it is sung in, is **intangible**.",
        },
        {
          title: "The UNESCO reason has two parts",
          body: "Say **why** heritage must be preserved (for future generations) and **what UNESCO did** (announced directives on whose basis sites and traditions are declared World Heritage). Naming UNESCO alone does not explain the statement.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-intangible-list",
      name: "Indian traditions on the intangible heritage list",
      intuition:
        "UNESCO's list is not only of buildings. A way of chanting, a folk dance, a village festival or a craft can be declared heritage too, and India has many of them.",
      definition:
        "**The Indian traditions declared as Oral and Intangible heritage**, in the book's order:\n" +
        "- **Kootiyattam:** Sanskrit theatre, Kerala.\n" +
        "- **Vedic chanting** tradition.\n" +
        "- **Ramlila:** the traditional performance of the Ramayana in North India.\n" +
        "- **Ramman:** religious festival and ritual theatre of the Garhwal, Uttarakhand.\n" +
        "- **Kalbelia:** folk songs and dances of Rajasthan.\n" +
        "- **Chhau dance:** West Bengal, Jharkhand, Odisha.\n" +
        "- **Mudiyett:** a ritual theatre of Kerala.\n" +
        "- **Buddhist chanting of Ladakh:** recitation of sacred Buddhist texts in the trans-Himalayan Ladakh region, Jammu and Kashmir.\n" +
        "- **Sankirtana:** ritual singing, drumming and dancing of Manipur.\n" +
        "- **Thatheras of Punjab:** traditional craft of making utensils of brass and copper.\n" +
        "- **Yoga.**",
      table: {
        columns: ["Year", "Tradition", "What and where"],
        rows: [
          { cells: ["2001", "Kootiyattam", "Sanskrit theatre, Kerala"] },
          { cells: ["2003", "Vedic chanting", "Tradition of Vedic chanting"] },
          { cells: ["2005", "Ramlila", "Traditional performance of the Ramayana, North India"] },
          { cells: ["2009", "Ramman", "Religious festival and ritual theatre, Garhwal, Uttarakhand"], pyqExampleId: "87b6588c-a5b3-432a-b027-386934043e5b", noteAmber: "Board 2024 asked the wrong pair: Ramman is not a dance form of West Bengal." },
          { cells: ["2010", "Kalbelia", "Folk songs and dances of Rajasthan"] },
          { cells: ["2010", "Chhau dance", "West Bengal, Jharkhand, Odisha"] },
          { cells: ["2010", "Mudiyett", "Ritual theatre of Kerala"] },
          { cells: ["2012", "Buddhist chanting", "Sacred Buddhist texts, Ladakh region, Jammu and Kashmir"] },
          { cells: ["2013", "Sankirtana", "Ritual singing, drumming and dancing of Manipur"] },
          { cells: ["2014", "Thatheras craft", "Brass and copper utensils, Punjab"] },
          { cells: ["2016", "Yoga", "Yoga"] },
        ],
      },
      pyqExampleId: "87b6588c-a5b3-432a-b027-386934043e5b",
      selfCheckExample: {
        prompt: "Which Indian tradition was declared intangible heritage in 2016, and which in 2003?",
        steps: [
          "The last entry in the book's list, 2016, is Yoga.",
          "The second entry, 2003, is the tradition of Vedic chanting.",
        ],
        answer: "2016: Yoga. 2003: the tradition of Vedic chanting.",
      },
      practiceSet: [
        { prompt: "Mudiyett is a ritual theatre of which state?", answer: "Kerala" },
        { prompt: "Sankirtana, the ritual singing, drumming and dancing, belongs to which state?", answer: "Manipur" },
        { prompt: "The craft of making brass and copper utensils belongs to which community of Punjab?", answer: "The Thatheras" },
        { prompt: "The Buddhist chanting of Ladakh is the recitation of what?", answer: "Sacred Buddhist texts" },
      ],
      traps: [
        {
          title: "Ramman and Chhau",
          body: "**Ramman** is a religious festival and ritual theatre of **Garhwal, Uttarakhand**. The tradition linked to **West Bengal** is the **Chhau dance** (with Jharkhand and Odisha). Two traditions from Kerala, Kootiyattam and Mudiyett, are also easy to mix up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-world-sites",
      name: "World Cultural and Natural Heritage Sites in India",
      intuition:
        "The book gives two lists of Indian World Heritage Sites with the year each was declared: monuments made by people, and natural regions. Learn each site with its place and its list, because the board asks you to fill tables, timelines and city maps from them.",
      definition:
        "**World Natural Heritage Sites in India:** Kaziranga National Park, Keoladeo National Park, Manas Wildlife Sanctuary, Sundarbans National Park, Nanda Devi and Valley of Flowers National Parks, Western Ghats, Great Himalayan National Park Conservation Area. The **Kaas plateau** in Satara district is a part of the Western Ghats.\n\n" +
        "**Mixed:** Khangchendzonga National Park.\n\n" +
        "**Some World Cultural Heritage Sites in India:** Agra Fort, Ajanta Caves, Verul (Ellora) Caves, Taj Mahal, Temples at Mahabalipuram, Sun Temple at Konark, Gharapuri (Elephanta) Caves, Sanchi Stupa, Humayun's Tomb and Kutub Minar (Delhi), Chhatrapati Shivaji Maharaj Terminus (Mumbai), Red Fort Complex (Delhi), the Jantar Mantar (Jaipur), Hill Forts of Rajasthan, Rani-ki-Bav at Patan (Gujarat), Nalanda Mahavihara (Bihar), the Capital Complex (Chandigarh), and Ahmedabad Historical City.",
      table: {
        columns: ["Year", "Site", "List"],
        rows: [
          { cells: ["1985", "Kaziranga National Park", "Natural"] },
          { cells: ["1985", "Keoladeo National Park", "Natural"] },
          { cells: ["1985", "Manas Wildlife Sanctuary", "Natural"] },
          { cells: ["1987", "Sundarbans National Park", "Natural"] },
          { cells: ["1988 and 2005", "Nanda Devi and Valley of Flowers National Parks", "Natural"] },
          { cells: ["2012", "Western Ghats (includes the Kaas plateau, Satara)", "Natural"] },
          { cells: ["2014", "Great Himalayan National Park Conservation Area", "Natural"], pyqExampleId: "ad2f6196-7b94-4103-a99d-7db54d932a69", noteAmber: "Board 2020 and 2024 asked natural sites as a table and a timeline." },
          { cells: ["2016", "Khangchendzonga National Park", "Mixed"] },
          { cells: ["1983", "Agra Fort; Ajanta Caves; Verul (Ellora) Caves; Taj Mahal", "Cultural"] },
          { cells: ["1987", "Gharapuri (Elephanta) Caves", "Cultural"] },
          { cells: ["1993", "Humayun's Tomb, Delhi; Kutub Minar and its Monuments, Delhi", "Cultural"], pyqExampleId: "ac263d98-8617-4d36-9024-21acbcdf55ec", noteAmber: "Board 2026 asked the cultural site at Delhi, Patan, Agra and Jaipur." },
          { cells: ["2004", "Chhatrapati Shivaji Maharaj Terminus, Mumbai", "Cultural"] },
          { cells: ["2007", "Red Fort Complex, Delhi", "Cultural"], pyqExampleId: "18f2ab97-f0ae-40b2-8ef4-28be85ce8dfd", noteAmber: "Board 2025 asked the wrong pair: Red Fort is in Delhi, not Mumbai." },
          { cells: ["2010", "The Jantar Mantar, Jaipur", "Cultural"] },
          { cells: ["2014", "Rani-ki-Bav (the Queen's Stepwell), Patan, Gujarat", "Cultural"] },
          { cells: ["2016", "The Capital Complex, Chandigarh", "Cultural"] },
          { cells: ["2017", "Ahmedabad, Historical City", "Cultural"] },
        ],
      },
      pyqExampleId: "a6662841-a405-4ba4-acc1-ee7f3bd59af1",
      selfCheckExample: {
        prompt: "Which three World Natural Heritage Sites of India were declared in 1985?",
        steps: [
          "The natural list opens with the year 1985.",
          "Three sites share that year in the book's list.",
        ],
        answer: "Kaziranga National Park, Keoladeo National Park and Manas Wildlife Sanctuary.",
      },
      practiceSet: [
        { prompt: "The Kaas plateau in Satara district is a part of which World Natural Heritage Site?", answer: "The Western Ghats" },
        { prompt: "Which Indian site is on the Mixed list of World Heritage?", answer: "Khangchendzonga National Park" },
        { prompt: "Name the World Cultural Heritage Site at Chandigarh.", answer: "The Capital Complex" },
        { prompt: "Name the World Cultural Heritage Site in Mumbai from the book's list.", answer: "Chhatrapati Shivaji Maharaj Terminus" },
      ],
      traps: [
        {
          title: "Khangchendzonga is Mixed, not Natural",
          body: "The book places **Khangchendzonga National Park** under **Mixed** heritage. Do not use it to fill a table of World **Natural** Heritage Sites; use Keoladeo, Manas or Nanda Devi and Valley of Flowers instead.",
        },
        {
          title: "Match each monument to its own city",
          body: "The **Red Fort Complex** and **Kutub Minar** are in **Delhi**, the **Jantar Mantar** in **Jaipur**, **Rani-ki-Bav** at **Patan, Gujarat**. Mumbai's site in the list is **Chhatrapati Shivaji Maharaj Terminus**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshah-heritage-projects",
      name: "Heritage management and heritage projects",
      intuition:
        "Repairing an old temple is not like building a new one. The work must keep the place as it was, respect the people who live around it and give them a share in it.",
      definition:
        "**Cultural and Natural Heritage Management** is one of the main aspects of applied history.\n" +
        "- The conservation and preservation of cultural heritage falls under the **Archaeological Survey of India** and India's **State Departments of Archaeology**.\n" +
        "- **INTACH** (Indian National Trust for Art and Cultural Heritage) is actively working in this field.\n" +
        "- The work needs **experts from various fields**, who must be aware of the cultural, social and political histories of the site. Principles of applied history create this awareness.\n\n" +
        "**Objectives fulfilled through heritage projects:**\n" +
        "- (1) The operations of conservation, preservation and development can be handled **without causing any change in the original state** of the site.\n" +
        "- (2) The **local social structure**, the psychology of local people, their challenges and their expectations can be surveyed in detail.\n" +
        "- (3) Due precautions can be taken to **avoid hurting the sentiments** of local people.\n" +
        "- (4) **Participation of local people** in the project can be facilitated.\n" +
        "- (5) A systematic plan can **employ local skills** in a creative way and create better opportunities of livelihood.\n\n" +
        "It is essential to **avoid vandalising** historic and public places and to ensure they are preserved for future generations.",
      table: {
        columns: ["Body or idea", "Role in heritage management"],
        rows: [
          { cells: ["Archaeological Survey of India", "Conservation and preservation of cultural heritage"] },
          { cells: ["State Departments of Archaeology", "Conservation and preservation in each state"] },
          { cells: ["INTACH", "Indian National Trust for Art and Cultural Heritage, active in this field"] },
          { cells: ["Experts from various fields", "Must know the cultural, social and political history of the site"] },
          { cells: ["Local people", "Surveyed, respected, made partners, given livelihood through local skills"] },
        ],
      },
      pyqExampleId: "14c2f328-110b-44de-9ad6-ce01e88370bd",
      selfCheckExample: {
        prompt: "Which two government bodies are in charge of conserving and preserving cultural heritage in India, and which trust also works in this field?",
        steps: [
          "The work falls under the jurisdiction of the Archaeological Survey of India.",
          "It also falls under India's State Departments of Archaeology.",
          "Beside them, INTACH is actively working in this field.",
        ],
        answer: "The Archaeological Survey of India and the State Departments of Archaeology; INTACH, the Indian National Trust for Art and Cultural Heritage.",
      },
      practiceSet: [
        { prompt: "What is the full form of INTACH?", answer: "Indian National Trust for Art and Cultural Heritage" },
        { prompt: "While developing a heritage site, what must not change?", answer: "Its original state" },
        { prompt: "How can a heritage project create better livelihood for local people?", answer: "By a systematic plan that employs local skills in a creative way" },
        { prompt: "Name the main aspect of applied history that deals with heritage sites.", answer: "Cultural and Natural Heritage Management" },
      ],
      traps: [
        {
          title: "Conservation keeps the original state",
          body: "A heritage project develops a site **without changing its original state**. An answer that suggests rebuilding a monument in a new style goes against the first objective in the book.",
        },
        {
          title: "Ten solutions means ten separate points",
          body: "For 'suggest at least 10 solutions', write ten numbered points: the ASI and state departments, INTACH, aware experts, no change to the original state, survey of local people, respect for their sentiments, their participation, use of local skills, UNESCO directives, no vandalism. Repeating one idea in new words earns nothing.",
        },
      ],
    },
  ],
};
