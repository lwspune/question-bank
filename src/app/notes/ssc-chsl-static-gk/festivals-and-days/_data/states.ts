import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SFD_STATES_NOTE: SubtopicNote = {
  subtopicName: "Festivals and Fairs",
  title: "Festivals and Fairs of the States",
  oneLineDefinition:
    "Festivals and fairs that belong to one state: the hill fairs of Himachal, the gardens of Kashmir and Haryana, Rajasthan's festivals against Karnataka's, and the tribal festivals of the North-East.",
  whyItMatters:
    "Nine questions in the bank, seven of them from the 2025 shifts, and five of the six MODERATE questions of the chapter are here. Seven name a festival or fair and ask its state or city, one asks which festival is not Rajasthan's, and one asks what kind of festival it is. Five are tribal festivals of the North-East, where the community's name is the fastest way to the state.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslsfdst-community",
      name: "Find the community, then the state",
      intuition:
        "A festival of the hills or the North-East nearly always belongs to one community, and that community nearly always has one home state. When you do not know the festival, place the people who keep it.",
      definition:
        "The method, in three steps:\n" +
        "- **1. Read the community** from the stem (the stem often names it) or recall it from the festival.\n" +
        "- **2. Place the community.** **Meghalaya**: Khasi, Jaintia (Pnar) and Garo. **Nagaland**: the Naga tribes (Angami, Ao, Sumi, Pochury and others). **Manipur**: the Meitei, and the Zeliangrong Naga. **Sikkim**: Bhutia, Lepcha and the Kirat Rai and Limbu. **Mizoram**: the Mizo.\n" +
        "- **3. Strike the far options.** An option outside the North-East (Goa, Gujarat, Kerala) falls at once; then choose between the hill states.\n\n" +
        "Where it breaks: a community that lives across a border (the Naga tribes in Nagaland and Manipur) needs the festival itself to settle the state, so learn the tables below.",
      authoredExample: {
        prompt: "Behdienkhlam is a festival of the Pnar (Jaintia) people. In which state is it celebrated? (a) Tripura (b) Meghalaya (c) Kerala (d) Mizoram",
        steps: [
          "The community is the Pnar, also called the Jaintia.",
          "The Jaintia Hills are in Meghalaya, so Tripura, Kerala and Mizoram fall.",
        ],
        answer: "(b) Meghalaya",
      },
      selfCheckExample: {
        prompt: "Chapchar Kut is a spring festival of the Mizo people. In which state is it held?",
        steps: ["The Mizo are the people of Mizoram.", "So the festival is Mizoram's."],
        answer: "Mizoram",
      },
      practiceSet: [
        { prompt: "The Khasi people, who keep many thanksgiving dances, live mainly in which state?", answer: "Meghalaya" },
        { prompt: "The Angami tribe belongs to which state?", answer: "Nagaland" },
        { prompt: "The Meitei people form the largest community of which state?", answer: "Manipur" },
        { prompt: "The Bhutia and Lepcha communities are native to which state?", answer: "Sikkim" },
      ],
      traps: [
        {
          title: "A Naga tribe is not always in Nagaland",
          body: "The **Zeliangrong** Naga (Rongmei, Liangmai, Zeme) live mostly in **Manipur**, so their festival **Gaan-Ngai** is Manipur's. Check the festival before you answer Nagaland for every Naga name.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfdst-north",
      name: "Fairs and festivals of the north and west",
      intuition:
        "Outside the North-East the question usually names a fair, a garden festival or a state festival and asks where it is held. Tie each one to its district or city: the place is easier to remember than the state, and it gives the state at once.",
      definition:
        "The north and west:\n" +
        "- **Manimahesh fair**: **Chamba district, Himachal Pradesh**; pilgrims walk to **Manimahesh Lake** below Manimahesh Kailash, sacred to **Lord Shiva**.\n" +
        "- **Minjar fair**: also **Chamba, Himachal Pradesh**; named after the maize tassels (minjar) offered to the river.\n" +
        "- **Kullu Dussehra**: **Kullu, Himachal Pradesh**; it begins on Vijaya Dashami and lasts a week.\n" +
        "- **Tulip Festival**: **Srinagar, Jammu and Kashmir**, each spring, at the **Indira Gandhi Memorial Tulip Garden** near the **Dal Lake**, Asia's largest tulip garden.\n" +
        "- **Pinjore Heritage Festival**: **Haryana**, at the Mughal-era **Pinjore (Yadavindra) Gardens** in **Panchkula** district.\n" +
        "- **Surajkund Crafts Mela**: **Faridabad, Haryana**, each February.\n" +
        "- **Rajasthan**: **Teej** (the monsoon festival of **Parvati**), **Gangaur** (women worship **Gauri** after Holi), **Makar Sankranti** kite flying, the **Pushkar** camel fair and the **Desert Festival** of **Jaisalmer**.\n" +
        "- **Karaga**: **Karnataka**, best known from **Bengaluru**, in honour of **Draupadi**. It is the outsider in a list of Rajasthan's festivals.\n" +
        "- **Speed move:** in a 'NOT celebrated in' question, strike every festival you can place in the state; the one left belongs elsewhere.",
      table: {
        columns: ["Fair or festival", "State", "Where or what"],
        rows: [
          { cells: ["Manimahesh fair", "Himachal Pradesh", "Chamba; pilgrimage to Manimahesh Lake, for Shiva"] },
          { cells: ["Minjar fair", "Himachal Pradesh", "Chamba; maize tassels offered to the river"] },
          { cells: ["Kullu Dussehra", "Himachal Pradesh", "Kullu; starts on Vijaya Dashami, lasts a week"] },
          { cells: ["Tulip Festival", "Jammu and Kashmir", "Srinagar; tulip garden by the Dal Lake"] },
          { cells: ["Pinjore Heritage Festival", "Haryana", "Pinjore (Yadavindra) Gardens, Panchkula"] },
          { cells: ["Surajkund Crafts Mela", "Haryana", "Faridabad, in February"] },
          { cells: ["Teej", "Rajasthan", "Monsoon festival of Parvati"] },
          { cells: ["Gangaur", "Rajasthan", "Women worship Gauri after Holi"] },
          { cells: ["Pushkar fair", "Rajasthan", "Camel fair at Pushkar, Ajmer district"] },
          { cells: ["Desert Festival", "Rajasthan", "Jaisalmer"] },
          { cells: ["Karaga", "Karnataka", "Bengaluru; in honour of Draupadi"] },
        ],
      },
      pyqExampleId: "792c6a03-6cbf-4244-a95b-dd442c3365a5",
      selfCheckExample: {
        prompt: "In which city is the Desert Festival of Rajasthan held?",
        steps: ["The festival is held among the dunes of the Thar.", "Its city is Jaisalmer."],
        answer: "Jaisalmer",
      },
      practiceSet: [
        { prompt: "In which state is the Kullu Dussehra celebrated?", answer: "Himachal Pradesh" },
        { prompt: "In which state is the Surajkund Crafts Mela held?", answer: "Haryana" },
        { prompt: "Karaga, a festival in honour of Draupadi, belongs to which state?", answer: "Karnataka" },
        { prompt: "Which goddess do the women of Rajasthan worship in Gangaur?", answer: "Gauri (Parvati)" },
      ],
      traps: [
        {
          title: "Pinjore is in Haryana, not the hills",
          body: "**Pinjore** lies at the foot of the Shivaliks, so a hill state looks right, but its gardens and festival belong to **Haryana** (Panchkula district).",
        },
        {
          title: "Two Chamba fairs",
          body: "**Manimahesh** is a pilgrimage to a lake sacred to Shiva; **Minjar** is a maize-tassel fair. Both are in **Chamba, Himachal Pradesh**, so either way the state is the same.",
        },
        {
          title: "Srinagar holds the tulips",
          body: "The **Tulip Festival** is in **Srinagar**, Jammu and Kashmir, by the Dal Lake. No big city of the plains (Patna, Kolkata, Mumbai) holds it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfdst-megsikkim",
      name: "Meghalaya and Sikkim",
      intuition:
        "Meghalaya's festivals are mostly dances of thanksgiving by its three peoples, and Sikkim's are prayers to the earth and the mountains. The community in the stem points to the state; the festival's purpose settles the rest.",
      definition:
        "Meghalaya:\n" +
        "- **Shad Suk Mynsiem**: the **Khasi** thanksgiving dance, each **April** in **Shillong**.\n" +
        "- **Chad Laho**: a **dance festival** of the **Pnar (Jaintia)**, held in thanksgiving after the harvest; 'chad' means dance.\n" +
        "- **Behdienkhlam**: the **Pnar (Jaintia)** festival for driving away disease, each **July** at **Jowai**.\n" +
        "- **Wangala**: the **Garo** harvest festival, the 'hundred drums', for the sun god **Saljong**.\n\n" +
        "Sikkim:\n" +
        "- **Sakewa**: the **Kirat Khambu Rai** community's worship of **Mother Earth** before sowing (Bhumi Puja), with the **Sakela** dance.\n" +
        "- **Losoong**: the **Sikkimese new year** of the **Bhutia**, at the end of the harvest in December.\n" +
        "- **Pang Lhabsol**: worship of **Mount Kanchenjunga** as Sikkim's guardian deity.",
      table: {
        columns: ["Festival", "Community", "State", "What it is"],
        rows: [
          { cells: ["Shad Suk Mynsiem", "Khasi", "Meghalaya", "Thanksgiving dance, April, Shillong"] },
          { cells: ["Chad Laho", "Pnar (Jaintia)", "Meghalaya", "Dance festival after the harvest"] },
          { cells: ["Behdienkhlam", "Pnar (Jaintia)", "Meghalaya", "Driving away disease, July, Jowai"] },
          { cells: ["Wangala", "Garo", "Meghalaya", "Hundred drums harvest festival"] },
          { cells: ["Sakewa", "Kirat Khambu Rai", "Sikkim", "Worship of Mother Earth before sowing"] },
          { cells: ["Losoong", "Bhutia", "Sikkim", "Sikkimese new year, December"] },
          { cells: ["Pang Lhabsol", "Bhutia and Lepcha", "Sikkim", "Worship of Mount Kanchenjunga"] },
        ],
      },
      pyqExampleId: "ca12c28f-d57a-4fd5-9a97-cd10e01e4f05",
      selfCheckExample: {
        prompt: "Which festival of Sikkim worships Mount Kanchenjunga?",
        steps: ["Sikkim treats Kanchenjunga as its guardian deity.", "The festival of that worship is Pang Lhabsol."],
        answer: "Pang Lhabsol",
      },
      practiceSet: [
        { prompt: "Wangala, the hundred drums festival, is kept by which community?", answer: "The Garo" },
        { prompt: "In which town of Meghalaya is Behdienkhlam celebrated?", answer: "Jowai" },
        { prompt: "Losoong, the Sikkimese new year, is celebrated by which community?", answer: "The Bhutia" },
        { prompt: "Which dance is performed at Sakewa?", answer: "The Sakela dance" },
      ],
      traps: [
        {
          title: "Chad Laho is a dance, not a feast",
          body: "In **Chad Laho**, 'chad' means **dance**: it is a dance festival of thanksgiving after the harvest, not a cooking, painting or wrestling contest.",
        },
        {
          title: "Sakewa is Sikkim's, not Arunachal's",
          body: "**Sakewa** belongs to the **Kirat Khambu Rai** of **Sikkim**. Arunachal Pradesh and Himachal Pradesh are hill states too, which is why they sit among the options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsfdst-naga",
      name: "Nagaland, Manipur and Mizoram",
      intuition:
        "Each Naga tribe keeps its own festival, usually tied to sowing or harvest, so the tribe's name and the season together place it. Manipur adds the Meitei festivals, and Mizoram the festivals of the jhum fields.",
      definition:
        "Nagaland:\n" +
        "- **Nazu**: the **Pochury Naga** festival of **Phek district**, in **February**, before sowing.\n" +
        "- **Sekrenyi**: the **Angami** festival of purification, in **February**.\n" +
        "- **Moatsu**: the **Ao** festival in **May**, after the sowing.\n" +
        "- **Hornbill Festival**: all the Naga tribes together, **1 to 10 December**, at **Kisama** near **Kohima**; called the festival of festivals.\n\n" +
        "Manipur:\n" +
        "- **Gaan-Ngai**: the main post-harvest festival of the **Zeliangrong Naga** (Rongmei, Liangmai, Zeme), in **December and January**.\n" +
        "- **Lai Haraoba**: the **Meitei** festival to please the forest gods (**Umang Lai**).\n\n" +
        "Mizoram:\n" +
        "- **Chapchar Kut**: the **Mizo** spring festival after the jungle is cleared for jhum farming, in **March**.",
      table: {
        columns: ["Festival", "Community", "State", "When or what"],
        rows: [
          { cells: ["Nazu", "Pochury Naga", "Nagaland", "February, before sowing; Phek district"] },
          { cells: ["Sekrenyi", "Angami Naga", "Nagaland", "February, purification"] },
          { cells: ["Moatsu", "Ao Naga", "Nagaland", "May, after sowing"] },
          { cells: ["Hornbill Festival", "All Naga tribes", "Nagaland", "1 to 10 December, Kisama near Kohima"] },
          { cells: ["Gaan-Ngai", "Zeliangrong Naga", "Manipur", "Post-harvest, December and January"] },
          { cells: ["Lai Haraoba", "Meitei", "Manipur", "Pleasing the forest gods, Umang Lai"] },
          { cells: ["Chapchar Kut", "Mizo", "Mizoram", "Spring, after clearing the jhum fields"] },
        ],
      },
      pyqExampleId: "48c41318-06df-4044-907a-9b6403c3c334",
      selfCheckExample: {
        prompt: "Near which town is the Hornbill Festival of Nagaland held?",
        steps: ["The festival is staged at the Kisama heritage village.", "Kisama lies near Kohima, the capital of Nagaland."],
        answer: "Kohima",
      },
      practiceSet: [
        { prompt: "Sekrenyi is a festival of which Naga tribe?", answer: "The Angami" },
        { prompt: "Lai Haraoba is a festival of which state?", answer: "Manipur" },
        { prompt: "Gaan-Ngai is the post-harvest festival of which Naga group?", answer: "The Zeliangrong (Rongmei, Liangmai and Zeme)" },
        { prompt: "On which dates is the Hornbill Festival held each year?", answer: "1 to 10 December" },
      ],
      traps: [
        {
          title: "Gaan-Ngai is Manipur's",
          body: "**Gaan-Ngai** is kept by a Naga group, but its home is **Manipur**, with smaller celebrations in Nagaland and Assam. Answer Manipur.",
        },
        {
          title: "Nazu comes before the sowing",
          body: "**Nazu**, the Pochury festival of **Nagaland**, is held in **February** before the fields are sown. **Moatsu** (Ao) comes in May, after the sowing.",
        },
      ],
    },
  ],
};
