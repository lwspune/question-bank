import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_POPULATION_NOTE: SubtopicNote = {
  subtopicName: "Population and Census 2011",
  title: "Population and Census 2011",
  oneLineDefinition:
    "Maharashtra's Census 2011 numbers: total population, growth, density, sex ratio, languages, migration and where its main tribes live.",
  whyItMatters:
    "Twenty-nine questions in the bank, the most of any page in this chapter, and most of them quote Census 2011. Learn the handful of numbers below exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmpp-census",
      name: "Population, growth and migration",
      intuition:
        "One headline number, one decade of decline and a few district facts cover the census questions.",
      definition:
        "- Census 2011 population: **11,23,74,333**.\n" +
        "- Population **fell** in **1911-1921**, from deaths in **epidemics**.\n" +
        "- In 2001-2011 **Mumbai City**, **Sindhudurg** and **Ratnagiri** recorded **negative** growth.\n" +
        "- The largest migration stream (स्थलांतर) is **rural to rural**.\n" +
        "- Top languages: **Marathi**, **Hindi**, **Urdu**.\n" +
        "- **Mumbai with Navi Mumbai** forms an **urban agglomeration** (नागरी संकुल).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Population, 2011", "11,23,74,333"], pyqExampleId: "597ba9ed" },
          { cells: ["Why 1911-1921 fell", "Epidemic deaths"], pyqExampleId: "2591d32a" },
          { cells: ["Negative growth, 2011", "Mumbai City, Sindhudurg, Ratnagiri"], pyqExampleId: "035ec7ba" },
          { cells: ["Largest migration stream", "Rural to rural"], pyqExampleId: "02b79e97" },
          { cells: ["Top three languages", "Marathi, Hindi, Urdu"], pyqExampleId: "66a21b9d" },
          { cells: ["More populous than Aurangabad, Nanded, Yavatmal", "Jalgaon"], pyqExampleId: "cd7d2d28" },
          { cells: ["Urban agglomeration", "Mumbai and Navi Mumbai"], pyqExampleId: "19a9ab95" },
        ],
      },
      pyqExampleId: "035ec7ba",
      selfCheckExample: {
        prompt: "Which three districts recorded negative population growth in Census 2011?",
        steps: [
          "People left the old island city for the suburbs, so Mumbai City shrank, not Mumbai Suburban.",
          "Out-migration also shrank the two south Konkan districts.",
        ],
        answer: "Mumbai City, Sindhudurg and Ratnagiri.",
      },
      practiceSet: [
        { prompt: "What was Maharashtra's population in Census 2011?", answer: "11,23,74,333" },
        { prompt: "Which migration stream is largest in Maharashtra?", answer: "Rural to rural" },
        { prompt: "Why did population fall in 1911-1921?", answer: "Deaths in epidemics" },
      ],
      traps: [
        {
          title: "Mumbai City shrank, not Mumbai Suburban",
          body: "The options swap the two. The suburbs grew; **Mumbai City** fell. Palghar was not yet a district in 2011.",
        },
        {
          title: "Rural to rural, not rural to urban",
          body: "City-ward migration feels largest, but the census counts **rural to rural** as the biggest stream.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmpp-density",
      name: "Population density",
      intuition:
        "Density (लोकसंख्येची घनता) is highest in the Mumbai belt and lowest in forested Gadchiroli.",
      definition:
        "- The five densest districts, in order: **Mumbai Suburban**, **Mumbai City**, **Thane**, **Pune**, **Kolhapur**.\n" +
        "- **Gadchiroli** is the least dense at **74** per sq km.\n" +
        "- Ascending order of four districts: **Gadchiroli**, **Sindhudurg**, **Nandurbar**, **Dhule**.\n" +
        "- **Pimpri-Chinchwad** is a dense belt where industry (secondary activity) is concentrated.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Five densest districts", "Mumbai Suburban, Mumbai City, Thane, Pune, Kolhapur"], pyqExampleId: "34561e71" },
          { cells: ["Gadchiroli's density", "74 per sq km"], pyqExampleId: "92bcec3d" },
          { cells: ["Ascending density", "Gadchiroli, Sindhudurg, Nandurbar, Dhule"], pyqExampleId: "e0e9f628" },
          { cells: ["Dense industrial belt", "Pimpri-Chinchwad"], pyqExampleId: "8e7bf61b" },
        ],
      },
      pyqExampleId: "34561e71",
      selfCheckExample: {
        prompt: "Arrange Sindhudurg, Gadchiroli, Nandurbar and Dhule in ascending order of density.",
        steps: [
          "Gadchiroli is the least dense district at 74.",
          "Sindhudurg is next at about 163, then Nandurbar and Dhule close together, Dhule the higher.",
        ],
        answer: "Gadchiroli, Sindhudurg, Nandurbar, Dhule.",
      },
      practiceSet: [
        { prompt: "Which district is the most densely populated?", answer: "Mumbai Suburban" },
        { prompt: "What is Gadchiroli's population density?", answer: "74 per sq km" },
      ],
      traps: [
        {
          title: "Suburban before City",
          body: "Mumbai **Suburban** is denser than Mumbai **City**; options that start with Mumbai City are wrong.",
        },
        {
          title: "163 is Sindhudurg",
          body: "The option **163** in the Gadchiroli question is Sindhudurg's density. Gadchiroli's is **74**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmpp-sexratio",
      name: "Sex ratio and literacy",
      intuition:
        "Sex ratio (लिंग गुणोत्तर) is highest in the Konkan districts that send men away to work, and lowest around Pune.",
      definition:
        "- District sex ratios 2011: **Ratnagiri 1122**, **Sindhudurg 1036**, **Chandrapur 961**, **Nagpur 951**, **Ahmednagar 939**, **Nashik 934**, **Pune 915**.\n" +
        "- Highest sex ratio, in order: **Ratnagiri**, **Sindhudurg**, then Gondia.\n" +
        "- Child (0-6) sex ratio of the state: **894**; lowest district: **Beed** (801).\n" +
        "- **Satara** has a high sex ratio; **Amravati** has high female literacy.",
      table: {
        columns: ["District or measure", "Census 2011"],
        rows: [
          { cells: ["Ratnagiri", "1122"], pyqExampleId: "7ee6ae31" },
          { cells: ["Sindhudurg", "1036"], pyqExampleId: "7ee6ae31" },
          { cells: ["Chandrapur", "961"], pyqExampleId: "7ee6ae31" },
          { cells: ["Nagpur", "951"], pyqExampleId: "19070072" },
          { cells: ["Ahmednagar (Ahilyanagar)", "939"], pyqExampleId: "19070072" },
          { cells: ["Nashik", "934"], pyqExampleId: "7ee6ae31" },
          { cells: ["Pune", "915"], pyqExampleId: "19070072" },
          { cells: ["State child sex ratio", "894"], pyqExampleId: "49eb0f64" },
          { cells: ["Lowest child sex ratio", "Beed"], pyqExampleId: "7257cf30" },
          { cells: ["High female literacy", "Amravati"], pyqExampleId: "06f9c976" },
        ],
      },
      pyqExampleId: "19070072",
      selfCheckExample: {
        prompt: "Arrange Gondia, Ratnagiri and Sindhudurg in descending order of sex ratio.",
        steps: [
          "Ratnagiri is highest in the state at 1122.",
          "Sindhudurg is next at 1036, ahead of Gondia.",
        ],
        answer: "Ratnagiri, Sindhudurg, Gondia.",
      },
      practiceSet: [
        { prompt: "What is Ratnagiri's sex ratio?", answer: "1122" },
        { prompt: "Which district has the lowest child sex ratio?", answer: "Beed" },
        { prompt: "What is the state's child sex ratio?", answer: "894" },
      ],
      traps: [
        {
          title: "1122 is Ratnagiri, 1036 is Sindhudurg",
          body: "The pairing tables swap the two Konkan districts. Ratnagiri is the higher at **1122**.",
        },
        {
          title: "Pune is the lowest of the four",
          body: "In the 2025 table, **Pune 915** is the lowest; **939** is Ahmednagar and **951** is Nagpur.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmpp-tribes",
      name: "Tribes and their districts",
      intuition:
        "Maharashtra's tribes live in its hill and forest belts: the Sahyadri, the Satpuda and eastern Vidarbha.",
      definition:
        "- **Katkari**: Raigad. **Bhil**: Nandurbar. **Korku**: Amravati (Melghat). **Gond**: Bhandara and eastern Vidarbha.\n" +
        "- **Gamit**, **Pardhi** and **Bhil** live mainly in **Dhule** district (which then included Nandurbar).",
      table: {
        columns: ["Tribe", "District"],
        rows: [
          { cells: ["Katkari", "Raigad"], pyqExampleId: "16e383dc" },
          { cells: ["Bhil", "Nandurbar"], pyqExampleId: "16e383dc" },
          { cells: ["Korku", "Amravati"], pyqExampleId: "16e383dc" },
          { cells: ["Gond", "Bhandara"], pyqExampleId: "16e383dc" },
          { cells: ["Gamit, Pardhi, Bhil", "Dhule"], pyqExampleId: "dcfa7fd8" },
        ],
      },
      pyqExampleId: "16e383dc",
      selfCheckExample: {
        prompt: "In which district do the Korku mainly live?",
        steps: [
          "The Korku live in the Melghat hills of the Satpuda.",
          "Melghat lies in Amravati district.",
        ],
        answer: "Amravati.",
      },
      practiceSet: [
        { prompt: "Which tribe is linked with Raigad?", answer: "Katkari" },
        { prompt: "Which tribe is linked with Bhandara?", answer: "Gond" },
      ],
      traps: [
        {
          title: "Katkari is Raigad, not Bhandara",
          body: "The Katkari are a Konkan tribe; the **Gond** are the Bhandara tribe.",
        },
        {
          title: "Dhule, not Thane",
          body: "Gamit, Pardhi and Bhil are a **Khandesh** group; Thane's tribes are the Warli and Kokna.",
        },
      ],
    },
  ],
};
