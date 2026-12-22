import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SAC_HERITAGE_NOTE: SubtopicNote = {
  subtopicName: "Art, Architecture and Heritage",
  title: "Art, Architecture and Heritage",
  oneLineDefinition:
    "Folk paintings and puppet theatre with their states, the monuments and World Heritage Sites RRB asks about, the classical languages with the year each was declared, and the scripts of Indian languages.",
  whyItMatters:
    "Fifteen questions in the bank from 13 shifts, eight EASY and seven MODERATE. Six are about monuments, four about classical languages and scripts, and five about paintings and puppets. Pattachitra alone was asked twice, both times for its state.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrusache-paint",
      name: "Folk paintings and puppet theatre",
      intuition:
        "A folk painting or a puppet form is named after a place, a people or a material. Learn each with its state, because the question almost always asks the state.",
      definition:
        "**Paintings:**\n" +
        "- **Madhubani** (also called Mithila) comes from the **Mithila region of Bihar**.\n" +
        "- **Pattachitra** is painting on cloth scrolls from **Odisha** (with a related style in West Bengal), centred on Lord Jagannath; the village of Raghurajpur is known for it.\n" +
        "- **Warli** (Maharashtra) uses white figures on a mud-coloured wall. **Kalamkari** (Andhra Pradesh and Telangana) is drawn on cloth with a pen. **Phad** (Rajasthan) is a long scroll of a folk hero's story. **Gond** art is from Madhya Pradesh.\n\n" +
        "**Puppet theatre:** **Tholpavakoothu** is the leather shadow puppetry of **Kerala**; Odisha's shadow form is **Ravanachhaya** and Andhra Pradesh's is **Tholu Bommalata**; **Kathputli** is Rajasthan's string puppetry.\n\n" +
        "The German scholar **Richard Pischel** argued that Sanskrit drama grew from **puppet plays**, because its stage manager is called the **Sutradhar** (holder of the strings) and the **Sthapak**.",
      table: {
        columns: ["Art", "State", "Kind"],
        rows: [
          { cells: ["Madhubani (Mithila)", "Bihar", "Painting"], pyqExampleId: "caa20fd2-ef1f-40f0-a354-f3cfc8228bff" },
          { cells: ["Pattachitra", "Odisha", "Painting on cloth scrolls"], pyqExampleId: "861608b4-42ee-4f69-803d-d987300d0bfb" },
          { cells: ["Warli", "Maharashtra", "Tribal wall painting"] },
          { cells: ["Kalamkari", "Andhra Pradesh and Telangana", "Pen-drawn painting on cloth"] },
          { cells: ["Phad", "Rajasthan", "Scroll painting of a folk hero"] },
          { cells: ["Gond", "Madhya Pradesh", "Tribal painting"] },
          { cells: ["Tholpavakoothu", "Kerala", "Shadow puppetry"], pyqExampleId: "6b427ea5-50c0-439f-aaa3-8bc7257203d2" },
          { cells: ["Ravanachhaya", "Odisha", "Shadow puppetry"] },
          { cells: ["Tholu Bommalata", "Andhra Pradesh", "Shadow puppetry"] },
          { cells: ["Kathputli", "Rajasthan", "String puppetry"] },
        ],
      },
      pyqExampleId: "caa20fd2-ef1f-40f0-a354-f3cfc8228bff",
      selfCheckExample: {
        prompt: "Phad, a long painted scroll that tells a folk hero's story, belongs to which state?",
        steps: [
          "Phad scrolls are made by painters of Rajasthan.",
        ],
        answer: "Rajasthan",
      },
      practiceSet: [
        { prompt: "Warli painting belongs to which state?", answer: "Maharashtra" },
        { prompt: "Which state is the home of Pattachitra painting?", answer: "Odisha" },
        { prompt: "Ravanachhaya is the shadow puppetry of which state?", answer: "Odisha" },
        { prompt: "What does the word Sutradhar literally mean?", answer: "Holder of the strings" },
        { prompt: "Kathputli is the string puppetry of which state?", answer: "Rajasthan" },
        { prompt: "Gond painting belongs to which state?", answer: "Madhya Pradesh" },
      ],
      traps: [
        {
          title: "Madhubani is Bihar, Pattachitra is Odisha",
          body: "Both are religious folk paintings, so options swap them. **Madhubani** comes from Mithila in **Bihar**. **Pattachitra** comes from **Odisha**.",
        },
        {
          title: "Three states, three shadow forms",
          body: "**Tholpavakoothu** is **Kerala**, **Ravanachhaya** is **Odisha** and **Tholu Bommalata** is **Andhra Pradesh**. The similar Thol words for leather mislead students between Kerala and Andhra Pradesh.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusache-monuments",
      name: "Monuments and World Heritage Sites",
      intuition:
        "Monument questions ask one of three things: where it is, when or why it was built, or when UNESCO listed it. Learn each monument with those three.",
      definition:
        "- **Taj Mahal** (Agra, Uttar Pradesh) was inscribed as a UNESCO World Heritage Site in **1983**, India's first year on the list, together with the **Agra Fort** and the **Ajanta and Ellora Caves**.\n" +
        "- **Gateway of India** (Mumbai) marks the landing of **King George V and Queen Mary** in **December 1911**; it was finished in 1924.\n" +
        "- **Dilwara Temples** are Jain temples of white marble at **Mount Abu, Rajasthan**, built between the 11th and 13th centuries.\n" +
        "- **Statue of Unity** (182 m), near Kevadia in **Gujarat**, unveiled in **2018**, honours **Sardar Vallabhbhai Patel**. The **Statue of Equality** in Hyderabad honours the saint Ramanujacharya.\n" +
        "- **Victorian Gothic and Art Deco Ensembles of Mumbai**, around the Oval Maidan, became a World Heritage Site in **2018**. Mumbai has the world's second-largest group of Art Deco buildings, after Miami.\n" +
        "- **Maharashtra** has more World Heritage Sites than any other state: Ajanta, Ellora, Elephanta, Chhatrapati Shivaji Terminus and the Mumbai ensembles, and from **2025** the **Maratha Military Landscapes** (forts, one of them Gingee in Tamil Nadu).",
      table: {
        columns: ["Monument", "Place", "Fact to remember"],
        rows: [
          { cells: ["Taj Mahal", "Agra, Uttar Pradesh", "World Heritage Site in 1983"], pyqExampleId: "fe4629fa-fcac-4506-bfc9-9e8ea3deba5d" },
          { cells: ["Gateway of India", "Mumbai", "Visit of George V and Queen Mary, 1911"], pyqExampleId: "1fb2f8cf-a073-4dc9-bfd7-eaa295fd3894" },
          { cells: ["Dilwara Temples", "Mount Abu, Rajasthan", "Jain temples of white marble"], pyqExampleId: "d2f9a6fc-def1-4f76-86c4-d05464bb1a64" },
          { cells: ["Statue of Unity", "Kevadia, Gujarat", "Sardar Patel, 182 m, 2018"], pyqExampleId: "dd7c26c1-9f06-4bad-b2c0-a0bc4387c967" },
          { cells: ["Statue of Equality", "Hyderabad, Telangana", "Saint Ramanujacharya"] },
          { cells: ["Mumbai's Victorian Gothic and Art Deco Ensembles", "Mumbai", "World Heritage Site in 2018"], pyqExampleId: "16263089-43f6-4c7a-bb4d-64a1a0d0f58d" },
        ],
      },
      pyqExampleId: "1fb2f8cf-a073-4dc9-bfd7-eaa295fd3894",
      selfCheckExample: {
        prompt: "In which state are the Dilwara Temples?",
        steps: [
          "The Dilwara Temples stand at Mount Abu.",
          "Mount Abu is in Rajasthan, not Gujarat, though it is close to the border.",
        ],
        answer: "Rajasthan",
      },
      practiceSet: [
        { prompt: "In which year was the Taj Mahal inscribed as a UNESCO World Heritage Site?", answer: "1983" },
        { prompt: "In which year was the Gateway of India completed?", answer: "1924" },
        { prompt: "Whom does the Statue of Unity honour?", answer: "Sardar Vallabhbhai Patel" },
        { prompt: "Which state has the most UNESCO World Heritage Sites in India?", answer: "Maharashtra" },
        { prompt: "Whom does the Statue of Equality in Hyderabad honour?", answer: "Saint Ramanujacharya" },
        { prompt: "After Miami, which city has the world's second-largest group of Art Deco buildings?", answer: "Mumbai" },
      ],
      traps: [
        {
          title: "Unity is Patel; Equality is Ramanujacharya",
          body: "The **Statue of Unity** in Gujarat honours **Sardar Patel**. The **Statue of Equality** in Hyderabad honours **Ramanujacharya**. The Statue of Liberty is in New York.",
        },
        {
          title: "George V, not Queen Victoria",
          body: "The **Gateway of India** marks the 1911 visit of **King George V and Queen Mary**. Queen Victoria never visited India.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusache-languages",
      name: "Classical languages and their years",
      intuition:
        "India declared its classical languages in steps over twenty years. A question that gives a date wants only the languages declared by then.",
      definition:
        "The Government of India has declared **eleven** classical languages:\n" +
        "- **Tamil** (2004), the first; **Sanskrit** (2005).\n" +
        "- **Telugu** and **Kannada** (2008), together.\n" +
        "- **Malayalam** (2013); **Odia** (2014), the sixth.\n" +
        "- **Marathi, Pali, Prakrit, Assamese and Bengali** (all in October 2024).\n\n" +
        "**Speed move:** when the stem says \"as of\" a date, strike every language declared after it. Before October 2024 there were only six.",
      table: {
        columns: ["Language", "Declared classical"],
        rows: [
          { cells: ["Tamil", "2004"] },
          { cells: ["Sanskrit", "2005"] },
          { cells: ["Telugu", "2008"], pyqExampleId: "bbf93f1f-97d7-47e4-a506-66bfba9a72ff" },
          { cells: ["Kannada", "2008"] },
          { cells: ["Malayalam", "2013"] },
          { cells: ["Odia", "2014"], pyqExampleId: "ace012ea-957d-41a4-ae50-bb1e9367fb59" },
          { cells: ["Marathi, Pali, Prakrit, Assamese, Bengali", "2024"] },
        ],
      },
      pyqExampleId: "ace012ea-957d-41a4-ae50-bb1e9367fb59",
      selfCheckExample: {
        prompt: "As of January 2020, which of these were classical languages of India: Kannada, Bengali, Malayalam?",
        steps: [
          "Kannada was declared in 2008 and Malayalam in 2013, both before January 2020.",
          "Bengali was declared only in October 2024, after that date.",
        ],
        answer: "Kannada and Malayalam",
      },
      practiceSet: [
        { prompt: "Which was the first language declared classical in India?", answer: "Tamil, in 2004" },
        { prompt: "In which year was Malayalam declared a classical language?", answer: "2013" },
        { prompt: "In which year was Kannada declared a classical language?", answer: "2008" },
        { prompt: "How many classical languages has India declared?", answer: "Eleven" },
        { prompt: "In which year was Sanskrit declared a classical language?", answer: "2005" },
      ],
      traps: [
        {
          title: "Marathi is classical only from 2024",
          body: "For a question set \"as of\" any date before **October 2024**, **Marathi** is not a classical language, even though it is one now.",
        },
        {
          title: "Telugu and Kannada share 2008",
          body: "**Telugu** and **Kannada** were declared together in **2008**. Do not give one of them 2005 (Sanskrit) or 2013 (Malayalam).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusache-scripts",
      name: "Scripts of Indian languages",
      intuition:
        "Many Indian languages share a script, so learn the few that have one of their own. A question names the script and asks the language, or the reverse.",
      definition:
        "- **Gurmukhi**, standardised by **Guru Angad Dev**, is the script of **Punjabi** in India.\n" +
        "- **Devanagari** writes **Hindi, Marathi, Nepali** and, today, most **Sanskrit**.\n" +
        "- **Urdu** and **Kashmiri** use the **Perso-Arabic** script.\n" +
        "- **Bengali** and **Assamese** use the **Bengali-Assamese** script.\n" +
        "- **Santali** has its own script, **Ol Chiki**, made by Pandit Raghunath Murmu.",
      table: {
        columns: ["Script", "Language"],
        rows: [
          { cells: ["Gurmukhi", "Punjabi"], pyqExampleId: "af6a1604-38b7-480a-a6e4-650afd02c653" },
          { cells: ["Devanagari", "Hindi, Marathi, Nepali, Sanskrit"] },
          { cells: ["Perso-Arabic", "Urdu, Kashmiri"] },
          { cells: ["Bengali-Assamese", "Bengali, Assamese"] },
          { cells: ["Ol Chiki", "Santali"] },
        ],
      },
      pyqExampleId: "af6a1604-38b7-480a-a6e4-650afd02c653",
      selfCheckExample: {
        prompt: "Which language is written in the Ol Chiki script?",
        steps: [
          "Ol Chiki was created by Pandit Raghunath Murmu for one language.",
          "That language is Santali.",
        ],
        answer: "Santali",
      },
      practiceSet: [
        { prompt: "Which Sikh Guru standardised the Gurmukhi script?", answer: "Guru Angad Dev" },
        { prompt: "In which script is Urdu written?", answer: "The Perso-Arabic script" },
        { prompt: "In which script is Marathi written?", answer: "Devanagari" },
        { prompt: "In which script is Nepali written?", answer: "Devanagari" },
      ],
      traps: [
        {
          title: "Gurmukhi is Punjabi, not Hindi or Urdu",
          body: "Punjabi in India is written in **Gurmukhi**. **Hindi** uses Devanagari and **Urdu** the Perso-Arabic script.",
        },
      ],
    },
  ],
};
