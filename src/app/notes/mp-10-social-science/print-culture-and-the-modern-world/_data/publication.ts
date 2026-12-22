import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_PC_PUBLICATION_NOTE: SubtopicNote = {
  subtopicName: "New Forms of Publication",
  title: "New Forms of Publication",
  oneLineDefinition:
    "Print in nineteenth-century India brought novels, short stories, cheap pictures and cartoons, and it let women and the poor read and write about their own lives.",
  whyItMatters:
    "2 questions, both two-mark answers: the names of famous nineteenth-century writers (2023, answered with the women writers the book names) and the effects of print on women (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxpc-women-print",
      name: "Women as readers and writers",
      intuition:
        "Imagine being kept at home and told not to read. Then a book reaches you, written by a woman about a life like yours. Print gave women both: something to read, and a way to be heard.",
      definition:
        "- **Women readers:** in middle-class homes women's reading grew a lot. Liberal husbands and fathers taught women at home and sent them to the women's schools set up in cities and towns after the mid-nineteenth century.\n" +
        "- Many journals carried writing by women, explained why women should be educated, and gave a syllabus for schooling at home.\n" +
        "- **Not every family agreed:** conservative Hindus believed a literate girl would be widowed, and Muslims feared that Urdu romances would corrupt educated women. Some girls learnt to read in secret.\n" +
        "- **Women writers:** they wrote about how women were kept at home, kept ignorant and treated unjustly.\n" +
        "- Hindi printing began seriously only from the **1870s**, and much of it was for the education of women. In the early twentieth century, journals for women discussed education, widowhood, widow remarriage and the national movement.\n" +
        "- In Europe, too, women were important readers of nineteenth-century novels, and some of the best-known novelists were women.",
      table: {
        columns: ["Writer", "Where and when", "What to remember"],
        rows: [
          { cells: ["Jane Austen, the Bronte sisters, George Eliot", "Europe, nineteenth century", "Novelists whose writing defined a new type of woman with will and the power to think"] },
          { cells: ["Rashsundari Debi", "East Bengal; book published 1876", "Learnt to read secretly in her kitchen; wrote Amar Jiban, the first full-length autobiography in Bengali"] },
          { cells: ["Kailashbashini Debi", "Bengal, from the 1860s", "Wrote about women kept at home, in ignorance and forced into hard domestic work"] },
          { cells: ["Tarabai Shinde and Pandita Ramabai", "Present-day Maharashtra, 1880s", "Wrote with anger about the miserable lives of upper-caste Hindu women, especially widows"] },
          { cells: ["Begum Rokeya Sakhawat Hossein", "Bengal, 1926", "Condemned men for keeping education from women in the name of religion"] },
        ],
      },
      practiceSet: [
        { prompt: "Which book did Rashsundari Debi write?", answer: "Amar Jiban, her autobiography" },
        { prompt: "Name two women who wrote about the lives of upper-caste Hindu widows in the 1880s.", answer: "Tarabai Shinde and Pandita Ramabai" },
        { prompt: "From which decade did Hindi printing begin seriously?", answer: "The 1870s" },
      ],
      pyqExampleId: "465dcaac-3b98-4c21-9081-765467ee2d94",
      traps: [
        {
          title: "Writers with no work named",
          body: "Name a writer WITH her work or theme: Rashsundari Debi and Amar Jiban, Tarabai Shinde on widows. A bare list of names is a thin answer.",
        },
        {
          title: "Amar Jiban as a novel",
          body: "Amar Jiban is an AUTOBIOGRAPHY, the first full-length one in Bengali, published in 1876.",
        },
        {
          title: "Only the good side",
          body: "For the effects of print on women, a full answer can also say that conservative families opposed women's reading, and some women learnt in secret.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxpc-poor-print",
      name: "New kinds of writing, and print for the poor",
      intuition:
        "Print gave every reader something of their own: a novel about lives like theirs, a cheap picture for the wall, and, for the poor, small books and libraries that opened the world of reading.",
      definition:
        "**New forms:**\n" +
        "- The **novel**, which grew up in Europe, soon took Indian forms. Lyrics, short stories and essays on social and political matters also came in.\n" +
        "- **Visual culture:** painters like **Raja Ravi Varma** made images for mass circulation. Cheap prints and calendars could be bought even by the poor.\n" +
        "- By the **1870s**, **caricatures and cartoons** in journals and newspapers commented on social and political issues.\n" +
        "**Print and the poor:**\n" +
        "- Very cheap small books were sold at crossroads in nineteenth-century **Madras** towns.\n" +
        "- **Public libraries** were set up from the early twentieth century, mostly in cities and towns.\n" +
        "- Writers on caste: **Jyotiba Phule** wrote **Gulamgiri (1871)**; later **B.R. Ambedkar** and **Periyar** (E.V. Ramaswamy Naicker) wrote powerfully on caste.\n" +
        "- **Kashibaba**, a Kanpur millworker, published **Chhote Aur Bade Ka Sawal (1938)** on the links between caste and class exploitation.",
      authoredExample: {
        prompt: "What did the spread of print in nineteenth-century India mean to poor people? Give two points.",
        steps: [
          "Point 1: Books reached them cheaply. Very cheap small books were sold at crossroads in Madras towns, and public libraries came up from the early twentieth century.",
          "Point 2: The poor found a voice against injustice. Jyotiba Phule wrote Gulamgiri (1871) on the caste system, and the millworker Kashibaba wrote on caste and class exploitation.",
        ],
        answer: "Cheap books and libraries let the poor read, and printed writing on caste and work gave them a voice.",
      },
      selfCheckExample: {
        prompt: "Name two new kinds of reading or pictures that print brought to Indian readers by the late nineteenth century.",
        steps: [
          "Writing: the novel took Indian forms, along with lyrics, short stories and essays.",
          "Pictures: Raja Ravi Varma's images were printed for mass circulation, and cartoons appeared in journals by the 1870s.",
        ],
        answer: "Novels and short stories, and printed pictures such as Ravi Varma's images and cartoons.",
      },
      practiceSet: [
        { prompt: "Who wrote Gulamgiri?", answer: "Jyotiba Phule (1871)" },
        { prompt: "Which painter produced images for mass circulation in India?", answer: "Raja Ravi Varma" },
        { prompt: "By which decade were cartoons appearing in Indian journals and newspapers?", answer: "The 1870s" },
      ],
      traps: [
        {
          title: "Phule and Ambedkar in the same period",
          body: "Phule's Gulamgiri came in 1871, in the nineteenth century. Ambedkar and Periyar wrote in the TWENTIETH century.",
        },
        {
          title: "Kashibaba as a poet's pen name",
          body: "Kashibaba was a Kanpur millworker who wrote Chhote Aur Bade Ka Sawal. Sudarshan Chakr was the pen name of a different Kanpur millworker, a poet.",
        },
      ],
    },
  ],
};
