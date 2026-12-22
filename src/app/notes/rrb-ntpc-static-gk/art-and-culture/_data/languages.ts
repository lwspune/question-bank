import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_SAC_LANGUAGES_NOTE: SubtopicNote = {
  subtopicName: "Classical Languages and Heritage Sites",
  title: "Classical Languages and Heritage Sites",
  oneLineDefinition:
    "The eleven Indian languages with classical status and the year each got it, what the status is for, how their scripts grew, and India's natural World Heritage Sites.",
  whyItMatters:
    "Six questions in the bank, from five shifts of March 2026. Five ask about classical languages: three ask a year, one asks the purpose of the status and one traces a script. The sixth asks which national park is a World Heritage Site for its mangroves. Every one is a single fact, so a fixed list of years and names turns each into a quick mark.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbsacla-years",
      name: "The classical languages and their years",
      intuition:
        "Only six years have ever given a language classical status: 2004, 2005, 2008, 2013, 2014 and 2024. Learn which language goes with each year. Then any other year in the options (2002, 2006, 2010, 2012) is wrong on sight, and you choose among what is left.",
      definition:
        "The Government of India has declared **eleven** classical languages, in this order:\n" +
        "- **2004:** Tamil, the first.\n" +
        "- **2005:** Sanskrit, the second.\n" +
        "- **2008:** Telugu and Kannada, together.\n" +
        "- **2013:** Malayalam.\n" +
        "- **2014:** Odia, the sixth.\n" +
        "- **2024** (3 October): five at once, **Marathi, Pali, Prakrit, Assamese and Bengali**.",
      table: {
        columns: ["Year", "Language or languages", "Place in the order"],
        rows: [
          { cells: ["2004", "Tamil", "First"] },
          { cells: ["2005", "Sanskrit", "Second"] },
          { cells: ["2008", "Telugu and Kannada", "Third and fourth, the same year"], pyqExampleId: "ac63d956-32bb-4874-b3c9-beb00bc9e006" },
          { cells: ["2013", "Malayalam", "Fifth"] },
          { cells: ["2014", "Odia", "Sixth"], pyqExampleId: "426420ae-38b5-4ddf-9eb8-0393c0cc6b1c" },
          { cells: ["2024", "Marathi, Pali, Prakrit, Assamese, Bengali", "Seventh to eleventh, one day"] },
        ],
      },
      pyqExampleId: "ac63d956-32bb-4874-b3c9-beb00bc9e006",
      selfCheckExample: {
        prompt: "Which language was declared a classical language of India in 2013?",
        steps: [
          "The years in order are 2004, 2005, 2008, 2013, 2014 and 2024.",
          "2013 gave the status to one language only, the language of Kerala.",
        ],
        answer: "Malayalam",
      },
      practiceSet: [
        { prompt: "In which year was Sanskrit declared a classical language of India?", answer: "2005" },
        { prompt: "How many languages were given classical status on 3 October 2024?", answer: "Five" },
        { prompt: "In which year was Marathi declared a classical language of India?", answer: "2024" },
        { prompt: "By the end of 2024, how many Indian languages held classical status?", answer: "Eleven" },
      ],
      traps: [
        {
          title: "Sanskrit is older but came second",
          body: "Sanskrit has the older texts, so a student guesses it was first. Tamil was declared first, in 2004; Sanskrit followed in 2005.",
        },
        {
          title: "2008 gave two languages",
          body: "Telugu and Kannada were declared on the same day in 2008. An option that names only one of them for 2008, or splits them across two years, is wrong.",
        },
        {
          title: "Five languages in 2024, not one",
          body: "Marathi, Pali, Prakrit, Assamese and Bengali all got the status in 2024. Odia, the last before them, was in 2014, ten years earlier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsacla-status",
      name: "What classical status is and what it brings",
      intuition:
        "Classical status is a mark of age and literary wealth. It brings money and institutions for study. It changes nothing about which language a state or school must use, so options about replacing, reducing or imposing languages fall away first.",
      definition:
        "- **Who grants it:** the Government of India, by a Union Cabinet decision, on the advice of a committee of language experts. The **Constitution does not** grant it.\n" +
        "- **What qualifies:** early texts with a recorded history of about **1,500 to 2,000 years**, and a body of ancient literature treated as heritage by generations of speakers.\n" +
        "- **What it brings:** awards for scholars of the language, a **Centre of Excellence** for its study, and university chairs. For Tamil this is the **Central Institute of Classical Tamil**, Chennai.\n" +
        "- **What it is not:** it is not the **Eighth Schedule** (the Constitution's list of 22 languages) and not an official language. Pali and Prakrit are classical but are not in the Eighth Schedule.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Main purpose", "Research into and preservation of an ancient language and its texts"], pyqExampleId: "caa19e86-5a59-4610-b48f-d01cf821dbc5" },
          { cells: ["Granted by", "The Government of India (Union Cabinet)"] },
          { cells: ["Age of early texts", "About 1,500 to 2,000 years of recorded history"] },
          { cells: ["Support given", "Scholar awards, a Centre of Excellence, university chairs"] },
          { cells: ["Classical but not in the Eighth Schedule", "Pali and Prakrit"] },
        ],
      },
      pyqExampleId: "caa19e86-5a59-4610-b48f-d01cf821dbc5",
      selfCheckExample: {
        prompt: "Is classical language status granted by the Constitution of India or by the Government of India?",
        steps: [
          "The Constitution lists 22 languages in its Eighth Schedule, which is a separate list.",
          "Classical status is a decision of the Union Cabinet, on experts' advice.",
        ],
        answer: "By the Government of India",
      },
      practiceSet: [
        { prompt: "About how old must a language's early recorded texts be for classical status?", answer: "About 1,500 to 2,000 years" },
        { prompt: "Which institute in Chennai supports the study of classical Tamil?", answer: "The Central Institute of Classical Tamil" },
        { prompt: "Is Pali one of the 22 languages of the Eighth Schedule?", answer: "No" },
        { prompt: "Does classical status make a language compulsory in schools?", answer: "No" },
      ],
      traps: [
        {
          title: "The Government grants it, not the Constitution",
          body: "One RRB stem says the status was given \"by the Constitution of India\". It is a Government of India decision; the year asked, 2004 for Tamil, is still the answer.",
        },
        {
          title: "Classical is not the Eighth Schedule",
          body: "The Eighth Schedule lists 22 languages in the Constitution. The classical list is a separate one of eleven, and Pali and Prakrit are on it without being in the Schedule.",
        },
        {
          title: "Status does not impose a language",
          body: "Classical status funds study and preservation. It does not make a language official or compulsory, and it does not replace or reduce any other language.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsacla-scripts",
      name: "Scripts of the classical languages",
      intuition:
        "A script question names a chain of old scripts and asks the language. Find the one script in the chain that belongs to a single region: Kolezhuthu is Kerala's, so the language is Malayalam. Nearly every Indian script goes back to Brahmi, so Brahmi alone never decides the answer.",
      definition:
        "- **Brahmi**, the script of Ashoka's edicts, is the parent of most Indian scripts.\n" +
        "- **Tamil:** its earliest script is **Tamil-Brahmi**; Vatteluttu was also used to write it.\n" +
        "- **Malayalam:** written in **Vatteluttu** and its Kerala offshoot **Kolezhuthu**; the modern script grew from **Grantha**.\n" +
        "- **Telugu and Kannada:** both grew from one shared script, the **Telugu-Kannada** script, which later split in two.\n" +
        "- **Sanskrit:** has been written in many scripts; today mostly **Devanagari**. Marathi is also written in Devanagari.\n" +
        "- **Bengali and Assamese** share one script, the **Bengali-Assamese** (Eastern Nagari) script.",
      table: {
        columns: ["Language", "Script line to remember"],
        rows: [
          { cells: ["Malayalam", "Vatteluttu, Kolezhuthu, Grantha, then the modern Malayalam script"], pyqExampleId: "d32047fd-16c1-4d87-aa25-de964941376b" },
          { cells: ["Tamil", "Tamil-Brahmi first; Vatteluttu also used"] },
          { cells: ["Telugu and Kannada", "One shared Telugu-Kannada script, later split"] },
          { cells: ["Sanskrit and Marathi", "Devanagari today"] },
          { cells: ["Bengali and Assamese", "One shared Bengali-Assamese script"] },
          { cells: ["Pali and Prakrit", "Brahmi in Ashoka's time"] },
        ],
      },
      pyqExampleId: "d32047fd-16c1-4d87-aa25-de964941376b",
      selfCheckExample: {
        prompt: "Which ancient script, used in Ashoka's edicts, is the parent of most Indian scripts?",
        steps: [
          "Tamil-Brahmi, Grantha and the Telugu-Kannada script all descend from one older script.",
          "That script is the one Ashoka's edicts were carved in.",
        ],
        answer: "Brahmi",
      },
      practiceSet: [
        { prompt: "Which two classical languages grew from one shared script that later split in two?", answer: "Telugu and Kannada" },
        { prompt: "In which script is Sanskrit mostly written today?", answer: "Devanagari" },
        { prompt: "What was the earliest script used to write Tamil?", answer: "Tamil-Brahmi" },
        { prompt: "Which classical language shares its script with Bengali?", answer: "Assamese" },
      ],
      traps: [
        {
          title: "Vatteluttu alone does not settle it",
          body: "Vatteluttu was used for both Tamil and Malayalam. Kolezhuthu, its offshoot, was used in Kerala, so a chain that includes Kolezhuthu points to Malayalam.",
        },
        {
          title: "Sanskrit has no script of its own",
          body: "Sanskrit has been written in many scripts over the centuries. Devanagari is the usual one today, but it is not the only script ever used for it.",
        },
        {
          title: "Bengali and Assamese share a script",
          body: "Bengali and Assamese are written in one script with a few letters different. An option calling them two unrelated scripts is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbsacla-sites",
      name: "India's natural World Heritage Sites",
      intuition:
        "A natural site question gives one feature (a mangrove, a rhino, a bird sanctuary, a valley of flowers) and a year. Tie each park to its state and its one feature. A park that is famous but not on UNESCO's list, like Gir or Jim Corbett, is the usual wrong option.",
      definition:
        "India has **seven natural** World Heritage Sites and **one mixed** site (natural and cultural):\n" +
        "- **1985:** Kaziranga (Assam, one-horned rhinoceros), Manas (Assam) and Keoladeo (Bharatpur, Rajasthan, water birds).\n" +
        "- **1987:** **Sundarbans** (West Bengal), the world's largest mangrove forest and home of the Royal Bengal tiger.\n" +
        "- **1988:** Nanda Devi National Park (Uttarakhand), with the Valley of Flowers added in 2005.\n" +
        "- **2012:** the Western Ghats. **2014:** the Great Himalayan National Park (Himachal Pradesh).\n" +
        "- **2016:** Khangchendzonga National Park (Sikkim), India's only **mixed** site.",
      table: {
        columns: ["Site", "State", "Year listed", "Remember for"],
        rows: [
          { cells: ["Sundarbans National Park", "West Bengal", "1987", "Mangrove forest, Royal Bengal tiger"], pyqExampleId: "ba670300-89e8-4b1b-a531-9d2302d78c7c" },
          { cells: ["Kaziranga National Park", "Assam", "1985", "Grasslands, one-horned rhinoceros"] },
          { cells: ["Manas National Park", "Assam", "1985", "Forest at the foot of the Himalayas"] },
          { cells: ["Keoladeo National Park", "Rajasthan", "1985", "Water birds at Bharatpur"] },
          { cells: ["Nanda Devi and Valley of Flowers", "Uttarakhand", "1988 (Valley added 2005)", "High mountain park and alpine flowers"] },
          { cells: ["Western Ghats", "Kerala, Karnataka, Tamil Nadu, Maharashtra", "2012", "A long mountain chain rich in species"] },
          { cells: ["Great Himalayan National Park", "Himachal Pradesh", "2014", "Western Himalayan forests"] },
          { cells: ["Khangchendzonga National Park", "Sikkim", "2016", "India's only mixed site"] },
        ],
      },
      pyqExampleId: "ba670300-89e8-4b1b-a531-9d2302d78c7c",
      selfCheckExample: {
        prompt: "Which national park in Assam, a World Heritage Site since 1985, is known for the one-horned rhinoceros?",
        steps: [
          "Two Assam parks were listed in 1985: Kaziranga and Manas.",
          "The one-horned rhinoceros is Kaziranga's mark.",
        ],
        answer: "Kaziranga National Park",
      },
      practiceSet: [
        { prompt: "Which is India's only mixed (natural and cultural) World Heritage Site?", answer: "Khangchendzonga National Park, Sikkim" },
        { prompt: "In which state is Keoladeo National Park?", answer: "Rajasthan" },
        { prompt: "In which year were the Western Ghats listed as a World Heritage Site?", answer: "2012" },
        { prompt: "Which World Heritage national park is in Himachal Pradesh?", answer: "The Great Himalayan National Park" },
      ],
      traps: [
        {
          title: "Gir and Jim Corbett are not World Heritage Sites",
          body: "Gir (lions) and Jim Corbett (India's first national park) are famous, but neither is on UNESCO's list. Strike them first in a World Heritage question.",
        },
        {
          title: "Mangroves mean Sundarbans, grasslands mean Kaziranga",
          body: "Kaziranga is a World Heritage Site too, but for grasslands and the rhinoceros. A question about mangroves points only to the Sundarbans.",
        },
        {
          title: "1985 and 1987 are different lists",
          body: "Kaziranga, Manas and Keoladeo were listed in 1985. The Sundarbans came two years later, in 1987.",
        },
      ],
    },
  ],
};
