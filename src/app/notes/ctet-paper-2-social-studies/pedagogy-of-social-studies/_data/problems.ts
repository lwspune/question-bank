import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_PROBLEMS_NOTE: SubtopicNote = {
  subtopicName: "Problems of Teaching Social Studies",
  title: "Problems of Teaching Social Studies",
  oneLineDefinition:
    "Social science is held back by wrong beliefs about it and by a load of facts to memorise; a teacher answers with sound maxims, better resources, and care on sensitive topics so that every child is included.",
  whyItMatters:
    "11 questions, from six of the eight Paper II sittings (August 2023, January 2024, both December 2024 sittings, 8 February 2026 and 1 March 2026). The papers ask which common beliefs about social science are misconceptions, how to reduce curricular load, which maxims and resources help, and how to teach marginalisation or include a child with a disability.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpspr-misconceptions",
      name: "Misconceptions about social science and curricular load",
      intuition:
        "Many people think social science is a 'soft' subject of dates and names. That belief is the first problem a teacher has to fight.",
      definition:
        "- Common **misconceptions**: social science is **non-utilitarian**; the natural sciences are **superior**; it only rewards the **memorisation** of superfluous facts; its only job outlet is **academics**. All four are wrong. Social science graduates work in law, administration, journalism, policy, business and many other fields.\n" +
        "- In India social science is often linked **more with girls than boys**, while science and mathematics are pushed on boys. This comes from a **patriarchal, gender-biased** view that ranks subjects and careers by gender.\n" +
        "- Much of the **curricular load** comes from memorising facts. Reduce it by **shifting the focus to comprehension** and **conceptual clarity**. Skipping topics because of exam directives, or because the teacher is unfamiliar with a theme, narrows learning and does not reduce the real load.",
      table: {
        columns: ["Belief", "The truth"],
        rows: [
          { cells: ["Social science is not useful", "It builds the skills needed to understand and work in society"] },
          { cells: ["The natural sciences are superior", "Neither is superior; each has its own value"] },
          { cells: ["Social science rewards memorising facts", "It is meant to build understanding and inquiry"] },
          {
            cells: ["Its only job option is in academics", "Graduates work in law, administration, journalism, policy and business"],
            pyqExampleId: "f6a835aa-4c07-497d-8ebb-7646fd78a068",
            noteAmber: "Paper II, August 2023: all four beliefs are misconceptions.",
          },
          {
            cells: ["Skip topics to reduce the load", "Reduce memorisation; focus on comprehension and concepts"],
            pyqExampleId: "97f27732-3d59-4dcf-a1b9-68fb763538ac",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A parent tells his son, 'Take science after Class 10; social science is for students who cannot do maths.' Which misconception does this show?",
        steps: [
          "He ranks the natural sciences above social science.",
          "He also treats social science as a subject for weaker students.",
        ],
        answer: "That the natural sciences are superior and social science is for weak students",
      },
      practiceSet: [
        { prompt: "Is the only career open to social science students a career in academics?", answer: "No. They work in law, administration, journalism, policy, business and many other fields." },
        { prompt: "Name two ways to reduce the curricular load of social science.", answer: "Less stress on memorising facts with a focus on comprehension, and a focus on conceptual clarity." },
        { prompt: "Does skipping topics because of exam directives reduce the real load?", answer: "No. It narrows learning without touching the cause of the load." },
        { prompt: "Is it true that social science is a non-utilitarian subject?", answer: "No. That is a common misconception." },
      ],
      pyqExampleId: "cde904b0-200e-4037-83fc-11ff11cf8db7",
      traps: [
        {
          title: "All of them can be misconceptions",
          body: "Non-utilitarian, inferior to the natural sciences, a subject of memorised facts, a subject with only academic jobs: all four are misconceptions. Do not drop one of them as 'true'.",
        },
        {
          title: "Skipping is not lightening",
          body: "An option that reduces load by skipping topics on exam directives or the teacher's unfamiliarity is wrong. Comprehension and conceptual clarity reduce load.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpspr-remedies",
      name: "Maxims, resources and action research",
      intuition:
        "Start from what the child knows and can see, then move step by step to what is new and abstract.",
      definition:
        "- **Maxims of teaching** help overcome the difficulties of social science: from **known to unknown**, from **simple to complex**, from **specific (particular) to general**, from **concrete to abstract**, and from **analysis to synthesis**. 'From complex to general' is not a maxim.\n" +
        "- A better **teaching-learning environment** comes from **reference libraries**, **flexible school timings** (for field work and local projects) and **study material in regional languages**. Relying on technologies that only disseminate content narrows learning.\n" +
        "- To raise the **standard** of social science education: identify **learning outcomes**, develop **innovative evaluation tools**, and make **audio-visual and multimedia** interactive material. Centralised, standardised, single courses go against flexibility and local context.\n" +
        "- When some children cannot master a skill, such as placing latitudes and longitudes on a map, the teacher uses **action research**: find the problem and its causes, try a remedy, and check whether it works.",
      table: {
        columns: ["Maxim", "Example in social science"],
        rows: [
          {
            cells: ["Known to unknown", "Start from the child's own village panchayat before the state government"],
            pyqExampleId: "b7fa8fc5-7839-4942-9879-b1b1e76951cf",
            noteAmber: "Paper II, December 2024 (14 Dec): specific to general, known to unknown, and analysis to synthesis are the maxims; complex to general is not.",
          },
          { cells: ["Simple to complex", "A local map before a map of the world"] },
          { cells: ["Specific to general", "Several examples of farming before the idea of a farm system"] },
          { cells: ["Analysis to synthesis", "Study each part of a topic, then put the parts together"] },
          {
            cells: ["Action research", "A teacher tries out a remedy for a problem in her own class"],
            pyqExampleId: "4f520f66-b848-45d5-a08b-c88c0550d9ad",
            noteAmber: "Paper II, December 2024 (14 Dec): children could not explain the position of latitudes and longitudes.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Before teaching how the state government works, a teacher asks children what their ward councillor or sarpanch does. Which maxim is she following?",
        steps: [
          "The local body is familiar to the children.",
          "The state government is new to them.",
          "Moving from the familiar to the new is the maxim 'known to unknown'.",
        ],
        answer: "From known to unknown",
      },
      practiceSet: [
        { prompt: "Is 'from complex to general' a maxim of teaching?", answer: "No. The maxim is from simple to complex." },
        { prompt: "Name two things that improve the teaching-learning environment of social science.", answer: "Any two of: reference libraries, flexible school timings, study material in regional languages." },
        { prompt: "Why does study material in regional languages improve social science teaching?", answer: "Children learn in a language they understand." },
        { prompt: "What does a teacher do in action research?", answer: "She finds a problem in her own class and its causes, tries a remedy, and checks whether it works." },
      ],
      pyqExampleId: "ab93aeec-cee8-456b-ab5b-a9e95d4dbf40",
      traps: [
        {
          title: "Watch the word 'only'",
          body: "'Accessibility to disseminative technologies only' is wrong because of 'only'. Technology helps, but alone it narrows learning.",
        },
        {
          title: "Centralised and singular is wrong",
          body: "Options for one centralised, standardised course look neat but go against the flexible, local approach the curriculum asks for.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2xpspr-sensitive",
      name: "Sensitive topics and inclusion",
      intuition:
        "Some children in the room may live the topic you are teaching. Teach it so that none of them feels shamed or left out.",
      definition:
        "- On topics like **marginalisation, caste and discrimination**: naming particular communities can cause discomfort to children from them; the topic must be handled with **sensitivity**; some children may feel **shame** in talking about discrimination they have faced. Children are **never forced** to share their experiences.\n" +
        "- **Local content** such as folk music, folk dance, stories and riddles may carry **biases**, so the teacher chooses it **selectively and judiciously**.\n" +
        "- In an **inclusive class**, the teacher **assesses what each child can and cannot do** and **plans activities in which all children take part**. Keeping children's voices under her control or restricting their choice of projects goes against inclusion.\n" +
        "- A child with a **visual impairment** learns in the regular class. The teacher **modifies her teaching and assessment** for him (for example tactile maps, audio material, oral or Braille assessment, peer support). A special school segregates him, pity treats him as unequal, and promotion without any assessment denies him a fair evaluation.",
      authoredExample: {
        prompt:
          "A Class 7 teacher is about to teach a lesson on migrant workers. Some children in her class come from migrant families. What is the best approach?",
        options: [
          "Ask the children from migrant families to describe their hardships to the class",
          "Skip the lesson so that nobody feels uncomfortable",
          "Teach through the story of a fictional family, invite children to share only if they wish, and avoid pointing at any child's community",
          "Tell the class that migrants are a burden on cities",
        ],
        steps: [
          "The topic is sensitive, so no child should be forced or singled out: drop A.",
          "Skipping the lesson takes away the learning: drop B.",
          "Option D spreads a stereotype: drop it.",
          "Option C teaches the topic with care: a story keeps distance, sharing stays a choice, and no community is named.",
        ],
        answer: "(C) A fictional story, voluntary sharing, no child singled out",
      },
      selfCheckExample: {
        prompt:
          "Raju, a Class 8 student with a hearing impairment, joins a regular class. Name two things the social science teacher can do so that he learns with the others.",
        steps: [
          "He follows better what he can see than what he hears.",
          "So the teacher seats him in front, faces the class while speaking, and uses visual aids, written notes and maps.",
        ],
        answer: "Any two of: seat him in front, face the class while speaking, use visual aids, give written notes",
      },
      practiceSet: [
        { prompt: "Should a teacher make children from marginalised communities share their experiences of discrimination in class?", answer: "No. Sharing is never forced; it must be the child's own choice." },
        { prompt: "Why must a teacher be selective about folk songs and stories used to introduce a community's history?", answer: "They may contain biases." },
        { prompt: "Name two duties of a teacher in an inclusive social science class.", answer: "Assess what each child can and cannot do, and plan activities in which all children participate." },
        { prompt: "Why should a teacher avoid naming particular communities when she introduces the topic of marginalisation?", answer: "It may cause discomfort to children who belong to those communities." },
      ],
      pyqExampleId: "061b8708-b785-4efa-a0d8-64ad168ddec8",
      traps: [
        {
          title: "Never force a child to share",
          body: "On marginalisation and discrimination, an option such as 'students should be forced to share their experiences' is always wrong.",
        },
        {
          title: "Adapt; do not segregate, pity or exempt",
          body: "For a child with a disability, reject options that send him to a special school, ask the class to be sympathetic, or promote him without assessment. The teacher modifies her methods.",
        },
      ],
    },
  ],
};
