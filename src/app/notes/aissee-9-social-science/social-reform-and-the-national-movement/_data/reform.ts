import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NM_REFORM_NOTE: SubtopicNote = {
  subtopicName: "Social and Religious Reform",
  title: "Social and Religious Reform",
  oneLineDefinition:
    "In the nineteenth and early twentieth centuries reformers fought sati, child marriage and caste injustice and worked for widow remarriage and girls' education, and women began to write about their own lives.",
  whyItMatters:
    "Five questions are on this page. Three ask which reformer or law stood for what (sati, Back to the Vedas, the year of the Child Marriage Restraint Act) and two ask about women who wrote (Pandita Ramabai and Rashsundari Devi's Amar Jiban).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9nmre-reformers",
      name: "Reformers and their causes",
      intuition:
        "Each reformer is remembered for one big cause and one organisation. Learn them as pairs: the person, the cause, and the society they founded.",
      definition:
        "- **Raja Rammohan Roy** founded the **Brahmo Sabha** (later the Brahmo Samaj) and campaigned against **sati**, which was banned in **1829**.\n" +
        "- **Ishwarchandra Vidyasagar** worked for **widow remarriage**; a law allowed it in **1856**.\n" +
        "- **Swami Dayanand Saraswati** founded the **Arya Samaj** in **1875** and gave the call **Back to the Vedas**.\n" +
        "- **Jyotirao Phule** founded the **Satyashodhak Samaj** and wrote **Gulamgiri** against caste injustice. With **Savitribai Phule** he opened schools for girls.\n" +
        "- **Shri Narayana Guru** of Kerala preached one caste, one religion, one god for humankind. **Swami Vivekananda** founded the **Ramakrishna Mission**.\n" +
        "- The **Child Marriage Restraint Act** (the **Sarda Act**) was passed in **1929**.",
      table: {
        columns: ["Reformer", "Remembered for"],
        rows: [
          { cells: ["Raja Rammohan Roy", "Campaign against sati; Brahmo Sabha"] },
          { cells: ["Ishwarchandra Vidyasagar", "Widow remarriage"] },
          { cells: ["Swami Dayanand Saraswati", "Arya Samaj (1875); Back to the Vedas"] },
          { cells: ["Jyotirao Phule", "Satyashodhak Samaj; the book Gulamgiri"] },
          { cells: ["Shri Narayana Guru", "One caste, one religion, one god"] },
          { cells: ["Swami Vivekananda", "Ramakrishna Mission"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which reformer is remembered most for working for the remarriage of widows?",
        steps: ["Ishwarchandra Vidyasagar led the campaign for widow remarriage, allowed by law in 1856."],
        answer: "Ishwarchandra Vidyasagar",
      },
      practiceSet: [
        { prompt: "Who wrote the book Gulamgiri?", answer: "Jyotirao Phule" },
        { prompt: "In which year was sati banned?", answer: "1829" },
        { prompt: "Who founded the Arya Samaj?", answer: "Swami Dayanand Saraswati" },
        { prompt: "By what other name is the Child Marriage Restraint Act known?", answer: "The Sarda Act" },
      ],
      pyqExampleId: "bbe51751-be14-414e-94ca-8015ff88fad9",
      traps: [
        {
          title: "Sati is Rammohan Roy, widows are Vidyasagar",
          body: "Rammohan Roy campaigned against sati. Vidyasagar is known for widow remarriage.",
        },
        {
          title: "Back to the Vedas is the Arya Samaj",
          body: "The call Back to the Vedas came from Swami Dayanand Saraswati, not Rammohan Roy or Jyotirao Phule.",
        },
        {
          title: "The Sarda Act is from 1929",
          body: "The Child Marriage Restraint Act was passed in 1929, not 1926, 1927 or 1928.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9nmre-women",
      name: "Women who wrote and fought",
      intuition:
        "For a long time women were kept from reading. Some learnt in secret, and their books told the world, for the first time in their own words, how women lived.",
      definition:
        "- **Pandita Ramabai** was a great **scholar of Sanskrit**. She felt Hinduism was oppressive towards women and founded a **widows' home at Poona**.\n" +
        "- **Rashsundari Devi**, a housewife in Bengal, learnt to read in secret and wrote **Amar Jiban** (1876), the first full autobiography in Bengali.\n" +
        "- **Tarabai Shinde** wrote **Stripurushtulana**, comparing the lives of women and men.\n" +
        "- **Begum Rokeya Sakhawat Hossain** started schools for Muslim girls in Patna and Calcutta and wrote **Sultana's Dream**.\n" +
        "- **Savitribai Phule** taught in the girls' schools she started with Jyotirao Phule.",
      table: {
        columns: ["Woman", "Known for"],
        rows: [
          { cells: ["Pandita Ramabai", "Sanskrit scholar; a widows' home at Poona"] },
          { cells: ["Rashsundari Devi", "Amar Jiban, an autobiography in Bengali"] },
          { cells: ["Tarabai Shinde", "Stripurushtulana"] },
          { cells: ["Begum Rokeya Sakhawat Hossain", "Schools for Muslim girls; Sultana's Dream"] },
          { cells: ["Savitribai Phule", "Teaching in schools for girls"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who wrote the book Stripurushtulana?",
        steps: ["Stripurushtulana, comparing women and men, was written by Tarabai Shinde."],
        answer: "Tarabai Shinde",
      },
      practiceSet: [
        { prompt: "Who wrote Sultana's Dream?", answer: "Begum Rokeya Sakhawat Hossain" },
        { prompt: "In which city did Pandita Ramabai found a home for widows?", answer: "Poona (Pune)" },
        { prompt: "In which language is the autobiography Amar Jiban written?", answer: "Bengali" },
        { prompt: "Which woman taught in the girls' schools started by Jyotirao Phule?", answer: "Savitribai Phule" },
      ],
      pyqExampleId: "71828c72-71d8-4763-b36a-c2f8ef46e8b1",
      traps: [
        {
          title: "Amar Jiban is Rashsundari Devi's",
          body: "Amar Jiban is Rashsundari Devi's life story. Tarabai Shinde wrote Stripurushtulana and Begum Rokeya wrote Sultana's Dream.",
        },
        {
          title: "The Sanskrit scholar was a woman",
          body: "Pandita Ramabai, a woman, was the great Sanskrit scholar who spoke against the treatment of women.",
        },
      ],
    },
  ],
};
