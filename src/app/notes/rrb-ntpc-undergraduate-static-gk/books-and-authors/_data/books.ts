import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SBA_BOOKS_NOTE: SubtopicNote = {
  subtopicName: "Books and Authors",
  title: "Books and Authors",
  oneLineDefinition:
    "How the stem's own clue narrows the options, then the classics of Tamil, Sanskrit, Bengali and Hindi, the modern Indian books in English, and the autobiographies of India's sportspersons and leaders.",
  whyItMatters:
    "Five questions in the bank, each from a different shift, four EASY and one MODERATE. Two ask who wrote a classic in an Indian language, two ask the author of a modern book in English and one asks whose autobiography a book is. Every one is a single pairing: a title to its author.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrusbabo-clue",
      name: "Read the clue in the stem first",
      intuition:
        "A books question rarely gives a bare title. It says what kind of book it is and often its language: a classical Tamil work, a nationalist novel, a sportsperson's autobiography. That clue alone can knock out two or three of the four names.",
      definition:
        "- **Step 1: the language or region.** If the stem says Tamil, Bengali or Hindi, strike every writer who wrote in another language. Thiruvalluvar, Ilango Adigal, Kambar and Avvaiyar wrote in Tamil; Bankim Chandra, Sarat Chandra, Tagore and Dinabandhu Mitra in Bengali; Premchand and Jaishankar Prasad in Hindi.\n" +
        "- **Step 2: the kind of book.** A novel, a poem, a play, a book of essays and an autobiography call for different writers. A novelist is a weak option for an epic poem, and an economist is a strong one for a book of essays on India.\n" +
        "- **Step 3: for an autobiography, the author is the person.** Match the field the stem names (cricket, boxing, science) to the one option from that field.\n\n" +
        "Where the rule stops: two writers can share a language and even a surname (Bankim Chandra and Sarat Chandra Chattopadhyay both wrote in Bengali), and an Indian who writes in English can write about any region. When the clue leaves two names standing, only the tables below decide.",
      authoredExample: {
        prompt:
          "Who wrote the Hindi novel Godaan? (a) Ilango Adigal (b) Premchand (c) Bankim Chandra Chattopadhyay (d) Kambar",
        steps: [
          "The stem gives the language: Hindi.",
          "Ilango Adigal and Kambar wrote in Tamil, and Bankim Chandra wrote in Bengali, so all three go.",
          "Only Premchand, the great Hindi novelist, is left.",
        ],
        answer: "(b) Premchand",
      },
      selfCheckExample: {
        prompt:
          "'Unbreakable' is the autobiography of an Indian boxer. Whose life does it tell: Sachin Tendulkar, Mary Kom, Sunil Gavaskar or Milkha Singh?",
        steps: [
          "An autobiography is written by the person it is about, so look for the boxer.",
          "Tendulkar and Gavaskar are cricketers and Milkha Singh is a runner; Mary Kom is the boxer.",
        ],
        answer: "Mary Kom",
      },
      practiceSet: [
        { prompt: "In which language did Kambar write his Ramayana?", answer: "Tamil" },
        { prompt: "In which language did Bankim Chandra Chattopadhyay write his novels?", answer: "Bengali" },
        { prompt: "In which language did Jaishankar Prasad write?", answer: "Hindi" },
        { prompt: "In which language did Avvaiyar write?", answer: "Tamil" },
        { prompt: "In which language is the Ramcharitmanas written?", answer: "Awadhi" },
      ],
      traps: [
        {
          title: "The language rule cannot split two Bengalis",
          body: "Bankim Chandra Chattopadhyay and Sarat Chandra Chattopadhyay both wrote Bengali novels and share a surname. Knowing the book is Bengali leaves both standing; you must know which novel is whose.",
        },
        {
          title: "English books carry no language clue",
          body: "An Indian writing in English may write about any state or about the world. For an English book, use the **kind** of book (novel, essays, history, autobiography) to strike options, not the region.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusbabo-classics",
      name: "Classics in Indian languages",
      intuition:
        "These are the old and the freedom-era books every Indian textbook names. Learn each with its language, because the options usually mix writers from two or three languages.",
      definition:
        "**Tamil:**\n" +
        "- The **Tirukkural** of **Thiruvalluvar** is a book of short couplets in three parts: virtue, wealth and love.\n" +
        "- **Silappatikaram** (by **Ilango Adigal**, the story of Kannagi and Kovalan) and **Manimekalai** (by **Sittalai Sattanar**) are two of the five great Tamil epics.\n" +
        "- **Kambar** wrote the Tamil Ramayana, the **Ramavataram** (Kambaramayanam). **Avvaiyar** wrote the **Aathichoodi**, short moral sayings for children.\n\n" +
        "**Sanskrit and Awadhi:** **Kalidasa** wrote the play **Abhijnanashakuntalam**. **Tulsidas** told the Rama story in Awadhi in the **Ramcharitmanas**.\n\n" +
        "**Bengali:**\n" +
        "- **Bankim Chandra Chattopadhyay** wrote **Durgeshnandini** (1865, his first novel) and **Anandamath** (1882), the novel that holds the song **Vande Mataram**.\n" +
        "- **Sarat Chandra Chattopadhyay** wrote **Devdas** and **Pather Dabi**, which the British banned.\n" +
        "- **Rabindranath Tagore** wrote the novels **Gora** and **Ghare Baire** and the poems of **Gitanjali**; he won the Nobel Prize in Literature in 1913.\n" +
        "- **Dinabandhu Mitra** wrote the play **Nil Darpan** (1860) on the cruelty of the indigo planters.\n\n" +
        "**Hindi:** **Premchand** wrote **Godaan** (1936), the story of a poor farmer, Hori. **Jaishankar Prasad** wrote the epic poem **Kamayani**.",
      table: {
        columns: ["Work", "Author", "Language", "One fact"],
        rows: [
          { cells: ["Tirukkural", "Thiruvalluvar", "Tamil", "Couplets on virtue, wealth and love"], pyqExampleId: "16a8a8c1-10c8-4120-814a-ecb4f10cb3e1" },
          { cells: ["Silappatikaram", "Ilango Adigal", "Tamil", "Epic of Kannagi and Kovalan"] },
          { cells: ["Manimekalai", "Sittalai Sattanar", "Tamil", "One of the five great Tamil epics"] },
          { cells: ["Ramavataram (Kambaramayanam)", "Kambar", "Tamil", "The Ramayana in Tamil"] },
          { cells: ["Aathichoodi", "Avvaiyar", "Tamil", "Moral sayings for children"] },
          { cells: ["Abhijnanashakuntalam", "Kalidasa", "Sanskrit", "Play on Shakuntala and Dushyanta"] },
          { cells: ["Ramcharitmanas", "Tulsidas", "Awadhi", "The Rama story"] },
          { cells: ["Durgeshnandini", "Bankim Chandra Chattopadhyay", "Bengali", "His first novel, 1865"] },
          { cells: ["Anandamath", "Bankim Chandra Chattopadhyay", "Bengali", "Novel of 1882 with Vande Mataram"], pyqExampleId: "6066e361-873d-46df-9903-54c4d5f093be" },
          { cells: ["Devdas", "Sarat Chandra Chattopadhyay", "Bengali", "Novel"] },
          { cells: ["Pather Dabi", "Sarat Chandra Chattopadhyay", "Bengali", "Novel banned by the British"] },
          { cells: ["Gora", "Rabindranath Tagore", "Bengali", "Novel"] },
          { cells: ["Gitanjali", "Rabindranath Tagore", "Bengali", "Poems; Nobel Prize 1913"] },
          { cells: ["Nil Darpan", "Dinabandhu Mitra", "Bengali", "Play on the indigo planters, 1860"] },
          { cells: ["Godaan", "Premchand", "Hindi", "Novel of the farmer Hori, 1936"] },
          { cells: ["Kamayani", "Jaishankar Prasad", "Hindi", "Epic poem"] },
        ],
      },
      pyqExampleId: "16a8a8c1-10c8-4120-814a-ecb4f10cb3e1",
      selfCheckExample: {
        prompt: "Who wrote the Tamil epic Silappatikaram?",
        steps: [
          "Silappatikaram is the epic of Kannagi and Kovalan, one of the five great Tamil epics.",
          "Its author is the poet Ilango Adigal.",
        ],
        answer: "Ilango Adigal",
      },
      practiceSet: [
        { prompt: "Who wrote the Hindi novel Godaan?", answer: "Premchand" },
        { prompt: "Which novel contains the song Vande Mataram?", answer: "Anandamath" },
        { prompt: "Who wrote the play Nil Darpan?", answer: "Dinabandhu Mitra" },
        { prompt: "Who wrote the Bengali novel Devdas?", answer: "Sarat Chandra Chattopadhyay" },
        { prompt: "Who wrote the Ramcharitmanas?", answer: "Tulsidas" },
        { prompt: "Who wrote the Aathichoodi?", answer: "Avvaiyar" },
        { prompt: "Who wrote the epic poem Kamayani?", answer: "Jaishankar Prasad" },
        { prompt: "Who wrote the Sanskrit play Abhijnanashakuntalam?", answer: "Kalidasa" },
        { prompt: "In which year did Rabindranath Tagore win the Nobel Prize in Literature?", answer: "1913" },
        { prompt: "Which novel was Bankim Chandra Chattopadhyay's first?", answer: "Durgeshnandini" },
      ],
      traps: [
        {
          title: "Anandamath is Bankim's, not Sarat's",
          body: "**Anandamath** was written by **Bankim Chandra Chattopadhyay**. Sarat Chandra Chattopadhyay, the later Bengali novelist, wrote **Devdas** and **Pather Dabi**.",
        },
        {
          title: "Vande Mataram is Bankim's; Jana Gana Mana is Tagore's",
          body: "The national song **Vande Mataram** comes from Bankim Chandra's **Anandamath**. The national anthem, **Jana Gana Mana**, was written by **Rabindranath Tagore**.",
        },
        {
          title: "Silappatikaram is not Thiruvalluvar's",
          body: "Thiruvalluvar wrote the **Tirukkural**. The epic **Silappatikaram** is by **Ilango Adigal**, and the Tamil Ramayana is by **Kambar**.",
        },
        {
          title: "Two Ramayanas, two languages",
          body: "**Kambar's** Ramavataram is the Ramayana in **Tamil**. **Tulsidas's** Ramcharitmanas tells the same story in **Awadhi**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusbabo-english",
      name: "Modern Indian books in English",
      intuition:
        "Two kinds of modern book come up: novels by Indian and Indian-born women and men writing in English, and books of essays or history about India. Learn each title with its author and one line on what it is.",
      definition:
        "**Novels:**\n" +
        "- **Amulya Malladi** wrote **The Mango Season** (2003), in which a young Indian woman, Priya, comes home from the United States, and **A Breath of Fresh Air** (2002), set around the Bhopal gas tragedy.\n" +
        "- **Alka Joshi** wrote **The Henna Artist** (2020), set in Jaipur in the 1950s. **Sandhya Menon** wrote **When Dimple Met Rishi** (2017), a young-adult romance.\n" +
        "- **Jhumpa Lahiri** wrote **The Namesake** (2003), about a Bengali family in the United States.\n" +
        "- **Arundhati Roy** won the Booker Prize in 1997 for **The God of Small Things**; **Aravind Adiga** won it in 2008 for **The White Tiger**.\n\n" +
        "**Essays and history:**\n" +
        "- **Amartya Sen**, who won the Nobel Prize in Economics in 1998, wrote **The Argumentative Indian** (2005), essays on India's history and culture of debate, and **Development as Freedom** (1999).\n" +
        "- **Jawaharlal Nehru** wrote **The Discovery of India** in prison at Ahmednagar Fort; it came out in 1946.\n" +
        "- **Ramachandra Guha** wrote **India After Gandhi** (2007). **Shashi Tharoor** wrote **An Era of Darkness** (2016), on British rule in India.",
      table: {
        columns: ["Book", "Author", "Kind", "One fact"],
        rows: [
          { cells: ["The Mango Season", "Amulya Malladi", "Novel", "2003; Priya comes home from the United States"], pyqExampleId: "7cfef963-a72a-4c7a-b77e-994916241e11" },
          { cells: ["A Breath of Fresh Air", "Amulya Malladi", "Novel", "2002; set around the Bhopal gas tragedy"] },
          { cells: ["The Henna Artist", "Alka Joshi", "Novel", "2020; Jaipur in the 1950s"] },
          { cells: ["When Dimple Met Rishi", "Sandhya Menon", "Novel", "2017; young-adult romance"] },
          { cells: ["The Namesake", "Jhumpa Lahiri", "Novel", "2003; a Bengali family in the United States"] },
          { cells: ["The God of Small Things", "Arundhati Roy", "Novel", "Booker Prize 1997"] },
          { cells: ["The White Tiger", "Aravind Adiga", "Novel", "Booker Prize 2008"] },
          { cells: ["The Argumentative Indian", "Amartya Sen", "Essays", "2005; India's history and culture"], pyqExampleId: "b04caa62-32b5-4861-aaea-c5b58f9a2e00" },
          { cells: ["Development as Freedom", "Amartya Sen", "Economics", "1999"] },
          { cells: ["The Discovery of India", "Jawaharlal Nehru", "History", "Written at Ahmednagar Fort; out in 1946"] },
          { cells: ["India After Gandhi", "Ramachandra Guha", "History", "2007"] },
          { cells: ["An Era of Darkness", "Shashi Tharoor", "History", "2016; British rule in India"] },
        ],
      },
      pyqExampleId: "7cfef963-a72a-4c7a-b77e-994916241e11",
      selfCheckExample: {
        prompt: "Who wrote 'India After Gandhi'?",
        steps: [
          "It is a history of India after independence, published in 2007.",
          "Its author is the historian Ramachandra Guha.",
        ],
        answer: "Ramachandra Guha",
      },
      practiceSet: [
        { prompt: "Who wrote 'The Henna Artist'?", answer: "Alka Joshi" },
        { prompt: "Who wrote 'The God of Small Things'?", answer: "Arundhati Roy" },
        { prompt: "For which novel did Aravind Adiga win the Booker Prize in 2008?", answer: "The White Tiger" },
        { prompt: "Who wrote 'The Discovery of India'?", answer: "Jawaharlal Nehru" },
        { prompt: "Who wrote 'An Era of Darkness'?", answer: "Shashi Tharoor" },
        { prompt: "Who wrote 'When Dimple Met Rishi'?", answer: "Sandhya Menon" },
        { prompt: "Which Amulya Malladi novel is set around the Bhopal gas tragedy?", answer: "A Breath of Fresh Air" },
        { prompt: "Who wrote 'The Namesake'?", answer: "Jhumpa Lahiri" },
        { prompt: "Who wrote 'Development as Freedom'?", answer: "Amartya Sen" },
      ],
      traps: [
        {
          title: "The Mango Season is Malladi's, The Henna Artist is Joshi's",
          body: "Both are novels about Indian women by Indian-born women writers, so the names get swapped. **Amulya Malladi** wrote **The Mango Season**; **Alka Joshi** wrote **The Henna Artist**.",
        },
        {
          title: "A book about Indian history need not be Nehru's",
          body: "Nehru wrote **The Discovery of India**. **The Argumentative Indian** is **Amartya Sen's**, **India After Gandhi** is **Ramachandra Guha's** and **An Era of Darkness** is **Shashi Tharoor's**.",
        },
        {
          title: "Sen's Nobel was in Economics",
          body: "**Amartya Sen** won the Nobel Prize in **Economics** in 1998, not in Literature. His books on India are essays, not novels.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusbabo-lives",
      name: "Autobiographies of sportspersons and leaders",
      intuition:
        "An autobiography is a person's own life story, so the answer is the person, even when a journalist helped write it. Learn each title with the person and the sport or field.",
      definition:
        "- **Cricket:** **Sachin Tendulkar**'s **Playing It My Way** (2014, written with Boria Majumdar); **Sunil Gavaskar**'s **Sunny Days** (1976); **Kapil Dev**'s **Straight from the Heart** (2004); **V. V. S. Laxman**'s **281 and Beyond** (2018), named after his innings of 281 against Australia; **Yuvraj Singh**'s **The Test of My Life** (2013), on his fight with cancer.\n" +
        "- **Athletics:** **Milkha Singh**'s **The Race of My Life** (2013, with his daughter Sonia Sanwalka); **P. T. Usha**'s **Golden Girl** (1987).\n" +
        "- **Other sports:** **Mary Kom** (boxing), **Unbreakable** (2013); **Sania Mirza** (tennis), **Ace Against Odds** (2016); **Saina Nehwal** (badminton), **Playing to Win** (2012); **Abhinav Bindra** (shooting), **A Shot at History** (2011).\n" +
        "- **Leaders:** **A. P. J. Abdul Kalam**'s **Wings of Fire** (1999, with Arun Tiwari); **Mahatma Gandhi**'s **The Story of My Experiments with Truth**, first written in Gujarati.\n\n" +
        "**Speed move:** read the sport in the stem, then keep only the option from that sport.",
      table: {
        columns: ["Book", "Whose life", "Field", "Year"],
        rows: [
          { cells: ["Playing It My Way", "Sachin Tendulkar", "Cricket", "2014"], pyqExampleId: "91b83124-8c69-4258-a594-5cbf304e65d5" },
          { cells: ["Sunny Days", "Sunil Gavaskar", "Cricket", "1976"] },
          { cells: ["Straight from the Heart", "Kapil Dev", "Cricket", "2004"] },
          { cells: ["281 and Beyond", "V. V. S. Laxman", "Cricket", "2018"] },
          { cells: ["The Test of My Life", "Yuvraj Singh", "Cricket", "2013"] },
          { cells: ["The Race of My Life", "Milkha Singh", "Athletics", "2013"] },
          { cells: ["Golden Girl", "P. T. Usha", "Athletics", "1987"] },
          { cells: ["Unbreakable", "Mary Kom", "Boxing", "2013"] },
          { cells: ["Ace Against Odds", "Sania Mirza", "Tennis", "2016"] },
          { cells: ["Playing to Win", "Saina Nehwal", "Badminton", "2012"] },
          { cells: ["A Shot at History", "Abhinav Bindra", "Shooting", "2011"] },
          { cells: ["Wings of Fire", "A. P. J. Abdul Kalam", "Science", "1999"] },
        ],
      },
      pyqExampleId: "91b83124-8c69-4258-a594-5cbf304e65d5",
      selfCheckExample: {
        prompt: "Whose autobiography is 'Ace Against Odds'?",
        steps: [
          "It is the life story of an Indian tennis player, published in 2016.",
          "The player is Sania Mirza.",
        ],
        answer: "Sania Mirza",
      },
      practiceSet: [
        { prompt: "Whose autobiography is 'Sunny Days'?", answer: "Sunil Gavaskar" },
        { prompt: "Whose autobiography is 'Straight from the Heart'?", answer: "Kapil Dev" },
        { prompt: "Whose autobiography is 'The Test of My Life'?", answer: "Yuvraj Singh" },
        { prompt: "Whose autobiography is 'The Race of My Life'?", answer: "Milkha Singh" },
        { prompt: "Whose autobiography is 'Golden Girl'?", answer: "P. T. Usha" },
        { prompt: "Whose autobiography is 'Playing to Win'?", answer: "Saina Nehwal" },
        { prompt: "Whose autobiography is 'A Shot at History'?", answer: "Abhinav Bindra" },
        { prompt: "Whose autobiography is 'Wings of Fire'?", answer: "A. P. J. Abdul Kalam" },
        { prompt: "Whose autobiography is '281 and Beyond'?", answer: "V. V. S. Laxman" },
      ],
      traps: [
        {
          title: "Playing It My Way is not Playing to Win",
          body: "**Playing It My Way** is the cricketer **Sachin Tendulkar's** life story. **Playing to Win** is the badminton player **Saina Nehwal's**.",
        },
        {
          title: "The helper is not the author",
          body: "Many sports autobiographies are written with a journalist: Tendulkar's with **Boria Majumdar**, Kalam's Wings of Fire with **Arun Tiwari**. A question on whose autobiography it is wants the **person** the book is about.",
        },
        {
          title: "Milkha's race, Usha's gold",
          body: "**The Race of My Life** is **Milkha Singh's**. The other great Indian runner, **P. T. Usha**, called hers **Golden Girl**.",
        },
      ],
    },
  ],
};
