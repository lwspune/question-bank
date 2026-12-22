import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_REFORM_NOTE: SubtopicNote = {
  subtopicName: "19th Century Social and Religious Reform",
  title: "19th Century Social and Religious Reform",
  oneLineDefinition:
    "The reformers and societies of the 19th century: Ram Mohan Roy and the Brahmo Samaj, Dayanand and Vivekananda, the campaigners for women and the lower castes, and the Muslim reform movements.",
  whyItMatters:
    "Eighteen questions in the bank: 14 from the June shifts and four from the May shifts, with 11 EASY and seven MODERATE. Almost every one is a pairing of a society with its founder and year, or of a reformer with the cause he or she fought for. Learn the founders in a line and most options fall away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmorf-brahmo",
      name: "Ram Mohan Roy and the Brahmo Samaj",
      intuition:
        "Raja Ram Mohan Roy is called the father of modern India's reform movement. He used reason and the old texts to attack idol worship and sati. " +
        "His society passed to Debendranath Tagore and then split under Keshub Chandra Sen, and that chain is what RRB tests.",
      definition:
        "The Brahmo line:\n" +
        "- **Atmiya Sabha, 1814**, Calcutta: Ram Mohan Roy's first society, against **idol worship**, for a rational reading of the **Vedanta**.\n" +
        "- **Brahmo Sabha, 1828**, later the **Brahmo Samaj**: worship of **one formless God**, no idols, no sacrifices, no elaborate ritual.\n" +
        "- **Sati** was banned by **Lord William Bentinck** through **Regulation XVII of 1829**, after Roy's campaign.\n" +
        "- Roy died at **Bristol** in **1833**. **Debendranath Tagore** founded the **Tattvabodhini Sabha (1839)**, joined the Samaj in the early 1840s and led it.\n" +
        "- **Keshub Chandra Sen** broke away in **1866** and formed the **Brahmo Samaj of India**.\n" +
        "- **Print spread reform**: the missionaries' press at **Serampore** (from 1800), Roy's papers **Sambad Kaumudi** (Bengali, 1821) and **Mirat-ul-Akhbar** (Persian, 1822), and English education carried new prose, novels and journals into Bengali, Marathi, Hindi and Tamil.",
      table: {
        columns: ["Fact", "Year", "Name"],
        rows: [
          { cells: ["Atmiya Sabha, Calcutta", "1814", "Ram Mohan Roy"], pyqExampleId: "78771e1f-abf9-4a0b-b1f8-44d554fca617" },
          { cells: ["Brahmo Sabha (later Brahmo Samaj)", "1828", "Ram Mohan Roy"], pyqExampleId: "4313c549-1ab7-4ee0-b291-59bdffcb8cf5" },
          { cells: ["Tattvabodhini Sabha", "1839", "Debendranath Tagore"] },
          { cells: ["Debendranath leads the Samaj", "early 1840s", "Debendranath Tagore"], pyqExampleId: "9b4a227f-4b07-4699-92eb-3ef0e64bc39c" },
          { cells: ["Brahmo Samaj of India (the split)", "1866", "Keshub Chandra Sen"] },
        ],
      },
      pyqExampleId: "e3f8b675-fd66-438a-ace3-cce9c6b235c1",
      selfCheckExample: {
        prompt: "Which leader broke away from the Brahmo Samaj in 1866, and what did his group call itself?",
        steps: [
          "Debendranath Tagore led the Samaj after Ram Mohan Roy.",
          "The younger Keshub Chandra Sen split from him in 1866.",
        ],
        answer: "Keshub Chandra Sen; the Brahmo Samaj of India.",
      },
      practiceSet: [
        { prompt: "Which society did Debendranath Tagore found in 1839?", answer: "The Tattvabodhini Sabha" },
        { prompt: "Which Persian-language newspaper did Ram Mohan Roy start in 1822?", answer: "Mirat-ul-Akhbar" },
        { prompt: "In which city did Ram Mohan Roy die in 1833?", answer: "Bristol, England" },
        { prompt: "What did the Brahmo Samaj teach about God?", answer: "Worship of one formless God, with no idols or sacrifices" },
      ],
      traps: [
        {
          title: "The Atmiya Sabha came first",
          body: "Roy's **Atmiya Sabha** dates from **1814**; the **Brahmo Sabha** from **1828**. A question on his earliest society wants the Atmiya Sabha.",
        },
        {
          title: "Debendranath, not Dwarkanath",
          body: "**Dwarkanath Tagore** was Roy's friend and a patron. His son **Debendranath Tagore** was the one who led the Samaj after Roy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorf-arya",
      name: "Arya Samaj, Prarthana Samaj and Vivekananda",
      intuition:
        "Not every reformer looked West. Dayanand Saraswati told Hindus to go back to the Vedas and drop idols and caste; Vivekananda took Vedanta to the world and turned it into service. " +
        "Each has a year and a city attached, and RRB asks both.",
      definition:
        "The societies:\n" +
        "- **Arya Samaj, 1875**, **Bombay**: founded by **Swami Dayanand Saraswati**, with the call **\u201cGo back to the Vedas\u201d**. It rejected idol worship, animal sacrifice and caste barriers, gave **women** an equal place, and ran the **shuddhi** movement to bring converts back. His main book is **Satyarth Prakash**.\n" +
        "- **Prarthana Samaj, 1867**, **Bombay**: founded by **Atmaram Pandurang**; **M. G. Ranade** was its leading figure.\n" +
        "- **Swami Vivekananda**, disciple of **Ramakrishna Paramhansa**, spoke at the **World's Parliament of Religions, Chicago, 1893**, and founded the **Ramakrishna Mission in 1897**.",
      table: {
        columns: ["Body or event", "Year", "Founder", "Key idea"],
        rows: [
          { cells: ["Prarthana Samaj, Bombay", "1867", "Atmaram Pandurang", "Reform within Hinduism"] },
          { cells: ["Arya Samaj, Bombay", "1875", "Dayanand Saraswati", "Back to the Vedas; equal place for women"], pyqExampleId: "92be0530-3d12-4abb-89d9-865045358344" },
          { cells: ["Parliament of Religions, Chicago", "1893", "Swami Vivekananda", "Vedanta before the world"], pyqExampleId: "1570b139-5d1b-4edb-b234-3431ea96e9d2" },
          { cells: ["Ramakrishna Mission", "1897", "Swami Vivekananda", "Service to humanity"] },
        ],
      },
      pyqExampleId: "06778059-c4c1-425d-8ed6-aa2dc91c715e",
      selfCheckExample: {
        prompt: "Which reform body was founded in Bombay in 1867, and by whom?",
        steps: [
          "The Arya Samaj also began in Bombay, but eight years later.",
          "The 1867 body was the Prarthana Samaj, founded by Atmaram Pandurang.",
        ],
        answer: "The Prarthana Samaj, founded by Atmaram Pandurang.",
      },
      practiceSet: [
        { prompt: "What is the name of Dayanand Saraswati's main book?", answer: "Satyarth Prakash" },
        { prompt: "In which year did Swami Vivekananda found the Ramakrishna Mission?", answer: "1897" },
        { prompt: "Whose disciple was Swami Vivekananda?", answer: "Ramakrishna Paramhansa" },
        { prompt: "What was the Arya Samaj's movement to bring converts back into Hinduism called?", answer: "Shuddhi" },
      ],
      traps: [
        {
          title: "The Ramakrishna Mission was Vivekananda's",
          body: "**Ramakrishna** was the teacher; his disciple **Vivekananda** founded the **Ramakrishna Mission** in **1897**, after Ramakrishna's death.",
        },
        {
          title: "The Arya Samaj was against idols and caste",
          body: "Options that say its meetings had **sacrifices**, were **for Brahmins only** or were **held in temples** describe the opposite of what Dayanand taught.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorf-social",
      name: "Reformers for women and the lower castes",
      intuition:
        "Some reformers fought one evil at a time: child widows forbidden to remarry, girls kept out of school, caste that kept millions down. " +
        "Each name goes with one cause and usually one society or book.",
      definition:
        "The reformers:\n" +
        "- **Ishwar Chandra Vidyasagar** (Bengal): led the campaign for **widow remarriage**, which led to the **Hindu Widows' Remarriage Act, 1856**.\n" +
        "- **Jyotirao Phule** (Maharashtra): with **Savitribai Phule** opened a **girls' school in Pune (1848)**; founded the **Satyashodhak Samaj (1873)** for the lower castes; wrote **Gulamgiri (1873)**, dedicated to the Americans who fought slavery, and **Shetkaryacha Asud** (The Cultivator's Whipcord) on the peasants.\n" +
        "- **M. G. Ranade**: founded the **Widow Remarriage Association (1861)**.\n" +
        "- **Pandita Ramabai**: worked for **women's education** and child widows; founded the **Arya Mahila Samaj** and the **Sharada Sadan**.\n" +
        "- **Tarabai Shinde**: wrote **Stri Purush Tulana (1882)**, comparing the lives of women and men.\n" +
        "- **Gopal Krishna Gokhale**: founded the **Servants of India Society, Pune, 1905**; its first members were **N. A. Dravid**, **G. K. Deodhar** and **A. V. Patwardhan**.",
      table: {
        columns: ["Reformer", "Work", "Year"],
        rows: [
          { cells: ["Jyotirao and Savitribai Phule", "Girls' school in Pune", "1848"] },
          { cells: ["M. G. Ranade", "Widow Remarriage Association", "1861"], pyqExampleId: "ced07c63-5124-4dde-8be0-16bd3cca3d44" },
          { cells: ["Jyotirao Phule", "Satyashodhak Samaj", "1873"], pyqExampleId: "b25af1cd-5f9e-466e-8c7a-666bb8048e5f" },
          { cells: ["Jyotirao Phule", "Gulamgiri, against caste slavery", "1873"], pyqExampleId: "5a7b5325-2940-4d50-889f-8ebf783e8964" },
          { cells: ["Tarabai Shinde", "Stri Purush Tulana", "1882"] },
          { cells: ["Pandita Ramabai", "Arya Mahila Samaj, Sharada Sadan", "1880s"], pyqExampleId: "5220cb2d-baaf-4036-99a7-974efbd47406" },
          { cells: ["Gopal Krishna Gokhale", "Servants of India Society", "1905"], pyqExampleId: "0367c829-57e8-4e0a-abee-f807894a3526" },
        ],
      },
      pyqExampleId: "06e0fc31-0f06-4e57-8804-f0c3ac8878d0",
      selfCheckExample: {
        prompt: "Who wrote Stri Purush Tulana, and what is it about?",
        steps: [
          "It is a Marathi work of 1882, not one of Phule's books.",
          "Tarabai Shinde wrote it to compare how society treated women and men.",
        ],
        answer: "Tarabai Shinde; it compares the lives of women and men.",
      },
      practiceSet: [
        { prompt: "In which city did Jyotirao and Savitribai Phule open a school for girls in 1848?", answer: "Pune" },
        { prompt: "Which reformer founded the Sharada Sadan for widows?", answer: "Pandita Ramabai" },
        { prompt: "Which society did Gokhale found in Pune in 1905?", answer: "The Servants of India Society" },
        { prompt: "Which book by Jyotirao Phule deals with the plight of farmers?", answer: "Shetkaryacha Asud (The Cultivator's Whipcord)" },
      ],
      traps: [
        {
          title: "Gulamgiri is Phule's",
          body: "**Gulamgiri** is **Jyotirao Phule's** book on caste as slavery. **Satyarth Prakash** is **Dayanand's**, and **Stri Purush Tulana** is **Tarabai Shinde's**.",
        },
        {
          title: "Widow remarriage means Vidyasagar",
          body: "Phule also helped widows, but the movement for **widow remarriage** and the **1856 Act** are tied to **Vidyasagar**. Ranade's association came in Maharashtra in 1861.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorf-islamic",
      name: "Muslim reform and revival movements",
      intuition:
        "Muslim movements split two ways: some wanted to purify Islam and resist the British, others wanted Muslims to take up modern Western learning. " +
        "Two men called Syed Ahmad stand at the head of the two ways, so read the names carefully.",
      definition:
        "The movements:\n" +
        "- **Wahabi movement**: started by **Syed Ahmad of Rae Bareli**, with its chief centre at **Patna** in **Bihar**. It aimed to purify Islam and fought first the Sikhs and then the British.\n" +
        "- **Faraizi movement**, **eastern Bengal**: founded by **Haji Shariatullah** to make Muslims keep their religious duties (faraiz); his son **Dudu Mian** turned it against the **zamindars** and **indigo planters**.\n" +
        "- **Aligarh movement**: **Sayyid Ahmad Khan** founded the **Muhammadan Anglo-Oriental College** at **Aligarh (1875)** to spread **Western and scientific education** among Muslims.\n" +
        "- **Deoband movement**: the seminary at **Deoband (1866)**, founded by **Muhammad Qasim Nanautavi** and **Rashid Ahmad Gangohi**, taught traditional Islamic learning and opposed British rule.\n" +
        "- **Ahmadiyya movement**: founded by **Mirza Ghulam Ahmad** at **Qadian (1889)**.",
      table: {
        columns: ["Movement", "Founder or leader", "Centre", "Aim"],
        rows: [
          { cells: ["Wahabi", "Syed Ahmad of Rae Bareli", "Patna, Bihar", "Purify Islam, fight foreign rule"], pyqExampleId: "32cc92b9-b8e7-4065-81c6-2e7370198f5d" },
          { cells: ["Faraizi", "Haji Shariatullah", "Eastern Bengal", "Religious duties; against zamindars"] },
          { cells: ["Aligarh", "Sayyid Ahmad Khan", "Aligarh, college of 1875", "Western, scientific education"], pyqExampleId: "5a9d5637-0619-4bde-97b5-f4ff42368851" },
          { cells: ["Deoband", "Muhammad Qasim Nanautavi", "Deoband, 1866", "Traditional learning, against British rule"] },
          { cells: ["Ahmadiyya", "Mirza Ghulam Ahmad", "Qadian, 1889", "A new reform sect"] },
        ],
      },
      pyqExampleId: "ef28889f-9534-401e-b48e-6d1e649b4a3e",
      selfCheckExample: {
        prompt: "Which Muslim movement taught traditional learning and opposed British rule, and when was its seminary founded?",
        steps: [
          "The Aligarh movement wanted Western education and was friendly to the British, so it is not this one.",
          "The Deoband seminary, founded in 1866, taught traditional learning and opposed the British.",
        ],
        answer: "The Deoband movement; its seminary was founded in 1866.",
      },
      practiceSet: [
        { prompt: "Who founded the Ahmadiyya movement at Qadian in 1889?", answer: "Mirza Ghulam Ahmad" },
        { prompt: "Which college did Sayyid Ahmad Khan found at Aligarh in 1875?", answer: "The Muhammadan Anglo-Oriental College" },
        { prompt: "Which town was the founder of the Indian Wahabi movement, Syed Ahmad, from?", answer: "Rae Bareli" },
        { prompt: "Who founded the Faraizi movement in eastern Bengal?", answer: "Haji Shariatullah" },
      ],
      traps: [
        {
          title: "Two men named Syed Ahmad",
          body: "**Syed Ahmad of Rae Bareli** led the **Wahabi** movement. **Sayyid Ahmad Khan** led the **Aligarh** movement for Western education. Matching the wrong one is a common slip.",
        },
        {
          title: "Aligarh was for science, not against it",
          body: "Options that say the Aligarh movement **rejected modern learning** or **opposed science** describe the opposite of what Sayyid Ahmad Khan stood for.",
        },
      ],
    },
  ],
};
