import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SBA_AUTHORS_NOTE: SubtopicNote = {
  subtopicName: "Books and Authors",
  title: "Books and Authors",
  oneLineDefinition:
    "Indian novels and who wrote them, the writers who won the Booker, the Pulitzer and the Nobel, the non-fiction of economists, essayists and athletes, and how to place the authors in the options.",
  whyItMatters:
    "14 questions in the bank, all from the 2025 shifts: six EASY and eight MODERATE. Twelve give a book and ask its author, and two give an author and ask which book is, or is not, theirs. Ten are fiction and four are non-fiction, so the tables below go writer by writer, with two or three books each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsbaau-novels",
      name: "Indian novelists and their novels",
      intuition:
        "Most CHSL book questions name a novel by an Indian writer in English and offer four Indian writers. The four are often from the same shelf, so knowing one book per writer is not enough: learn two or three, with a word on what each is about.",
      definition:
        "Novelists the questions keep coming back to:\n" +
        "- **Vikram Seth**: **A Suitable Boy** (1993), a very long novel about finding a husband for a young woman in the India of the early 1950s; **The Golden Gate** (1986), a novel told in verse; **An Equal Music** (1999), about a violinist in London.\n" +
        "- **Aravind Adiga**: **The White Tiger** (2008), his first novel; **Last Man in Tower** (2011), set in a Mumbai housing society; **Selection Day** (2016), about two cricketing brothers.\n" +
        "- **Anita Desai**: **Where Shall We Go This Summer?** (1975), **Fire on the Mountain** (1977), **Clear Light of Day** (1980) and **In Custody** (1984). Her daughter is **Kiran Desai**.\n" +
        "- **Anita Nair**: **Ladies Coupe** (2001), six women talking through a night in a train's ladies' compartment; **The Better Man** (1999) and **Mistress** (2005).\n" +
        "- **Shashi Tharoor**: **The Great Indian Novel** (1989), the Mahabharata retold as India's freedom struggle; **Show Business** (1992), a satire of Bollywood.\n" +
        "- **Amitav Ghosh**: **The Shadow Lines** (1988), **The Glass Palace** (2000), **The Hungry Tide** (2004, the Sundarbans) and the **Ibis trilogy** (Sea of Poppies, River of Smoke, Flood of Fire).\n" +
        "- **Khushwant Singh**: **Train to Pakistan** (1956), on the Partition; **I Shall Not Hear the Nightingale** (1959).\n" +
        "- **Rohinton Mistry**: **A Fine Balance** (1995) and **Such a Long Journey** (1991).\n" +
        "- **Upamanyu Chatterjee**: **English, August** (1988), about a young IAS officer posted to a small town.\n" +
        "- **Speed move:** a place or a theme in the stem points to one writer (a Mumbai housing society: Adiga; Bollywood satire: Tharoor; a train compartment of women: Anita Nair).",
      table: {
        columns: ["Author", "Novels", "What to remember"],
        rows: [
          { cells: ["Vikram Seth", "A Suitable Boy (1993), The Golden Gate (1986), An Equal Music (1999)", "The Golden Gate is a novel in verse"] },
          { cells: ["Aravind Adiga", "The White Tiger (2008), Last Man in Tower (2011), Selection Day (2016)", "Last Man in Tower is set in a Mumbai housing society"] },
          { cells: ["Anita Desai", "Where Shall We Go This Summer? (1975), Fire on the Mountain (1977), Clear Light of Day (1980), In Custody (1984)", "Mother of Kiran Desai"] },
          { cells: ["Anita Nair", "The Better Man (1999), Ladies Coupe (2001), Mistress (2005)", "Ladies Coupe: six women in a train compartment"] },
          { cells: ["Shashi Tharoor", "The Great Indian Novel (1989), Show Business (1992)", "Show Business satirises Bollywood"] },
          { cells: ["Amitav Ghosh", "The Shadow Lines (1988), The Glass Palace (2000), The Hungry Tide (2004), Sea of Poppies (2008)", "Sea of Poppies opens the Ibis trilogy"] },
          { cells: ["Khushwant Singh", "Train to Pakistan (1956), I Shall Not Hear the Nightingale (1959)", "Train to Pakistan is a Partition novel"] },
          { cells: ["Rohinton Mistry", "Such a Long Journey (1991), A Fine Balance (1995)", "A Fine Balance is set during the Emergency"] },
          { cells: ["Upamanyu Chatterjee", "English, August (1988)", "A young IAS officer in a small town"] },
        ],
      },
      pyqExampleId: "d0664865-21df-487f-b3cf-134a11f08017",
      selfCheckExample: {
        prompt: "Who wrote the novel 'Clear Light of Day'?",
        steps: [
          "Clear Light of Day (1980) is one of the novels Anita Desai wrote in the 1970s and 1980s.",
          "Kiran Desai, her daughter, wrote The Inheritance of Loss, a different book.",
        ],
        answer: "Anita Desai",
      },
      practiceSet: [
        { prompt: "Who wrote 'The Great Indian Novel', which retells the Mahabharata as India's freedom struggle?", answer: "Shashi Tharoor" },
        { prompt: "Which writer is the author of 'English, August'?", answer: "Upamanyu Chatterjee" },
        { prompt: "Who wrote 'Train to Pakistan', a novel about the Partition?", answer: "Khushwant Singh" },
        { prompt: "Which of Vikram Seth's books is a novel written in verse?", answer: "The Golden Gate" },
        { prompt: "Who is the author of 'A Fine Balance'?", answer: "Rohinton Mistry" },
      ],
      traps: [
        {
          title: "Two Desais, two generations",
          body: "**Anita Desai** wrote Where Shall We Go This Summer?, Clear Light of Day and In Custody. Her daughter **Kiran Desai** wrote The Inheritance of Loss. When the stem names a book from the 1970s or 1980s, the answer is the mother.",
        },
        {
          title: "Anita Nair, not Anita Desai, wrote Ladies Coupe",
          body: "The same first name sits in many option sets. **Ladies Coupe** (2001) is by **Anita Nair**; none of Anita Desai's novels is set in a train compartment.",
        },
        {
          title: "Adiga's second novel is not set in Delhi",
          body: "**The White Tiger** follows a driver who moves to Delhi and then Bangalore. **Last Man in Tower**, his next novel, is set in a housing society in **Mumbai**. Both are by **Aravind Adiga**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsbaau-prizes",
      name: "Prize winners and diaspora writers",
      intuition:
        "A stem that names a prize is giving you a clue: only a handful of Indian-origin writers won the Booker, and the Pulitzer and the Nobel each have one name a CHSL student must know. Writers of Indian roots who live abroad, and Pakistani writers in English, fill the wrong options, so place them too.",
      definition:
        "The big prizes and the writers who won them:\n" +
        "- **Booker Prize** won by writers of Indian origin: **V. S. Naipaul** (1971, In a Free State), **Salman Rushdie** (1981, **Midnight's Children**), **Arundhati Roy** (1997, **The God of Small Things**), **Kiran Desai** (2006, **The Inheritance of Loss**) and **Aravind Adiga** (2008, **The White Tiger**).\n" +
        "- **Midnight's Children** later won the **Booker of Bookers** (1993) and the **Best of the Booker** (2008), as the best novel of the prize's history.\n" +
        "- **International Booker Prize** (for a book translated into English): **Geetanjali Shree**, **Tomb of Sand** (2022, from Hindi), and **Banu Mushtaq**, **Heart Lamp** (2025, short stories from Kannada).\n" +
        "- **Pulitzer Prize for Fiction**, 2000: **Jhumpa Lahiri** for **Interpreter of Maladies** (1999), her first book, a collection of short stories. Her first novel is **The Namesake** (2003).\n" +
        "- **Nobel Prize in Literature**, 2001: **V. S. Naipaul**, born in Trinidad to a family of Indian origin. His novels include **A House for Mr Biswas** (1961), **Guerrillas** (1975) and **A Bend in the River** (1979).\n" +
        "- **Salman Rushdie's** other novels: **Shame** (1983), **The Satanic Verses** (1988), **The Moor's Last Sigh** (1995), **The Ground Beneath Her Feet** (1999).\n" +
        "- Writers often seen as wrong options: **Chitra Banerjee Divakaruni** (The Mistress of Spices, The Palace of Illusions), **Mohsin Hamid** of Pakistan (The Reluctant Fundamentalist, Exit West) and **Bapsi Sidhwa** of Pakistan (Ice-Candy-Man).",
      table: {
        columns: ["Writer", "Book", "Prize and year"],
        rows: [
          { cells: ["V. S. Naipaul", "In a Free State", "Booker, 1971; Nobel in Literature, 2001"] },
          { cells: ["Salman Rushdie", "Midnight's Children", "Booker, 1981; Booker of Bookers, 1993"] },
          { cells: ["Arundhati Roy", "The God of Small Things", "Booker, 1997"] },
          { cells: ["Kiran Desai", "The Inheritance of Loss", "Booker, 2006"] },
          { cells: ["Aravind Adiga", "The White Tiger", "Booker, 2008"] },
          { cells: ["Geetanjali Shree", "Tomb of Sand", "International Booker, 2022"] },
          { cells: ["Banu Mushtaq", "Heart Lamp", "International Booker, 2025"] },
          { cells: ["Jhumpa Lahiri", "Interpreter of Maladies", "Pulitzer for Fiction, 2000"] },
          { cells: ["Mohsin Hamid", "The Reluctant Fundamentalist (2007)", "A Pakistani writer, Booker shortlist"] },
          { cells: ["Bapsi Sidhwa", "Ice-Candy-Man (1988)", "A Pakistani writer; a Partition novel"] },
        ],
      },
      pyqExampleId: "77e1482b-f904-46d3-aeb3-4becd8d3c096",
      selfCheckExample: {
        prompt: "Which writer of Indian origin won the Booker Prize in 2006?",
        steps: [
          "The Booker winners of Indian origin run 1971, 1981, 1997, 2006 and 2008.",
          "The 2006 prize went to The Inheritance of Loss, by Kiran Desai.",
        ],
        answer: "Kiran Desai",
      },
      practiceSet: [
        { prompt: "For which novel did Arundhati Roy win the Booker Prize in 1997?", answer: "The God of Small Things" },
        { prompt: "Which writer of Indian origin won the Nobel Prize in Literature in 2001?", answer: "V. S. Naipaul" },
        { prompt: "Who wrote 'Tomb of Sand', the first book translated from Hindi to win the International Booker Prize?", answer: "Geetanjali Shree" },
        { prompt: "For which novel did Salman Rushdie win the Booker Prize in 1981?", answer: "Midnight's Children" },
        { prompt: "Which prize did V. S. Naipaul win in 1971 for 'In a Free State'?", answer: "The Booker Prize" },
      ],
      traps: [
        {
          title: "Interpreter of Maladies is short stories, and it won the Pulitzer",
          body: "**Jhumpa Lahiri's** first book is a collection of **short stories**, not a novel, and its prize is the **Pulitzer** (2000), not the Booker. Her first novel is The Namesake.",
        },
        {
          title: "The Booker and the International Booker are different prizes",
          body: "The **Booker** goes to a novel written in English. The **International Booker** goes to a book translated into English. **Tomb of Sand** (Geetanjali Shree, 2022) won the International one.",
        },
        {
          title: "Naipaul was born in Trinidad",
          body: "**V. S. Naipaul** was of Indian origin but born in **Trinidad**, and many of his novels, Guerrillas among them, are set in the **Caribbean** or Africa. He won the Nobel in **2001**.",
        },
        {
          title: "Mohsin Hamid and Bapsi Sidhwa are Pakistani writers",
          body: "**The Reluctant Fundamentalist** is by **Mohsin Hamid** and **Ice-Candy-Man** by **Bapsi Sidhwa**, both writers from **Pakistan**. They are not Indian novelists, though they turn up in Indian option sets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsbaau-nonfiction",
      name: "Non-fiction: economists, essayists and sporting lives",
      intuition:
        "A non-fiction title usually tells you the writer's field. Development, socialism or the middle class points to an economist or a thinker; 'My Story' or 'My Way' points to an athlete's autobiography. Find the field first, then the name.",
      definition:
        "Non-fiction books and their writers:\n" +
        "- **Amartya Sen**, the economist who won the **Nobel in Economic Sciences in 1998**: **Poverty and Famines** (1981), **Development as Freedom** (1999), **The Argumentative Indian** (2005), **The Idea of Justice** (2009).\n" +
        "- **Meghnad Desai** (Lord Desai, economist at the London School of Economics): **Marx's Revenge: The Resurgence of Capitalism and the Death of Statist Socialism** (2002).\n" +
        "- **Arundhati Roy's** essays: **The End of Imagination** (1998, against nuclear weapons), **The Algebra of Infinite Justice** (2001), **War Talk** (2003).\n" +
        "- **Ramachandra Guha**: **India After Gandhi** (2007), a history of independent India.\n" +
        "- **Pavan K. Varma**: **The Great Indian Middle Class** (1998).\n" +
        "- **Raghuram Rajan**, a former RBI Governor: **Fault Lines** (2010) and **I Do What I Do** (2017).\n" +
        "- **Shashi Tharoor's** non-fiction: **An Era of Darkness** (2016), on British rule, **Why I Am a Hindu** (2018) and **The Struggle for India's Soul** (2021).\n" +
        "- **Sporting autobiographies:** **Usain Bolt**, Faster than Lightning: My Story (2013); **Sachin Tendulkar**, Playing It My Way (2014); **Milkha Singh**, The Race of My Life (2013); **Mary Kom**, Unbreakable (2013); **Abhinav Bindra**, A Shot at History (2011); **Andre Agassi**, Open (2009).",
      table: {
        columns: ["Book", "Writer", "Field"],
        rows: [
          { cells: ["Development as Freedom (1999)", "Amartya Sen", "Economics; Nobel 1998"] },
          { cells: ["The Argumentative Indian (2005)", "Amartya Sen", "Essays on Indian history and ideas"] },
          { cells: ["Marx's Revenge (2002)", "Meghnad Desai", "Economics"] },
          { cells: ["War Talk (2003)", "Arundhati Roy", "Political essays"] },
          { cells: ["India After Gandhi (2007)", "Ramachandra Guha", "History of independent India"] },
          { cells: ["The Great Indian Middle Class (1998)", "Pavan K. Varma", "Society"] },
          { cells: ["I Do What I Do (2017)", "Raghuram Rajan", "Economics; former RBI Governor"] },
          { cells: ["An Era of Darkness (2016)", "Shashi Tharoor", "History of British rule"] },
          { cells: ["Faster than Lightning: My Story (2013)", "Usain Bolt", "Sprinting, Jamaica"] },
          { cells: ["Playing It My Way (2014)", "Sachin Tendulkar", "Cricket"] },
          { cells: ["The Race of My Life (2013)", "Milkha Singh", "Athletics"] },
          { cells: ["Unbreakable (2013)", "Mary Kom", "Boxing"] },
          { cells: ["A Shot at History (2011)", "Abhinav Bindra", "Shooting"] },
        ],
      },
      pyqExampleId: "365ff5f2-2db9-44c2-a2a6-167ba28909d4",
      selfCheckExample: {
        prompt: "'Playing It My Way' is the autobiography of which cricketer?",
        steps: [
          "The title is an athlete's life story, so look for a sportsperson.",
          "Playing It My Way (2014) is Sachin Tendulkar's autobiography.",
        ],
        answer: "Sachin Tendulkar",
      },
      practiceSet: [
        { prompt: "Who wrote 'The Argumentative Indian'?", answer: "Amartya Sen" },
        { prompt: "Who is the author of 'India After Gandhi'?", answer: "Ramachandra Guha" },
        { prompt: "'Unbreakable' is the autobiography of which Indian boxer?", answer: "Mary Kom" },
        { prompt: "Who wrote 'The Great Indian Middle Class'?", answer: "Pavan K. Varma" },
        { prompt: "'A Shot at History' is the autobiography of which Olympic shooter?", answer: "Abhinav Bindra" },
      ],
      traps: [
        {
          title: "Meghnad Desai is not Amartya Sen",
          body: "Both are Indian-born economists who worked in Britain. **Marx's Revenge** is by **Meghnad Desai**; **Development as Freedom** and **The Argumentative Indian** are by **Amartya Sen**.",
        },
        {
          title: "Arundhati Roy also writes essays",
          body: "**Arundhati Roy** is known for one Booker novel, but she has written many books of **political essays**: The End of Imagination, The Algebra of Infinite Justice and **War Talk**. A non-fiction title can still be hers.",
        },
        {
          title: "Amartya Sen's Nobel is in economics",
          body: "**Amartya Sen** won the **Nobel in Economic Sciences** in **1998**, not the Nobel in Literature. The Indian-origin Nobel in Literature of the period went to **V. S. Naipaul** (2001).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslsbaau-place",
      name: "Place each author in the options",
      intuition:
        "You do not need to know the asked book. If you can name one sure book for three of the four writers in the options, and none of those is the asked title, the fourth writer is left. The same move, turned round, settles a question that asks which book is NOT by a writer.",
      definition:
        "1. Read the four options before you look for the answer, and next to each writer recall one book you are sure of.\n" +
        "2. Strike a writer whose field does not fit: an economist for a novel, a sprinter for essays, a novelist for an athlete's life story.\n" +
        "3. Use the stem's clue: a year, a prize or a setting (Mumbai, Bollywood, the Sundarbans) points to one writer in the tables.\n" +
        "4. For a NOT question, place each of the four books. Three will sit with the named writer; the one you can place with **another** writer is the answer.\n" +
        "5. **When it breaks:** a writer can work in two fields (Shashi Tharoor writes novels and history, Arundhati Roy novels and essays), so strike by field only when you are sure the writer never wrote that kind of book.",
      authoredExample: {
        prompt:
          "Which of the following books was NOT written by Vikram Seth? (a) A Suitable Boy (b) The Golden Gate (c) An Equal Music (d) The Shadow Lines",
        steps: [
          "A Suitable Boy (1993) is Vikram Seth's long novel of the 1950s.",
          "The Golden Gate (1986) is his novel in verse, and An Equal Music (1999) his novel about a violinist.",
          "The Shadow Lines (1988) belongs to another writer: Amitav Ghosh.",
        ],
        answer: "(d) The Shadow Lines",
      },
      pyqExampleId: "d2c5e371-c6b3-40d3-bc95-734287e58c4c",
      selfCheckExample: {
        prompt:
          "Which of these books was NOT written by Arundhati Roy: The God of Small Things, War Talk, The Inheritance of Loss?",
        steps: [
          "The God of Small Things won her the Booker in 1997.",
          "War Talk (2003) is a book of her political essays.",
          "The Inheritance of Loss is Kiran Desai's Booker novel of 2006.",
        ],
        answer: "The Inheritance of Loss",
      },
      practiceSet: [
        { prompt: "Which of these is NOT a novel by Aravind Adiga: The White Tiger, Selection Day, Last Man in Tower, A Fine Balance?", answer: "A Fine Balance (Rohinton Mistry)" },
        { prompt: "Which of these was NOT written by Amitav Ghosh: The Shadow Lines, The Hungry Tide, Sea of Poppies, Clear Light of Day?", answer: "Clear Light of Day (Anita Desai)" },
        { prompt: "Which of these is NOT a book by Amartya Sen: Development as Freedom, The Argumentative Indian, India After Gandhi?", answer: "India After Gandhi (Ramachandra Guha)" },
      ],
      traps: [
        {
          title: "Rushdie wrote The Ground Beneath Her Feet",
          body: "**The Ground Beneath Her Feet** (1999) is a **Salman Rushdie** novel. **Amitav Ghosh** wrote The Glass Palace, The Hungry Tide and the essays The Imam and the Indian.",
        },
        {
          title: "Do not strike a writer for one famous book",
          body: "Knowing a writer for one novel does not mean the writer wrote only novels. **Shashi Tharoor** wrote Show Business and also **An Era of Darkness**, a history; check the field before you strike.",
        },
      ],
    },
  ],
};
