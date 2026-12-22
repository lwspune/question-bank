import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_SSE_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "National Parks, Wildlife and Environment",
  title: "National Parks, Wildlife and Environment",
  oneLineDefinition:
    "The world meetings and treaties on climate, ozone, wetlands and waste with their years, India's wildlife projects with their animals and start years, and the national parks and reserves of India with their states.",
  whyItMatters:
    "Five questions in the bank, each from a different shift, four EASY and one MODERATE. Three ask which treaty or summit did a named job (binding climate cuts, the ozone phase-out, Agenda 21), one asks which animal a project protects, and one checks four statements on two projects, a biosphere reserve and a national park. Each turns on one pairing.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrusseen-climate",
      name: "Earth summits and climate treaties",
      intuition:
        "The climate questions name a meeting by its job: the first one, the one with an action plan, the one with binding cuts, the one where every country sets its own target. Tie each job to its year and city and the options sort themselves.",
      definition:
        "- **Stockholm Conference** (1972) was the UN Conference on the Human Environment, the **first UN conference on the environment**. It set up the **UN Environment Programme (UNEP)**, with its headquarters in **Nairobi**, Kenya. Its opening day, **5 June**, is now **World Environment Day**.\n" +
        "- **Earth Summit** (1992, **Rio de Janeiro**), the UN Conference on Environment and Development, adopted **Agenda 21** (an action plan for sustainable development) and the **Rio Declaration** (a list of principles, with no targets). The climate treaty (UNFCCC) and the Convention on Biological Diversity were opened for signature there.\n" +
        "- Countries in the UNFCCC meet every year at a **Conference of the Parties (COP)**.\n" +
        "- **Kyoto Protocol** (adopted 1997 at COP3, in force **2005**) was the **first treaty with legally binding cuts** in greenhouse gases, and only **developed countries** had to make them.\n" +
        "- **Paris Agreement** (2015, COP21) asks **every country** to set its own target, called a nationally determined contribution. Its aim is to keep warming well below 2 °C and to try for 1.5 °C.\n\n" +
        "**Speed move:** read the job word in the stem. Binding cuts for rich countries is Kyoto. All countries with their own targets is Paris. An action plan or Agenda 21 is Rio 1992. The first UN environment meeting is Stockholm 1972.",
      table: {
        columns: ["Meeting or treaty", "Year", "City", "Remember it for"],
        rows: [
          { cells: ["Stockholm Conference", "1972", "Stockholm", "First UN environment conference; set up UNEP"] },
          { cells: ["Earth Summit", "1992", "Rio de Janeiro", "Agenda 21 and the Rio Declaration"], pyqExampleId: "7f082ded-9693-492f-a28a-b585ae29eb82" },
          { cells: ["Kyoto Protocol", "1997", "Kyoto", "First binding cuts, developed countries only; in force 2005"], pyqExampleId: "137ff179-e3ae-48b8-b8fa-5b39cdc4e74f" },
          { cells: ["Paris Agreement", "2015", "Paris", "Every country sets its own target"] },
        ],
      },
      pyqExampleId: "137ff179-e3ae-48b8-b8fa-5b39cdc4e74f",
      selfCheckExample: {
        prompt: "At which UN conference was the UN Environment Programme set up, and in which year?",
        steps: [
          "UNEP came out of the first UN conference on the environment.",
          "That conference met in Stockholm in 1972.",
        ],
        answer: "The Stockholm Conference, 1972",
      },
      practiceSet: [
        { prompt: "In which year did the Kyoto Protocol come into force?", answer: "2005" },
        { prompt: "On which date is World Environment Day observed?", answer: "5 June" },
        { prompt: "Under which treaty does every country set its own nationally determined contribution?", answer: "The Paris Agreement" },
        { prompt: "At which COP was the Paris Agreement adopted?", answer: "COP21 (2015)" },
        { prompt: "In which city is the headquarters of the UN Environment Programme?", answer: "Nairobi" },
        { prompt: "At which COP was the Kyoto Protocol adopted?", answer: "COP3 (1997)" },
        { prompt: "In which city was the 1992 Earth Summit held?", answer: "Rio de Janeiro" },
      ],
      traps: [
        {
          title: "Kyoto bound only rich countries; Paris covers everyone",
          body: "The **Kyoto Protocol** gave binding cuts to **developed countries only**. The **Paris Agreement** asks **all countries** to set their own targets, so it is not the first binding treaty for developed countries.",
        },
        {
          title: "The Rio Declaration sets no targets",
          body: "The **Rio Declaration** (1992) is a list of principles and **Agenda 21** is an action plan. Neither has binding emission cuts; those came first with **Kyoto** in 1997.",
        },
        {
          title: "Kyoto was adopted in 1997 and came into force in 2005",
          body: "A stem asking when Kyoto was **adopted** wants **1997**; one asking when it **came into force** wants **2005**.",
        },
        {
          title: "Stockholm 1972 is not the Stockholm Convention",
          body: "The **Stockholm Conference** of **1972** was the first UN environment meeting. The **Stockholm Convention** of **2001** is a separate treaty on persistent organic pollutants.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusseen-treaties",
      name: "Ozone, wetland, waste and wildlife-trade treaties",
      intuition:
        "Each of these treaties has one subject, and the options mix them freely. Learn the subject word with each name: ozone, wetlands, hazardous waste, wildlife trade, persistent pollutants.",
      definition:
        "- **Vienna Convention** (1985) is the framework treaty for **protecting the ozone layer**. The **Montreal Protocol** (1987) under it sets the timetable to **phase out ozone-depleting substances** such as **CFCs and halons**. **16 September**, the day it was signed, is the International Day for the Preservation of the Ozone Layer.\n" +
        "- **Kigali Amendment** (2016) to the Montreal Protocol **phases down HFCs**. HFCs do not harm the ozone layer, but they are strong greenhouse gases.\n" +
        "- **Ramsar Convention** (1971, signed at Ramsar in **Iran**) protects **wetlands**. **2 February** is World Wetlands Day. **Chilika Lake** (Odisha) and **Keoladeo** (Rajasthan) were India's first two Ramsar sites.\n" +
        "- **CITES** (1973, Washington) controls **international trade in endangered wild animals and plants**.\n" +
        "- **Basel Convention** (1989) controls the **movement of hazardous waste** between countries.\n" +
        "- **Stockholm Convention** (2001) bans or limits **persistent organic pollutants** such as DDT.\n\n" +
        "**Speed move:** find the subject word in the stem and strike every option whose subject differs. Ozone means Vienna or Montreal; wetlands means Ramsar; waste means Basel; climate means Kyoto or Paris.",
      table: {
        columns: ["Treaty", "Year", "Deals with"],
        rows: [
          { cells: ["Ramsar Convention", "1971", "Wetlands"] },
          { cells: ["CITES", "1973", "Trade in endangered wild animals and plants"] },
          { cells: ["Vienna Convention", "1985", "Framework for protecting the ozone layer"] },
          { cells: ["Montreal Protocol", "1987", "Phase-out of ozone-depleting substances (CFCs, halons)"], pyqExampleId: "4b86e5c4-7214-4e8f-a7cf-4fdbb06e4a3a" },
          { cells: ["Basel Convention", "1989", "Hazardous waste moving between countries"] },
          { cells: ["Stockholm Convention", "2001", "Persistent organic pollutants"] },
          { cells: ["Kigali Amendment", "2016", "Phase-down of HFCs under the Montreal Protocol"] },
        ],
      },
      pyqExampleId: "4b86e5c4-7214-4e8f-a7cf-4fdbb06e4a3a",
      selfCheckExample: {
        prompt: "Which convention controls the movement of hazardous waste from one country to another?",
        steps: [
          "Ramsar is about wetlands and CITES is about wildlife trade, so both are out.",
          "The treaty on hazardous waste crossing borders is the Basel Convention of 1989.",
        ],
        answer: "The Basel Convention",
      },
      practiceSet: [
        { prompt: "Which convention protects wetlands?", answer: "The Ramsar Convention" },
        { prompt: "In which country is the town of Ramsar?", answer: "Iran" },
        { prompt: "Which amendment to the Montreal Protocol phases down HFCs?", answer: "The Kigali Amendment (2016)" },
        { prompt: "Which treaty controls international trade in endangered wild animals and plants?", answer: "CITES" },
        { prompt: "Which 2001 treaty deals with persistent organic pollutants?", answer: "The Stockholm Convention" },
        { prompt: "Which 1985 convention is the framework treaty for the ozone layer?", answer: "The Vienna Convention" },
        { prompt: "On which date is World Wetlands Day observed?", answer: "2 February" },
        { prompt: "Which lake in Odisha was one of India's first two Ramsar sites?", answer: "Chilika Lake" },
      ],
      traps: [
        {
          title: "Montreal is ozone; Kyoto is climate",
          body: "The **Montreal Protocol** phases out **ozone-depleting** gases. The **Kyoto Protocol** and the **Paris Agreement** deal with **greenhouse gases** and climate change.",
        },
        {
          title: "Two Vienna Conventions",
          body: "The **Vienna Convention of 1985** protects the ozone layer. The **Vienna Convention of 1961** is about **diplomatic relations** between countries and has nothing to do with the environment.",
        },
        {
          title: "Kigali cuts HFCs, which do not harm ozone",
          body: "The **Kigali Amendment** sits inside the Montreal Protocol, but HFCs are targeted because they **warm the climate**, not because they thin the ozone layer.",
        },
        {
          title: "Ramsar is wetlands, Basel is waste",
          body: "**Ramsar** (1971) protects **wetlands**. **Basel** (1989) controls **hazardous waste** across borders. Ramsar is a town in Iran and Basel a city in Switzerland, so learn each place with its subject.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusseen-projects",
      name: "Wildlife projects and their animals",
      intuition:
        "Most projects are named after the animal they save, so the name gives the answer. The hard ones use a local name (Hangul) or ask for the start year, and the wrong options are other animals of the same hills.",
      definition:
        "- **Project Tiger** began on **1 April 1973**, first at **Jim Corbett National Park** (Uttarakhand). It is now run by the National Tiger Conservation Authority.\n" +
        "- **Project Elephant** began in **1992** to protect elephants, their routes and their forests.\n" +
        "- **Project Hangul** (1970) saves the **hangul, the Kashmir stag**, a red deer found mainly in **Dachigam National Park** near Srinagar.\n" +
        "- The **Crocodile Conservation Project** began in **1975** in **Odisha**.\n" +
        "- **Project Snow Leopard** began in **2009** in the Himalayan states.\n" +
        "- **Project Cheetah** brought cheetahs from Namibia to **Kuno National Park** (Madhya Pradesh) in **2022**. India had declared the cheetah extinct in **1952**.\n\n" +
        "**Animals the options borrow:** the **red panda** is Sikkim's state animal, the **Himalayan musk deer** is Uttarakhand's, and the **Indian bison** is the **gaur**, Goa's state animal. None of them is the hangul.",
      table: {
        columns: ["Project", "Began", "Animal", "Where it began or centres"],
        rows: [
          { cells: ["Project Hangul", "1970", "Kashmir stag (hangul)", "Dachigam National Park, Jammu and Kashmir"], pyqExampleId: "48027c90-86da-4088-9b71-b845f9d83c28" },
          { cells: ["Project Tiger", "1973", "Tiger", "Jim Corbett National Park, Uttarakhand"] },
          { cells: ["Crocodile Conservation Project", "1975", "Crocodiles", "Odisha"] },
          { cells: ["Project Elephant", "1992", "Elephant", "Elephant reserves across India"] },
          { cells: ["Project Snow Leopard", "2009", "Snow leopard", "Himalayan states"] },
          { cells: ["Project Cheetah", "2022", "Cheetah", "Kuno National Park, Madhya Pradesh"] },
        ],
      },
      pyqExampleId: "48027c90-86da-4088-9b71-b845f9d83c28",
      selfCheckExample: {
        prompt: "In which national park were the cheetahs brought from Namibia released in 2022?",
        steps: [
          "Project Cheetah brought the animals back to India in 2022.",
          "They were released in Kuno National Park in Madhya Pradesh.",
        ],
        answer: "Kuno National Park",
      },
      practiceSet: [
        { prompt: "In which year did Project Tiger begin?", answer: "1973" },
        { prompt: "In which national park did Project Tiger begin?", answer: "Jim Corbett National Park" },
        { prompt: "In which national park is the hangul mainly found?", answer: "Dachigam National Park" },
        { prompt: "In which year did Project Snow Leopard begin?", answer: "2009" },
        { prompt: "In which state did the Crocodile Conservation Project begin in 1975?", answer: "Odisha" },
        { prompt: "What is the other name of the Indian bison?", answer: "The gaur" },
        { prompt: "In which year did India declare the cheetah extinct?", answer: "1952" },
      ],
      traps: [
        {
          title: "Tiger 1973, Elephant 1992",
          body: "**Project Tiger** is the older one, from **1973**. **Project Elephant** came almost twenty years later, in **1992**. Do not swap the two years.",
        },
        {
          title: "The hangul is a deer",
          body: "**Hangul** is the **Kashmir stag**, a red deer. The **Indian bison** is the **gaur**, a wild ox, and the **musk deer** is a different, smaller deer of the Himalaya.",
        },
        {
          title: "Musk deer belongs to Uttarakhand",
          body: "The **Himalayan musk deer** is the state animal of **Uttarakhand**. The **red panda** is the state animal of **Sikkim**. Neither is the animal of Project Hangul.",
        },
        {
          title: "Kuno has the cheetahs",
          body: "The cheetahs of **2022** went to **Kuno National Park** in **Madhya Pradesh**. Gir in Gujarat is the home of the **Asiatic lion**, not the cheetah.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrusseen-parks",
      name: "National parks and reserves by state",
      intuition:
        "A park question asks for its state or for the animal it is famous for. Learn each park with both, and watch the states that hold two famous parks, because the options swap them.",
      definition:
        "- **Rajasthan:** **Keoladeo National Park** at **Bharatpur** is a bird park and a World Heritage Site. **Ranthambore** is a tiger reserve.\n" +
        "- **Madhya Pradesh:** **Kanha** is known for the **barasingha** (swamp deer) and **Kuno** for the cheetahs of 2022.\n" +
        "- **West Bengal:** the **Sundarbans** (national park and biosphere reserve) hold the world's largest mangrove forest and the Royal Bengal tiger. The forest runs on into Bangladesh.\n" +
        "- **Assam:** **Kaziranga** is home to the **one-horned rhinoceros**. **Gujarat:** **Gir** is the last home of the **Asiatic lion**.\n" +
        "- **Uttarakhand:** **Jim Corbett** (1936) was **India's first national park**. **Kerala:** **Periyar** is an elephant and tiger reserve.\n" +
        "- The **Nilgiri Biosphere Reserve** (1986, Tamil Nadu, Kerala and Karnataka) was **India's first biosphere reserve**.\n\n" +
        "**Speed move for statement questions:** judge the statement you are surest of first. If it is false, strike every option that contains it; if it is true, strike every option that leaves it out. One or two such checks usually leave one option.",
      table: {
        columns: ["Park or reserve", "State", "Known for"],
        rows: [
          { cells: ["Keoladeo National Park", "Rajasthan (Bharatpur)", "Water birds; World Heritage Site"], pyqExampleId: "df132aa6-ac4d-4303-8505-a9634f9ef585" },
          { cells: ["Ranthambore National Park", "Rajasthan", "Tigers"] },
          { cells: ["Sundarbans", "West Bengal", "Mangroves and the Royal Bengal tiger"] },
          { cells: ["Kaziranga National Park", "Assam", "One-horned rhinoceros"] },
          { cells: ["Gir National Park", "Gujarat", "Asiatic lion"] },
          { cells: ["Kanha National Park", "Madhya Pradesh", "Barasingha (swamp deer)"] },
          { cells: ["Kuno National Park", "Madhya Pradesh", "Cheetahs brought back in 2022"] },
          { cells: ["Jim Corbett National Park", "Uttarakhand", "India's first national park (1936)"] },
          { cells: ["Dachigam National Park", "Jammu and Kashmir", "Hangul (Kashmir stag)"] },
          { cells: ["Periyar", "Kerala", "Elephants and tigers"] },
          { cells: ["Nilgiri Biosphere Reserve", "Tamil Nadu, Kerala, Karnataka", "India's first biosphere reserve (1986)"] },
        ],
      },
      pyqExampleId: "df132aa6-ac4d-4303-8505-a9634f9ef585",
      selfCheckExample: {
        prompt:
          "Consider two statements. 1. Kaziranga National Park is in Assam. 2. Gir National Park is in Rajasthan. Which of them is correct?",
        steps: [
          "Kaziranga, the park of the one-horned rhinoceros, is in Assam, so statement 1 is true.",
          "Gir, the home of the Asiatic lion, is in Gujarat, not Rajasthan, so statement 2 is false.",
        ],
        answer: "Only statement 1",
      },
      practiceSet: [
        { prompt: "In which state is Kaziranga National Park?", answer: "Assam" },
        { prompt: "Which national park is the last home of the Asiatic lion?", answer: "Gir National Park" },
        { prompt: "Which animal is Kanha National Park known for?", answer: "The barasingha (swamp deer)" },
        { prompt: "Which was India's first national park?", answer: "Jim Corbett National Park (1936)" },
        { prompt: "Which was India's first biosphere reserve?", answer: "The Nilgiri Biosphere Reserve" },
        { prompt: "In which state is Ranthambore National Park?", answer: "Rajasthan" },
        { prompt: "In which state is Periyar, the elephant and tiger reserve?", answer: "Kerala" },
      ],
      traps: [
        {
          title: "Keoladeo is in Rajasthan",
          body: "**Keoladeo National Park** is at **Bharatpur** in **Rajasthan**. A statement that puts it in **Madhya Pradesh** is false.",
        },
        {
          title: "Rajasthan has two famous parks",
          body: "**Keoladeo** in Rajasthan is the **bird** park; **Ranthambore**, also in Rajasthan, is the **tiger** park. Match the animal, not only the state.",
        },
        {
          title: "Kanha and Kuno are both in Madhya Pradesh",
          body: "**Kanha** is known for the **barasingha**; **Kuno** is known for the **cheetahs** of 2022. The shared state and the shared first letter make them easy to swap.",
        },
        {
          title: "First national park and first biosphere reserve differ",
          body: "**Jim Corbett** (1936, Uttarakhand) was India's first **national park**. The **Nilgiri** reserve (1986) was India's first **biosphere reserve**.",
        },
      ],
    },
  ],
};
