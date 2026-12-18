import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_SM_MISSIONS_NOTE: SubtopicNote = {
  subtopicName: "Space Missions and Space Debris",
  title: "Space Missions, India in Space and Space Debris",
  oneLineDefinition:
    "Space missions either put satellites in orbit around the earth or send spacecraft to the moon, Mars and beyond; India's satellite series serve communication, education, navigation and resources, and the growing space debris endangers them all.",
  whyItMatters:
    "9 questions, eight of them from board papers. The board asked what space debris is and why it must be managed (2019, a reason in 2024, a passage in 2026), the astronomical object closest to us (2020), the importance of space missions (2022), the satellite made by COEP students (2023), the Indian navigational and earth observation satellites with their launchers (2023), and the Indian series for telecommunication, education and locating places (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-sm-importance",
      name: "Need and importance of space missions",
      intuition:
        "Your phone signal, the TV, the monsoon cloud picture in the newspaper and the warning before a cyclone all come from space missions. They have turned the world into a global village.",
      definition:
        "- Space missions are of **two kinds**: those that put **artificial satellites in orbits around the earth** for research and applications, and those that send **spacecraft to outer space** to observe objects in the solar system closely, or even outside it.\n" +
        "- More than a thousand artificial satellites have been placed in orbit since the later half of the twentieth century.\n" +
        "- **People in space:** Yuri Gagarin of the then USSR was the first person to go into space (1961). Neil Armstrong of the USA was the first to step on the moon (1969). Rakesh Sharma of India orbited the earth in 1984 in a Russian spacecraft. Kalpana Chawla and Sunita Williams, of Indian origin, flew on NASA missions.\n" +
        "- Space technology is an inevitable part of a nation's development.",
      table: {
        columns: ["Field", "How space missions help"],
        rows: [
          {
            cells: ["Communication", "We can contact a person in any part of the world within a second; the world has become a global village"],
            pyqExampleId: "146c1c93-f880-4c69-aac7-b42539f3c093",
            noteAmber: "Board 2022 asked the importance of space missions.",
          },
          { cells: ["Information", "News of worldwide events at home, and the internet, which puts every information at our fingertips"] },
          { cells: ["Natural calamities", "Advance alerts, so that proper precautions can be taken"] },
          { cells: ["Defence", "Information about the enemy's actions in war through aerial surveillance"] },
          { cells: ["Resources", "Exploring fossil reserves and minerals in the earth"] },
          { cells: ["Knowledge", "Close study of the moon, planets, asteroids and comets helps us understand the origin and evolution of the solar system"] },
        ],
      },
      selfCheckExample: {
        prompt: "Into which two categories are space missions classified?",
        steps: [
          "One kind puts artificial satellites in orbits around the earth for research and other applications.",
          "The other kind sends spacecraft to outer space to observe objects in the solar system, or beyond it, closely.",
        ],
        answer: "Missions that put satellites in orbit around the earth, and missions that send spacecraft to outer space",
      },
      practiceSet: [
        { prompt: "Who was the first person to go into space, and in which year?", answer: "Yuri Gagarin of the then USSR, in 1961" },
        { prompt: "Who was the first person to step on the moon?", answer: "Neil Armstrong of the USA, in 1969" },
        { prompt: "Which Indian orbited the earth in 1984?", answer: "Rakesh Sharma, in a Russian spacecraft" },
      ],
      pyqExampleId: "146c1c93-f880-4c69-aac7-b42539f3c093",
      traps: [
        {
          title: "Importance written as one point",
          body: "A 3-mark 'importance' answer needs points from different fields: communication, alerts about calamities, defence, resources and knowledge of the solar system.",
        },
        {
          title: "Facts from outside the book",
          body: "Write the book's points (global village, internet, calamity alerts, aerial surveillance, fossil reserves and minerals). Extra facts from elsewhere earn nothing extra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-sm-away",
      name: "Missions away from the earth: the moon and Mars",
      intuition:
        "The moon is our nearest neighbour, so it was visited first; Mars comes next. Each trip has to start faster than the escape velocity, or the earth pulls the craft back.",
      definition:
        "- Spacecraft are sent to nearby objects in the solar system to observe them closely; some orbited planets, some landed and some just passed near them. Spacecraft have even brought back dust and stones from asteroids.\n" +
        "- Such a spacecraft must escape the earth's gravity, so its **initial velocity must be greater than the escape velocity** of the earth (11.2 km/s).\n" +
        "- **The moon** is the astronomical object closest to us: light takes 1 s to reach the earth from it. The shortest time a spacecraft has taken to reach it is **8 hours and 36 minutes**.\n" +
        "- Moon missions have been executed by the USA, the Soviet Union, European countries, China, Japan and India.\n" +
        "- **Mars** is the nearest astronomical object after the moon. Mars missions are difficult; almost half of them failed.\n" +
        "- **Indians in space:** Rakesh Sharma, the first Indian in space, went with two Russian astronauts under a joint Indo-USSR programme and stayed 8 days. Sunita Williams went to the International Space Station in the space shuttle Discovery in 2006, worked 29 hours outside it and stayed a record 192 days in space. Kalpana Chawla spent 336 hours in space; she died when the Columbia spacecraft exploded on its return on 1 February 2003.",
      table: {
        columns: ["Mission", "By", "When", "What it did"],
        rows: [
          {
            cells: ["Luna 2", "Soviet Union", "1959", "First spacecraft to reach near the moon"],
            pyqExampleId: "23bfa14f-964e-4307-9ca6-cf70219e368e",
            noteAmber: "Board 2020 asked the astronomical object closest to us: the moon.",
          },
          { cells: ["Luna series", "Soviet Union", "Till 1975", "15 craft analysed the moon chemically and measured its gravity, density and radiation; the last four landed and brought back stones; all unmanned"] },
          { cells: ["American moon missions", "USA", "1962 to 1972", "Some were manned; Neil Armstrong stepped on the moon in July 1969"] },
          { cells: ["Chandrayaan-1", "ISRO, India", "2008", "Placed in orbit around the moon; sent information for about a year; discovered water on the moon's surface, India being the first to do so"] },
          {
            cells: ["Mangalyaan", "ISRO, India", "Launched November 2013; in orbit around Mars September 2014", "Made at minimum expense; gave useful information about the surface and atmosphere of Mars"],
            pyqExampleId: "b96ba09e-9ea1-41eb-ae9b-e4110dbb7bef",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What was the most important discovery of Chandrayaan-1?",
        steps: [
          "Chandrayaan-1 was placed in an orbit around the moon in 2008 and sent information for about a year.",
          "Its most important discovery was water on the moon's surface; India was the first country to discover this.",
        ],
        answer: "The presence of water on the moon's surface",
      },
      practiceSet: [
        { prompt: "When was Mangalyaan launched, and when was it placed in orbit around Mars?", answer: "Launched in November 2013; placed in orbit in September 2014" },
        { prompt: "Which was the first spacecraft to reach near the moon?", answer: "Luna 2 of the Soviet Union, in 1959" },
        { prompt: "What is the shortest time a spacecraft has taken to reach the moon?", answer: "8 hours and 36 minutes" },
      ],
      pyqExampleId: "23bfa14f-964e-4307-9ca6-cf70219e368e",
      traps: [
        {
          title: "Chandrayaan-1 'landed' on the moon",
          body: "The book says Chandrayaan-1 was placed in an orbit around the moon. The Luna craft that landed and brought back stones were Soviet.",
        },
        {
          title: "Less than escape velocity",
          body: "A craft to Mars must start faster than the escape velocity of the earth (11.2 km/s). A slower start lets the earth pull it back.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-sm-india",
      name: "India and space technology",
      intuition:
        "India's satellites each have a family name and a job: INSAT and GSAT talk and broadcast, EDUSAT teaches, IRS watches resources, IRNSS tells where you are.",
      definition:
        "- **Vikram Sarabhai** is considered the father of the Indian space programme. His efforts led to the Physical Research Laboratory (PRL), Ahmedabad. In 1962 the government set up the Indian National Committee for Space Research under him, and the first satellite launch centre was set up at **Thumba in 1963**. India's first satellite, **Aryabhatta**, was launched through his efforts, and he helped establish **ISRO**.\n" +
        "- Space research organisations: Vikram Sarabhai Space Centre (Thiruvananthapuram), Satish Dhawan Space Research Centre (Sriharikota), Space Application Centre (Ahmedabad).\n" +
        "- Television, telephone and internet services all over the nation have been possible because of the INSAT and GSAT satellites.",
      table: {
        columns: ["Satellite or series", "Work"],
        rows: [
          {
            cells: ["INSAT and GSAT", "Telecommunication, television broadcasting and meteorological services"],
            pyqExampleId: "d46d846d-0f06-4b9f-91c6-9b7ef24ceef8",
            noteAmber: "Board 2024 asked the series for telecommunication, for education and for locating places.",
          },
          { cells: ["EDUSAT (in the INSAT and GSAT series)", "Used specially in the field of education"] },
          { cells: ["IRS", "Monitoring and management of natural resources, and disaster management; launched by PSLV"] },
          { cells: ["IRNSS", "Locating any place on the earth's surface by its precise latitude and longitude; launched by PSLV"] },
          {
            cells: ["Swayam", "Made by COEP (College of Engineering, Pune) students, sent through ISRO in 2016; about 1 kg, orbiting 515 km high; for point to point messaging"],
            pyqExampleId: "80e42851-cfc4-477a-9ae5-c8ffb0a14896",
            noteAmber: "Board 2023 asked the name of this satellite.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Who is considered the father of the Indian space programme? Name two things his efforts led to.",
        steps: [
          "Vikram Sarabhai is considered the father of the Indian space programme.",
          "His efforts led to the Physical Research Laboratory at Ahmedabad, the launch centre at Thumba (1963), India's first satellite Aryabhatta and the setting up of ISRO.",
        ],
        answer: "Vikram Sarabhai; for example the PRL at Ahmedabad and the launch of Aryabhatta",
      },
      practiceSet: [
        { prompt: "Name India's first satellite.", answer: "Aryabhatta" },
        { prompt: "What was the main objective of the satellite Swayam?", answer: "To provide point to point messaging services" },
        { prompt: "Which Indian series works for monitoring natural resources and disaster management?", answer: "IRS" },
      ],
      pyqExampleId: "d46d846d-0f06-4b9f-91c6-9b7ef24ceef8",
      traps: [
        {
          title: "IRS or IRNSS",
          body: "IRS watches natural resources and disasters; IRNSS fixes position by latitude and longitude. The N in IRNSS stands for Navigation.",
        },
        {
          title: "Naming a single satellite for a series",
          body: "When the board asks for a series, write the series name from the book (INSAT and GSAT, IRS, IRNSS), not one satellite of it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-sm-debris",
      name: "Space debris and its management",
      intuition:
        "Dead satellites, dropped rocket parts and broken bits all keep circling the earth at high speed. Each piece can smash a working satellite, and the crowd grows every day.",
      definition:
        "- **Space debris:** the objects other than working artificial satellites that revolve around the earth: **non-functional satellites**, **parts of launchers detached during launching**, and **pieces formed by collisions** of satellites with other satellites or other objects.\n" +
        "- An estimate made in **2016**: about **2 crore pieces longer than 1 cm** revolve around the earth.\n" +
        "- **Give reason: it is necessary to manage space debris.** Statement: debris keeps revolving around the earth. Principle: it can collide with artificial satellites and spacecraft and damage them, and it is increasing day by day. Conclusion: soon it will be difficult to launch new spacecraft, so the debris must be managed.\n" +
        "- Studies and experiments are being done to manage it, so that future satellites and spacecraft are not in danger.",
      table: {
        columns: ["Question", "Answer from the book"],
        rows: [
          {
            cells: ["What is space debris?", "Non-functional satellites, launcher parts detached during launch and pieces from collisions, all revolving around the earth"],
            pyqExampleId: "b15812fd-7d1e-4824-945c-7a7046d32465",
            noteAmber: "Board 2019 asked what space debris is and why it must be managed.",
          },
          {
            cells: ["How can it harm satellites?", "It can collide with satellites or spacecraft and damage them"],
            pyqExampleId: "db6d6e67-2c89-4cc3-8f14-1f91e679e40c",
            noteAmber: "Board 2026 gave a passage on debris and asked its meaning, its harm and the efforts to manage it.",
          },
          {
            cells: ["Why must it be managed?", "It is increasing day by day; soon it will be difficult to launch new spacecraft"],
            pyqExampleId: "1bff042b-80e8-43aa-8dc3-9cadba7ad564",
            noteAmber: "Board 2024 asked this as a 'give scientific reason'.",
          },
          { cells: ["What is being done?", "Studies and experiments to find ways of managing it"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the three kinds of objects that make up space debris.",
        steps: [
          "Satellites that no longer work.",
          "Parts of launchers that were detached during launching.",
          "Pieces formed by collisions of satellites with other satellites or objects.",
        ],
        answer: "Non-functional satellites, detached launcher parts and pieces from collisions",
      },
      practiceSet: [
        { prompt: "About how many pieces of debris longer than 1 cm were estimated around the earth in 2016?", answer: "About 2 crore" },
        { prompt: "What is being done about space debris?", answer: "Studies and experiments are being done to manage it" },
        { prompt: "True or false: space debris is decreasing as old satellites fall back.", answer: "False; the debris is increasing day by day" },
      ],
      pyqExampleId: "1bff042b-80e8-43aa-8dc3-9cadba7ad564",
      traps: [
        {
          title: "Debris means only dead satellites",
          body: "Debris also includes launcher parts detached during launching and pieces from collisions. Name all three.",
        },
        {
          title: "A reason that stops at 'it is dangerous'",
          body: "Say how: it collides with and damages satellites, it grows every day, and so launching new spacecraft will become difficult.",
        },
      ],
    },
  ],
};
