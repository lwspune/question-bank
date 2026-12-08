import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_NM_FREEDOM_NOTE: SubtopicNote = {
  subtopicName: "Reform and the Freedom Struggle",
  title: "Reform and the Freedom Struggle",
  oneLineDefinition:
    "Nineteenth-century reformers fought customs like Sati, and from 1905 to 1947 the national movement grew from protests against the Partition of Bengal to Gandhiji's mass movements and independence.",
  whyItMatters:
    "All 14 questions of the chapter are on this page: four on social reform (Sati, the Arya Samaj, the Brahmo Samaj), six on events of the movement and after (Bengal 1905, Kheda, Jallianwala Bagh, Simon Commission, Quit India, the Second Plan) and four on leaders and firsts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9nmfr-reform",
      name: "Social reformers",
      intuition:
        "Before the national movement came a movement to change society itself. Reformers argued, often from old scriptures, that cruel customs like burning widows, child marriage and caste barriers had no true religious basis, and they won laws against them.",
      definition:
        "- **Raja Rammohun Roy**: campaigned against **Sati**; founded the **Brahmo Sabha (1828)**, later the **Brahmo Samaj**, which opposed idol worship.\n" +
        "- Sati was banned in **1829** by Governor-General **Lord William Bentinck**.\n" +
        "- **Ishwarchandra Vidyasagar**: widow remarriage, made legal in **1856**.\n" +
        "- **Swami Dayanand Saraswati**: founded the **Arya Samaj (1875)**; slogan **Back to the Vedas**.\n" +
        "- **Jyotirao Phule**: Satyashodhak Samaj, against caste; with **Savitribai Phule** opened schools for girls. **Swami Vivekananda**: Ramakrishna Mission.",
      table: {
        columns: ["Reformer", "Organisation"],
        rows: [
          { cells: ["Swami Vivekananda", "Ramakrishna Mission (1897)"] },
          { cells: ["Jyotirao Phule", "Satyashodhak Samaj (1873)"] },
          { cells: ["Sir Syed Ahmad Khan", "Muhammadan Anglo-Oriental College, Aligarh (1875)"] },
          { cells: ["Narayana Guru", "Against caste in Kerala"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reform did Ishwarchandra Vidyasagar fight for?",
        steps: ["The law of 1856 came from his campaign."],
        answer: "Widow remarriage",
      },
      practiceSet: [
        { prompt: "Who founded the Ramakrishna Mission?", answer: "Swami Vivekananda" },
        { prompt: "In which year was widow remarriage made legal?", answer: "1856" },
        { prompt: "Which reformer worked with his wife to open schools for girls in Pune?", answer: "Jyotirao Phule" },
        { prompt: "Which organisation did Raja Rammohun Roy found?", answer: "The Brahmo Sabha (Brahmo Samaj)" },
      ],
      pyqExampleId: "f06c9f35-fe6e-4e87-8ce4-547092e10896",
      traps: [
        {
          title: "Two Swamis",
          body: "Swami Vivekananda and Swami Dayanand Saraswati are both nineteenth-century reformers with famous calls. Tie each to his own organisation and slogan.",
        },
        {
          title: "Reformer against ruler",
          body: "A reformer campaigns; a Governor-General signs the law. A question may ask for either, so read whether it wants who demanded the change or who made it law.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9nmfr-events",
      name: "Events of the national movement",
      intuition:
        "Learn the movement as a timeline. Each event pushed the next: an unpopular partition woke protest, Gandhiji's local campaigns won peasants and workers, a massacre turned the country against British rule, and each mass movement grew bigger until 1947.",
      definition:
        "- **1905 Partition of Bengal** by Lord Curzon: said to be for **administrative convenience**; the real aim was to **curb Bengali politicians and split the Bengali people**. Answered by the **Swadeshi** movement.\n" +
        "- **1917 Champaran** (indigo farmers, Bihar), **1918 Kheda** (**peasants** of Gujarat whose crops failed), **1918 Ahmedabad** (mill workers).\n" +
        "- **1919 Rowlatt Satyagraha**; **13 April 1919 Jallianwala Bagh massacre, Amritsar** (General Dyer).\n" +
        "- **1920 Non-Cooperation**; **1928 Simon Commission** arrives (Simon Go Back); **1930 Dandi March** (Civil Disobedience); **1942 Quit India**, launched in **Bombay** (Do or Die).\n" +
        "- After 1947: **Five-Year Plans**. The First (1951) focused on **agriculture**; the Second (1956, Mahalanobis) on **heavy industries**.",
      table: {
        columns: ["Year", "Event"],
        rows: [
          { cells: ["1905", "Partition of Bengal, Swadeshi movement"] },
          { cells: ["1920", "Non-Cooperation Movement"] },
          { cells: ["1930", "Dandi March, Civil Disobedience"] },
          { cells: ["1947", "Independence, 15 August"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which movement began with Gandhiji's march to Dandi?",
        steps: ["He walked to the sea to make salt and break the salt law."],
        answer: "The Civil Disobedience Movement (1930)",
      },
      practiceSet: [
        { prompt: "Who partitioned Bengal in 1905?", answer: "Lord Curzon" },
        { prompt: "Which was Gandhiji's first satyagraha in India?", answer: "Champaran (1917)" },
        { prompt: "Which movement was withdrawn after Chauri Chaura (1922)?", answer: "Non-Cooperation" },
        { prompt: "When was the First Five-Year Plan launched?", answer: "1951" },
      ],
      pyqExampleId: "1db701e8-c5a3-4804-8235-2c07c4c6004e",
      traps: [
        {
          title: "Champaran and Kheda",
          body: "Gandhiji's first three campaigns in India came within two years of each other, in two different states, for three different groups. Learn them as a set of three.",
        },
        {
          title: "Appointed against arrived",
          body: "A commission is appointed in one year and may reach India in the next. Check which the question asks for.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9nmfr-leaders",
      name: "Leaders and firsts",
      intuition:
        "Many questions ask for a first, a last or a famous line. Keep a short list of who said what and who was first, and check the small words: first woman, first Indian woman, last Viceroy.",
      definition:
        "- **Lala Lajpat Rai** (Punjab Kesari): beaten while leading the protest against the Simon Commission in Lahore, 1928: Every blow on my body will prove a nail in the coffin of the British Empire.\n" +
        "- **Lal, Bal, Pal**: Lala Lajpat Rai, **Bal Gangadhar Tilak** (Swaraj is my birthright), Bipin Chandra Pal.\n" +
        "- First woman President of the Congress: **Annie Besant** (1917); first **Indian** woman: **Sarojini Naidu** (1925).\n" +
        "- **Azad Hind Fauj** (INA): formed in **Singapore** (1942), led by **Subhas Chandra Bose** from 1943 (Give me blood and I will give you freedom).\n" +
        "- First Viceroy: **Lord Canning** (1858); last Viceroy: **Lord Mountbatten** (1947). First Indian Governor-General: C. Rajagopalachari.",
      table: {
        columns: ["Slogan", "Leader"],
        rows: [
          { cells: ["Swaraj is my birthright", "Bal Gangadhar Tilak"] },
          { cells: ["Do or Die", "Mahatma Gandhi"] },
          { cells: ["Give me blood and I will give you freedom", "Subhas Chandra Bose"] },
          { cells: ["Inquilab Zindabad", "Bhagat Singh (popularised)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was the first Indian Governor-General of free India?",
        steps: ["Mountbatten was the first Governor-General after independence; his successor was Indian."],
        answer: "C. Rajagopalachari",
      },
      practiceSet: [
        { prompt: "Who said Swaraj is my birthright?", answer: "Bal Gangadhar Tilak" },
        { prompt: "Who led the Azad Hind Fauj?", answer: "Subhas Chandra Bose" },
        { prompt: "Who was the first Viceroy of India?", answer: "Lord Canning" },
        { prompt: "Who was called Punjab Kesari?", answer: "Lala Lajpat Rai" },
      ],
      pyqExampleId: "e3984d4f-baf3-4978-9ad5-fd65cbc39fdf",
      traps: [
        {
          title: "First woman against first Indian woman",
          body: "The two firsts belong to two different people, eight years apart. Read whether the question says Indian.",
        },
        {
          title: "Formed against taken over",
          body: "An army can be formed by one person and led to fame by another. Questions on the INA test where and when it began, not only who led it.",
        },
      ],
    },
  ],
};
