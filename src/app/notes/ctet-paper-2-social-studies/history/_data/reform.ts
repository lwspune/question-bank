import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_HI_REFORM_NOTE: SubtopicNote = {
  subtopicName: "Women, Caste and Reform",
  title: "Women, Caste and Reform",
  oneLineDefinition:
    "In the nineteenth and early twentieth centuries reformers and reform associations fought sati, child marriage and the bar on widow remarriage and on girls' schooling, while leaders from the oppressed castes built their own movements against caste.",
  whyItMatters:
    "23 questions: four from the 15 December 2024 paper; three each from August 2023, January 2024, July 2024, 14 December 2024, 7 February 2026 and 1 March 2026; and one from 8 February 2026. This is the most asked page of the chapter. The papers ask about women writers and laws (widow remarriage, the Child Marriage Restraint Act, girls taught at home), the reform associations and their places and years, Phule, Ghasidas, Narayana Guru and the leatherworkers, Ambedkar, and the non-Brahman movement.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xhire-women",
      name: "Reform for women: laws, schools and writers",
      intuition:
        "Each law came after years of argument, and even then society moved slowly. A law permitting widows to remarry did not make many widows remarry.",
      definition:
        "- **Raja Rammohun Roy** campaigned against **sati**, which was **banned in 1829**.\n" +
        "- **Ishwarchandra Vidyasagar** argued from ancient texts that widows could remarry; a **law permitting widow remarriage was passed in 1856**. Those who opposed it **continued to oppose** it, the **number of widows who actually remarried remained small**, and those who did were **not easily accepted** in society. In the Madras Presidency **Veerasalingam Pantulu** formed an association for widow remarriage; **Swami Dayanand Saraswati**, who founded the **Arya Samaj in 1875**, also supported it.\n" +
        "- Girls' schools were set up by Vidyasagar in Calcutta, the Arya Samaj in Punjab and **Jyotirao Phule** in Maharashtra. Many people feared that school would keep girls from their **domestic duties** and that travelling through **public places** would corrupt them, so most educated women were **taught at home** by liberal fathers or husbands.\n" +
        "- **Mumtaz Ali** reinterpreted verses from the **Koran** to argue for women's education. **Begum Rokeya Sakhawat Hossain** started schools for Muslim girls in Patna and Calcutta and wrote **Sultana's Dream**.\n" +
        "- **Tarabai Shinde**, educated at home in Poona, published **Stripurushtulna** (A Comparison between Women and Men) in **1882**. **Pandita Ramabai** set up a home for widows in Poona.\n" +
        "- From the **early twentieth century** women formed political pressure groups for **female suffrage** (the right to vote) and **better health care and education**.\n" +
        "- The **Child Marriage Restraint Act, 1929**: the NCERT book gives the limits as no man below **18** and no woman below **16**, the figures CTET uses (the Act as first passed set 14 for girls). The limits were later raised to 21 for men and 18 for women.",
      table: {
        columns: ["Person, law or year", "What to remember"],
        rows: [
          { cells: ["1829", "Sati banned"] },
          { cells: ["1856", "Law permitting widow remarriage"] },
          {
            cells: ["Mumtaz Ali", "Reinterpreted the Koran to argue for women's education"],
            pyqExampleId: "1d86930c-da5d-44f8-9af1-562d41b2674a",
            noteAmber: "Paper II, August 2023: Mumtaz Ali, not Begum Rokeya, reinterpreted the Koran.",
          },
          { cells: ["Begum Rokeya Sakhawat Hossain", "Schools for Muslim girls; Sultana's Dream"] },
          {
            cells: ["Tarabai Shinde", "Stripurushtulna, 1882"],
            pyqExampleId: "29b2a2eb-08f0-420b-972e-b22730d77144",
            noteAmber: "Paper II, January 2024: Stripurushtulna was written by Tarabai Shinde.",
          },
          { cells: ["Early twentieth century", "Women push for female suffrage, health care and education"] },
          { cells: ["Child Marriage Restraint Act, 1929", "Men 18, women 16; later 21 and 18"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In the 1870s a father in Bengal wants his daughter educated but will not send her to the new girls' school. Give the two fears of the time that explain his choice, and how she was most likely taught.",
        steps: [
          "People feared that school would keep girls from their domestic duties.",
          "They also feared that travelling through public places would corrupt them, so most educated girls were taught at home.",
        ],
        answer: "Fear for her domestic duties and of public places; she would be taught at home",
      },
      practiceSet: [
        { prompt: "Who founded the Arya Samaj, and in which year?", answer: "Swami Dayanand Saraswati, in 1875" },
        { prompt: "Who wrote Sultana's Dream?", answer: "Begum Rokeya Sakhawat Hossain" },
        { prompt: "In which year was sati banned?", answer: "1829" },
        { prompt: "Name two reforms women pushed for in the early twentieth century.", answer: "Any two of: female suffrage, better health care, education." },
      ],
      pyqExampleId: "664f64aa-2d87-4717-af70-8a402f06dbd2",
      traps: [
        {
          title: "1856, not 1858",
          body: "The widow remarriage law was passed in 1856. A statement with 1858 is false, and so is one claiming that many widows then remarried.",
        },
        {
          title: "Widow remarriage belongs to the nineteenth century",
          body: "For what women worked for in the early twentieth century, choose female suffrage and health care. Widow remarriage was the earlier campaign of Vidyasagar and Veerasalingam.",
        },
        {
          title: "Home teaching was the rule, not secret study",
          body: "Girls were taught at home because people feared for domestic duties and the dangers of public places. Some women did study in secret, but that was not the general reason.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhire-samaj",
      name: "Reform associations: where, when, what for",
      intuition:
        "Reformers believed society needed to change and that people could be persuaded to give up unjust practices. So they formed associations, each in a city, each with its own aim.",
      definition:
        "- **Reformers** felt that **changes were necessary** in society and that **unjust practices needed to be done away with**. They thought the best way was to **persuade** people to give up old practices.\n" +
        "- **Raja Rammohun Roy** founded the **Brahmo Sabha** (later the **Brahmo Samaj**) in **Calcutta** in 1828. He also **translated an old Buddhist text that was critical of caste**.\n" +
        "- In **Bombay** the **Paramhans Mandali** was founded in **1840** to work for the **abolition of caste**. The **Prarthana Samaj** (Bombay, **1867**) followed the **bhakti** tradition, which believed in the **spiritual equality of all castes**.\n" +
        "- The **Veda Samaj**, established in **Madras (Chennai) in 1864**, was **inspired by the Brahmo Samaj**. It worked to abolish caste distinctions and to promote widow remarriage and women's education, and it condemned the superstitions and rituals of orthodox Hinduism.\n" +
        "- **Swami Dayanand Saraswati** founded the **Arya Samaj** in **1875**. **Sayyid Ahmed Khan** founded the Muhammadan Anglo-Oriental College at **Aligarh** in 1875, later the Aligarh Muslim University; this was the **Aligarh Movement**.\n" +
        "- The first **Singh Sabhas** were formed at **Amritsar in 1873** and at **Lahore in 1879**. They sought to rid Sikhism of **superstitions, caste distinctions and practices seen as non-Sikh**, and promoted education among Sikhs.",
      table: {
        columns: ["Association", "Place", "Year", "Founder or aim"],
        rows: [
          {
            cells: ["Brahmo Sabha (Brahmo Samaj)", "Calcutta", "1828", "Rammohun Roy"],
            pyqExampleId: "12ab4c36-025d-41ad-9a1c-24401273d7a2",
            noteAmber: "Paper II, 14 December 2024: his belief that change was needed explains why he founded it.",
          },
          {
            cells: ["Paramhans Mandali", "Bombay", "1840", "Abolition of caste"],
            pyqExampleId: "e7534513-92bb-4b27-b845-ff234683db69",
            noteAmber: "Paper II, 15 December 2024: founded in 1840, so '1860' makes the statement false.",
          },
          { cells: ["Veda Samaj", "Madras", "1864", "Inspired by the Brahmo Samaj"] },
          { cells: ["Prarthana Samaj", "Bombay", "1867", "Bhakti; spiritual equality of all castes"] },
          { cells: ["Singh Sabhas", "Amritsar, then Lahore", "1873 and 1879", "Rid Sikhism of superstition and caste"] },
          { cells: ["Arya Samaj", "Punjab and north India", "1875", "Dayanand Saraswati"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student writes: 'The first Singh Sabha was formed at Lahore in 1873, and its aim was to spread caste rules among Sikhs.' Correct both parts.",
        steps: [
          "The first Singh Sabha was formed at Amritsar in 1873; Lahore followed in 1879.",
          "The Sabhas sought to rid Sikhism of superstitions and caste distinctions, not to spread them.",
        ],
        answer: "Amritsar in 1873 (Lahore in 1879); they worked to remove caste distinctions and superstitions",
      },
      practiceSet: [
        { prompt: "In which city was the Paramhans Mandali founded?", answer: "Bombay" },
        { prompt: "Which tradition did the Prarthana Samaj follow?", answer: "The bhakti tradition" },
        { prompt: "Who founded the Aligarh college of 1875?", answer: "Sayyid Ahmed Khan" },
        { prompt: "What kind of text critical of caste did Rammohun Roy translate?", answer: "An old Buddhist text" },
      ],
      pyqExampleId: "08303710-1542-44a2-8a1b-5cf1dbde5c4b",
      traps: [
        {
          title: "Amritsar first, then Lahore",
          body: "Amritsar 1873, Lahore 1879. A statement that swaps the cities is false even if the years are right.",
        },
        {
          title: "Brahmo, not Arya",
          body: "The Veda Samaj was inspired by the Brahmo Samaj. The Arya Samaj was founded later.",
        },
        {
          title: "Check every number in a statement",
          body: "The Paramhans Mandali worked for the abolition of caste, but it was founded in 1840. One wrong year makes the whole statement false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhire-below",
      name: "Challenging caste from below: Phule, Ghasidas, Narayana Guru",
      intuition:
        "The strongest attack on caste came from people who suffered under it: they built their own sects, schools and arguments.",
      definition:
        "- During the nineteenth century **Christian missionaries** set up **schools for tribal groups and 'lower'-caste children**. At the same time the **poor left their villages** for jobs in the cities, on plantations and in the army. Many **Mahars**, regarded as untouchable, found jobs in the **Mahar Regiment**.\n" +
        "- During the **First World War** there was a huge demand for **shoes for the armies**. Because of the prejudice against working with leather, it was the **leatherworkers** (from castes treated as untouchable) who supplied them and gained.\n" +
        "- **By the second half of the nineteenth century**, people from **within the non-Brahman castes** began organising movements against caste discrimination and demanded **social equality and justice**. The three movements below are examples.\n" +
        "- The **Satnami movement** in **Central India** was founded by **Ghasidas**, who worked among the **leatherworkers**.\n" +
        "- In eastern Bengal, **Haridas Thakur's Matua** sect worked among **Chandala** cultivators.\n" +
        "- In present-day **Kerala**, **Shri Narayana Guru**, from the **Ezhava** caste, said all humankind belonged to **one caste**: 'one caste, one religion, one god for humankind'.\n" +
        "- **Jyotirao Phule** attacked the Brahmans' claim to be superior because they were **Aryans**. He argued that the Aryans were **outsiders** who subjugated the true children of the land, and that before Aryan rule there was a **golden age** when **warrior-peasants** tilled the land and ruled the Maratha countryside justly. He founded the **Satyashodhak Samaj**. In **1873** he wrote **Gulamgiri** (Slavery), dedicated to the **Americans who had fought to free slaves**, linking the condition of the 'lower' castes with that of black slaves.",
      table: {
        columns: ["Leader or group", "Region", "Worked among or for"],
        rows: [
          {
            cells: ["Ghasidas: Satnami movement", "Central India", "Leatherworkers"],
            pyqExampleId: "b02180ed-c6a2-4b8d-b944-498e27ffc77f",
            noteAmber: "Paper II, 8 February 2026: the Satnami movement was founded by Ghasidas.",
          },
          { cells: ["Haridas Thakur: Matua sect", "Eastern Bengal", "Chandala cultivators"] },
          { cells: ["Shri Narayana Guru", "Kerala", "Ezhavas; one caste for all humankind"] },
          {
            cells: ["Jyotirao Phule: Satyashodhak Samaj", "Maharashtra", "The 'lower' castes; Gulamgiri, 1873"],
            pyqExampleId: "40faee06-1ed9-41fa-a5a3-30b1797f759c",
            noteAmber: "Paper II, August 2023: Gulamgiri was dedicated to the Americans who fought to free slaves.",
          },
          { cells: ["Leatherworkers", "Across India", "Supplied army shoes in the First World War"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Match each leader to the people he worked among: (1) Haridas Thakur, (2) Shri Narayana Guru, (3) Ghasidas. People: Ezhavas, leatherworkers of Central India, Chandala cultivators of Bengal.",
        steps: [
          "Haridas Thakur's Matua sect was in eastern Bengal, among Chandala cultivators.",
          "Narayana Guru was an Ezhava of Kerala; Ghasidas founded the Satnami movement among leatherworkers.",
        ],
        answer: "(1) Chandala cultivators, (2) Ezhavas, (3) leatherworkers of Central India",
      },
      practiceSet: [
        { prompt: "What does the title Gulamgiri mean?", answer: "Slavery" },
        { prompt: "Which association did Jyotirao Phule found?", answer: "The Satyashodhak Samaj" },
        { prompt: "In which regiment did many Mahars find jobs?", answer: "The Mahar Regiment" },
        { prompt: "Who set up schools for tribal and 'lower'-caste children in the nineteenth century?", answer: "Christian missionaries" },
      ],
      pyqExampleId: "2f220bd8-c4fd-41b5-97b7-435cfcad9a0f",
      traps: [
        {
          title: "The leatherworkers gained, not the 'ordinary castes'",
          body: "When war created a demand for shoes, caste prejudice kept others away from leather. A statement that people of ordinary castes rushed to supply shoes is false.",
        },
        {
          title: "Is B an example of A?",
          body: "Two true statements may be linked as general rule and example: the Satnami movement IS an example of non-Brahman castes organising against discrimination.",
        },
        {
          title: "Phule's golden age was before the Aryans",
          body: "Phule, not Periyar or Rammohun Roy, spoke of a golden age of warrior-peasants in the Maratha countryside before Aryan rule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xhire-non-brahman",
      name: "Ambedkar, Periyar and the non-Brahman movement",
      intuition:
        "By the twentieth century the castes that had gained education and wealth turned the Aryan story upside down: the Brahmans, they said, were the outsiders.",
      definition:
        "- **Dr B. R. Ambedkar** was born into a **Mahar** family. In **1927** he started a **temple entry movement** in which his Mahar caste followers took part. He fought caste all his life, and in his later life he **converted to Buddhism** (1956), with a large number of followers.\n" +
        "- **E. V. Ramaswamy Naicker**, called **Periyar**, came from a middle-class family. He joined the Congress but left it in disgust when, at a feast organised by nationalists, the lower castes were made to sit apart from the upper castes. Convinced that untouchables had to fight for their dignity, he founded the **Self Respect Movement**. He argued that untouchables were the true upholders of an original Tamil and Dravidian culture that Brahmans had subjugated.\n" +
        "- The **non-Brahman movement** began in the **early twentieth century**. It came from **non-Brahman castes that had acquired access to education, wealth and influence**.\n" +
        "- It argued that **Brahmans were heirs of Aryan invaders from the north**, who had conquered southern lands from the **original inhabitants: the indigenous Dravidian races**. It also challenged Brahmanical claims to power.",
      table: {
        columns: ["Leader or movement", "Remember"],
        rows: [
          {
            cells: ["Dr B. R. Ambedkar", "Mahar family; temple entry movement, 1927; became a Buddhist"],
            pyqExampleId: "ee44e9fc-1489-43f7-ae01-b039ca0f98b8",
            noteAmber: "Paper II, 15 December 2024: Ambedkar converted to Buddhism.",
          },
          { cells: ["Periyar", "Self Respect Movement; Tamil and Dravidian culture"] },
          { cells: ["Non-Brahman movement: who", "Castes with education, wealth and influence"] },
          {
            cells: ["Non-Brahman movement: argument", "Brahmans descended from Aryan invaders; Dravidians the original people"],
            pyqExampleId: "70dd8020-186c-41ac-9b37-e85d6625e326",
            noteAmber: "Paper II, 14 December 2024: the movement said the DRAVIDIANS, not the Aryans, were indigenous.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "At a feast held by nationalists, a Congress member sees the 'lower' castes made to sit apart from the upper castes. He leaves the Congress in disgust and starts a movement for the dignity of untouchables. Who is he, and what movement did he found?",
        steps: [
          "This is the story of E. V. Ramaswamy Naicker, called Periyar.",
          "Convinced that untouchables had to fight for their dignity, he founded the Self Respect Movement.",
        ],
        answer: "Periyar; the Self Respect Movement",
      },
      practiceSet: [
        { prompt: "Into which caste was Ambedkar born?", answer: "Mahar" },
        { prompt: "Whom did Periyar call the true upholders of the original Tamil and Dravidian culture?", answer: "The untouchables" },
        { prompt: "In which year did Ambedkar start a temple entry movement?", answer: "1927" },
        { prompt: "In which century did the non-Brahman movement begin?", answer: "The early twentieth century" },
      ],
      pyqExampleId: "bc6d20d3-7621-4fec-bf98-3c34fcbdfbfc",
      traps: [
        {
          title: "The Aryans were the outsiders",
          body: "In the non-Brahman argument the Aryans were invaders and the Dravidians indigenous. A statement that the movement called the Aryans indigenous is the reverse.",
        },
        {
          title: "Buddhism, not Jainism or Sikhism",
          body: "Ambedkar converted to Buddhism, which rejects caste hierarchy.",
        },
      ],
    },
  ],
};
