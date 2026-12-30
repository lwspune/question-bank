import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_WR_PROJECTS_NOTE: SubtopicNote = {
  subtopicName: "Multi-purpose River Projects",
  title: "Multi-purpose River Projects",
  oneLineDefinition:
    "A multi-purpose project is a dam used for many things at once, such as irrigation, electricity, water supply and flood control.",
  whyItMatters:
    "36 questions, the most in this chapter. Thirty four are from board papers of 2023 to 2026: map items on dams and other places, dam and river matching, Sardar Sarovar passages and source sets on floods.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxwr-map",
      name: "Map places the board has asked",
      intuition:
        "The map question gives a blank outline of India and asks you to mark any three places. Fix each place by its state and a river, coast or big city near it.",
      definition:
        "The geography part of the map question mixes dams with power stations, software parks, ports and airports. Learn the places below; mark the point, write the name beside it and use a symbol.",
      table: {
        columns: ["Place", "Kind", "Where it is", "Asked in"],
        rows: [
          { cells: ["Salal", "Dam", "Chenab river, Jammu and Kashmir", "2024, 2025, 2026"] },
          { cells: ["Bhakra Nangal", "Dam", "Satluj river, near the Himachal Pradesh and Punjab border", "2024, 2026"] },
          { cells: ["Tehri", "Dam", "Bhagirathi river, Uttarakhand", "2023"] },
          { cells: ["Hirakud", "Dam", "Mahanadi river, western Odisha", "2023, 2024, 2026"] },
          { cells: ["Sardar Sarovar", "Dam", "Narmada river, eastern Gujarat", "2026"] },
          { cells: ["Naraura (Narora)", "Nuclear power", "Bulandshahr district, western Uttar Pradesh, on the Ganga", "2023, 2024, 2025, 2026"] },
          { cells: ["Tarapur", "Nuclear power", "Maharashtra coast, north of Mumbai", "2023, 2024, 2026"] },
          { cells: ["Kakrapar", "Nuclear power", "South Gujarat, near Surat", "2026"] },
          { cells: ["Kalpakkam", "Nuclear power", "Tamil Nadu coast, south of Chennai", "2024"] },
          { cells: ["Pune", "Software park", "Western Maharashtra, south-east of Mumbai", "2023"] },
          { cells: ["Mumbai", "Software park", "Maharashtra west coast", "2024"] },
          { cells: ["Noida", "Software park", "Western Uttar Pradesh, next to Delhi", "2024, 2026"] },
          { cells: ["Bengaluru", "Software park", "South-east Karnataka", "2024, 2025, 2026"] },
          { cells: ["Chennai", "Software park", "North-east Tamil Nadu coast", "2026"] },
          { cells: ["Paradip", "Sea port", "Odisha coast, mouth of the Mahanadi", "2023, 2025, 2026"] },
          { cells: ["Haldia", "Sea port", "West Bengal, near the Hugli mouth, south of Kolkata", "2023, 2024"] },
          { cells: ["Tuticorin", "Sea port", "South-east coast of Tamil Nadu", "2023, 2026"] },
          { cells: ["Mormugao", "Sea port", "Coast of Goa", "2024"] },
          { cells: ["Kandla (Deendayal)", "Sea port", "Gulf of Kachchh, Gujarat", "2026"] },
          { cells: ["Amritsar (Raja Sansi)", "Airport", "North-west Punjab", "2024, 2026"] },
          { cells: ["Mumbai", "Airport", "Maharashtra coast", "2026"] },
          { cells: ["Bokaro", "Coal mine", "Jharkhand", "2023"] },
          { cells: ["Silchar", "East-West Corridor end", "Southern Assam", "2026"] },
        ],
      },
      selfCheckExample: {
        prompt: "In which state and on which river would you mark the Tehri dam?",
        steps: ["It is in Uttarakhand.", "It is built on the Bhagirathi river."],
        answer: "Uttarakhand, on the Bhagirathi",
      },
      practiceSet: [
        { prompt: "Which nuclear power station lies on the coast near Surat?", answer: "Kakrapar" },
        { prompt: "Which sea port would you mark near the mouth of the Hugli?", answer: "Haldia" },
        { prompt: "Which port would you mark on the coast of Goa?", answer: "Mormugao" },
      ],
      pyqExampleId: "995c576b-c741-4d94-bac9-ca7707a03bc3",
      traps: [
        {
          title: "Marking more places than you can name",
          body: "Label only the places you are sure of, with the name written beside each mark. A mark without a name earns nothing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxwr-dam-rivers",
      name: "Dams and their rivers",
      intuition:
        "Most matching and MCQ items ask which river a dam stands on. A dozen pairs cover them.",
      definition:
        "For a north to south order, work from the latitude of each dam's state: Jammu and Kashmir, then Madhya Pradesh, then northern Maharashtra, then southern Maharashtra.",
      table: {
        columns: ["Dam", "River"],
        rows: [
          { cells: ["Bhakra Nangal", "Satluj"] },
          { cells: ["Salal", "Chenab"] },
          { cells: ["Tehri", "Bhagirathi (Ganga system)"] },
          { cells: ["Gandhi Sagar, Rana Pratap Sagar", "Chambal"] },
          { cells: ["Sardar Sarovar", "Narmada"] },
          { cells: ["Hirakud", "Mahanadi"] },
          { cells: ["Nagarjuna Sagar", "Krishna"] },
          { cells: ["Tungabhadra (Karnataka)", "Tungabhadra, a tributary of the Krishna"] },
          { cells: ["Mettur", "Kaveri"] },
          { cells: ["Koyna, Pravara", "Maharashtra; Koyna lies south of Pravara"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which dam on the Chambal is named after Gandhi, and in which order does Koyna lie from Gandhi Sagar, north or south?",
        steps: ["Gandhi Sagar is on the Chambal in Madhya Pradesh.", "Koyna is in southern Maharashtra, far south of it."],
        answer: "Gandhi Sagar; Koyna is to the south of it.",
      },
      practiceSet: [
        { prompt: "On which river is the Mettur dam?", answer: "Kaveri" },
        { prompt: "Name the dam in Karnataka built on a tributary of the Krishna.", answer: "Tungabhadra" },
      ],
      pyqExampleId: "d0a33b2d-223a-451d-ac0a-b02a36fabd23",
      traps: [
        {
          title: "Mixing the Chambal and Chenab dams",
          body: "Gandhi Sagar and Rana Pratap Sagar are on the Chambal. Salal is on the Chenab, far to the north.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-benefits",
      name: "Uses of multi-purpose projects",
      intuition:
        "One wall across a river can water fields, light homes and tame floods. That is why early leaders saw dams as a road to development.",
      definition:
        "- A **dam** is a barrier across flowing water that holds it back and often makes a reservoir.\n" +
        "- **Uses:** irrigation, electricity, water supply for homes and industry, flood control, recreation, inland navigation and fish breeding.\n" +
        "- They join the development of farming and village life with industrialisation. **Nehru** called dams the temples of modern India.\n" +
        "- **Examples:** Bhakra Nangal gives power and irrigation; Hirakud links water storage with flood control.\n" +
        "- **Pradhan Mantri Krishi Sinchayee Yojana:** more water at the farm, a larger irrigated area (har khet ko pani), less waste (per drop more crop) and sustainable conservation.",
      formula: {
        label: "Many uses, one structure",
        latex: "\\text{dam} \\rightarrow \\text{irrigation, power, water supply, flood control}",
      },
      authoredExample: {
        prompt: "How does the Sinchayee Yojana hope to help a farm that depends only on rain? Give two points.",
        steps: [
          "It gives physical access to water on the farm and brings more land under assured irrigation.",
          "It promotes water saving technologies, so that the water goes further.",
        ],
        answer: "Assured irrigation on more farms and efficient use of the water.",
      },
      selfCheckExample: {
        prompt: "What slogan of the Sinchayee Yojana stands for wider irrigated area?",
        steps: ["The scheme aims at har khet ko pani."],
        answer: "Har khet ko pani",
      },
      practiceSet: [
        { prompt: "Name the river basin where Bhakra Nangal water is used for both power and irrigation.", answer: "The Sutluj-Beas basin" },
        { prompt: "What does per drop more crop aim to save?", answer: "Water, by using water saving technologies" },
      ],
      pyqExampleId: "9084698c-d006-4346-a68d-5748336243bf",
      traps: [
        {
          title: "Listing objections as merits",
          body: "A question on advantages does not want displacement or sedimentation. Read whether it asks for merits or problems.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-sardar",
      name: "Sardar Sarovar Project",
      intuition:
        "A dam in Gujarat sends water to dry fields in four states, which is why source questions on it ask who gains and how.",
      definition:
        "- Built on the **Narmada** in Gujarat; covers **Maharashtra, Madhya Pradesh, Gujarat and Rajasthan**.\n" +
        "- Irrigates **18.45 lakh hectares** in Gujarat, covering 3112 villages in 15 districts.\n" +
        "- Also irrigates 2,46,000 hectares in Barmer and Jalore (Rajasthan) and 37,500 hectares of tribal hill tract in Maharashtra by lift.\n" +
        "- About **75 per cent** of the Gujarat command area and the whole of the Rajasthan command area are drought prone.",
      formula: {
        label: "Who gets water",
        latex: "\\text{Gujarat} + \\text{Rajasthan} + \\text{Maharashtra} + \\text{Madhya Pradesh}",
      },
      authoredExample: {
        prompt: "How does the Sardar Sarovar Project help Rajasthan? Answer in two points.",
        steps: [
          "It irrigates 2,46,000 hectares in the desert districts of Barmer and Jalore.",
          "The whole of that command area is drought prone, so assured water makes it drought proof.",
        ],
        answer: "It waters Barmer and Jalore, a drought prone desert area.",
      },
      selfCheckExample: {
        prompt: "How much tribal hill land in Maharashtra does the project irrigate, and by what method?",
        steps: ["37,500 hectares are irrigated through lift."],
        answer: "37,500 hectares, by lift irrigation",
      },
      practiceSet: [
        { prompt: "Name the two Rajasthan districts served by the project.", answer: "Barmer and Jalore" },
        { prompt: "On which river does the Sardar Sarovar dam stand?", answer: "Narmada" },
      ],
      pyqExampleId: "520c2f82-299c-490a-9a3a-fe12b0e9b587",
      traps: [
        {
          title: "Naming only Gujarat",
          body: "The project covers four states. Name all four when the question asks which states benefit.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-ancient",
      name: "Water conservation in ancient India",
      intuition:
        "Long before cement, people built embankments, lakes and canals to hold the monsoon for the dry months.",
      definition:
        "- **Sringaverapura** near Allahabad (first century B.C.): a system that took in the flood water of the Ganga.\n" +
        "- **Chandragupta Maurya's** time: dams, lakes and irrigation works built widely.\n" +
        "- Irrigation works found in **Kalinga** (Odisha), **Nagarjunakonda** (Andhra Pradesh), **Bennur** (Karnataka) and **Kolhapur** (Maharashtra).\n" +
        "- **Bhopal Lake** (11th century): one of the largest artificial lakes of its time.\n" +
        "- **Hauz Khas tank** (14th century): built by Iltutmish to supply Siri Fort.",
      formula: {
        label: "Three kinds of structure",
        latex: "\\text{rubble dams} + \\text{lakes and tanks} + \\text{canals}",
      },
      authoredExample: {
        prompt: "What does the tank at Hauz Khas tell us about city water in the past? Answer in two points.",
        steps: [
          "It was constructed in the 14th century by Iltutmish.",
          "Its water was supplied to the Siri Fort area, so cities planned storage for their needs.",
        ],
        answer: "Rulers stored water in tanks to supply fort and city areas.",
      },
      selfCheckExample: {
        prompt: "Name the place near Allahabad that had a water harvesting system in the first century B.C.",
        steps: ["Sringaverapura channelled the flood water of the Ganga."],
        answer: "Sringaverapura",
      },
      practiceSet: [
        { prompt: "In which century was Bhopal Lake built?", answer: "The 11th century" },
        { prompt: "Name the site in Andhra Pradesh where ancient irrigation works have been found.", answer: "Nagarjunakonda" },
      ],
      pyqExampleId: "e7defad5-fa59-4dfe-ad97-d2fc2969f98e",
      traps: [
        {
          title: "Ancient against modern",
          body: "Modern dams of the multi-purpose kind came after Independence. Keep them out of an answer on ancient India.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxwr-floods",
      name: "Flood safety source sets",
      intuition:
        "These source questions are read and pick: the answer is inside the passage, so scan it for the matching heading.",
      definition:
        "The passage gives safety steps. Sort them by when they are done:\n" +
        "- **Before:** listen to warnings, make a family emergency kit (radio, torch, batteries, first aid box, medicines, ORS, dry food, water, matches, candles), keep valuables safe, move to safe ground, turn off power and gas.\n" +
        "- **During:** stay out of flood water, keep away from drains and fallen power lines, watch for snakes.\n" +
        "- **After and for health:** eat fresh and dry food, keep it covered, boil and filter water, disinfect with bleaching powder and lime.",
      formula: {
        label: "Read by stage",
        latex: "\\text{before} \\rightarrow \\text{during} \\rightarrow \\text{after}",
      },
      authoredExample: {
        prompt: "From the flood precautions, give two ways to stay safe from electric shock.",
        steps: [
          "Keep away from electric poles and fallen power lines.",
          "Do not use wet electrical appliances until they are checked.",
        ],
        answer: "Avoid fallen lines and unchecked wet appliances.",
      },
      selfCheckExample: {
        prompt: "Why are bleaching powder and lime used after a flood?",
        steps: ["They disinfect the surroundings and help to prevent disease."],
        answer: "To disinfect the surroundings",
      },
      practiceSet: [
        { prompt: "Name two things to keep in the house that could be useful during a flood.", answer: "Any two of hurricane lamp, ropes, rubber tubes, umbrella, bamboo stick" },
        { prompt: "What kind of diseases spread from stagnant water?", answer: "Vector borne and water borne diseases" },
      ],
      pyqExampleId: "3380c6c1-d577-4b5a-88cc-9faeb62fa8ea",
      traps: [
        {
          title: "Giving your own steps only",
          body: "In a source question, take the answer from the passage and match the stage it asks about.",
        },
      ],
    },
  ],
};
