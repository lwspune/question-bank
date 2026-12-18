import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_HI_HM_SOURCES_NOTE: SubtopicNote = {
  subtopicName: "Sources of History, their Conservation and Preservation",
  title: "Sources of History: The Work of Conserving Them and the Training It Needs",
  oneLineDefinition:
    "The tasks involved in caring for oral, written and material sources of history, and the training a person needs for each.",
  whyItMatters:
    "Five questions, four of them from board papers. The reason \"only trained persons who are duly qualified can take up the work of conservation and preservation\" came in 2024, 2025 and 2026, and the training needed to study written sources was asked in detail in 2020.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sshhm-trained-persons",
      name: "Why only trained persons can do this work",
      intuition:
        "An old letter or a copper plate is one of a kind. A wrong chemical or a careless hand can destroy it for ever, so it must be handled only by someone trained to do it.",
      definition:
        "**Institutes like libraries, museums and archives** conserve and preserve our historical heritage. They exhibit important specimens, publish research journals, pamphlets, leaflets and posters, and store what is not exhibited after the necessary treatments, for researchers.\n\n" +
        "**Why only trained persons who are duly qualified can do this work:**\n" +
        "- Each step, **collecting** sources, creating their **records and indexes**, and **exhibiting** manuscripts, old books and artefacts after the **necessary treatments**, requires **very careful handling and management**.\n" +
        "- Collected documents go through **mechanical and chemical processes of cleaning**, and their **historical value** has to be ascertained.\n" +
        "- So the work needs people with **specific skills**: knowledge of scripts like **Brahmi, Modi and Persian**, of **paper, ink and colours**, of the **stones and metals** used for inscriptions, and of the **equipment and chemicals** used in cleaning and conservation.",
      table: {
        columns: ["Step in the work", "Why care is needed"],
        rows: [
          { cells: ["Collecting sources", "Each document or artefact is rare and fragile"] },
          { cells: ["Records and indexes", "The collection must be traceable and usable"] },
          { cells: ["Cleaning and treatment", "Mechanical and chemical processes need trained hands"] },
          { cells: ["Exhibiting", "Only after the necessary treatments, with careful handling"] },
        ],
      },
      pyqExampleId: "01e24b22-1381-4e0a-ace7-8999ccb64af3",
      selfCheckExample: {
        prompt: "Name three things that libraries, museums and archives do with the heritage they hold.",
        steps: [
          "They choose important specimens and exhibit them.",
          "They publish research journals, pamphlets, leaflets and posters.",
          "They store what is not exhibited, after treatment, and give it to researchers when needed.",
        ],
        answer: "They exhibit important specimens, publish journals and pamphlets, and store treated documents for researchers.",
      },
      practiceSet: [
        { prompt: "Name three scripts a person conserving written sources should know.", answer: "Brahmi, Modi and Persian" },
        { prompt: "What processes are used to clean collected documents?", answer: "Mechanical and chemical processes of cleaning" },
        { prompt: "Which three institutes conserve and preserve historical heritage?", answer: "Libraries, museums and archives" },
      ],
      traps: [
        {
          title: "Name the steps, then the skills",
          body: "The reason has two halves: every **step** (collecting, indexing, treating, exhibiting) needs careful handling, and so the work needs **specific skills**. Give both, then the conclusion: only trained, qualified persons can do it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sshhm-training",
      name: "Tasks and training for each kind of source",
      intuition:
        "A folk song, a Modi letter and a stone tool each need a different expert. The book lists the tasks for each kind of source and the training that goes with it.",
      definition:
        "**1. Oral sources:** collecting and compiling **folk songs and folk tales**; classifying, analysing and interpreting them; publishing the research.\n" +
        "Training: sociology and anthropology; social psychology; mythology and linguistics; library science and information technology; history and historical research method; writing research reports and articles.\n\n" +
        "**2. Written sources:** collecting coins and copper plates with inscriptions, official records, personal letters and diaries, old books, manuscripts, pictures and photographs; mechanical and chemical cleaning; ascertaining historical value; exhibiting selected documents; publishing edited documents and research reports.\n" +
        "Training:\n" +
        "- knowledge of scripts like **Brahmi, Modi, Persian** and their development;\n" +
        "- basic knowledge of the **social organisation, traditions, literature, culture, dynasties and administrative systems** of past societies;\n" +
        "- knowledge of **schools and styles of painting and sculpture**;\n" +
        "- knowledge of **types of paper, ink and colours**;\n" +
        "- knowledge of the **stones and metals** used for inscriptions;\n" +
        "- knowledge of the **equipment and chemicals** for cleaning, conservation and preservation;\n" +
        "- approaches to managing **exhibitions** in museum galleries, and **information technology**;\n" +
        "- writing **research reports and articles**.\n\n" +
        "**3. Material sources:** collecting artefacts, classifying them by date and type, indexing; cleaning; exhibiting artefacts or replicas; classifying and exhibiting **fossils** of plants and animals. Training includes **archaeological method and theory**, the regional sources of stones, minerals, metals and clay, and skills of making **replicas**.",
      table: {
        columns: ["Source", "Key task", "Key training"],
        rows: [
          { cells: ["Oral", "Collect folk songs and folk tales", "Sociology, anthropology, mythology, linguistics"] },
          { cells: ["Written", "Clean, value and publish documents", "Scripts (Brahmi, Modi, Persian); paper, ink and colours"] },
          { cells: ["Material", "Classify artefacts and fossils; make replicas", "Archaeological method; materials and their chemistry"] },
        ],
      },
      pyqExampleId: "68909da0-9cc1-4b0f-a907-7a7da62510cd",
      selfCheckExample: {
        prompt: "A team is collecting folk songs of a village. Name two subjects its members should be trained in.",
        steps: [
          "Folk songs are oral sources of history.",
          "Training for oral sources includes sociology and anthropology, and mythology and linguistics.",
        ],
        answer: "Any two: sociology and anthropology, social psychology, mythology and linguistics, historical research method.",
      },
      practiceSet: [
        { prompt: "Name two kinds of oral sources of history.", answer: "Folk songs and folk tales" },
        { prompt: "What skill is needed for exhibiting replicas of artefacts and fossils?", answer: "Knowledge and skills of making replicas (models)" },
        { prompt: "Which kind of source includes copper plates and personal diaries?", answer: "Written sources" },
      ],
      traps: [
        {
          title: "Training for written sources is the book's list",
          body: "In \"what training is required to study written sources\", write the book's points: **scripts**, **past societies**, **painting and sculpture styles**, **paper, ink and colours**, **stones and metals**, **cleaning chemicals**, **exhibition management** and **writing reports**. Do not mix in the oral or material lists.",
        },
      ],
    },
  ],
};
