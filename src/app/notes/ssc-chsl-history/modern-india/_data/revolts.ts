import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_HMO_REVOLTS_NOTE: SubtopicNote = {
  subtopicName: "Revolts and Reform Movements",
  title: "Revolts and Reform Movements",
  oneLineDefinition:
    "The revolt of 1857 and the peasant risings around it, and the nineteenth century reformers who founded new samajs and fought customs like sati.",
  whyItMatters:
    "Eight questions in the bank: five from the 2024 shifts and three from the 2025 shifts. Four ask about a revolt (two on 1857, one on the Sanyasi rising, one on the indigo revolt) and four about a reformer or his society. Each question pairs one name with one place or one year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslhmorv-1857",
      name: "The revolt of 1857",
      intuition:
        "The revolt began with sepoys and spread to rulers who had lost their states. Learn where it started, who led it in each centre, and the man who struck first two months earlier.",
      definition:
        "- **The spark**: the new **Enfield rifle**, whose cartridges were said to be greased with cow and pig fat.\n" +
        "- **Mangal Pandey**, a sepoy of the 34th Bengal Native Infantry, attacked his officers at **Barrackpore** on **29 March 1857**. He was hanged there on **8 April 1857**.\n" +
        "- **The outbreak**: the sepoys at **Meerut** rose on **10 May 1857** and marched to **Delhi**, where they proclaimed the old emperor **Bahadur Shah Zafar** their leader.\n" +
        "- The Governor-General at the time was **Lord Canning**.\n" +
        "- In **1858** the Crown took over India from the Company.",
      table: {
        columns: ["Centre", "Leader of the revolt"],
        rows: [
          { cells: ["Barrackpore", "Mangal Pandey (March 1857)"], pyqExampleId: "1140bb17-9b93-48e1-bca9-cc5445f101b1" },
          { cells: ["Delhi", "Bahadur Shah Zafar, with Bakht Khan leading the army"] },
          { cells: ["Kanpur", "Nana Saheb, with Tantia Tope"] },
          { cells: ["Lucknow", "Begum Hazrat Mahal"] },
          { cells: ["Jhansi", "Rani Lakshmibai"] },
          { cells: ["Jagdishpur (Bihar)", "Kunwar Singh"] },
        ],
      },
      pyqExampleId: "e82df55b-9a5e-4677-a85d-f259d62fd7d6",
      selfCheckExample: {
        prompt: "Who led the revolt of 1857 at Lucknow, and who led it at Jhansi?",
        steps: ["Lucknow was led by Begum Hazrat Mahal of Awadh.", "Jhansi was led by its queen, Rani Lakshmibai."],
        answer: "Begum Hazrat Mahal at Lucknow, Rani Lakshmibai at Jhansi",
      },
      practiceSet: [
        { prompt: "Which rifle's greased cartridges sparked the revolt of 1857?", answer: "The Enfield rifle" },
        { prompt: "Whom did the rebel sepoys proclaim their leader at Delhi in 1857?", answer: "Bahadur Shah Zafar" },
        { prompt: "Who led the revolt of 1857 at Kanpur?", answer: "Nana Saheb" },
        { prompt: "Who was the Governor-General of India during the revolt of 1857?", answer: "Lord Canning" },
        { prompt: "Which leader of the revolt of 1857 came from Jagdishpur in Bihar?", answer: "Kunwar Singh" },
      ],
      traps: [
        {
          title: "Barrackpore came first, Meerut started the revolt",
          body: "Mangal Pandey's attack at **Barrackpore** (March 1857) was a single act. The revolt itself broke out at **Meerut** on **10 May 1857**.",
        },
        {
          title: "Dalhousie had already gone",
          body: "Dalhousie's annexations angered many of the leaders, but he left India in 1856. The Governor-General during the revolt was **Lord Canning**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmorv-risings",
      name: "Peasant and tribal risings",
      intuition:
        "Long before and soon after 1857, peasants and tribes rose against the Company's taxes and its planters. Each rising has one region, and several have one book or play tied to them.",
      definition:
        "- **Sanyasi rebellion**, Bengal, late eighteenth century: wandering monks and peasants fought the Company. **Bankim Chandra Chatterjee** set his novel **Anandamath** (1882), the source of **Vande Mataram**, against it.\n" +
        "- **Paika rebellion**, **Odisha**, 1817, led by Bakshi Jagabandhu.\n" +
        "- **Santhal rebellion** (hul), 1855 to 1856, led by the brothers **Sidhu and Kanhu**.\n" +
        "- **Indigo revolt**, **Bengal**, 1859 to 1860: ryots refused to grow indigo for the European planters. Dinabandhu Mitra's play **Nil Darpan** showed their suffering. Indigo collapsed in Bengal, so the planters moved to **Bihar**, where their abuses led to Gandhi's **Champaran** satyagraha of 1917.\n" +
        "- **Munda rising** (ulgulan), 1899 to 1900, led by **Birsa Munda**.",
      table: {
        columns: ["Rising", "Region", "Years", "Name to remember"],
        rows: [
          { cells: ["Sanyasi rebellion", "Bengal", "Late 1700s", "Anandamath by Bankim Chandra"], pyqExampleId: "9cc456a2-1de2-4583-84ba-68dc9041288c" },
          { cells: ["Paika rebellion", "Odisha", "1817", "Bakshi Jagabandhu"] },
          { cells: ["Santhal rebellion", "Rajmahal hills (Jharkhand today)", "1855 to 1856", "Sidhu and Kanhu"] },
          { cells: ["Indigo revolt", "Bengal", "1859 to 1860", "Nil Darpan by Dinabandhu Mitra"] },
          { cells: ["Munda ulgulan", "Chotanagpur", "1899 to 1900", "Birsa Munda"] },
        ],
      },
      pyqExampleId: "6a76a037-b5d9-47e0-a7ab-c56e109fd0e6",
      selfCheckExample: {
        prompt: "Which rising of 1817 took place in Odisha?",
        steps: ["The Sanyasi and indigo risings were in Bengal.", "The Odisha rising of 1817 was the Paika rebellion, led by Bakshi Jagabandhu."],
        answer: "The Paika rebellion",
      },
      practiceSet: [
        { prompt: "Which play by Dinabandhu Mitra showed the suffering of the indigo ryots?", answer: "Nil Darpan" },
        { prompt: "Which two brothers led the Santhal rebellion of 1855 to 1856?", answer: "Sidhu and Kanhu" },
        { prompt: "Who led the Munda ulgulan of 1899 to 1900?", answer: "Birsa Munda" },
        { prompt: "Which song first appeared in Bankim Chandra Chatterjee's novel Anandamath?", answer: "Vande Mataram" },
      ],
      traps: [
        {
          title: "Anandamath is about the Sanyasis, not 1857",
          body: "Bankim's novel is set in the Sanyasi rising of the **late 1700s** in Bengal. It has nothing to do with the sepoys of 1857.",
        },
        {
          title: "The indigo revolt was in Bengal; Champaran is in Bihar",
          body: "The ryots' revolt of 1859 to 1860 was in **Bengal**. **Champaran** (1917) is in **Bihar**, where the planters went afterwards.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmorv-brahmo",
      name: "Ram Mohan Roy, the Brahmo Samaj and sati",
      intuition:
        "Bengal's reform story starts with one man, Raja Ram Mohan Roy. He founded a society that later split, and he backed the law that ended sati.",
      definition:
        "- **Raja Ram Mohan Roy** founded the **Atmiya Sabha** (1815) and then the **Brahmo Sabha** in **Calcutta** in **1828**. It was soon renamed the **Brahmo Samaj**. It taught the worship of one God and opposed idol worship.\n" +
        "- **Sati** was made illegal by **Regulation XVII** of **1829**, passed by **Lord William Bentinck** with Ram Mohan Roy's support.\n" +
        "- After Roy, **Debendranath Tagore** led the Samaj. **Keshub Chandra Sen** broke away in **1866** to form the **Brahmo Samaj of India**.\n" +
        "- **Ishwar Chandra Vidyasagar** campaigned for widow remarriage, made legal by the **Hindu Widows' Remarriage Act of 1856**.\n" +
        "- The **Prarthana Samaj** (Bombay, 1867, Atmaram Pandurang) was a separate society on Brahmo lines.",
      table: {
        columns: ["Reform or society", "Year", "Person", "Place"],
        rows: [
          { cells: ["Brahmo Sabha (later Brahmo Samaj)", "1828", "Raja Ram Mohan Roy", "Calcutta"], pyqExampleId: "68869065-4062-4a5a-9dff-4d69f64831f6" },
          { cells: ["Ban on sati (Regulation XVII)", "1829", "Lord William Bentinck", "Bengal"] },
          { cells: ["Widow Remarriage Act", "1856", "Ishwar Chandra Vidyasagar", "Bengal"] },
          { cells: ["Brahmo Samaj of India", "1866", "Keshub Chandra Sen", "Calcutta"] },
          { cells: ["Prarthana Samaj", "1867", "Atmaram Pandurang", "Bombay"] },
        ],
      },
      pyqExampleId: "bdfe7133-9239-491d-8071-3274c6f022c2",
      selfCheckExample: {
        prompt: "Which reformer's campaign led to the Hindu Widows' Remarriage Act of 1856?",
        steps: ["Ram Mohan Roy's great cause was sati, ended in 1829.", "The widow remarriage campaign was led by Ishwar Chandra Vidyasagar."],
        answer: "Ishwar Chandra Vidyasagar",
      },
      practiceSet: [
        { prompt: "In which year did Raja Ram Mohan Roy found the Atmiya Sabha?", answer: "1815" },
        { prompt: "Who broke away from the Brahmo Samaj to form the Brahmo Samaj of India?", answer: "Keshub Chandra Sen" },
        { prompt: "In which city was the Prarthana Samaj founded in 1867?", answer: "Bombay" },
        { prompt: "Who led the Brahmo Samaj after Raja Ram Mohan Roy?", answer: "Debendranath Tagore" },
      ],
      traps: [
        {
          title: "The Brahmo Samaj began as a Sabha",
          body: "Roy's society of **1828** was first called the **Brahmo Sabha**. The Prarthana Samaj and the Arya Samaj were separate, later bodies.",
        },
        {
          title: "Bentinck banned sati, not Dalhousie",
          body: "The 1829 ban came from **Lord William Bentinck**. Ellenborough, Minto and Dalhousie had nothing to do with it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslhmorv-arya",
      name: "Dayanand Saraswati and Vivekananda",
      intuition:
        "Two later reformers looked back to Hindu scripture for strength. Dayanand called people back to the Vedas; Vivekananda carried Vedanta to the West.",
      definition:
        "- **Swami Dayanand Saraswati** founded the **Arya Samaj** in **Bombay** in **1875**. His call was **Go back to the Vedas**; his book is the **Satyarth Prakash**. The Samaj ran the **shuddhi** movement to bring converts back to Hinduism.\n" +
        "- **Swami Vivekananda**, a disciple of **Ramakrishna Paramahamsa**, spoke at the **World's Parliament of Religions** in **Chicago** on **11 September 1893**. He founded the **Ramakrishna Mission** in **1897**, with its centre at Belur near Calcutta.\n" +
        "- The **Theosophical Society** was founded in **New York** in **1875** by Madame **Blavatsky** and Colonel **Olcott**, and moved its centre to **Adyar** (Madras) in 1882. **Annie Besant** later led it.",
      table: {
        columns: ["Person", "Society or event", "Year", "Remember for"],
        rows: [
          { cells: ["Dayanand Saraswati", "Arya Samaj, Bombay", "1875", "Go back to the Vedas; Satyarth Prakash"], pyqExampleId: "45bca676-a8cd-4c49-ba61-7b9e4c1102ec" },
          { cells: ["Swami Vivekananda", "Chicago speech", "1893", "Parliament of Religions"] },
          { cells: ["Swami Vivekananda", "Ramakrishna Mission", "1897", "Named after his guru"] },
          { cells: ["Blavatsky and Olcott", "Theosophical Society, New York", "1875", "Centre moved to Adyar in 1882"] },
        ],
      },
      pyqExampleId: "77487ee1-ad69-4eb7-813c-25a993f62a4e",
      selfCheckExample: {
        prompt: "Which reformer wrote the Satyarth Prakash?",
        steps: ["The Satyarth Prakash sets out the teaching of the Arya Samaj.", "The Arya Samaj was founded by Swami Dayanand Saraswati."],
        answer: "Swami Dayanand Saraswati",
      },
      practiceSet: [
        { prompt: "In which year did Swami Vivekananda found the Ramakrishna Mission?", answer: "1897" },
        { prompt: "Who was Swami Vivekananda's guru?", answer: "Ramakrishna Paramahamsa" },
        { prompt: "In which city was the Arya Samaj founded?", answer: "Bombay" },
        { prompt: "To which place in Madras did the Theosophical Society move its centre in 1882?", answer: "Adyar" },
        { prompt: "What was the Arya Samaj's movement to bring converts back to Hinduism called?", answer: "Shuddhi" },
      ],
      traps: [
        {
          title: "Two societies, one year",
          body: "The **Arya Samaj** and the **Theosophical Society** were both founded in **1875**, one in Bombay and one in New York. Match the founder, not the year.",
        },
        {
          title: "Vivekananda did not found a samaj",
          body: "Vivekananda's body is the **Ramakrishna Mission** (1897). The **Arya Samaj** is Dayanand's, and the Brahmo Samaj of India is Keshub Chandra Sen's.",
        },
        {
          title: "The Chicago speech came before the Mission",
          body: "Vivekananda spoke at Chicago in **1893** and founded the Ramakrishna Mission four years later, in **1897**.",
        },
      ],
    },
  ],
};
