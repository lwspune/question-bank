import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_REFORM_NOTE: SubtopicNote = {
  subtopicName: "Social and Religious Reform Movements",
  title: "Social and Religious Reform Movements",
  oneLineDefinition:
    "The reformers of the nineteenth and early twentieth centuries: the Brahmo line from Ram Mohan Roy to the Prarthana Samaj, the people who fought for women's education and against child marriage, and the movements against caste from Phule to Ambedkar.",
  whyItMatters:
    "This page holds 10 questions and every one pairs a person with a society, a place or a cause. Seven of them are about people or societies of Maharashtra (Pune, Bombay, Mahad), so learn the Maharashtra names on all three tables first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmorf-brahmo",
      name: "The Brahmo line and the Prarthana Samaj",
      intuition:
        "One idea, the worship of a single formless God, passed from Ram Mohan Roy's small circle to a society in Bengal and then to a sister society in Bombay. RRB asks the founder and the year at each step.",
      definition:
        "In time order:\n" +
        "- **Atmiya Sabha (1815)**, **Calcutta**: founded by **Raja Ram Mohan Roy** (some books give 1814). It was the seed of the Brahmo movement.\n" +
        "- **Brahmo Sabha (1828)**: also Ram Mohan Roy's; it became the **Brahmo Samaj**. He opposed **sati**, which Lord William Bentinck banned in **1829**.\n" +
        "- **Tattvabodhini Sabha (1839)**: founded by **Debendranath Tagore**, who later revived and led the Brahmo Samaj.\n" +
        "- **Prarthana Samaj (1867)**, **Bombay**: founded by **Atmaram Pandurang**, with **M. G. Ranade** and **R. G. Bhandarkar** as its leading members. It worked through education and reform rather than a new creed.\n\n" +
        "Do not file **Dayananda Saraswati** here: he founded the **Arya Samaj** (Bombay, 1875) and called for a return to the Vedas.",
      table: {
        columns: ["Society", "Year", "Founder", "City"],
        rows: [
          { cells: ["Atmiya Sabha", "1815", "Raja Ram Mohan Roy", "Calcutta"], pyqExampleId: "a576b44a-4d34-44c1-add2-e70befa1852d" },
          { cells: ["Brahmo Sabha (Brahmo Samaj)", "1828", "Raja Ram Mohan Roy", "Calcutta"], pyqExampleId: "91b04fd1-ba02-4fa1-971a-ae1b600c5e93" },
          { cells: ["Tattvabodhini Sabha", "1839", "Debendranath Tagore", "Calcutta"] },
          { cells: ["Prarthana Samaj", "1867", "Atmaram Pandurang", "Bombay"], pyqExampleId: "f93039d3-05c5-4142-b5b3-971d64f979f5" },
          { cells: ["Arya Samaj", "1875", "Dayananda Saraswati", "Bombay"] },
        ],
      },
      pyqExampleId: "91b04fd1-ba02-4fa1-971a-ae1b600c5e93",
      selfCheckExample: {
        prompt: "Debendranath Tagore is offered as the founder of the Prarthana Samaj. Why is that wrong, and which society did he found?",
        steps: [
          "The Prarthana Samaj was founded in Bombay in 1867 by Atmaram Pandurang.",
          "Debendranath Tagore worked in Bengal: he founded the Tattvabodhini Sabha and led the Brahmo Samaj.",
        ],
        answer: "It was Atmaram Pandurang's; Debendranath Tagore founded the Tattvabodhini Sabha (1839).",
      },
      practiceSet: [
        { prompt: "In which year did Raja Ram Mohan Roy found the Brahmo Sabha?", answer: "1828" },
        { prompt: "Who founded the Tattvabodhini Sabha?", answer: "Debendranath Tagore" },
        { prompt: "Which reformer founded the Arya Samaj?", answer: "Swami Dayananda Saraswati" },
        { prompt: "Which Governor-General banned sati in 1829?", answer: "Lord William Bentinck" },
      ],
      traps: [
        {
          title: "1815 for the Atmiya Sabha, 1828 for the Brahmo Sabha",
          body: "Both are Ram Mohan Roy's and both are in Calcutta, so RRB tests the year. A statement giving the Atmiya Sabha a date in the 1820s is the false one.",
        },
        {
          title: "Bengal names do not belong in Bombay",
          body: "The Prarthana Samaj is a **Bombay** society. A Bengal reformer (Debendranath Tagore, Keshab Chandra Sen, Vidyasagar) in a list of its members is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmorf-women",
      name: "Reformers for women",
      intuition:
        "Each of these reformers is known for one fight: girls' schools, a society for women, a law against child marriage. RRB names the fight and asks the person.",
      definition:
        "The people and their causes:\n" +
        "- **Savitribai Phule**: with **Jyotirao Phule** she opened a **school for girls** at **Bhide Wada, Pune**, in **1848**. She is called India's first woman teacher and the **Mother of Indian Feminism**.\n" +
        "- **Ishwar Chandra Vidyasagar**: his campaign led to the **Hindu Widows' Remarriage Act, 1856**.\n" +
        "- **Pandita Ramabai**: founded the **Arya Mahila Samaj** at **Pune** in **1882** and the **Sharada Sadan**, a home for widows, in 1889.\n" +
        "- **Behramji Malabari**, a Parsi reformer: his campaign against **child marriage** led to the **Age of Consent Act, 1891**, which raised the age of consent for girls from 10 to 12.",
      table: {
        columns: ["Reformer", "Known for"],
        rows: [
          { cells: ["Savitribai Phule", "Girls' school at Pune, 1848; Mother of Indian Feminism"], pyqExampleId: "d389b099-11a9-4c8d-ac47-52453a27e51b" },
          { cells: ["Ishwar Chandra Vidyasagar", "Widow remarriage, Act of 1856"] },
          { cells: ["Pandita Ramabai", "Arya Mahila Samaj, 1882; Sharada Sadan"], pyqExampleId: "5621120f-7521-4fa6-bb56-5f3ed8afa456" },
          { cells: ["Behramji Malabari", "Against child marriage; Age of Consent Act, 1891"], pyqExampleId: "b842d0ba-c07a-4561-85c6-ea1115378c45" },
        ],
      },
      pyqExampleId: "b842d0ba-c07a-4561-85c6-ea1115378c45",
      selfCheckExample: {
        prompt: "Which reformer's campaign led to the Hindu Widows' Remarriage Act, and in which year was it passed?",
        steps: ["The widow remarriage campaign was led by Ishwar Chandra Vidyasagar in Bengal.", "The Act was passed in 1856."],
        answer: "Ishwar Chandra Vidyasagar; 1856.",
      },
      practiceSet: [
        { prompt: "Where in Pune did the Phules open their school for girls in 1848?", answer: "Bhide Wada" },
        { prompt: "Which reformer founded the Sharada Sadan for widows?", answer: "Pandita Ramabai" },
        { prompt: "Which law of 1891 followed Behramji Malabari's campaign?", answer: "The Age of Consent Act" },
      ],
      traps: [
        {
          title: "Malabari is child marriage, not sati",
          body: "Sati was banned in **1829**, long before Malabari. His cause was **child marriage**, and the law it brought was the Age of Consent Act of **1891**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmorf-caste",
      name: "Against caste: Phule, Ambedkar and Periyar",
      intuition:
        "From Phule in the 1870s to Ambedkar in the 1920s, the fight against untouchability ran through Maharashtra, with Periyar carrying it in the south. Each leader has a society and a protest with a year.",
      definition:
        "In time order:\n" +
        "- **Jyotirao Phule**: founded the **Satyashodhak Samaj** (Society of Truth Seekers) at **Pune** on 24 September **1873**, for the rights of the lower castes. He wrote **Gulamgiri** the same year.\n" +
        "- **Dr B. R. Ambedkar**: founded the **Bahishkrit Hitakarini Sabha** in **Bombay** in **1924**, for the education and uplift of the depressed classes. In **1927** he led the **Mahad Satyagraha** for the right of Dalits to draw water from the public **Chavdar tank**.\n" +
        "- **The Mahar movement**: the struggle of the Mahar community of Maharashtra, led above all by Ambedkar, against untouchability and for social equality. It was a social and political movement, not a tribal or peasant revolt.\n" +
        "- **E. V. Ramasamy (Periyar)**: launched the **Self-Respect Movement** in **Tamil Nadu** in **1925**. He also took part in the **Vaikom Satyagraha** (1924) in Kerala.",
      table: {
        columns: ["Leader", "Society or protest", "Year", "Place"],
        rows: [
          { cells: ["Jyotirao Phule", "Satyashodhak Samaj", "1873", "Pune"], pyqExampleId: "772528d8-7cb7-4a85-a495-63ac8b687270" },
          { cells: ["B. R. Ambedkar", "Bahishkrit Hitakarini Sabha", "1924", "Bombay"], pyqExampleId: "5cdd20cd-e861-453f-b29e-8d1a837036c3" },
          { cells: ["B. R. Ambedkar", "Mahad Satyagraha", "1927", "Mahad, Maharashtra"], pyqExampleId: "a2ffc81b-cfb9-476a-b0e1-3c4c5138bff6" },
          { cells: ["E. V. Ramasamy (Periyar)", "Self-Respect Movement", "1925", "Tamil Nadu"] },
          { cells: ["K. Kelappan", "Guruvayur Satyagraha", "1931", "Kerala"] },
        ],
      },
      pyqExampleId: "139f6475-f2bc-424f-a086-fea08408bde0",
      selfCheckExample: {
        prompt: "Name the movement Periyar launched in 1925 and the region where it worked.",
        steps: ["Periyar's own movement was the Self-Respect Movement.", "It worked among the non-Brahmin castes of the Tamil region."],
        answer: "The Self-Respect Movement, in Tamil Nadu.",
      },
      practiceSet: [
        { prompt: "Which book did Jyotirao Phule write in 1873?", answer: "Gulamgiri" },
        { prompt: "In which year did Dr Ambedkar found the Bahishkrit Hitakarini Sabha?", answer: "1924" },
        { prompt: "For the use of which tank was the Mahad Satyagraha fought?", answer: "The Chavdar tank" },
        { prompt: "Who led the Guruvayur Satyagraha in Kerala?", answer: "K. Kelappan" },
      ],
      traps: [
        {
          title: "Phule's Samaj, Ambedkar's Sabha",
          body: "The **Satyashodhak Samaj (1873)** is **Phule's**. The **Bahishkrit Hitakarini Sabha (1924)** is **Ambedkar's**. Phule died in 1890, so he cannot be the answer to any event of the 1920s.",
        },
        {
          title: "Mahad is a protest, not a riot or a revolt",
          body: "The Mahad Satyagraha was a peaceful assertion of a civil right (water from a public tank). An option calling the Mahar movement a peasant or tribal uprising is wrong.",
        },
      ],
    },
  ],
};
