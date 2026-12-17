import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_EN_FOLK_NOTE: SubtopicNote = {
  subtopicName: "Folk Theatre and Puppetry",
  title: "Folk Theatre and Puppetry: Kathputali, Dashavatara, Bhajan, Keertan, Lalit, Bharud, Tamasha and Powada",
  oneLineDefinition:
    "India's folk performing arts as the book describes them: wooden puppets, the Dashavatara theatre of Konkan and Goa, devotional bhajan and keertan, Lalit and Bharud, Tamasha and the heroic Powada.",
  whyItMatters:
    "This page has 14 questions, ten of them from board papers, the most of any page in the chapter. The board set the Dashavatara extract in 2020 and asked for its description in 2024 and 2025, set charts on Bhajan, Lalit and Bharud and a wrong pair in 2024, and asked for the first keertankar and the Powada in 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshen-dashavatara",
      name: "Puppetry and the Dashavatara theatre",
      intuition:
        "Folk theatre grew out of village life: a puppet show with a narrator, or a night of Dashavatara after the harvest, when actors in wooden masks play the ten forms of Vishnu. Marathi theatre itself began from this tradition.",
      definition:
        "**Puppetry, wooden puppets (Kathputali):** remains of **clay dolls** found at **Harappan** sites and in **Egypt and Greece** may have been used as puppets. Ancient Indian puppets were made of **wood, wool, leather, horns and ivory**. Kathputali has **two styles**, one from **Rajasthan** and one from the **southern regions**. The narrator, the **sutradhara**, is crucial to a show; the stage is small but light and sound effects are used ingeniously. **Shadow, hand, wooden and string puppets** are used.\n\n" +
        "**Dashavatara theatre:**\n" +
        "- Part of the **folk theatre in Maharashtra**, presented in **Konkan and Goa** after the **harvesting season** is over.\n" +
        "- Stories are based on the **10 incarnations of Vishnu**: Matsya, Koorma, Varaha, Narsimha, Wamana, Parashurama, Ram, Krishna, Buddha and Kalki.\n" +
        "- At the beginning the **sutradhara**, the narrator, **invokes Lord Ganesha**, the destroyer of obstacles.\n" +
        "- Acting, make-up and costumes are **set by tradition**. The show is **mostly musical**, with a few spontaneous dialogues. Characters representing gods use **wooden masks**.\n" +
        "- The show ends by **breaking the dahihandi** (an earthen pot of curds), followed by **aarati**.\n" +
        "- In the **18th century** **Shyamji Naik Kale** started a **phad** (a troupe) of Dashavatara artists that performed all over Maharashtra.\n" +
        "- **Vishnudas Bhave**, the pioneer of Marathi theatre, staged mythological plays by modifying the Dashavatara style, so the **origins of Marathi theatre** can be traced to the Dashavatara tradition.",
      table: {
        columns: ["Feature of Dashavatara", "What the book says"],
        rows: [
          { cells: ["State and region", "Maharashtra; shown in Konkan and Goa"], pyqExampleId: "f10f3a4a-de74-4f45-a036-2cbe1981c2f4", noteAmber: "Board 2020 asked the state." },
          { cells: ["Season", "After the harvesting season is over"] },
          { cells: ["Stories", "The 10 incarnations of Vishnu"] },
          { cells: ["Opening", "The sutradhara invokes Lord Ganesha"], pyqExampleId: "8c7b932f-121c-4c37-a896-2320ef560b68", noteAmber: "Board 2020 asked whom the narrator invokes." },
          { cells: ["Masks", "Wooden masks for characters representing gods"] },
          { cells: ["Ending", "Breaking the dahihandi, then aarati"] },
          { cells: ["Phad", "Started by Shyamji Naik Kale in the 18th century"] },
          { cells: ["Link to Marathi theatre", "Vishnudas Bhave modified its style for mythological plays"] },
        ],
      },
      pyqExampleId: "c71c78cc-d0f1-4b72-914d-8fa6aa8c730e",
      selfCheckExample: {
        prompt: "A troupe performs in a Konkan village after the harvest; an actor playing Narsimha wears a wooden mask, and the night ends with a pot of curds being broken. Name the art form, the pot, and the man who started a phad of such artists in the 18th century.",
        steps: [
          "A show after the harvest in Konkan, on Vishnu's incarnations, with wooden masks for gods, is Dashavatara.",
          "The earthen pot of curds broken at the end is the dahihandi.",
          "Shyamji Naik Kale started a phad of Dashavatara artists in the 18th century.",
        ],
        answer: "Dashavatara; the dahihandi; Shyamji Naik Kale.",
      },
      practiceSet: [
        { prompt: "What does the word 'phad' mean?", answer: "A troupe" },
        { prompt: "Name the two styles of Kathputali.", answer: "One from Rajasthan and one from the southern regions of India" },
        { prompt: "Name four kinds of puppets used in Kathputali shows.", answer: "Shadow, hand, wooden and string puppets" },
        { prompt: "Which pioneer of Marathi theatre modified the Dashavatara style?", answer: "Vishnudas Bhave" },
      ],
      traps: [
        {
          title: "Konkan and Goa, after the harvest",
          body: "Dashavatara is part of the folk theatre of **Maharashtra**, shown in **Konkan and Goa** after the **harvesting season**. Write both the region and the season; one alone is half the point.",
        },
        {
          title: "Name all ten incarnations in order",
          body: "Matsya, Koorma, Varaha, Narsimha, Wamana, Parashurama, Ram, Krishna, **Buddha** and Kalki. Students often drop Buddha or swap Wamana and Parashurama.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-bhajan-keertan",
      name: "Bhajan and Keertan",
      intuition:
        "Both are ways of worship through song. In a bhajan devotees sing together; in a keertan one trained performer sings, speaks and tells a story to teach the audience.",
      definition:
        "**Bhajan:** singing songs in praise of God and chanting God's name with instruments like **taal (cymbals), mridangam and pakhavaj**.\n" +
        "- **Chakri Bhajan:** devotees keep moving in a **circle** and sing without a break.\n" +
        "- **Songi Bhajan:** singer-actors act as devotees and deliver **dialogues as devotional songs**.\n" +
        "- **Tukadoji Maharaj** introduced **Khanjiri Bhajan**.\n" +
        "- North India: bhajans of **Tulsidas, Surdas, Meerabai and Kabir**. Karnatak: compositions of **Purandardas, Kanakdas, Vijaydas, Bodhendraguruswami and Thyagaraj**. Gujarat: **Narasi Mehta**. Maharashtra: **Saint Namadeva** supported bhajan and keertan through the **Varakari sect**.\n\n" +
        "**Keertan:**\n" +
        "- Traditionally **Naradmuni** is the founder of the Keertan tradition; **Saint Namadev** is known as the **first keertankar of Maharashtra**.\n" +
        "- The keertankar, also called **Haridas or Kathekaribuva**, dresses traditionally and trains in oratory, singing, musical instruments, dance and humour. Keertan is performed in a **temple or its precincts**.\n" +
        "- **Two traditions:** **Naradiya or Haridasi** (a solo performance in two parts, **Poorvarang** and **Uttarrang**) and **Varkari** (collective participation; cymbal players matter too).\n" +
        "- **Rashtriya Keertan**, started by **Dattopant Patwardhan of Wai**, told the life stories of leaders of the independence movement, scientists and social reformers.\n" +
        "- The **Satyashodhak Samaj** used keertan for social awareness; **Saint Gadge Maharaj** spoke on abolition of caste, cleanliness and deaddiction.",
      table: {
        columns: ["Form", "Person linked to it in the book"],
        rows: [
          { cells: ["Khanjiri Bhajan", "Rashtrasant Tukadoji Maharaj"], pyqExampleId: "1fb4eaf9-1323-4fbc-bba0-267f2866bb69", noteAmber: "Board 2024 wrong pair: Dashavatara was paired with Tyagraj." },
          { cells: ["Keertan tradition", "Naradmuni (founder); Saint Namadev (first keertankar of Maharashtra)"] },
          { cells: ["Rashtriya Keertan", "Dattopant Patwardhan of Wai"] },
          { cells: ["Keertan for social reform", "Satyashodhak Samaj; Saint Gadge Maharaj"] },
          { cells: ["Bhajans sung in Karnatak", "Purandardas, Kanakdas, Vijaydas, Bodhendraguruswami, Thyagaraj"] },
          { cells: ["Bhajan characteristics and examples", "Chakri and Songi Bhajan; Tulsidas, Surdas, Meerabai, Kabir"], pyqExampleId: "6cc83f2b-2a01-4aaa-8e21-a6fd5e10fb0b", noteAmber: "Board 2024 set a Bhajan and Bharud chart." },
        ],
      },
      pyqExampleId: "9bb91b3c-b1b3-4e5a-8c2e-c1d00677c3ae",
      selfCheckExample: {
        prompt: "A keertankar sings a composition, explains its theme and then tells a story to illustrate it, all on his own. Which tradition of keertan is this, and what are its two parts called?",
        steps: [
          "A solo keertan is the Naradiya or Haridasi tradition.",
          "Its first part, with praise of God, the leading composition and the explanation, is the Poorvarang.",
          "The story that illustrates the theme is the Uttarrang.",
        ],
        answer: "Naradiya (Haridasi) keertan; Poorvarang and Uttarrang.",
      },
      practiceSet: [
        { prompt: "Name the two types of Bhajan.", answer: "Chakri Bhajan and Songi Bhajan" },
        { prompt: "Who started the tradition of Rashtriya Keertan?", answer: "Dattopant Patwardhan of Wai" },
        { prompt: "By what other names is a keertankar known?", answer: "Haridas or Kathekaribuva" },
        { prompt: "Which saint's keertan spoke about abolition of caste, cleanliness and deaddiction?", answer: "Saint Gadge Maharaj" },
      ],
      traps: [
        {
          title: "Naradmuni founded keertan; Namadev was Maharashtra's first keertankar",
          body: "The board asks for the **first keertankar in Maharashtra**: **Saint Namdev**. **Naradmuni** is the traditional founder of keertan as a whole, and Dnyaneshwar, Tukaram and Eknath are wrong options.",
        },
        {
          title: "Thyagaraj belongs to bhajan, not Dashavatara",
          body: "**Thyagaraj's** compositions are sung as bhajans in **Karnatak**. Pairing him with **Dashavatara** is the wrong pair; Dashavatara goes with Konkan and Goa and Shyamji Naik Kale's phad.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-lalit-bharud",
      name: "Lalit and Bharud",
      intuition:
        "Lalit is a festival performance where the village prays to its deity for everyone's wellbeing. Bharud is a funny, rhythmic song that hides a serious lesson about life.",
      definition:
        "**Lalit:**\n" +
        "- An **old form of entertainment in Maharashtra** belonging to the tradition of **Naradiya Keertan**; quite popular in **Goa and Konkan**.\n" +
        "- Performed on **religious festivals**: the presiding deity is presumed **present on the throne** and is **invoked for the fulfilment of a desire**, such as 'Let the entire village live in happiness till we perform the next Lalit'.\n" +
        "- Performed in a **theatrical style**, with stories of **Krishna, Rama and great devotees**. A few texts are available in **Hindi**. Lalit forms a part of the **backdrop of modern Marathi theatre**.\n\n" +
        "**Bharud:**\n" +
        "- A **metaphorical song** with **spiritual and ethical lessons**, comparable to the style of a **road show**.\n" +
        "- **Saint Eknath's** Bharuds are popular in Maharashtra because of their **wide range of subjects, dramatic quality, easy rhythm and humour**.\n" +
        "- Saint Eknath composed them to **educate people on various aspects of life**.",
      table: {
        columns: ["Point", "Lalit", "Bharud"],
        rows: [
          { cells: ["Nature", "Theatrical performance at religious festivals", "Metaphorical song with spiritual and ethical lessons"], pyqExampleId: "9e99ae34-4a1d-49ff-b304-4edb42e91fec", noteAmber: "Board 2024 set a Lalit and Bharud table." },
          { cells: ["Tradition or style", "Naradiya Keertan", "Like a road show"] },
          { cells: ["Region or person", "Popular in Goa and Konkan", "Saint Eknath"] },
          { cells: ["Content", "Stories of Krishna, Rama and great devotees", "Many subjects, drama, easy rhythm, humour"] },
        ],
      },
      pyqExampleId: "5b5a159d-9058-4dec-8c07-eeb86310faf5",
      selfCheckExample: {
        prompt: "At a village festival in Goa, performers act out a story of Krishna while the deity is believed to sit on the throne, and the village asks for its wishes to be granted. Which folk form is this, and to which keertan tradition does it belong?",
        steps: [
          "A theatrical festival performance where the deity is invoked for a desire is Lalit.",
          "Lalit belongs to the tradition of Naradiya Keertan.",
        ],
        answer: "Lalit, which belongs to the Naradiya Keertan tradition.",
      },
      practiceSet: [
        { prompt: "Why did Saint Eknath compose Bharuds?", answer: "To educate people on various aspects of life" },
        { prompt: "In which two regions is Lalit quite popular?", answer: "Goa and Konkan" },
        { prompt: "The style of a Bharud is compared to what?", answer: "A road show" },
      ],
      traps: [
        {
          title: "Four reasons for Eknath's Bharuds",
          body: "'Bharuds of Saint Eknath are popular' needs all four reasons: **wide range of subjects, dramatic quality, easy rhythm and humour**, plus his purpose of **educating people**.",
        },
        {
          title: "Fill every cell of a chart",
          body: "A 2 by 2 chart on Lalit and Bharud carries a mark per cell. Write a characteristic **and** an example for **each** form; an empty 'Example' cell loses a mark even when the rest is right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshen-tamasha-powada",
      name: "Tamasha and Powada",
      intuition:
        "Tamasha is song, dance and comedy for a crowd. The Powada is a stirring song about brave men and women, so it was used to wake people up in hard times.",
      definition:
        "**Tamasha:**\n" +
        "- **Tamasha** is a **Persian word** meaning a **'pleasing sight'**. It developed as an independent art form in the **18th century**, absorbing traits of folk theatre and classical arts.\n" +
        "- Two types: **Sangeet Bari** (dance and music more important than drama) and **Dholakicha Phad**.\n" +
        "- The show begins with **Gana** (praise of Lord Ganesha), then **Gavalan**, then the **Vag**, the lively dramatic part with spontaneous humour.\n" +
        "- Modern examples: **'Vichchha Mazi Puri Kara'** and **'Gadhavache Lagna'**.\n\n" +
        "**Powada (ballad):**\n" +
        "- A **dramatic narration** made by **alternately reciting poetry and prose** extracts. It narrates the great deeds of **heroic men and women** in a **forceful and inspiring** style.\n" +
        "- Examples: the Powada by **Adnyandas**, a contemporary poet of **Chhatrapati Shivaji Maharaj**, on the **killing of Afzal Khan**; and one on the **battle of Sinhagad** by **Tulasidas**.\n" +
        "- In the **British period**, Powadas told the stories of **Umaji Naik, the Chapekar brothers and Mahatma Gandhi**.\n" +
        "- During the **'Samyukt Maharashtra' movement**, Powadas were a medium of creating **public awareness**.",
      table: {
        columns: ["Powada", "Composer or subject"],
        rows: [
          { cells: ["Killing of Afzal Khan", "Adnyandas, a contemporary of Chhatrapati Shivaji Maharaj"], pyqExampleId: "4c8c670e-a29d-49cb-91c3-e059b9d28adf", noteAmber: "Board 2025 asked 'What is Powada?' in detail." },
          { cells: ["Battle of Sinhagad", "Tulasidas"] },
          { cells: ["British period", "Umaji Naik, the Chapekar brothers, Mahatma Gandhi"] },
          { cells: ["Samyukt Maharashtra movement", "Used to create public awareness"] },
        ],
      },
      pyqExampleId: "6e3fa011-9fa6-424a-8014-410f45b9995b",
      selfCheckExample: {
        prompt: "A Tamasha show opens with a song praising Lord Ganesha. What is this opening called, and what comes after it?",
        steps: [
          "The praise of Lord Ganesha at the start of a Tamasha is the Gana.",
          "It is followed by the Gavalan, and the second part presents the Vag.",
        ],
        answer: "The Gana; then the Gavalan, and after it the Vag.",
      },
      practiceSet: [
        { prompt: "What does the Persian word 'Tamasha' mean?", answer: "A pleasing sight" },
        { prompt: "Name the two types of traditional Tamasha.", answer: "Sangeet Bari and Dholakicha Phad" },
        { prompt: "Who composed a Powada on the battle of Sinhagad?", answer: "Tulasidas" },
        { prompt: "In which movement were Powadas used to create public awareness?", answer: "The 'Samyukt Maharashtra' movement" },
      ],
      traps: [
        {
          title: "Adnyandas wrote of Afzal Khan, Tulasidas of Sinhagad",
          body: "Keep the two classic Powadas apart: **Adnyandas** (Shivaji Maharaj's contemporary) on the **killing of Afzal Khan**, **Tulasidas** on the **battle of Sinhagad**.",
        },
      ],
    },
  ],
};
