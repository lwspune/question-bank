import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HMO_REVOLTS_NOTE: SubtopicNote = {
  subtopicName: "Revolt of 1857 and Popular Uprisings",
  title: "Revolt of 1857 and Popular Uprisings",
  oneLineDefinition:
    "The Revolt of 1857, its trigger, its leaders and what the British changed after it, together with the peasant, tribal and local risings before and after it.",
  whyItMatters:
    "Nineteen questions in the bank: 15 from the June shifts and four from the May shifts, with nine EASY, eight MODERATE and two HARD. This is the chapter's hardest page, because RRB names small risings (Ahom, Kuki, Rampa, Mysore) and asks for their region or leader. Learn each rising as a set of three: the years, the place and the leader.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhmorv-course",
      name: "1857: the trigger, the start and the British answer",
      intuition:
        "Years of annexation, new taxes and slights to the sepoys had built up anger. A rumour about rifle cartridges set it off. " +
        "The rising spread across the north for a year, and when it was crushed the British changed both the government and the army so that it could not happen again.",
      definition:
        "The main facts:\n" +
        "- **Long causes**: annexations such as **Awadh (1856)** and the **Doctrine of Lapse**, heavy land revenue, and the sepoys' grievances over pay and overseas service.\n" +
        "- **Immediate cause**: the new **Enfield rifle**, whose cartridges were said to be greased with **cow and pig fat**. Sepoys had to bite them open, which offended Hindus and Muslims alike.\n" +
        "- **Mangal Pandey** attacked his officers at **Barrackpore** on **29 March 1857**.\n" +
        "- The revolt began at **Meerut** on **10 May 1857**. The sepoys marched to **Delhi** and proclaimed **Bahadur Shah Zafar** emperor. The Governor-General was **Lord Canning**.\n" +
        "- The British brought in fresh troops, **retook Delhi in September 1857**, then Kanpur and Lucknow, gave officers wide powers to punish rebels and **rewarded loyal chiefs**. Bahadur Shah was exiled to **Rangoon**.\n" +
        "- **After**: the **Government of India Act, 1858** moved rule from the Company to the **Crown**, announced in the **Queen's Proclamation** read at **Allahabad** on 1 November 1858. The army got **more European soldiers**, kept the **artillery** in British hands and was recruited by caste and region, to stop a united rising.",
      table: {
        columns: ["Fact", "Date", "Detail"],
        rows: [
          { cells: ["Mangal Pandey's attack", "29 March 1857", "Barrackpore"] },
          { cells: ["The revolt begins", "10 May 1857", "Meerut, then the march to Delhi"], pyqExampleId: "8cfb3786-32db-48f0-8b91-c74227e2252c" },
          { cells: ["Delhi retaken", "September 1857", "Bahadur Shah Zafar exiled to Rangoon"], pyqExampleId: "dc00de43-0c02-4b9f-a1fc-eb1aa59e6390" },
          { cells: ["Rule passes to the Crown", "1858", "Government of India Act and the Queen's Proclamation"] },
          { cells: ["Army reorganised", "after 1858", "More European troops, artillery kept British"], pyqExampleId: "c400f220-c617-47ad-a407-a8738a24d471" },
        ],
      },
      pyqExampleId: "ab5efdfb-3f96-45d3-9d33-e99f8594c023",
      selfCheckExample: {
        prompt: "Who was Governor-General during the Revolt of 1857, and in which city was the Queen's Proclamation read in 1858?",
        steps: [
          "Lord Canning was Governor-General from 1856 and became the first Viceroy in 1858.",
          "He read the Queen's Proclamation at Allahabad on 1 November 1858.",
        ],
        answer: "Lord Canning; Allahabad.",
      },
      practiceSet: [
        { prompt: "Where did Mangal Pandey attack his officers in March 1857?", answer: "Barrackpore" },
        { prompt: "To which city was Bahadur Shah Zafar exiled after the revolt?", answer: "Rangoon" },
        { prompt: "Which Act of 1858 moved the government of India from the Company to the Crown?", answer: "The Government of India Act, 1858" },
        { prompt: "Whom did the sepoys from Meerut proclaim emperor at Delhi in May 1857?", answer: "Bahadur Shah Zafar" },
      ],
      traps: [
        {
          title: "Barrackpore came first, Meerut began the revolt",
          body: "Mangal Pandey's attack at **Barrackpore** was in **March 1857**, but the revolt itself broke out at **Meerut on 10 May 1857**. Delhi was where the rebels went next.",
        },
        {
          title: "Long cause or immediate cause",
          body: "The annexation of **Awadh** and the **Doctrine of Lapse** were long causes. A question on the **immediate** cause wants the **greased cartridges** of the Enfield rifle.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorv-leaders",
      name: "Centres and leaders of 1857",
      intuition:
        "The revolt had no single head. Each centre had its own leader, often a ruler who had lost his throne or his pension to the Company, so the questions are a matching game of city and person.",
      definition:
        "Centre by centre:\n" +
        "- **Delhi**: **Bahadur Shah Zafar**, with **Bakht Khan** leading the troops.\n" +
        "- **Kanpur**: **Nana Sahib** (adopted son of the last Peshwa), with **Tantia Tope**. Tantia Tope was captured and **hanged at Shivpuri in April 1859**.\n" +
        "- **Lucknow**: **Begum Hazrat Mahal**, in the name of her son **Birjis Qadr**. She later escaped to Nepal.\n" +
        "- **Faizabad and Awadh**: **Maulvi Ahmadullah Shah**, who fought at **Chinhat** near Lucknow (June 1857), where the British under Henry Lawrence lost.\n" +
        "- **Jhansi**: **Rani Lakshmi Bai**. She fell fighting near **Gwalior** in **June 1858**; **Sir Hugh Rose** led the British in central India.\n" +
        "- **Jagdishpur (Bihar)**: **Kunwar Singh**, who died in 1858.\n" +
        "- **Bareilly**: **Khan Bahadur Khan**.\n" +
        "- **Barout, near Meerut**: **Shah Mal**, a landholder who raised the villages of his pargana.",
      table: {
        columns: ["Centre", "Leader", "Fact to remember"],
        rows: [
          { cells: ["Delhi", "Bahadur Shah Zafar, Bakht Khan", "Retaken by the British in September 1857"] },
          { cells: ["Kanpur", "Nana Sahib, Tantia Tope", "Tantia Tope hanged at Shivpuri, 1859"], pyqExampleId: "49b7eb7f-c0f5-4d39-bae1-f31ff7e43ffc" },
          { cells: ["Lucknow", "Begum Hazrat Mahal", "Ruled in her son Birjis Qadr's name"] },
          { cells: ["Jhansi", "Rani Lakshmi Bai", "Fell near Gwalior, June 1858"], pyqExampleId: "3f522ce3-4bfe-4ed0-8ab8-faa5d6a8f785" },
          { cells: ["Jagdishpur, Bihar", "Kunwar Singh", "Died in 1858"] },
          { cells: ["Bareilly", "Khan Bahadur Khan", "Led the Rohilkhand rising"] },
          { cells: ["Barout, near Meerut", "Shah Mal", "Raised the villages of his pargana"], pyqExampleId: "96df922f-412b-42e3-94dc-8c7a4891e67f" },
        ],
      },
      pyqExampleId: "b56cb63f-a4ac-4a17-bc7e-410f61d3103e",
      selfCheckExample: {
        prompt: "Which two leaders headed the rising at Kanpur, and which of them did the British hang?",
        steps: [
          "Kanpur rose under Nana Sahib, the adopted son of the last Peshwa, with Tantia Tope as his general.",
          "Tantia Tope was captured and hanged at Shivpuri in 1859; Nana Sahib escaped.",
        ],
        answer: "Nana Sahib and Tantia Tope; Tantia Tope was hanged.",
      },
      practiceSet: [
        { prompt: "Who led the revolt of 1857 at Jagdishpur in Bihar?", answer: "Kunwar Singh" },
        { prompt: "Who led the revolt at Lucknow in the name of her son Birjis Qadr?", answer: "Begum Hazrat Mahal" },
        { prompt: "Which British general fought Rani Lakshmi Bai's forces in central India in 1858?", answer: "Sir Hugh Rose" },
        { prompt: "Who led the revolt of 1857 at Bareilly?", answer: "Khan Bahadur Khan" },
      ],
      traps: [
        {
          title: "The revolt began in 1857, but its leaders fell later",
          body: "**Rani Lakshmi Bai** died in **June 1858** and **Tantia Tope** was hanged in **April 1859**. An option of 1857 for either is a trap.",
        },
        {
          title: "Birjis Qadr was a boy, not the leader",
          body: "At Lucknow the real leader was his mother, **Begum Hazrat Mahal**. Birjis Qadr was proclaimed Nawab so the rising had a royal name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorv-early",
      name: "Risings before 1857",
      intuition:
        "Long before 1857, people the Company had hurt rose against it: peasants ruined by revenue demands, militias that lost their lands, a kingdom the British would not leave, sepoys pushed too far. " +
        "Each rising was local, which is why RRB asks where it happened.",
      definition:
        "In time order:\n" +
        "- **Sanyasi and Fakir rebellion** (about **1763 to 1800**), **Bengal**: the Company's revenue demands and the **famine of 1770** drove ruined peasants into bands led by sanyasis and fakirs such as **Majnu Shah** and **Bhawani Pathak**.\n" +
        "- **Vellore mutiny (1806)**: sepoys rose against new dress rules that banned caste marks and brought in a new turban.\n" +
        "- **Velu Thampi's revolt (1808 to 1809)**, **Travancore**: the Dewan **Velu Thampi** rose against the Company's demands.\n" +
        "- **Paika rebellion (1817)**, **Khurda, Odisha**: the **Paikas** (a peasant militia) lost their rent-free lands and rose under **Bakshi Jagabandhu**.\n" +
        "- **Ahom revolt (1828 to 1833)**, **Assam**: after the **Treaty of Yandabo (1826)** the British stayed on in Assam. The Ahoms rose under **Gomdhar Konwar**; in 1833 the Company handed Upper Assam to **Purandar Singh**.\n" +
        "- **Mysore (Nagar) rising (1830 to 1831)**: cultivators rose against the **raised revenue** of the restored Wodeyar ruler. The British used it to take over Mysore's administration in **1831**.",
      table: {
        columns: ["Rising", "Years", "Region", "Leader or cause"],
        rows: [
          { cells: ["Sanyasi and Fakir rebellion", "about 1763 to 1800", "Bengal", "Revenue demands, the famine of 1770"], pyqExampleId: "549ddec2-8491-4586-9099-f5c1b80bd913" },
          { cells: ["Vellore mutiny", "1806", "Vellore", "Sepoys against new dress rules"] },
          { cells: ["Velu Thampi's revolt", "1808 to 1809", "Travancore", "Velu Thampi"] },
          { cells: ["Paika rebellion", "1817", "Khurda, Odisha", "Bakshi Jagabandhu"] },
          { cells: ["Ahom revolt", "1828 to 1833", "Assam", "Gomdhar Konwar"], pyqExampleId: "64c21323-851c-4a3f-86f0-3313c4dc33cb" },
          { cells: ["Mysore (Nagar) rising", "1830 to 1831", "Mysore", "Raised revenue under the Wodeyar ruler"], pyqExampleId: "ca87b9be-02d5-468f-a542-00d905521dc6" },
        ],
      },
      pyqExampleId: "0aba47cb-aa21-4f8e-903e-61195dd0e1e2",
      selfCheckExample: {
        prompt: "Which rising before 1857 was a mutiny of sepoys, and what set it off?",
        steps: [
          "The other early risings were by peasants, militias or a kingdom.",
          "At Vellore in 1806 the sepoys rose against new dress rules that banned caste marks and brought in a new turban.",
        ],
        answer: "The Vellore mutiny of 1806, set off by the new dress rules.",
      },
      practiceSet: [
        { prompt: "Who led the revolt in Travancore in 1808 to 1809?", answer: "Velu Thampi" },
        { prompt: "Which famine fed the Sanyasi and Fakir rebellion in Bengal?", answer: "The Bengal famine of 1770" },
        { prompt: "Which treaty of 1826 left the British in Assam and led to the Ahom revolt?", answer: "The Treaty of Yandabo" },
        { prompt: "What did the British do with Mysore's government after the rising of 1830 to 1831?", answer: "They took over its administration (1831)." },
      ],
      traps: [
        {
          title: "Paika is Odisha",
          body: "The **Paika rebellion (1817)** was at **Khurda in Odisha**. Bengal and Assam are the usual wrong options because they had risings of their own.",
        },
        {
          title: "The Ahom revolt is not part of 1857",
          body: "**Gomdhar Konwar** led the Ahom revolt of **1828**. **Maniram Dewan** of Assam is a different man: he was hanged for his part in **1857**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhmorv-tribal",
      name: "Tribal and peasant risings",
      intuition:
        "Tribal people fought the British and the outsiders who came with them: moneylenders, traders and zamindars, whom they called dikus. " +
        "Most risings were about land and forests, and several came after 1857, as late as the 1920s.",
      definition:
        "The risings to know:\n" +
        "- **Kol uprising (1831 to 1832)**, **Chotanagpur and Singhbhum**: against the transfer of tribal land to outsiders; leaders **Buddhu Bhagat** and others. It spread so widely that troops came from distant stations.\n" +
        "- **Santhal Hul (1855 to 1856)**, **Rajmahal hills (Damin-i-koh)**: led by **Sidhu and Kanhu** against zamindars, moneylenders, traders and the officials who backed them. It took a large army to crush.\n" +
        "- **Mappila risings**, **Malabar**: Mappila tenants rose again and again in the 19th century, and in **1921**, against the landlords (**jenmis**) and the land laws that favoured them.\n" +
        "- **Munda Ulgulan (1899 to 1900)**, **Chotanagpur**: led by **Birsa Munda**.\n" +
        "- **Tana Bhagat movement (1914)**, **Chotanagpur**: led by **Jatra Oraon**.\n" +
        "- **Kuki rising (1917 to 1919)**, **Manipur hills**: against forced recruitment into the **Labour Corps** in the First World War.\n" +
        "- **Rampa rebellion (1922 to 1924)**, the Godavari hills of **Andhra**: led by **Alluri Sitarama Raju** against forest laws.",
      table: {
        columns: ["Rising", "Years", "Region", "Leader or cause"],
        rows: [
          { cells: ["Kol uprising", "1831 to 1832", "Chotanagpur, Singhbhum", "Buddhu Bhagat; land lost to outsiders"], pyqExampleId: "29caa3e7-0bb7-4825-a3e8-1015fb346816" },
          { cells: ["Santhal Hul", "1855 to 1856", "Rajmahal hills", "Sidhu and Kanhu"], pyqExampleId: "1bd67975-992b-4f17-a929-de2d53eb7688" },
          { cells: ["Mappila risings", "19th century and 1921", "Malabar", "Against the jenmi landlords"], pyqExampleId: "647479f7-a960-4f22-918c-5da3c3842c88" },
          { cells: ["Munda Ulgulan", "1899 to 1900", "Chotanagpur", "Birsa Munda"] },
          { cells: ["Tana Bhagat movement", "1914", "Chotanagpur", "Jatra Oraon"] },
          { cells: ["Kuki rising", "1917 to 1919", "Manipur", "Against Labour Corps recruitment"], pyqExampleId: "7c8d9023-649c-4c1e-91eb-65390eb5b6a3" },
          { cells: ["Rampa rebellion", "1922 to 1924", "Godavari hills, Andhra", "Alluri Sitarama Raju"], pyqExampleId: "5060a44a-7647-4206-9f38-bd815abb715c" },
        ],
      },
      pyqExampleId: "b187441b-7f49-4bc5-8e13-25b080374fe2",
      selfCheckExample: {
        prompt: "Name the leaders of the Santhal Hul and the hills where it was fought.",
        steps: [
          "The Santhals rose in 1855 under the brothers Sidhu and Kanhu.",
          "Their homeland was the Damin-i-koh in the Rajmahal hills.",
        ],
        answer: "Sidhu and Kanhu, in the Rajmahal hills (Damin-i-koh).",
      },
      practiceSet: [
        { prompt: "Who led the Tana Bhagat movement of 1914?", answer: "Jatra Oraon" },
        { prompt: "Who was a leader of the Kol uprising of 1831 to 1832?", answer: "Buddhu Bhagat" },
        { prompt: "In which region did the Mappila tenants rise against their landlords?", answer: "Malabar" },
        { prompt: "What did the Kukis of Manipur resist in 1917 to 1919?", answer: "Forced recruitment into the Labour Corps for the First World War" },
        { prompt: "Against which laws did the Rampa rebels of 1922 to 1924 fight?", answer: "British forest laws" },
      ],
      traps: [
        {
          title: "Dikus were outsiders, not their own chiefs",
          body: "Tribal risings were aimed at **outsiders** (moneylenders, traders, zamindars) and the British officials who backed them, not at the tribe's own headmen.",
        },
        {
          title: "Kuki is Manipur",
          body: "The **Kuki rising (1917 to 1919)** was fought in the hills of **Manipur**. Nagaland, Assam and Tripura are the decoys.",
        },
        {
          title: "Rampa is a 1920s rising",
          body: "**Alluri Sitarama Raju's** Rampa rebellion came in **1922 to 1924**, long after 1857. **Chittu Pandey** belongs to Ballia in **1942**.",
        },
      ],
    },
  ],
};
