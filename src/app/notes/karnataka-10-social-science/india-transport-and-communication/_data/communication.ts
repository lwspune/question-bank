import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_TC_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Communication",
  title: "Communication, ISRO, GIS, GPS and NavIC",
  oneLineDefinition:
    "Communication carries messages without moving people, and India's space programme under ISRO gives the satellites behind television, weather forecasts, mapping and India's own navigation system.",
  whyItMatters:
    "3 questions: two 2-mark answers in 2025 (the differences between GIS and GPS, and the outstanding achievements of ISRO) and a 2026 MCQ on the name of India's own regional GPS system.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxtc-isro",
      name: "Means of communication and ISRO's achievements",
      intuition:
        "A letter takes days, a phone call takes seconds, and a satellite lets one television signal reach the whole country at once. Modern communication depends on satellites, and India builds and launches its own.",
      definition:
        "- **Personal communication** (post, telephone, mobile, internet) and **mass communication** (radio, television, newspapers, films) are the two kinds.\n" +
        "- The **Indian postal network is the largest in the world**. **All India Radio (Akashvani)** and **Doordarshan** carry programmes across the country.\n" +
        "- The **Indian Space Research Organisation (ISRO)**, set up in **1969**, has its headquarters in **Bengaluru**. **Vikram Sarabhai** is called the father of India's space programme.\n" +
        "- ISRO's **INSAT and GSAT** satellites serve **communication, television and weather forecasting**. Its **remote sensing** satellites help farming, mapping and disaster management.\n" +
        "- ISRO built its own launch vehicles, **PSLV and GSLV**.",
      table: {
        columns: ["Year", "Mission", "Achievement"],
        rows: [
          { cells: ["1975", "Aryabhata", "India's first satellite"] },
          { cells: ["2008", "Chandrayaan-1", "Found evidence of water on the Moon"] },
          { cells: ["2014", "Mangalyaan", "Reached Mars orbit at the first attempt"] },
          { cells: ["2017", "PSLV", "Launched 104 satellites in a single mission"] },
          { cells: ["2023", "Chandrayaan-3", "First landing near the Moon's south pole"] },
        ],
        caption: "Board 2025 asked for ISRO's outstanding achievements as a 2-mark question: give at least two, each with its mission name.",
      },
      selfCheckExample: {
        prompt: "Name two uses of ISRO's satellites in everyday life.",
        steps: [
          "INSAT and GSAT satellites carry television and telephone signals.",
          "They also send pictures of clouds that help weather forecasting.",
        ],
        answer: "Television and telephone links, and weather forecasting",
      },
      practiceSet: [
        { prompt: "Where is the headquarters of ISRO?", answer: "Bengaluru" },
        { prompt: "Which was India's first satellite, and when was it launched?", answer: "Aryabhata, in 1975" },
        { prompt: "Who is called the father of India's space programme?", answer: "Vikram Sarabhai" },
        { prompt: "Give two examples of mass communication.", answer: "Radio and television (also newspapers and films)" },
      ],
      pyqExampleId: "ff97a602-1918-48d3-aa88-a763bebf8767",
      traps: [
        {
          title: "Saying Mangalyaan landed on Mars",
          body: "Mangalyaan went into orbit around Mars in 2014. It did not land. The landing near the south pole was on the Moon, by Chandrayaan-3 in 2023.",
        },
        {
          title: "Listing achievements without names",
          body: "Writing that ISRO sent satellites to space earns little. Name the mission and what it did: Aryabhata, first satellite, 1975.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxtc-gisgps",
      name: "GIS and GPS",
      intuition:
        "GPS answers one question: where exactly am I? GIS takes many such answers, along with data on roads, rivers, crops and people, and turns them into maps you can study. One finds the spot; the other makes sense of many spots.",
      definition:
        "- **GIS (Geographic Information System)** is a **computer system** that collects, stores, analyses and displays information about places on **maps**. It studies data in **layers** (roads, rivers, land use, population) for planning.\n" +
        "- **GPS (Global Positioning System)** is a **satellite-based** system that finds the **exact location** of a place or object, giving its **latitude and longitude**. It was developed by the **USA**.\n" +
        "- GPS **supplies location data**; GIS **uses such data** to make maps and analyses.",
      table: {
        columns: ["Point", "GIS", "GPS"],
        rows: [
          { cells: ["Full form", "Geographic Information System", "Global Positioning System"] },
          { cells: ["What it is", "A computer system of maps and data", "A system of satellites and receivers"] },
          { cells: ["What it gives", "Maps and analysis in layers", "Exact position: latitude and longitude"] },
          { cells: ["Used for", "Planning towns, resources, disaster relief", "Navigation and tracking vehicles"] },
        ],
        caption: "A distinguish answer: write each point for both sides. Board 2025 asked this as a 2-mark question.",
      },
      selfCheckExample: {
        prompt: "A taxi app shows the driver's car moving on a city map. Which part of this uses GPS and which part is like GIS?",
        steps: [
          "The car's exact position comes from satellites: that is GPS.",
          "Showing that position on a map with roads and places is the work of a GIS.",
        ],
        answer: "GPS gives the car's position; the map that shows it is GIS",
      },
      practiceSet: [
        { prompt: "Write the full form of GIS.", answer: "Geographic Information System" },
        { prompt: "What two values does a GPS receiver give for a place?", answer: "Its latitude and longitude" },
        { prompt: "Which country developed GPS?", answer: "The USA" },
      ],
      pyqExampleId: "87c05430-514c-49cf-a631-8156387daccd",
      traps: [
        {
          title: "A distinguish answer about one side only",
          body: "Writing what GIS is and stopping there earns half. Each point must say what GIS does and what GPS does.",
        },
        {
          title: "Calling GIS a satellite",
          body: "GIS is a computer system of maps and data. The satellites belong to GPS, which only finds positions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxtc-navic",
      name: "NavIC and the names in an MCQ",
      intuition:
        "Depending only on another country's GPS is risky: in a war it could be switched off for you. So India built its own regional navigation system. An MCQ on it usually hides the answer among software names.",
      definition:
        "- **NavIC** (Navigation with Indian Constellation) is **India's own regional and independent navigation system**, the Indian answer to GPS.\n" +
        "- It uses **seven satellites** placed by ISRO and covers India and the region around it.\n" +
        "- **ArcInfo and MapInfo** are GIS **software**. **AutoCAD** is software for design drawings. None of them is a satellite system.",
      table: {
        columns: ["Name", "What it is", "Used for"],
        rows: [
          { cells: ["NavIC", "India's regional navigation system of seven satellites", "Finding position in and around India"] },
          { cells: ["GPS", "The USA's global navigation system", "Finding position anywhere on Earth"] },
          { cells: ["ArcInfo, MapInfo", "GIS software", "Making and studying maps on a computer"] },
          { cells: ["AutoCAD", "Design software", "Drawing plans of buildings and machines"] },
        ],
        caption: "Board 2026 asked for the name of India's regional GPS system as a 1-mark MCQ.",
      },
      selfCheckExample: {
        prompt: "Why did India build NavIC when GPS already existed?",
        steps: [
          "GPS belongs to the USA, so India cannot control it.",
          "Its own system keeps navigation working for India at all times.",
        ],
        answer: "To have an independent navigation system under India's own control",
      },
      practiceSet: [
        { prompt: "How many satellites does NavIC use?", answer: "Seven" },
        { prompt: "Is MapInfo a satellite system or a software?", answer: "A software for GIS maps" },
      ],
      pyqExampleId: "a3a25a3f-31a7-4b11-9a98-7a0606373e3c",
      traps: [
        {
          title: "Picking a software name in the MCQ",
          body: "Arc info, Autocad and Map info are computer programs. India's regional navigation system is NavIC (printed Navik in the paper).",
        },
      ],
    },
  ],
};
