import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_PS_ENQUIRY_NOTE: SubtopicNote = {
  subtopicName: "Enquiry and Empirical Evidence",
  title: "Enquiry and Empirical Evidence",
  oneLineDefinition:
    "In enquiry, students ask questions and find the answers themselves from evidence they gather first-hand, through observation, field work and surveys, at their own pace.",
  whyItMatters:
    "7 questions, from five of the eight Paper II sittings (January 2024, July 2024, both December 2024 sittings and 7 February 2026). The papers ask what the inquiry approach does, the first skill on a field trip, which method collects first-hand facts, and how a reflective teacher keeps improving, through action research for one.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xpsen-inquiry",
      name: "The inquiry approach and the reflective teacher",
      intuition:
        "In inquiry, the question belongs to the student. She finds the answer by collecting and testing evidence, not by being told.",
      definition:
        "- In the **inquiry approach**, students ask questions, investigate, **gather and evaluate evidence** and reach conclusions. It builds **problem-solving skills**.\n" +
        "- The **pace** is set by the learners' own investigation, not decided by the teacher. Inquiry takes time; it is **not a quick way** of learning.\n" +
        "- A creative, **reflective teacher** sharpens her own teaching through **self-study**, **action research** (studying and improving her own classroom practice) and collecting or creating **case studies**. Following the textbook only is the opposite of creative teaching.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          { cells: ["Inquiry encourages problem-solving skills", "True"] },
          { cells: ["Inquiry helps students find ways to gather and evaluate evidence", "True"] },
          { cells: ["In inquiry the teacher decides the pace of learning", "False: the learners' investigation sets it"] },
          { cells: ["Inquiry is a quick way of learning", "False: it takes time"] },
          {
            cells: ["A reflective teacher works with the textbook only", "False: self-study, action research and case studies"],
            pyqExampleId: "edcd3b56-22fd-4d76-aa8d-f865da0fa5f7",
            noteAmber: "Paper II, December 2024 (15 Dec).",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Students wonder why their town floods every monsoon. They map the drains, talk to old residents and read rainfall records, then present what they conclude. Which approach is this, and who set the pace?",
        steps: [
          "The students asked the question and gathered the evidence themselves.",
          "Their own investigation decided how long each step took.",
        ],
        answer: "The inquiry approach; the students' investigation set the pace",
      },
      practiceSet: [
        { prompt: "In the inquiry approach, who asks the questions and investigates?", answer: "The students" },
        { prompt: "A class asks why the village well dries up every May and gathers facts from villagers to find out. Which approach is this?", answer: "The inquiry approach" },
        { prompt: "What is action research for a teacher?", answer: "Studying a problem in her own classroom and trying out ways to solve it." },
        { prompt: "Name two ways a reflective teacher can sharpen her teaching skills.", answer: "Any two of: self-study, action research, collecting or creating case studies." },
      ],
      pyqExampleId: "8cbb193b-35a3-4d1c-a4fa-69f152faf3b1",
      traps: [
        {
          title: "The teacher does not set the pace",
          body: "In inquiry, a statement that 'the teacher decides the pace' is false, and so is 'it is a quick way of learning'.",
        },
        {
          title: "Textbook only is never reflective",
          body: "An option to follow and work with the textbook only is the wrong one in any item about a creative or reflective teacher.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xpsen-field",
      name: "Field work, surveys and first-hand experience",
      intuition:
        "A book tells children about a village market. Walking through one lets them see, hear and ask for themselves.",
      definition:
        "- **Field work** takes students out of the classroom to observe, record and talk to real people and places. Its main advantage is **first-hand knowledge**. It is not for memorising facts or testing students.\n" +
        "- On a **field trip**, the first skill to build is **observation**. Reasoning and analysis then work on what was observed and recorded.\n" +
        "- A **survey** collects first-hand facts from many people or households, through questionnaires, interviews and observation, for example the real condition of the victims of an earthquake in the area.\n" +
        "- A topic from the distant past also gains from first-hand contact: meeting someone from a traditional craft community, visiting a factory or a site with the teacher, and seeing the evidence there. Reviewing a scholar's book is beyond most school students.",
      table: {
        columns: ["Need", "Method", "Why"],
        rows: [
          {
            cells: ["The actual condition of earthquake victims in your area", "Survey", "Collects first-hand data from many people"],
            pyqExampleId: "51c1d18a-c54a-49f2-b91a-3b01e3272f0b",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["First-hand knowledge of social reality", "Field work", "Students observe and interact directly"],
            pyqExampleId: "c3a6a1ea-6034-4ddd-9fab-e84cbd9b1d2c",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Understanding the early use of iron", "Meet a blacksmith, visit a factory, visit a megalithic site", "Contact with living practice and real evidence"],
            pyqExampleId: "558e351e-1ae8-4a37-a561-b41104c0e8cf",
            noteAmber: "Paper II, 7 February 2026: reviewing Gordon Childe's book was the task left out.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A class wants to find out how many households in their colony use piped water, a hand pump or a tanker. Which method suits best?",
        steps: [
          "They need first-hand facts from many households.",
          "Collecting first-hand facts from many people with a questionnaire is a survey.",
        ],
        answer: "A survey",
      },
      practiceSet: [
        { prompt: "What is the main advantage of field work?", answer: "It gives students first-hand knowledge." },
        { prompt: "How does meeting a traditional potter help children understand pottery in early villages?", answer: "It links the past to a living local practice and gives first-hand experience." },
        { prompt: "Which tools does a survey use?", answer: "Questionnaires, interviews and observation." },
        { prompt: "Should field work be used to help students memorise facts?", answer: "No. Its purpose is first-hand knowledge, not memorisation." },
      ],
      pyqExampleId: "27161a9c-bed4-4409-858b-6fab3302e297",
      traps: [
        {
          title: "Observation comes first",
          body: "Reasoning, analysis and experimentation are not the first skill on a field trip. Students must first look carefully and record.",
        },
        {
          title: "Survey is the data tool",
          body: "Inquiry, project and problem-solving methods are broad approaches. To collect facts about many people, the answer is the survey method.",
        },
      ],
    },
  ],
};
