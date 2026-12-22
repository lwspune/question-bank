import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HME_CULTURE_NOTE: SubtopicNote = {
  subtopicName: "Temples, Bhakti and Medieval Texts",
  title: "Temples, Bhakti and Medieval Texts",
  oneLineDefinition:
    "The three temple styles and the medieval temples RRB names, the Sun Temple at Konark, the Bhakti saints with the language each wrote in, and the chronicles with their authors.",
  whyItMatters:
    "Fourteen questions in the bank: ten EASY and four MODERATE, nine from the June shifts and five from the May shifts. Four of them are about one temple, the Sun Temple at Konark, and four more ask a temple's style or builder. The other six pair a saint with a language or a book with its author: pure matching, so the tables are the whole method.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmecu-styles",
      name: "Nagara, Dravida and Vesara temples",
      intuition:
        "Look at the tower. A north Indian Nagara temple has a curved tower, the shikhara, that rises like a beehive straight over the shrine. A south Indian Dravida temple has a stepped, pyramid-like tower, the vimana, and big gateways called gopurams. " +
        "Vesara, in the Deccan, mixes the two. Once you know a temple's region, you nearly always know its style.",
      definition:
        "The styles and their branches:\n" +
        "- **Nagara** (north): curved **shikhara** over the shrine. The **Odisha** branch is called **Kalinga**: a tall tower, the **rekha deula**, over the shrine and a hall in front, the **jagamohana**. Examples: the **Kandariya Mahadeva** temple at **Khajuraho** (built by the **Chandelas**, about 950 to 1050 CE), the Sun Temple at **Modhera** (Solankis), and in Odisha the **Lingaraja**, **Mukteshvara** and **Jagannath (Puri)** temples. Jagannath was begun by the Eastern Ganga king **Anantavarman Chodaganga** in the 12th century. The same curved rekha tower is also found outside Odisha, as at the **Siddhesvara Mahadeva** temple at Barakar in Bengal.\n" +
        "- **Dravida** (south): pyramid-like **vimana**, gopurams, a walled court. Examples: the **Shore Temple** at Mahabalipuram (Pallava), the **Kailasa** temple at **Ellora** (Rashtrakuta, cut from the rock), the **Brihadeeswara** temple at **Thanjavur** and the temple at **Gangaikondacholapuram** (Chola), and the **Airavatesvara** temple at **Darasuram**, built by the Chola king **Rajaraja II** in the 12th century, with a vimana about **24 m** high.\n" +
        "- **Vesara** (Deccan): a blend of the two, seen in later Chalukya and **Hoysala** temples such as those at **Belur** and **Halebidu**.",
      table: {
        columns: ["Temple", "Place", "Dynasty", "Style"],
        rows: [
          { cells: ["Kandariya Mahadeva", "Khajuraho, Madhya Pradesh", "Chandela", "Nagara"], pyqExampleId: "c15d999b-fbee-4a10-ab68-b932c18060a3" },
          { cells: ["Sun Temple", "Modhera, Gujarat", "Solanki", "Nagara"] },
          { cells: ["Jagannath", "Puri, Odisha", "Eastern Ganga", "Kalinga (Nagara)"], pyqExampleId: "41f615b6-a467-4f3c-8908-3a95da470c00" },
          { cells: ["Shore Temple", "Mahabalipuram, Tamil Nadu", "Pallava", "Dravida"] },
          { cells: ["Kailasa", "Ellora, Maharashtra", "Rashtrakuta", "Dravida, rock-cut"] },
          { cells: ["Brihadeeswara", "Thanjavur, Tamil Nadu", "Chola", "Dravida"] },
          { cells: ["Airavatesvara", "Darasuram, Tamil Nadu", "Chola", "Dravida, vimana about 24 m"], pyqExampleId: "1e48009f-0aed-495e-813f-63efe417375a" },
          { cells: ["Hoysaleswara", "Halebidu, Karnataka", "Hoysala", "Vesara"] },
        ],
      },
      pyqExampleId: "c447e6e5-fee5-4aba-9c8e-486255a5277a",
      selfCheckExample: {
        prompt: "A temple has a stepped, pyramid-shaped tower over its shrine and tall gateways in its outer wall. Which style is it, and in which part of India would you expect it?",
        steps: [
          "A stepped pyramid tower is a vimana, and tall gateways are gopurams.",
          "Both belong to the Dravida style, the style of South India.",
        ],
        answer: "Dravida style, South India.",
      },
      practiceSet: [
        { prompt: "Which dynasty built the Sun Temple at Modhera in Gujarat?", answer: "The Solankis" },
        { prompt: "Which temple style blends the Nagara and Dravida styles in the Deccan?", answer: "Vesara" },
        { prompt: "What is the curved tower over the shrine of a Nagara temple called?", answer: "The shikhara" },
        { prompt: "In an Odisha temple, what is the jagamohana?", answer: "The hall in front of the shrine" },
        { prompt: "Which dynasty had the Kailasa temple at Ellora cut from the rock?", answer: "The Rashtrakutas" },
      ],
      traps: [
        {
          title: "Khajuraho has shikharas, not vimanas",
          body: "The **Khajuraho** temples are **Nagara**, with curved shikharas. A question about a **vimana** points to a **Dravida** temple in the south, such as Airavatesvara or Brihadeeswara.",
        },
        {
          title: "Kalinga is a branch of Nagara",
          body: "The Odisha temples (Puri, Konark, Lingaraja) are **Kalinga** style, the Odisha form of **Nagara**. They are not Dravida, and Hoysala temples are Vesara, not Kalinga.",
        },
        {
          title: "A rekha tower outside Odisha is still Nagara",
          body: "The **Siddhesvara Mahadeva** temple at **Barakar** in Bengal has a curved rekha tower, so it is **Nagara**. In a NOT-Dravidian question, the odd one out is the temple with a curved tower.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmecu-konark",
      name: "The Sun Temple at Konark",
      intuition:
        "Konark is the one temple RRB keeps coming back to, from every angle: its god, its builder, its style and its shape. The whole temple is carved as the Sun god's chariot, so the wheels and horses are the easiest way in.",
      definition:
        "What to know:\n" +
        "- **Place**: Konark, on the coast of **Odisha**.\n" +
        "- **Builder and date**: **Narasimhadeva I** of the **Eastern Ganga** dynasty, in the **13th century** (about 1250 CE).\n" +
        "- **God**: **Surya**, the Sun god.\n" +
        "- **Shape**: the Sun god's **chariot**, with **24** carved stone **wheels** pulled by **seven horses**.\n" +
        "- **Style**: **Kalinga** (the Odisha branch of Nagara). The great tower over the shrine has fallen; the **jagamohana** (the hall in front) still stands.\n" +
        "- **Other names and status**: sailors called it the **Black Pagoda**. It became a **UNESCO World Heritage Site** in **1984**.\n" +
        "- **Other Sun temples**: **Modhera** in Gujarat (the Solanki king **Bhima I**, 11th century) and **Martand** in Kashmir (**Lalitaditya Muktapida**, 8th century).",
      table: {
        columns: ["Question RRB asks", "Answer"],
        rows: [
          { cells: ["Which god?", "Surya, the Sun god"], pyqExampleId: "2f32058b-22ff-46f9-94d3-159b2de5cae8" },
          { cells: ["What shape?", "A chariot with 24 wheels and seven horses"], pyqExampleId: "b1fc2f4a-517d-44f7-be31-a2973537a8f5" },
          { cells: ["Which style?", "Kalinga, the Odisha branch of Nagara"], pyqExampleId: "d3677177-da76-4e70-97fb-770f078fdea0" },
          { cells: ["Who built it?", "Narasimhadeva I, Eastern Ganga dynasty"] },
          { cells: ["When?", "13th century, about 1250 CE"] },
          { cells: ["UNESCO site since?", "1984"] },
        ],
      },
      pyqExampleId: "61ca0722-d87d-4d82-ac63-283e00b7eb89",
      selfCheckExample: {
        prompt: "Name the three Sun temples taught here and the king who built each.",
        steps: [
          "Odisha: Konark, built by Narasimhadeva I of the Eastern Gangas.",
          "Gujarat: Modhera, built by the Solanki king Bhima I. Kashmir: Martand, built by the Karkota king Lalitaditya Muktapida.",
        ],
        answer: "Konark (Narasimhadeva I), Modhera (Bhima I), Martand (Lalitaditya Muktapida).",
      },
      practiceSet: [
        { prompt: "How many horses pull the stone chariot of the Konark temple?", answer: "Seven" },
        { prompt: "To which dynasty did Narasimhadeva I, builder of the Konark temple, belong?", answer: "The Eastern Ganga dynasty" },
        { prompt: "What name did sailors give the Konark temple?", answer: "The Black Pagoda" },
        { prompt: "In which year did the Konark Sun Temple become a UNESCO World Heritage Site?", answer: "1984" },
        { prompt: "Which part of the Konark temple still stands after its main tower fell?", answer: "The jagamohana, the hall in front of the shrine" },
      ],
      traps: [
        {
          title: "Konark is not Puri",
          body: "Both are Eastern Ganga temples in Odisha in the Kalinga style. **Puri's Jagannath** temple (12th century, Anantavarman Chodaganga) is for **Jagannath**; **Konark** (13th century, **Narasimhadeva I**) is for **Surya** and is the one shaped like a chariot.",
        },
        {
          title: "24 wheels, seven horses",
          body: "The chariot has **24 wheels** and **seven horses**. Options that swap the numbers, or give 12 wheels, are decoys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmecu-bhakti",
      name: "Bhakti saints and their languages",
      intuition:
        "The Bhakti saints spoke to ordinary people, so each wrote in the language of his own region, not in Sanskrit. That makes the region the key: place the saint on the map and the language follows.",
      definition:
        "Region by region:\n" +
        "- **Tamil Nadu** (6th to 9th centuries): the **Alvars** (12 saints of **Vishnu**) and the **Nayanars** (63 saints of **Shiva**) sang in **Tamil**. Under the Cholas their hymns grew popular because the **Vellala** peasants honoured them and the **Chola kings** built temples to their gods and had the hymns sung there. The hymns praised temple worship.\n" +
        "- **Karnataka** (12th century): **Basavanna**, a minister of the Kalachuri king Bijjala, founded the **Virashaiva (Lingayat)** tradition and wrote **vachanas** (sayings) in **Kannada**.\n" +
        "- **Maharashtra**: **Jnaneshwar (Dnyaneshwar)**, 13th century, wrote the **Jnaneshwari**, also called **Bhavarthadipika**, a commentary on the **Bhagavad Gita** in **Marathi**. **Namdev**, **Eknath** and **Tukaram** (17th century, **abhangas**) followed. They are the **Varkari** saints of **Vithoba** at **Pandharpur**.\n" +
        "- **North India**: **Kabir** (dohas in Hindi), **Guru Nanak** (Punjabi), **Tulsidas** (the **Ramcharitmanas** in **Awadhi**), **Surdas** (Braj).",
      table: {
        columns: ["Saint or group", "Region", "Language", "Work or tradition"],
        rows: [
          { cells: ["Alvars and Nayanars", "Tamil Nadu", "Tamil", "Hymns to Vishnu and Shiva"], pyqExampleId: "bf0c2fa9-f0fb-4ecd-a18c-554db0a603f9" },
          { cells: ["Basavanna", "Karnataka", "Kannada", "Vachanas; Virashaiva (Lingayat)"], pyqExampleId: "37a0fecb-f3bd-4086-9645-0e5883c5e509" },
          { cells: ["Jnaneshwar", "Maharashtra", "Marathi", "Jnaneshwari, on the Bhagavad Gita"], pyqExampleId: "84c447b0-b938-4702-b345-488c986954d4" },
          { cells: ["Tukaram", "Maharashtra", "Marathi", "Abhangas to Vithoba"] },
          { cells: ["Kabir", "North India", "Hindi", "Dohas"] },
          { cells: ["Tulsidas", "North India", "Awadhi", "Ramcharitmanas"] },
        ],
      },
      pyqExampleId: "28a9cd88-8220-4be4-ad7d-92274bb1fe3c",
      selfCheckExample: {
        prompt: "A 17th-century saint of Maharashtra wrote abhangas in praise of Vithoba of Pandharpur. Who was he, and in which language did he write?",
        steps: [
          "Vithoba of Pandharpur is the god of the Varkari saints of Maharashtra.",
          "The 17th-century Varkari saint known for abhangas is Tukaram, who wrote in Marathi.",
        ],
        answer: "Tukaram, in Marathi.",
      },
      practiceSet: [
        { prompt: "Which group of Tamil saints sang hymns to Shiva?", answer: "The Nayanars" },
        { prompt: "Which tradition did Basavanna found in Karnataka?", answer: "The Virashaiva (Lingayat) tradition" },
        { prompt: "Who wrote the Ramcharitmanas, and in which language?", answer: "Tulsidas, in Awadhi" },
        { prompt: "Which god do the Varkari saints worship at Pandharpur?", answer: "Vithoba" },
        { prompt: "What is another name for Jnaneshwar's Jnaneshwari?", answer: "Bhavarthadipika" },
      ],
      traps: [
        {
          title: "The Jnaneshwari explains the Gita",
          body: "Jnaneshwar's work is a commentary on the **Bhagavad Gita**, not on the Upanishads, the Brahma Sutras or a Purana.",
        },
        {
          title: "Basavanna wrote in Kannada",
          body: "**Basavanna** was a **Karnataka** saint, so his vachanas are in **Kannada**. Marathi belongs to Jnaneshwar and Tukaram.",
        },
        {
          title: "Alvars for Vishnu, Nayanars for Shiva",
          body: "The **Alvars** sang of **Vishnu**, the **Nayanars** of **Shiva**. Both praised **temple worship**, so an option saying the Tamil hymns rejected temples is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmecu-texts",
      name: "Chronicles and their authors",
      intuition:
        "A chronicle question gives a book and asks for its writer, or the other way round. The wrong options are always real writers of other books from the same age, so learn the books as pairs and each decoy has a home elsewhere.",
      definition:
        "Book and author:\n" +
        "- **Sanskrit**: **Kalhana**, the **Rajatarangini** (about 1148 CE), the history of the kings of **Kashmir**. **Bilhana**, the **Vikramankadevacharita**, on the Chalukya king Vikramaditya VI. **Somadeva**, the **Kathasaritsagara**, a book of stories.\n" +
        "- **Persian, Sultanate**: **Minhaj-us-Siraj**, the **Tabaqat-i-Nasiri**. **Ziauddin Barani**, the **Tarikh-i-Firoz Shahi**. A later book of the same name was written by **Shams-i-Siraj Afif**.\n" +
        "- **Traveller**: **Ibn Battuta**, the **Rihla**, on Muhammad bin Tughlaq's India.\n" +
        "- **Mughal**: **Babur** wrote his memoirs, the **Baburnama**, in **Turki**. **Gulbadan Begum**, the **Humayun-nama**. **Abul Fazl**, the **Akbarnama**, whose third part is the **Ain-i-Akbari**. **Badauni**, the **Muntakhab-ut-Tawarikh**, critical of Akbar. **Mirza Haidar Dughlat**, a cousin of Babur, the **Tarikh-i-Rashidi**, on Central Asia and early Mughal history.",
      table: {
        columns: ["Book", "Author", "What it covers"],
        rows: [
          { cells: ["Rajatarangini", "Kalhana", "Kings of Kashmir"] },
          { cells: ["Vikramankadevacharita", "Bilhana", "Chalukya king Vikramaditya VI"] },
          { cells: ["Tabaqat-i-Nasiri", "Minhaj-us-Siraj", "Early Delhi Sultanate"] },
          { cells: ["Tarikh-i-Firoz Shahi", "Ziauddin Barani", "Delhi sultans to Firoz Shah"] },
          { cells: ["Rihla", "Ibn Battuta", "Travels, India under Muhammad bin Tughlaq"] },
          { cells: ["Humayun-nama", "Gulbadan Begum", "Life of Humayun"] },
          { cells: ["Akbarnama", "Abul Fazl", "Akbar's reign; Ain-i-Akbari its third part"] },
          { cells: ["Tarikh-i-Rashidi", "Mirza Haidar Dughlat", "Central Asia and early Mughals"], pyqExampleId: "4c60560e-e00e-4e62-aa7d-90bb1f6e6dd1" },
        ],
      },
      pyqExampleId: "2e251dd4-f73b-4768-b272-1f7fd1cdde76",
      selfCheckExample: {
        prompt: "Which book did Abul Fazl write on Akbar's reign, and what is the name of its third part?",
        steps: [
          "Abul Fazl was Akbar's court historian, and his history of the reign is the Akbarnama.",
          "Its third part, on the empire's administration and statistics, is the Ain-i-Akbari.",
        ],
        answer: "The Akbarnama; its third part is the Ain-i-Akbari.",
      },
      practiceSet: [
        { prompt: "Who wrote the Tabaqat-i-Nasiri?", answer: "Minhaj-us-Siraj" },
        { prompt: "Which traveller wrote the Rihla?", answer: "Ibn Battuta" },
        { prompt: "In which language did Babur write his memoirs?", answer: "Turki" },
        { prompt: "Who wrote the Humayun-nama?", answer: "Gulbadan Begum" },
        { prompt: "Who wrote the Kathasaritsagara?", answer: "Somadeva" },
      ],
      traps: [
        {
          title: "Kalhana, not Bilhana",
          body: "The **Rajatarangini** is **Kalhana's**. **Bilhana** wrote the Vikramankadevacharita, and Kshemendra was another Kashmiri poet. The names sound alike on purpose.",
        },
        {
          title: "Two books called Tarikh-i-Firoz Shahi",
          body: "Both **Ziauddin Barani** and **Shams-i-Siraj Afif** wrote a Tarikh-i-Firoz Shahi. If only one of them is in the options, it is the answer.",
        },
        {
          title: "Abul Fazl praised, Badauni criticised",
          body: "**Abul Fazl's** Akbarnama is the court history. **Badauni's** Muntakhab-ut-Tawarikh criticised Akbar's religious policy. Do not swap them.",
        },
      ],
    },
  ],
};
