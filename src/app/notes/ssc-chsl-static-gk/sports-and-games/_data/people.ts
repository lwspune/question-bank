import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SSP_PEOPLE_NOTE: SubtopicNote = {
  subtopicName: "Sportspersons, Trophies and Awards",
  title: "Sportspersons, Trophies and Awards",
  oneLineDefinition:
    "India's famous players and their sports, the Indian firsts SSC asks about, the domestic trophies and the national sports awards.",
  whyItMatters:
    "Ten questions in the bank, five EASY and five MODERATE. Seven of them name a player and ask the sport, a first or the year of an honour; three ask about a trophy or a national award. Learn each player as a pairing: name, sport and one landmark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslssppe-players",
      name: "Indian players and their sports",
      intuition:
        "A player question gives a name and four sports. One landmark per player (a medal, a title, a year) is enough to place the name, and the landmark also helps when the question asks the year.",
      definition:
        "The players:\n" +
        "- **Dhyan Chand**: **hockey**; Olympic gold in **1928, 1932 and 1936**. At **Amsterdam 1928**, India's first hockey gold, he was the top scorer.\n" +
        "- **Balbir Singh Sr.**: **hockey**; Olympic gold in **1948, 1952 and 1956**.\n" +
        "- **Prakash Padukone**: **badminton**; in **1980** the first Indian to win the **All England** title.\n" +
        "- **Praveen Kumar Sobti**: **discus throw**; Asian Games gold in **1966** and **1970**.\n" +
        "- **Lovlina Borgohain** (Assam): **boxing**; Olympic bronze at **Tokyo 2020**.\n" +
        "- **M. C. Mary Kom** (Manipur): **boxing**; Olympic bronze at **London 2012**.\n" +
        "- **Neeraj Chopra**: **javelin throw**; Olympic gold at **Tokyo 2020**.\n" +
        "- **Abhinav Bindra**: **shooting**; Olympic gold at **Beijing 2008**, India's first individual Olympic gold.\n" +
        "- **Speed move:** strike the sports the player is never linked to first; if two remain, the landmark decides.",
      table: {
        columns: ["Player", "Sport", "Landmark"],
        rows: [
          { cells: ["Dhyan Chand", "Hockey", "Olympic gold 1928, 1932, 1936"] },
          { cells: ["Balbir Singh Sr.", "Hockey", "Olympic gold 1948, 1952, 1956"] },
          { cells: ["Prakash Padukone", "Badminton", "All England champion, 1980"] },
          { cells: ["Praveen Kumar Sobti", "Discus throw", "Asian Games gold, 1966 and 1970"] },
          { cells: ["Lovlina Borgohain", "Boxing", "Olympic bronze, Tokyo 2020"] },
          { cells: ["M. C. Mary Kom", "Boxing", "Olympic bronze, London 2012"] },
          { cells: ["Neeraj Chopra", "Javelin throw", "Olympic gold, Tokyo 2020"] },
          { cells: ["Abhinav Bindra", "Shooting", "Olympic gold, Beijing 2008"] },
        ],
      },
      pyqExampleId: "1a263869-b5a7-4b0f-ab24-89899c94a8aa",
      selfCheckExample: {
        prompt: "Abhinav Bindra won India's first individual Olympic gold. In which sport?",
        steps: ["Bindra's gold came at Beijing in 2008.", "It was in the 10 m air rifle, a shooting event."],
        answer: "Shooting",
      },
      practiceSet: [
        { prompt: "Which sport did Balbir Singh Sr. play?", answer: "Hockey" },
        { prompt: "In which event did Neeraj Chopra win Olympic gold at Tokyo 2020?", answer: "Javelin throw" },
        { prompt: "Which Indian boxer won an Olympic bronze at London 2012?", answer: "M. C. Mary Kom" },
        { prompt: "In which year did Prakash Padukone win the All England title?", answer: "1980" },
      ],
      traps: [
        {
          title: "Praveen Kumar threw the discus",
          body: "**Praveen Kumar Sobti** won his Asian Games golds in the **discus throw**. The javelin is **Neeraj Chopra's** event.",
        },
        {
          title: "Dhyan Chand and Balbir Singh: different Games",
          body: "Both played **hockey**, but **Dhyan Chand** won in **1928, 1932 and 1936** and **Balbir Singh Sr.** in **1948, 1952 and 1956**. A question on the gold of 1928 points to Dhyan Chand.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslssppe-firsts",
      name: "Indian firsts in sport",
      intuition:
        "A firsts question asks who did something before any other Indian. The answer is often a name that is less famous than the options next to it, so learn the firsts as their own list.",
      definition:
        "The firsts:\n" +
        "- **First Asian Games gold for India**: swimmer **Sachin Nag**, **100 m freestyle**, **New Delhi 1951**.\n" +
        "- **Independent India's first individual Olympic medal**: wrestler **K. D. Jadhav**, bronze at **Helsinki 1952**.\n" +
        "- **First Olympic medal by an Indian woman**: weightlifter **Karnam Malleswari**, bronze at **Sydney 2000**.\n" +
        "- **First Commonwealth Games gold by an Indian woman wrestler**: **Geeta Phogat**, **55 kg**, at **Delhi 2010**, the first Commonwealth Games to hold women's wrestling. Her sister **Babita Phogat** won silver there and gold in 2014.\n" +
        "- **First Indian world chess champion**: **Viswanathan Anand**, FIDE World Championship, **2000**.",
      table: {
        columns: ["First", "Who", "Sport", "When"],
        rows: [
          { cells: ["First Asian Games gold for India", "Sachin Nag", "Swimming", "1951, New Delhi"] },
          { cells: ["Independent India's first individual Olympic medal", "K. D. Jadhav", "Wrestling", "1952, Helsinki"] },
          { cells: ["First Olympic medal by an Indian woman", "Karnam Malleswari", "Weightlifting", "2000, Sydney"] },
          { cells: ["First Commonwealth gold by an Indian woman wrestler", "Geeta Phogat", "Wrestling", "2010, Delhi"] },
          { cells: ["First Indian world chess champion", "Viswanathan Anand", "Chess", "2000"] },
        ],
      },
      pyqExampleId: "4f681a17-8f15-4838-a9b0-3957049c85b0",
      selfCheckExample: {
        prompt: "Who won independent India's first individual Olympic medal, and in which sport?",
        steps: ["After 1947, India's first Olympic medals were team golds in hockey.", "The first individual medal was K. D. Jadhav's bronze at Helsinki in 1952, in wrestling."],
        answer: "K. D. Jadhav, wrestling",
      },
      practiceSet: [
        { prompt: "In which sport did Karnam Malleswari win her Olympic bronze?", answer: "Weightlifting" },
        { prompt: "In which city did K. D. Jadhav win his Olympic bronze?", answer: "Helsinki" },
        { prompt: "At which Commonwealth Games did Geeta Phogat win her first gold?", answer: "Delhi 2010" },
        { prompt: "Which Indian won the FIDE World Chess Championship in 2000?", answer: "Viswanathan Anand" },
      ],
      traps: [
        {
          title: "Sachin Nag swam; K. D. Jadhav wrestled",
          body: "**Sachin Nag** (swimming, 1951) set the first **Asian Games** gold. **K. D. Jadhav** (wrestling, 1952) won independent India's first individual **Olympic** medal. Keep the two Games apart.",
        },
        {
          title: "Geeta, not Babita, came first",
          body: "**Geeta Phogat** won the first Commonwealth wrestling gold for an Indian woman in **2010**. **Babita Phogat** won silver that year and her gold only in **2014**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslssppe-awards",
      name: "Trophies and national sports awards",
      intuition:
        "A trophy carries its sport in its story: the cricket trophies are named after cricketers, and a boat race belongs to the backwaters. The national awards split by who gets them: players, coaches, universities or organisations.",
      definition:
        "Trophies:\n" +
        "- **Ranji Trophy**: India's first-class **cricket** championship, first held in **1934**, named after **K. S. Ranjitsinhji**, the Jam Sahib of Nawanagar, who played Test cricket for England.\n" +
        "- **Santosh Trophy**: the **football** championship between Indian states.\n" +
        "- **Nehru Trophy Boat Race**: a **snake boat** race on **Punnamada Lake** near **Alappuzha, Kerala**, every August.\n\n" +
        "National awards:\n" +
        "- **Major Dhyan Chand Khel Ratna**: the highest sports honour, for players.\n" +
        "- **Arjuna Award**: for outstanding performance by players.\n" +
        "- **Dronacharya Award**: for **coaches**.\n" +
        "- **Maulana Abul Kalam Azad Trophy**: for the best **university** in sport.\n" +
        "- **Rashtriya Khel Protsahan Puraskar**: for **organisations** that promote sport. It is the one national sports award with **no cash**: only a trophy and a citation.\n" +
        "- **M. S. Dhoni**, for example, received the Khel Ratna for **2007-08**, the **Padma Shri** in **2009** and the **Padma Bhushan** in **2018**.",
      table: {
        columns: ["Trophy or award", "Sport or field", "Hook"],
        rows: [
          { cells: ["Ranji Trophy", "Cricket", "After K. S. Ranjitsinhji; from 1934"] },
          { cells: ["Santosh Trophy", "Football", "Between states"] },
          { cells: ["Nehru Trophy Boat Race", "Snake boat racing", "Punnamada Lake, Alappuzha, Kerala"] },
          { cells: ["Major Dhyan Chand Khel Ratna", "Players", "Highest sports honour"] },
          { cells: ["Arjuna Award", "Players", "Outstanding performance"] },
          { cells: ["Dronacharya Award", "Coaches", "Named after the Pandavas' teacher"] },
          { cells: ["Maulana Abul Kalam Azad Trophy", "Universities", "Best university in sport"] },
          { cells: ["Rashtriya Khel Protsahan Puraskar", "Organisations", "No cash; trophy and citation"] },
        ],
      },
      pyqExampleId: "fd0ca33a-6f00-4daa-bf7d-faaaae397bbc",
      selfCheckExample: {
        prompt: "Which national sports award is given to coaches?",
        steps: ["The coaches' award is named after Dronacharya, the teacher of the Pandavas in the Mahabharata."],
        answer: "The Dronacharya Award",
      },
      practiceSet: [
        { prompt: "Which trophy is the football championship between Indian states?", answer: "The Santosh Trophy" },
        { prompt: "Which national trophy goes to the best university in sport?", answer: "The Maulana Abul Kalam Azad Trophy" },
        { prompt: "In which year did M. S. Dhoni receive the Padma Bhushan?", answer: "2018" },
        { prompt: "On which lake is the Nehru Trophy Boat Race rowed?", answer: "Punnamada Lake" },
      ],
      traps: [
        {
          title: "Ranjitsinhji, not Ranjit Singh",
          body: "The **Ranji Trophy** is named after the cricketer **K. S. Ranjitsinhji**. Options that start with 'Ranjit' but carry another surname are not the man it honours.",
        },
        {
          title: "Dhoni: Padma Shri 2009, Padma Bhushan 2018",
          body: "**M. S. Dhoni** received the **Padma Shri** in **2009** and the **Padma Bhushan** in **2018**. His Khel Ratna was for **2007-08**.",
        },
        {
          title: "The award with no cash goes to organisations",
          body: "The **Rashtriya Khel Protsahan Puraskar** honours organisations and companies that promote sport, with a trophy and a citation and **no cash**. The Khel Ratna, Dronacharya Award and MAKA Trophy all carry money.",
        },
      ],
    },
  ],
};
