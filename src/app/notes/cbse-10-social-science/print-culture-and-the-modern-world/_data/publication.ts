import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_PC_PUBLICATION_NOTE: SubtopicNote = {
  subtopicName: "New Forms of Publication",
  title: "New Forms of Publication",
  oneLineDefinition:
    "Print brought novels, short stories, cheap pictures and cartoons, gave women and the poor something to read and let them write about their own lives.",
  whyItMatters:
    "15 questions, 12 of them from board papers. Visual culture and Raja Ravi Varma came in 2023, 2025 and 2026. Print and women, or the poor, came in 2024 and 2025. Matching a writer with a book was asked in 2024 and 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxpc-visual-culture",
      name: "A new visual culture",
      intuition:
        "A picture that can be printed by the thousand can hang in the poorest home, and a cartoon can make fun of anyone.",
      definition:
        "- With more presses, **pictures were reproduced in many copies**. New literary forms also grew: novels, lyrics, short stories, essays.\n" +
        "- **Raja Ravi Varma** produced paintings, many from mythology, for mass circulation.\n" +
        "- Poor **wood engravers** set up near letterpresses and worked for print shops.\n" +
        "- Cheap **prints and calendars** from the bazaar decorated homes and shaped ideas about modernity, tradition, religion, politics and culture.\n" +
        "- By the **1870s** cartoons and caricatures appeared: some mocked Western style Indians or showed fear of change; some were **imperial**, others **nationalist**.",
      formula: {
        label: "A visual culture answer",
        latex: "\\text{more presses} \\rightarrow \\text{cheap pictures} \\rightarrow \\text{shaped popular ideas} \\rightarrow \\text{cartoons comment on society}",
      },
      authoredExample: {
        prompt: "What kind of social and political views did caricatures of the late nineteenth century express? (3 marks)",
        steps: [
          "Some ridiculed educated Indians for copying Western tastes and dress.",
          "Others showed a fear of social change, such as upset family roles.",
          "Imperial cartoons mocked nationalists, while nationalist cartoons criticised British rule.",
        ],
        answer: "They mocked Western imitation, feared change and fought over politics",
      },
      selfCheckExample: {
        prompt: "Why could even poor people own printed pictures?",
        steps: ["Prints and calendars were cheap and sold in the bazaar."],
        answer: "They were cheap and easy to buy",
      },
      practiceSet: [
        { prompt: "Where did poor wood engravers set up shop?", answer: "Near the letterpresses, working for print shops" },
        { prompt: "What did the Indian Charivari publish?", answer: "Caricature and satire in the late nineteenth century" },
      ],
      pyqExampleId: "a155b23c-884a-4513-ba9c-80d9c43804ef",
      traps: [
        {
          title: "Ravi Varma called a cartoonist",
          body: "He painted pictures for mass printing, mostly mythological scenes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-women-print",
      name: "Women and print",
      intuition:
        "For many women, reading was forbidden. Some learnt in secret, and later their writing opened others' eyes.",
      definition:
        "- Middle class women read far more. Liberal husbands and fathers taught them or sent them to **schools**; journals carried women's writing and syllabi.\n" +
        "- Conservative families feared it: some Hindus thought a literate girl would be widowed; some Muslims feared Urdu romances.\n" +
        "- **Rashsundari Debi** learnt to read in her kitchen; **Amar Jiban** (**1876**) was the first full length autobiography in Bengali.\n" +
        "- **Hindi** printing grew from the 1870s. **Ram Chaddha** wrote **Istri Dharm Vichar**; the Khalsa Tract Society published cheap booklets.\n" +
        "- In Calcutta's **Battala**, cheap illustrated books reached homes through pedlars.",
      formula: {
        label: "A 5 mark answer on women",
        latex: "\\text{more reading} \\rightarrow \\text{schools and journals} \\rightarrow \\text{opposition} \\rightarrow \\text{rebel readers and writers}",
      },
      authoredExample: {
        prompt: "Why did some families oppose women's education, and how did some women respond? (3 marks)",
        steps: [
          "Conservative Hindus feared a literate girl would be widowed.",
          "Some Muslims feared that Urdu romances would corrupt women.",
          "Rebel women learnt in secret, such as a girl in a north Indian family who taught herself Urdu when allowed only the Arabic Quran.",
        ],
        answer: "Families feared harm from reading, and some women read secretly anyway",
      },
      selfCheckExample: {
        prompt: "Who wrote Amar Jiban and when was it published?",
        steps: ["Rashsundari Debi wrote it; it came out in 1876."],
        answer: "Rashsundari Debi, 1876",
      },
      practiceSet: [
        { prompt: "What did Istri Dharm Vichar teach?", answer: "How women could be obedient wives" },
        { prompt: "Who condemned men for withholding education from women in 1926?", answer: "Begum Rokeya Sakhawat Hossein" },
      ],
      pyqExampleId: "b6ab0424-4fd7-4313-91db-754622a400de",
      traps: [
        {
          title: "All print for women seen as freeing",
          body: "Some booklets, like Istri Dharm Vichar, taught obedience.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxpc-poor-caste",
      name: "Print, the poor and caste",
      intuition:
        "Cheap books and libraries brought print to poor readers, and writers used it to attack caste and unfair work.",
      definition:
        "- Very cheap small books were sold at crossroads in **Madras** towns. **Public libraries** came from the early twentieth century; rich patrons set them up for prestige.\n" +
        "- **Jyotiba Phule:** **Gulamgiri** (**1871**). **B.R. Ambedkar** and **E.V. Ramaswamy Naicker** (Periyar) wrote on caste.\n" +
        "- **Kashibaba**, a Kanpur millworker: **Chhote Aur Bade Ka Sawal** (**1938**), on caste and class.\n" +
        "- **Sudarshan Chakr** (another Kanpur millworker): poems collected as **Sacchi Kavitayan**.\n" +
        "- Bangalore millworkers set up libraries by the 1930s to educate themselves.",
      formula: {
        label: "Print and the poor",
        latex: "\\text{cheap books} + \\text{libraries} + \\text{writing on caste and class}",
      },
      authoredExample: {
        prompt: "How did libraries help poor readers, and why did rich people pay for them? (2 marks)",
        steps: [
          "Public libraries widened access to books, mostly in towns and some prosperous villages.",
          "For rich local patrons, founding a library was a way of gaining prestige.",
        ],
        answer: "Libraries opened books to more people and brought patrons respect",
      },
      selfCheckExample: {
        prompt: "Match: Gulamgiri, Chhote Aur Bade Ka Sawal, Sacchi Kavitayan.",
        steps: ["Gulamgiri is Jyotiba Phule's.", "Chhote Aur Bade Ka Sawal is Kashibaba's.", "Sacchi Kavitayan collects Sudarshan Chakr's poems."],
        answer: "Phule, Kashibaba and Sudarshan Chakr in that order",
      },
      practiceSet: [
        { prompt: "By what other name is E.V. Ramaswamy Naicker known?", answer: "Periyar" },
        { prompt: "Why did social reformers sponsor millworkers' libraries?", answer: "To cut excessive drinking, spread literacy and sometimes spread nationalism" },
      ],
      pyqExampleId: "5991cc83-0131-4c8b-a14a-233108baac90",
      traps: [
        {
          title: "Amar Jiban given to Phule",
          body: "Phule wrote Gulamgiri. Amar Jiban is Rashsundari Debi's.",
        },
      ],
    },
  ],
};
