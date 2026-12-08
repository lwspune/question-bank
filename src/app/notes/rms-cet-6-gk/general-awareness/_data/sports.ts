import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GA_SPORTS_NOTE: SubtopicNote = {
  subtopicName: "Sports, Firsts and Defence",
  title: "Sports, Firsts and Defence",
  oneLineDefinition:
    "Sports questions ask which sport a trophy or player belongs to; firsts ask who did something first; defence questions ask about operations, colleges and ships.",
  whyItMatters:
    "Fifteen questions are here: five EASY, seven MODERATE and three HARD. Seven are about sports (trophies, players and the first World Cup), five about firsts and records (in space, in the police, in nuclear power, in politics) and three about the armed forces.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gasp-sports",
      name: "Sports, trophies and players",
      intuition:
        "Learn trophies by sport and famous players by sport and country. A question names one and asks for the other.",
      definition:
        "- **Abhinav Bindra** won India's first individual Olympic gold, in shooting, at Beijing 2008. India's hockey teams had won gold from 1928.\n" +
        "- The first **Cricket World Cup** was held in England in 1975; the West Indies won it.\n" +
        "- Players: **P V Sindhu** and **Saina Nehwal** (badminton), **Usain Bolt** of Jamaica (sprinting, 100 m world record), **Satnam Singh** (first India-born player drafted into the NBA, basketball, 2015).",
      table: {
        columns: ["Trophy or event", "Sport"],
        rows: [
          { cells: ["Durand Cup (from 1888), Santosh Trophy", "football"] },
          { cells: ["Ranji Trophy", "cricket"] },
          { cells: ["Davis Cup", "tennis"] },
          { cells: ["Thomas Cup (men), Uber Cup (women)", "badminton"] },
          { cells: ["Indian Open", "golf"] },
          { cells: ["NBA", "basketball (USA)"] },
        ],
      },
      selfCheckExample: {
        prompt: "The Santosh Trophy is played in which sport?",
        steps: ["Read the table."],
        answer: "Football",
      },
      practiceSet: [
        { prompt: "The Ranji Trophy is for which sport?", answer: "Cricket" },
        { prompt: "The Thomas Cup is for which sport?", answer: "Badminton" },
        { prompt: "The Davis Cup is for which sport?", answer: "Tennis" },
        { prompt: "Saina Nehwal plays which sport?", answer: "Badminton" },
      ],
      pyqExampleId: "89fd2520-1fe0-4805-b964-11296da3079b",
      traps: [
        {
          title: "First gold and first individual gold",
          body: "India's hockey teams won Olympic gold long before 2008. Read whether the question asks about any gold or an individual one.",
        },
        {
          title: "Host and winner",
          body: "A tournament is held in one country and may be won by another. Read whether the question asks where it was held or who won.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6gasp-firsts",
      name: "Famous firsts and the armed forces",
      intuition:
        "A first is a name and a year. Learn the line of firsts in space and the firsts of Indian women, then the main operations and training places of the forces.",
      definition:
        "- Nuclear power: **Tarapur** (Maharashtra, 1969) was India's first; **Kalpakkam** (Tamil Nadu) was the first built entirely by Indians; **Kudankulam** (Tamil Nadu) is the largest.\n" +
        "- Indian women: **Indira Gandhi**, first woman Prime Minister; **Pratibha Patil**, first woman President; **Kiran Bedi**, first woman IPS officer (1972).\n" +
        "- Operations: **Meghdoot** (Siachen, 1984), **Vijay** (Kargil, 1999), **Parakram** (2001 to 2002).\n" +
        "- Training: the **NDA** at Khadakwasla, Pune; the **IMA** at Dehradun; the **National Defence College** in New Delhi, for senior officers.\n" +
        "- An **SSBN** (Ship Submersible Ballistic Nuclear) is a nuclear-powered submarine carrying missiles, such as INS Arihant.",
      table: {
        columns: ["First", "Who and when"],
        rows: [
          { cells: ["First human in space", "Yuri Gagarin, 1961"] },
          { cells: ["First woman in space", "Valentina Tereshkova, 1963"] },
          { cells: ["First person on the Moon", "Neil Armstrong, 1969"] },
          { cells: ["First Indian in space", "Rakesh Sharma, 1984"] },
          { cells: ["First woman nominated for US President by a major party", "Hillary Clinton, 2016"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who was India's first woman Prime Minister?",
        steps: ["She took office in 1966."],
        answer: "Indira Gandhi",
      },
      practiceSet: [
        { prompt: "Who was the first Indian in space?", answer: "Rakesh Sharma" },
        { prompt: "Who was the first woman in space?", answer: "Valentina Tereshkova" },
        { prompt: "Where is the National Defence Academy?", answer: "Khadakwasla, Pune" },
        { prompt: "Who was the first person to walk on the Moon?", answer: "Neil Armstrong" },
      ],
      pyqExampleId: "eeae466e-1681-4b66-bac8-fd277b3c25b6",
      traps: [
        {
          title: "First Indian and first Indian-born",
          body: "Rakesh Sharma was the first Indian citizen in space. Kalpana Chawla was born in India but flew as an American astronaut.",
        },
        {
          title: "First, largest and fully Indian",
          body: "The first plant of a kind, the largest and the first built without foreign help are often three different places. Read which one is asked.",
        },
      ],
    },
  ],
};
