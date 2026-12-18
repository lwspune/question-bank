import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_IA_VISUAL_NOTE: SubtopicNote = {
  subtopicName: "Indian Traditions of Visual Arts",
  title: "Indian Traditions of Visual Arts: Painting, Sculpture and Architecture",
  oneLineDefinition:
    "India's painting traditions (rock, folk, classical, miniature, Maratha, Western), its sculpture and iconography, and its temple, Islamic and Indo-Gothic architecture.",
  whyItMatters:
    "22 questions, thirteen of them from the board papers of 2024 to 2026, the most of any page in the chapter. The board set the Hemadpanti passage twice (2024, 2026), the Mathura school twice in 2024, and asked Chitrakathi, the Maratha style of painting, Islamic architecture and the CSMT wrong pair.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshia-folk-painting",
      name: "Rock paintings and folk painting",
      intuition:
        "The first painters in India drew on cave walls with colours from nature. Village painters still work in a very similar way, so the folk paintings of Maharashtra are like a living link to those rock paintings.",
      definition:
        "**Paintings** are **two dimensional**: sketches or paintings of nature, objects and individuals, done on rocks, walls, papers, canvas and earthen pots. The **mural of Bodhisattva Padmapani at Ajanta** is one of the finest examples.\n\n" +
        "**Rock paintings** of the stone ages have been found in many countries.\n" +
        "- In India: Madhya Pradesh, Uttar Pradesh, Bihar, Uttarakhand, Karnataka, Andhra Pradesh and Telangana. The caves at **Bhimbetka**, a **World Heritage site**, are famous.\n" +
        "- They depict **human, animal and geometric figures**; their style changed with the cultural change from the stone ages to the beginning of agriculture.\n" +
        "- **Black, red and white** colours made from **natural substances** were used.\n" +
        "- They show what ancient people knew of their natural surroundings and how they used natural resources.\n\n" +
        "**Folk painting** closely resembles the style of rock paintings. Customs like decorating house walls and courtyards (**Rangawali**) and narrating stories with panels of paintings helped regional folk styles to develop.\n\n" +
        "**Warli** painting and **Pingul or Chitrakathi** are among the finest folk styles of Maharashtra. **Jivya Somya Mashe** of Thane district made Warli painting popular and was awarded the **Padmashree** in 2011.\n\n" +
        "**Chitrakathi (the Pinguli tradition):**\n" +
        "- Stories from the **Ramayana or Mahabharata** are narrated with **wooden puppets and paintings**.\n" +
        "- It is mentioned in **Manasollas** (Abhilashitartha Chintamani), written by the Chalukya king **Someshvara** in the 12th century C.E., which confirms its antiquity.\n" +
        "- Pictures are drawn on paper in **colours made from natural substances**; **30 to 50 pictures** tell one story.\n" +
        "- They are preserved carefully and handed down from one generation to another.\n" +
        "- It is **on the verge of extinction**; the artists and the government are trying to preserve it.",
      table: {
        columns: ["Tradition", "Key facts"],
        rows: [
          { cells: ["Rock paintings", "Stone ages; Bhimbetka (World Heritage); human, animal, geometric figures; black, red, white natural colours"] },
          { cells: ["Warli", "Folk style of Maharashtra; Jivya Somya Mashe of Thane, Padmashree 2011"], pyqExampleId: "b8586f15-9278-436b-9068-cd7b615013f7" },
          { cells: ["Chitrakathi (Pinguli)", "Ramayana and Mahabharata stories with puppets and paintings; in Manasollas of Someshvara; 30 to 50 pictures a story"], pyqExampleId: "2fe5051a-47c0-4786-95c8-e457f3a87feb", noteAmber: "Board 2024 asked why Chitrakathi must be preserved." },
          { cells: ["Bodhisattva Padmapani", "Mural at Ajanta, a finest example of painting"] },
        ],
      },
      pyqExampleId: "d498717f-c96f-4f16-89f5-394da469a9dc",
      selfCheckExample: {
        prompt: "Give the reason: it is necessary to preserve a tradition like Chitrakathi.",
        steps: [
          "Statement: Chitrakathi narrates Ramayana and Mahabharata stories with wooden puppets and paintings in natural colours.",
          "It is very old: Manasollas, written by the Chalukya king Someshvara, mentions it.",
          "Its pictures are handed down from one generation to another, and the tradition is now on the verge of extinction.",
          "Conclusion: so the artists and the government are trying to preserve it.",
        ],
        answer: "Chitrakathi is an ancient folk tradition of storytelling with pictures, mentioned in Manasollas, and it is on the verge of extinction, so it must be preserved.",
      },
      practiceSet: [
        { prompt: "Name the World Heritage site in India famous for its rock paintings.", answer: "Bhimbetka" },
        { prompt: "Which three colours were used in rock paintings?", answer: "Black, red and white, made from natural substances" },
        { prompt: "Who made the Warli style of painting popular?", answer: "Jivya Somya Mashe of Thane district" },
        { prompt: "Which custom of decorating house walls and courtyards helped folk painting styles develop?", answer: "Rangawali" },
      ],
      traps: [
        {
          title: "Chitrakathi uses puppets and paintings",
          body: "Chitrakathi narrates **Ramayana or Mahabharata** stories with **wooden puppets and paintings**. Its proof of age is **Manasollas** of the Chalukya king **Someshvara**. Mixing it up with Warli, which is a painting style, loses the mark.",
        },
        {
          title: "A reason must end with preservation",
          body: "For 'Chitrakathi must be preserved', state that it is **on the verge of extinction** and that the **artists and the government** are trying to preserve it. Describing the art alone does not give the reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-painting-styles",
      name: "Classical, miniature, Maratha and Western painting",
      intuition:
        "Each age and region painted in its own way. Old texts set rules for painting, kings and sultans ran workshops for small book paintings, the Marathas painted their wadas, and the British brought a new, true-to-life style.",
      definition:
        "**The art of painting and sculpting are visual arts** (Drik Kala).\n\n" +
        "**Classical painting:** ancient Indian texts mention **64 arts**; painting is called **alekhyam** or **alekhya vidya**. It has six main aspects (**Shadange**):\n" +
        "- Roopbheda (different shapes and forms)\n" +
        "- Pramana (proportionate depiction of features)\n" +
        "- Bhava (expressions)\n" +
        "- Lavanyayojana (aesthetics)\n" +
        "- Sadrushyata (resemblance to reality)\n" +
        "- Varnikabhang (colour composition)\n\n" +
        "Agama texts, Puranas and Vastushastra texts explain painting and sculpting in the context of temple architecture.\n\n" +
        "**Miniature paintings in manuscripts:** early ones show **Persian** influence. The **Deccan** miniature style grew under the **Deccan Sultanates**. Under **Akbar** the **Mughal** miniature style blended Indian and Persian styles.\n\n" +
        "**Maratha style:** began in the **latter half of the 17th century C.E.**; coloured paintings, both **murals** and **miniatures** in manuscripts. Murals are seen in the old wadas at **Wai, Menavali and Satara**. It was influenced by the **Rajput and European** styles. Painting styles show the life style, attires and customs of their times.\n\n" +
        "**Western style:** in the British period Indian artists came under European influence.\n" +
        "- **James Wales**, a Scottish artist, led an art school in **Shaniwar Wada, Pune**, in the time of Savai Madhavrao Peshwe; he painted Savai Madhavrao and Nana Phadnavis.\n" +
        "- **Gangaram Tambat**, who worked with Wales, drew the caves at **Verul and Karle**; some drawings are at the Yale Centre of British Art.\n" +
        "- **Exact portrayal** of the object is the mark of the European style.\n" +
        "- The **J. J. School of Art and Industry** (1857 C.E.) taught it; its alumnus **Pestonji Bomanji** made replicas of the Ajanta paintings.",
      table: {
        columns: ["Style", "Period or patron", "Feature"],
        rows: [
          { cells: ["Classical (alekhya vidya)", "Ancient texts", "Six aspects, Shadange"] },
          { cells: ["Deccan miniature", "Deccan Sultanates", "Miniatures in manuscripts"] },
          { cells: ["Mughal miniature", "Akbar", "Blend of Indian and Persian styles"] },
          { cells: ["Maratha", "Latter half of the 17th century C.E.", "Murals in wadas at Wai, Menavali, Satara; Rajput and European influence"], pyqExampleId: "6fbeec1c-b455-40f0-a02d-71d408edfb96", noteAmber: "Board 2025 asked a short note on the Maratha style of painting." },
          { cells: ["Western", "British period; James Wales in Pune", "Exact portrayal of the object; J. J. School of Art, 1857 C.E."] },
        ],
      },
      pyqExampleId: "9b96e52f-1f7e-4482-a3c2-4ae711bc14c3",
      selfCheckExample: {
        prompt: "Write two features of the Maratha style of painting and where its murals can be seen.",
        steps: [
          "It consists of coloured paintings, found as murals and as miniatures in manuscripts.",
          "It was influenced by the Rajput and European styles.",
          "Its murals are in the old wadas at Wai, Menavali and Satara.",
        ],
        answer: "Coloured murals and miniatures, influenced by Rajput and European styles; murals in the old wadas at Wai, Menavali and Satara.",
      },
      practiceSet: [
        { prompt: "What is the art of painting called in the ancient Indian texts?", answer: "Alekhyam or alekhya vidya" },
        { prompt: "Which aspect of the Shadange means colour composition?", answer: "Varnikabhang" },
        { prompt: "Under which Mughal emperor did the Mughal miniature style develop?", answer: "Akbar" },
        { prompt: "Who led the art school in Shaniwar Wada, Pune?", answer: "James Wales, a Scottish artist" },
      ],
      traps: [
        {
          title: "Maratha style: Rajput and European, not Mughal",
          body: "The book says the Maratha style was influenced by the **Rajput and European** styles. The **Mughal** miniature is a separate style, a blend of Indian and Persian, developed under **Akbar**.",
        },
        {
          title: "Six aspects, not six styles",
          body: "**Shadange** are the six **aspects** of painting (Roopbheda, Pramana, Bhava, Lavanyayojana, Sadrushyata, Varnikabhang), not six schools of painting.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-sculpture",
      name: "Sculpture and Indian iconography",
      intuition:
        "A sculpture can be walked around: it has length, breadth and depth. India's sculptors worked in stone, metal and clay for over five thousand years, and slowly fixed rules for how each god and goddess should look.",
      definition:
        "**Sculptures** are **three dimensional**: images, statues, pots and embellished objects, made of **rock, metal or clay**. Rock is **carved**, metal is cast in **moulds**, clay is shaped by hand or in moulds. The **Kailasa temple at Verul** is a **monolithic** sculpture (carved out of a single rock). The **lion capital** of the Asokan pillar at **Sarnath** is the national emblem of India.\n\n" +
        "**Folk sculpture:** as ancient as painting; carving stone tools was its beginning. Clay images for rituals have been made since **Harappan** times. Examples: Ganesha idols, masks of Gauri, bull figurines for **Bailpola**, wooden memorials, **Veergals** (memorial stones), decorated clay storage bins.\n\n" +
        "**Classical sculpture:**\n" +
        "- Harappan seals and statues show a tradition **5000 years old** or older.\n" +
        "- Large stone sculpture began in the **Mauryan** period with the **Asokan pillars**.\n" +
        "- The **Sanchi stupa** was erected in Ashoka's time; its carvings are later additions. **Bharhut** sculptures show continued growth.\n" +
        "- **Borobudur** in Indonesia (8th to 9th century C.E.) is the **largest stupa in the world**; World Heritage in 1991.\n\n" +
        "**Indian iconography** (everything about making images of gods and goddesses):\n" +
        "- **Gandhara school:** 2nd century B.C.E., Afghanistan and nearby regions; Greek and Persian influence.\n" +
        "- **Mathura school:** rose in the **Kushana period** (1st to 3rd century C.E.) and **laid the foundation of Indian iconography**. Kushana kings put images of deities on their coins.\n" +
        "- **Gupta period:** iconographic **rules were formulated** and standards for sculpture were set.\n" +
        "- **Chola kings** (9th to 13th century): **bronze images** such as Siva-Parvati, Nataraj, Lakshmi and Vishnu.",
      table: {
        columns: ["School or period", "Time", "Contribution"],
        rows: [
          { cells: ["Mauryan", "Ashoka's time", "Large stone sculpture began with the Asokan pillars"] },
          { cells: ["Gandhara", "2nd century B.C.E.", "Greek and Persian influence; Afghanistan and nearby regions"] },
          { cells: ["Mathura", "Kushana period, 1st to 3rd century C.E.", "Foundation of Indian iconography"], pyqExampleId: "3aa2b1dd-4289-4d82-866c-1e8a529300b3", noteAmber: "Board 2024 asked this twice and the exercise once: the Kushana period saw the rise of the Mathura school." },
          { cells: ["Gupta", "Gupta empire", "Iconographic rules formulated, standards set"] },
          { cells: ["Chola", "9th to 13th century", "Bronze images: Siva-Parvati, Nataraj, Lakshmi, Vishnu"] },
        ],
      },
      pyqExampleId: "f0caefb0-c30b-4bef-b00b-984a15131e8c",
      selfCheckExample: {
        prompt: "Under which kings was the art of making bronze images developed, and name two bronze images of that period.",
        steps: [
          "The book links bronze images with the patronage of the Chola kings.",
          "Bronze idols of Siva-Parvati, Nataraj, Lakshmi and Vishnu were made then.",
        ],
        answer: "The Chola kings; any two of Siva-Parvati, Nataraj, Lakshmi, Vishnu.",
      },
      practiceSet: [
        { prompt: "In which period were iconographic rules formulated?", answer: "The Gupta period" },
        { prompt: "What is the national emblem of India?", answer: "The lion capital of the Asokan pillar found at Sarnath" },
        { prompt: "Which temple at Verul is a monolithic sculpture?", answer: "The Kailasa temple" },
        { prompt: "Which is the largest stupa in the world?", answer: "Borobudur in Indonesia" },
      ],
      traps: [
        {
          title: "Mathura founded iconography; the Guptas set its rules",
          body: "The **Mathura** school of the **Kushana** period laid the **foundation** of iconography. The **rules** were formulated later, in the **Gupta** period. The **Gandhara** school is older still and shows Greek and Persian influence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-temples",
      name: "Caves, temples and the Hemadpanti style",
      intuition:
        "A rock-cut cave is a building and a sculpture at once. Temples grew from a small shrine with a porch into tall towers, and each region shaped its tower in its own way. Maharashtra's own style locks its stones together without any cement.",
      definition:
        "**Rock-cut caves** began in India in the **3rd century B.C.E.** A cave is a **union of architecture and sculpture**: carved entrances, columns and images, and paintings that survive in some caves. The caves at **Ajanta and Verul** were declared **World Heritage in 1983**.\n\n" +
        "**Temple architecture** began around the **4th century C.E.** in the **Gupta** period. Early temples had only the **sanctum sanctorum (Garbhagriha)** and a veranda with four columns. It reached its **peak by the 8th century C.E.**, as the **Kailas temple of Verul** shows.\n\n" +
        "**Styles are identified by the tower (Shikhara):**\n" +
        "- **Nagara:** North India.\n" +
        "- **Dravida:** South India.\n" +
        "- **Vesara:** a blend of the two.\n" +
        "- **Bhoomija:** Madhya Pradesh and Maharashtra; close to Nagara in structure; rows of miniature towers growing smaller towards the top, so the tower seems to rise continuously.\n\n" +
        "**Hemadpanti temples** are the temples of **Maharashtra** built in the **12th and 13th centuries**. They are found at several places in Maharashtra.\n" +
        "- **Star-shaped** plan; the outer walls have a **zigzag design**, giving an effect of **alternating light and shadow**.\n" +
        "- Their important characteristic is the **masonry**: walls built **without any mortar**, the stones locked by **tenon and mortise joints**.\n" +
        "- Examples: **Ambreshwar** temple at **Ambarnath** near Mumbai, **Gondeshwar** temple at **Sinnar** near Nashik, **Aundha Nagnath** temple in **Hingoli** district.",
      table: {
        columns: ["Style", "Region", "Mark of the style"],
        rows: [
          { cells: ["Nagara", "North India", "Identified by its tower (Shikhara)"], pyqExampleId: "8634bb79-a75e-408c-bc38-a44f8da53e52" },
          { cells: ["Dravida", "South India", "Identified by its tower (Shikhara)"] },
          { cells: ["Vesara", "Blend of Nagara and Dravida", "Mixed features of the two"] },
          { cells: ["Bhoomija", "Madhya Pradesh, Maharashtra", "Miniature towers, smaller toward the top"] },
          { cells: ["Hemadpanti", "Maharashtra", "Star-shaped plan, zigzag walls, no mortar, tenon and mortise joints"], pyqExampleId: "acd9d7ac-ea1f-4442-b049-f8af5de50385", noteAmber: "Board 2024 and 2026 set the Hemadpanti passage: shape of walls, examples, state, centuries, features, your opinion." },
        ],
      },
      pyqExampleId: "dabc2323-5d00-45ea-aca4-2bc73812346e",
      selfCheckExample: {
        prompt: "Name the two principal styles of Indian temple architecture, the style that blends them, and the part of a temple by which a style is identified.",
        steps: [
          "The book names Nagara of North India and Dravida of South India as the two principal styles.",
          "A blend of the two is called Vesara.",
          "Styles are identified by the style of the tower, the Shikhara.",
        ],
        answer: "Nagara and Dravida; Vesara is their blend; a style is identified by its tower (Shikhara).",
      },
      practiceSet: [
        { prompt: "Which two parts did the temples of the early Gupta period have?", answer: "The sanctum sanctorum (Garbhagriha) and a veranda with four columns" },
        { prompt: "In which style do miniature towers become smaller toward the top?", answer: "The Bhoomija style" },
        { prompt: "What joints lock the stones of a Hemadpanti temple?", answer: "Tenon and mortise joints" },
        { prompt: "Where is the Gondeshwar temple?", answer: "At Sinnar near Nashik" },
      ],
      traps: [
        {
          title: "Hemadpanti walls use no mortar",
          body: "The masonry is the key: stones are **locked by tenon and mortise joints without any mortar**. Do not write that the stones are joined with lime or cement.",
        },
        {
          title: "Zigzag walls make light and shadow",
          body: "The zigzag outer wall comes from the **star-shaped plan**, and its effect is **alternating light and shadow**. Name both the shape and the effect for full marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshia-islamic-architecture",
      name: "Islamic and Indo-Gothic architecture",
      intuition:
        "When the sultans ruled, builders mixed Persian, Central Asian, Arabic and Indian ways of building into something new. Centuries later the British brought yet another style for their offices and railway stations.",
      definition:
        "**Islamic architecture of India:** in the medieval period, under the patronage of **Muslim sultanates**, **Persian, Central Asian, Arabic and pre-Islamic native Indian** styles were blended together.\n\n" +
        "- **Qutub Minar, Mehrauli near Delhi:** begun under **Kutubuddin Aibak** (12th century C.E.), four floors completed under **Altmash** (13th century), finished under **Phiroz Tughluq**. At **73 metres (240 ft.)** it is the **highest minaret in the world**; the complex is a **World Heritage**.\n" +
        "- **Taj Mahal, Agra:** built by **Shah Jahan** in memory of his queen **Mumtaj Mahal**; the paramount example of the beauty of Islamic architecture; World Heritage.\n" +
        "- **Gol Gumbaz, Bijapur (Karnatak):** built in the **17th century C.E.**; houses the burial of **Mohammed Adil Shah**. Inside its dome is a round gallery where even a **slight whisper** is heard everywhere and a clap **echoes many times**.\n\n" +
        "**Indo-Gothic architecture:** a new style of the **British period**, used for churches, government offices, residences of top officials and railway stations. **Chhatrapati Shivaji Maharaj Railway Terminus, Mumbai** is its **finest example** and a **World Heritage Site**.",
      table: {
        columns: ["Building", "Place", "Key fact"],
        rows: [
          { cells: ["Qutub Minar", "Mehrauli, near Delhi", "Highest minaret, 73 m; Aibak, Altmash, Phiroz Tughluq"], pyqExampleId: "7ddf69c7-ab41-4a7d-be8d-d7d89e0739df" },
          { cells: ["Taj Mahal", "Agra", "Shah Jahan, for Mumtaj Mahal"] },
          { cells: ["Gol Gumbaz", "Bijapur (Vijapur), Karnatak", "Burial of Mohammed Adil Shah; whispering gallery"] },
          { cells: ["Chhatrapati Shivaji Maharaj Railway Terminus", "Mumbai", "Finest Indo-Gothic building; World Heritage"], pyqExampleId: "91b466e0-5c29-40bc-9237-712cc82fce49" },
        ],
      },
      pyqExampleId: "899f5ae4-7af7-4bf5-b317-83adcaf18c4c",
      selfCheckExample: {
        prompt: "Which four styles blended to create the Islamic architecture of India, and under whose patronage?",
        steps: [
          "The book names Persian, Central Asian and Arabic styles.",
          "These were blended with the pre-Islamic native Indian styles.",
          "This happened in the medieval period under the Muslim sultanates.",
        ],
        answer: "Persian, Central Asian, Arabic and pre-Islamic native Indian styles, under the patronage of the Muslim sultanates.",
      },
      practiceSet: [
        { prompt: "In whose reign was the construction of the Qutub Minar completed?", answer: "Phiroz Tughluq" },
        { prompt: "Whose burial does the Gol Gumbaz house?", answer: "Mohammed Adil Shah of Bijapur" },
        { prompt: "Name four kinds of buildings built in the Indo-Gothic style.", answer: "Churches, government offices, residences of top officials, railway stations" },
        { prompt: "Who built the Taj Mahal and in whose memory?", answer: "Shah Jahan, in memory of his queen Mumtaj Mahal" },
      ],
      traps: [
        {
          title: "Explain with examples means facts for each example",
          body: "For 'characteristics of Islamic architecture with examples', first write the **blend of four styles**, then give each example with its facts: Qutub Minar (highest minaret, three rulers), Taj Mahal (Shah Jahan), Gol Gumbaz (whispering gallery). A bare list of names scores little.",
        },
        {
          title: "CSMT is Indo-Gothic, not Islamic",
          body: "Chhatrapati Shivaji Maharaj Railway Terminus is in **Mumbai** and belongs to the **Indo-Gothic** style of the British period. Gol Gumbaz is at **Bijapur**, also written Vijapur.",
        },
      ],
    },
  ],
};
