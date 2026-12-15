import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_AD_ARCHITECTURE_NOTE: SubtopicNote = {
  subtopicName: "Architecture and Design History",
  title: "Architecture and Design History",
  oneLineDefinition:
    "How Indo-Islamic domes changed over five centuries, how India's rock-cut temples were made, and the designers and architects behind famous buildings and objects.",
  whyItMatters:
    "This page has 7 questions, from 2015 to 2025, 4 of them MODERATE and 3 HARD. Two ask you to put a set of arches or domes in date order, so learn how each form changed, not only the names of buildings.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucead-indo-islamic",
      name: "Indo-Islamic arches and domes over time",
      intuition:
        "Indo-Islamic buildings can be dated by their roofs and openings. Each period made its dome a little taller and rounder, and its arch shape more decorated, so a row of pictures can be put in order by shape alone.",
      definition:
        "- **Sultanate period** (13th to early 16th century): the **Qutb Minar** and Quwwat-ul-Islam mosque in Delhi, the **Alai Darwaza** (1311), the sloping walls of **Tughlaqabad**, and the octagonal **Lodi** tombs.\n" +
        "- **Mughal period** (from 1526): red sandstone and white marble, gardens on a grid (**charbagh**); **Humayun's Tomb**, **Fatehpur Sikri**, the **Taj Mahal**, the Jama Masjid.\n" +
        "- **How the dome grew:** the earliest Sultanate tombs had a **pyramid roof**; Tughlaq domes are **low and plain**; Lodi domes are raised a little higher with a more decorated top; Mughal domes are **bulbous**, swelling out from a band of petals; later 18th-century buildings use a full **onion dome** with a tall finial.\n" +
        "- **Arch shapes** in the same buildings range from simple pointed arches to the **scalloped, many-lobed (multi-foil)** arch of the Mughal palaces.",
      table: {
        columns: ["Period", "Dome", "Building to know"],
        rows: [
          { cells: ["Early Sultanate", "Pyramid roof", "Early tombs in Delhi"] },
          { cells: ["Tughlaq", "Low, plain dome", "Tughlaqabad, Ghiyasuddin Tughlaq's tomb"] },
          { cells: ["Lodi", "Raised dome, decorated top", "Lodi Garden tombs"] },
          { cells: ["Mughal", "Bulbous dome on a petal band", "Humayun's Tomb, Taj Mahal"] },
          { cells: ["18th century", "Full onion dome, tall finial", "Late Mughal and regional buildings"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put these in date order: a bulbous dome rising from a ring of petals, a pyramid roof on a square tomb, and a low plain dome.",
        steps: ["The pyramid roof is the earliest Sultanate form.", "The low plain dome is Tughlaq.", "The bulbous dome on petals is Mughal."],
        answer: "Pyramid roof, low plain dome, bulbous dome",
      },
      practiceSet: [
        { prompt: "Which period built bulbous domes rising from a band of petals?", answer: "The Mughal period" },
        { prompt: "What is a charbagh?", answer: "A garden divided into four parts by paths or water channels" },
        { prompt: "Who built the Alai Darwaza?", answer: "Alauddin Khalji, in 1311" },
      ],
      pyqExampleId: "97114bc3-2430-4a0c-954e-dfb0b2b6f2e5",
      traps: [
        {
          title: "Taller is later",
          body: "When ordering domes, the lower and plainer the dome, the earlier it is. The swelling onion shape comes last.",
        },
        {
          title: "Many lobes means Mughal",
          body: "A scalloped, many-lobed arch belongs to the Mughal palaces of the 17th century, not to the early Sultanate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-rock-cut",
      name: "Rock-cut caves and temples",
      intuition:
        "A rock-cut temple is not built up from blocks: it is carved down out of a hill, like a sculpture you can walk into. Questions test what was cut where, by whom, and how it was made.",
      definition:
        "- **How they were made:** carved from the top down out of living rock, so a mistake cannot be undone. Carving a temple is closer to **sculpture** than to building with dressed stone blocks.\n" +
        "- **Copying timber:** the early Buddhist caves copied wooden buildings in stone, down to imitation **rafters and beams** on the ceiling and horseshoe-shaped windows.\n" +
        "- **Chaitya and vihara:** a **chaitya** is a prayer hall with a stupa at the end; a **vihara** is a monastery of cells around a court. Karla and Bhaja have early chaityas.\n" +
        "- **Ellora's Kailasa temple** (Rashtrakuta, 8th century): one whole temple carved out of the hillside, open to the sky.\n" +
        "- **Mamallapuram's rathas** (Pallava, 7th century): five solid monolithic 'chariots', cut as models of temples; you cannot go inside them. Nearby is the great open-air relief, the **Descent of the Ganges**.\n" +
        "- **Vedic religion** built no stone temples: its fire altars were of brick or earth and temporary.",
      table: {
        columns: ["Site", "Dynasty", "What it is"],
        rows: [
          { cells: ["Kailasa, Ellora", "Rashtrakuta", "Whole temple carved from a hill"] },
          { cells: ["Rathas, Mamallapuram", "Pallava", "Solid monolithic temple models"] },
          { cells: ["Karla, Bhaja", "Satavahana period", "Early Buddhist chaitya halls"] },
          { cells: ["Ajanta", "Satavahana, then Vakataka", "Buddhist caves with murals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cave hall has a stupa at its far end and stone ribs on the ceiling shaped like wooden rafters. What kind of hall is it, and why the ribs?",
        steps: ["A hall with a stupa at the end is a chaitya.", "Early caves copied timber buildings in stone, so the ribs imitate wooden rafters."],
        answer: "A chaitya hall; the ribs copy timber rafters",
      },
      practiceSet: [
        { prompt: "Which dynasty carved the Kailasa temple at Ellora?", answer: "The Rashtrakutas" },
        { prompt: "Can you walk inside the Pancha Rathas at Mamallapuram?", answer: "No, they are solid monoliths" },
        { prompt: "What is a vihara?", answer: "A monastery of cells around a court" },
      ],
      pyqExampleId: "18afc957-3669-4b83-a4e4-ee7adc76ccb6",
      traps: [
        {
          title: "Rathas are not rooms",
          body: "The Mamallapuram rathas look like temples but are solid. A statement treating them as usable spaces like Kailasa is false.",
        },
        {
          title: "No Vedic stone temples",
          body: "Vedic altars were brick or earth. A statement that the Vedic age cut temples out of rock is false.",
        },
        {
          title: "Carved, not assembled",
          body: "A rock-cut temple is one piece of rock carved away, so it has more in common with sculpture than with a building of blocks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-designers",
      name: "Designers and architects",
      intuition:
        "A few designers shaped how modern buildings and objects look. Questions show a building, a chair or an everyday product and ask who designed it, or whether two of them share a designer.",
      definition:
        "- **Le Corbusier** (Swiss-French): planned **Chandigarh**; its Palace of Assembly, High Court and the **Open Hand** monument; concrete, pilotis (columns lifting a building) and the **Modulor** scale.\n" +
        "- **Frank Lloyd Wright** (USA): **Fallingwater**, a house cantilevered over a waterfall; the Guggenheim Museum; his own furniture, such as a barrel-shaped chair.\n" +
        "- **Alvar Aalto** (Finland): curved bent plywood furniture and soft brick buildings, such as the Otaniemi campus.\n" +
        "- **Charles and Ray Eames** (USA): moulded plywood and fibreglass chairs; in **The India Report** (1958) for the Government of India they praised the **lota** as a model of good design, and the report led to the **National Institute of Design**, Ahmedabad.\n" +
        "- **Raymond Loewy** (USA): **streamlining**, smooth teardrop curves borrowed from aircraft and applied to trains, cars, buses and small everyday objects; logos for Shell and Lucky Strike.\n" +
        "- **Bauhaus** (Germany, 1919-33): Walter Gropius, then Hannes Meyer, then Mies van der Rohe as directors; form follows function.\n" +
        "- **Indian architects:** B. V. Doshi (Aranya housing, IIM Bangalore), Charles Correa (Gandhi Smarak Sangrahalaya), Laurie Baker (low-cost brick, Kerala).",
      table: {
        columns: ["Designer", "Work to know"],
        rows: [
          { cells: ["Le Corbusier", "Chandigarh, Open Hand monument"] },
          { cells: ["Frank Lloyd Wright", "Fallingwater, Guggenheim Museum"] },
          { cells: ["Alvar Aalto", "Bent plywood furniture, Otaniemi"] },
          { cells: ["Charles and Ray Eames", "The India Report, moulded chairs"] },
          { cells: ["Raymond Loewy", "Streamlining, Shell logo"] },
          { cells: ["B. V. Doshi", "Aranya housing, IIM Bangalore"] },
        ],
      },
      selfCheckExample: {
        prompt: "A house juts out in concrete terraces directly over a waterfall in a forest. Who designed it?",
        steps: ["A house cantilevered over a waterfall is Fallingwater.", "Fallingwater was designed by Frank Lloyd Wright."],
        answer: "Frank Lloyd Wright",
      },
      practiceSet: [
        { prompt: "Which city in India did Le Corbusier plan?", answer: "Chandigarh" },
        { prompt: "Which report led to the founding of NID, Ahmedabad?", answer: "The India Report (1958) by Charles and Ray Eames" },
        { prompt: "Who was the first director of the Bauhaus?", answer: "Walter Gropius" },
      ],
      pyqExampleId: "641b5f3a-0475-427f-969e-a891c47b3e5b",
      traps: [
        {
          title: "Eames is two people",
          body: "Charles and Ray Eames worked as a couple, and both signed The India Report. If both names are options, both are right.",
        },
        {
          title: "Wright, not Aalto",
          body: "Fallingwater is Frank Lloyd Wright's. Aalto's buildings are in Finland, in brick and wood.",
        },
        {
          title: "Bauhaus directors did not write the report",
          body: "Gropius and Meyer ran the Bauhaus in Germany. The India Report for the Government of India was the Eameses' work.",
        },
      ],
    },
  ],
};
