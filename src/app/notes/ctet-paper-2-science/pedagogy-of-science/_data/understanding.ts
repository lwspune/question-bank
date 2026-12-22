import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_PS_UNDERSTANDING_NOTE: SubtopicNote = {
  subtopicName: "Understanding and Appreciating Science",
  title: "Understanding and Appreciating Science",
  oneLineDefinition:
    "Children appreciate science when they see it working in society, discuss its issues from many sides, meet sound analogies and practise scientific thinking themselves.",
  whyItMatters:
    "5 questions, all from Paper II: one each from July 2024 and 15 December 2024, and three from the 2026 papers. The papers ask what discussing socio-scientific issues builds, which task shows the link of science with society, what critical pedagogy in science looks like, what makes a sound scientific analogy, and which tasks build scientific temper.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2spsun-society",
      name: "Science, society and critical pedagogy",
      intuition:
        "Science is not only in the laboratory. It is in the dam on the river, the crop in the field and the phone in the pocket, and children have views on all of these.",
      definition:
        "- A **socio-scientific issue** is a social question with a science side and **no single right answer**: GM crops, a dam on a river, nuclear energy.\n" +
        "- Discussing such issues builds **argumentation** (claims backed by evidence), **multiple perspectives** (farmers, scientists, government, people who live nearby) and **informed citizens** who take part in citizen science.\n" +
        "- Tasks that show the link of science with society: **debates**, **posters** on scientists' work for the world, **group projects** on new technology. A **concept map** of a topic mainly organises content, so it does little for this link.\n" +
        "- **Critical pedagogy** (linked with Paulo Freire; NCF 2005 asks for it) lets learners **question**, **voice their own experiences** and look at the social, economic and moral sides of an issue. The teacher builds understanding of **socio-economic diversity** and treats **differences of view as material for discussion**.",
      table: {
        columns: ["Task or practice", "Fits the aim?", "Why"],
        rows: [
          {
            cells: ["Discussing a socio-scientific issue", "Yes", "Builds argument, many views and active citizens"],
            pyqExampleId: "aeac7571-496f-4452-99fc-5b862b5ac9b9",
            noteAmber: "Paper II, July 2024: argumentation, multiple perspectives and citizen science.",
          },
          { cells: ["Debate on nuclear energy", "Yes", "Learners weigh benefits and risks to people"] },
          { cells: ["Poster on Indian scientists' contribution to the world", "Yes", "Shows science serving society"] },
          {
            cells: ["Concept map on sources of energy", "Least suited", "It organises content, not the link with society"],
            pyqExampleId: "572eba2d-073f-43e0-87c8-330fd139f442",
            noteAmber: "Paper II, 8 February 2026.",
          },
          { cells: ["Learners express their own experiences", "Yes, critical pedagogy", "Every voice counts"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a lesson on food, children from different homes describe very different meals. The teacher asks them to discuss why meals differ from family to family and what every body needs. Which approach is she using?",
        steps: [
          "She lets children speak from their own lives.",
          "She uses their differences to look at socio-economic diversity, not to hide it.",
        ],
        answer: "Critical pedagogy",
      },
      practiceSet: [
        { prompt: "Does critical pedagogy ask the teacher to avoid differences of opinion among learners?", answer: "No. Differences are discussed, not suppressed." },
        { prompt: "Name two things learners gain from discussing a socio-scientific issue.", answer: "Any two of: argumentation skills, multiple perspectives, taking part as informed citizens." },
        { prompt: "Which task better shows science and society: a concept map of the parts of a flower, or a group project on how mobile phones changed village life?", answer: "The group project on mobile phones." },
        { prompt: "What makes an issue socio-scientific?", answer: "It is a social question with a science side and no single right answer." },
      ],
      pyqExampleId: "75cd740c-2756-47b5-ba70-bff5f65dc19e",
      traps: [
        {
          title: "Moral authority is not critical pedagogy",
          body: "A teacher who acts as the moral authority, enforces discipline or avoids conflict among learners is not practising critical pedagogy. It invites questions and voices.",
        },
        {
          title: "Organising content is not linking to society",
          body: "When asked for the task least suited to science and society, look for the one about content alone, such as a concept map or a list.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2spsun-analogy",
      name: "Sound analogies, and scientific temper by doing",
      intuition:
        "An analogy is a bridge from something a child knows to something new. It holds only if the two really work alike.",
      definition:
        "- A **scientific analogy** maps a familiar thing onto a scientific one through a **real shared function or relation**. Mitochondria are the **powerhouse** of the cell: they release energy from food, as a power house supplies energy to a town.\n" +
        "- It is not an analogy when the comparison is **untrue** (gold is soft, but not as soft as butter), compares a thing **with itself** (fuel burns like a fire), or the relation **does not hold** on both sides.\n" +
        "- Every analogy breaks down somewhere, so a teacher says where it stops working.\n" +
        "- **Scientific temper** grows by **doing science**: hands-on work, asking questions, and seeing how ideas developed in history. Hearing about scientific thinking is **passive** and builds little.",
      table: {
        columns: ["Practice", "Sound or not", "Why"],
        rows: [
          {
            cells: ["Mitochondria are the powerhouse of a cell", "Sound analogy", "Both supply energy"],
            pyqExampleId: "2c414438-df31-4ae5-8790-6180339f6f1f",
            noteAmber: "Paper II, 15 December 2024.",
          },
          { cells: ["Fuel burns like a fire", "Not an analogy", "It compares a thing with itself"] },
          { cells: ["Hands-on experiences in class", "Builds scientific temper", "Learners test ideas themselves"] },
          { cells: ["Encouraging learners to ask questions", "Builds scientific temper", "Questioning is the start of inquiry"] },
          { cells: ["History of how a concept developed", "Builds scientific temper", "Shows ideas tested and changed"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher says, 'The heart is a pump.' Is this a sound scientific analogy?",
        steps: [
          "A pump pushes a liquid through pipes.",
          "The heart pushes blood through blood vessels: the function is truly shared.",
        ],
        answer: "Yes, it is a sound analogy",
      },
      practiceSet: [
        { prompt: "Is 'the eye works like a camera' a sound analogy?", answer: "Yes. Both use a lens to form an image on a light-sensitive surface." },
        { prompt: "Why is 'pure gold is as soft as butter' not a sound analogy?", answer: "The comparison is not true: gold is soft, but not that soft." },
        { prompt: "Name two classroom practices that build scientific temper.", answer: "Any two of: hands-on work, encouraging questions, the history of how ideas developed." },
        { prompt: "What must the familiar thing and the scientific idea share for an analogy to hold?", answer: "A real function or relation." },
      ],
      pyqExampleId: "94ce4721-5c0d-4c15-995d-ecce9f67a9a1",
      traps: [
        {
          title: "A comparison is not always an analogy",
          body: "Check the relation on both sides. 'Battery is to flashlight as headlight is to car' fails, because a battery powers a flashlight but a headlight does not power a car.",
        },
        {
          title: "Hearing about science is not doing it",
          body: "Reading out or dictating the features of science is passive. Pick the task where learners act, question or investigate.",
        },
      ],
    },
  ],
};
