import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GA_INVENTIONS_NOTE: SubtopicNote = {
  subtopicName: "Inventions and Firsts",
  title: "Inventions and Firsts",
  oneLineDefinition:
    "Who invented or discovered a famous thing, and who was the first person to do something great, are facts that do not change.",
  whyItMatters:
    "Eight questions are here: six EASY and two MODERATE. Five ask who invented or discovered something (the telephone, the electric bulb, Ronald Ross twice, and Homi Bhabha's institute) and three ask about famous firsts (the first man on the Moon, and Bachendri Pal twice).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6gain-inventors",
      name: "Inventors and discoverers",
      intuition:
        "Link each name to one thing, like a pair of friends: Bell with the telephone, Edison with the bulb. When an option names a scientist from a different field, you can cross it out at once.",
      definition:
        "- **Alexander Graham Bell** invented the telephone in **1876**.\n" +
        "- **Thomas Alva Edison** made the first practical electric bulb.\n" +
        "- **Ronald Ross** found, while working in India in **1897**, that mosquitoes spread malaria. He won the Nobel Prize for it.\n" +
        "- **Homi J. Bhabha**, the father of India's nuclear programme, founded the **Tata Institute of Fundamental Research** and was its first Director.\n" +
        "- **Vikram Sarabhai** is called the father of India's space programme.",
      table: {
        columns: ["Person", "Invented or discovered"],
        rows: [
          { cells: ["Alexander Graham Bell", "the telephone (1876)"] },
          { cells: ["Thomas Alva Edison", "the electric bulb"] },
          { cells: ["Guglielmo Marconi", "the radio"] },
          { cells: ["John Logie Baird", "the television"] },
          { cells: ["James Watt", "a better steam engine"] },
          { cells: ["Ronald Ross", "that mosquitoes spread malaria (1897)"] },
          { cells: ["Marie Curie", "radium (radioactivity)"] },
          { cells: ["Alexander Fleming", "penicillin"] },
          { cells: ["Gregor Mendel", "the laws of heredity"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who invented the telephone?",
        steps: ["The telephone was invented by Alexander Graham Bell in 1876."],
        answer: "Alexander Graham Bell",
      },
      practiceSet: [
        { prompt: "Who made the first practical electric bulb?", answer: "Thomas Alva Edison" },
        { prompt: "Who invented the radio?", answer: "Guglielmo Marconi" },
        { prompt: "Who discovered penicillin?", answer: "Alexander Fleming" },
        { prompt: "Which Indian scientist founded the Tata Institute of Fundamental Research?", answer: "Homi J. Bhabha" },
      ],
      pyqExampleId: "154ca868-423b-46b8-a145-202bfce0abb7",
      traps: [
        {
          title: "Bell and Edison",
          body: "Bell invented the telephone. Edison made the electric bulb. Both names often appear as options together.",
        },
        {
          title: "Bhabha and Sarabhai",
          body: "Homi Bhabha led India's nuclear research and founded the Tata Institute of Fundamental Research. Vikram Sarabhai led India's space programme.",
        },
        {
          title: "Television and radio",
          body: "John Logie Baird is linked with the television. Marconi is linked with the radio.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gain-firsts",
      name: "Famous firsts",
      intuition:
        "A first is a record that can never be taken away. Remember the person, what they did and the year, as one short line.",
      definition:
        "- **Neil Armstrong** was the first person to step on the Moon, on 20 July **1969** (Apollo 11).\n" +
        "- **Bachendri Pal** was the first Indian woman to reach the top of **Mount Everest**, in **1984**.\n" +
        "- **Tenzing Norgay** and **Edmund Hillary** were the first to reach the top of Mount Everest, in **1953**.\n" +
        "- **Yuri Gagarin** was the first human in space (1961). **Rakesh Sharma** was the first Indian in space (1984).",
      table: {
        columns: ["Person", "First to", "Year"],
        rows: [
          { cells: ["Neil Armstrong", "step on the Moon", "1969"] },
          { cells: ["Tenzing Norgay and Edmund Hillary", "reach the top of Mount Everest", "1953"] },
          { cells: ["Bachendri Pal", "reach the top of Everest, among Indian women", "1984"] },
          { cells: ["Yuri Gagarin", "go into space", "1961"] },
          { cells: ["Rakesh Sharma", "go into space, among Indians", "1984"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was the first person to step on the Moon?",
        steps: ["Neil Armstrong stepped on the Moon in 1969 during the Apollo 11 mission."],
        answer: "Neil Armstrong",
      },
      practiceSet: [
        { prompt: "Who was the first Indian to go into space?", answer: "Rakesh Sharma" },
        { prompt: "In which year did humans first stand on the top of Mount Everest?", answer: "1953" },
        { prompt: "Who was the first human to go into space?", answer: "Yuri Gagarin" },
        { prompt: "Which two climbers first reached the top of Mount Everest?", answer: "Tenzing Norgay and Edmund Hillary" },
      ],
      pyqExampleId: "4ed08a57-a73e-4e2e-b8cf-8ac0d61c3ee4",
      traps: [
        {
          title: "Everest, not K2 or space",
          body: "Bachendri Pal is famous for Mount Everest. Kalpana Chawla and Sunita Williams are famous for going into space.",
        },
        {
          title: "First in space and first on the Moon",
          body: "Yuri Gagarin was the first human in space. Neil Armstrong was the first to walk on the Moon, eight years later.",
        },
      ],
    },
  ],
};
