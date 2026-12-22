import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HME_ARCHITECTURE_NOTE: SubtopicNote = {
  subtopicName: "Architecture and Painting",
  title: "Architecture and Painting",
  oneLineDefinition:
    "How to tell a northern temple from a southern one, which dynasty built which famous temple, how Sultanate and Mughal buildings differ from temples, and where the regional painting styles come from.",
  whyItMatters:
    "This is the biggest page of the chapter: 13 questions, ten of them EASY. They ask you to name a style from one feature, a builder from one temple, or a state from one monument or painting, so a short list of features and a dynasty table cover almost all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmear-styles",
      name: "Nagara, Dravida and the arch-and-dome style",
      intuition:
        "You can sort most buildings by their roof. A north Indian temple rises in a curved tower; a south Indian temple climbs in flat steps and has huge gateways. Buildings of the Sultans and the Mughals use true arches and domes, and they carry patterns instead of figures.",
      definition:
        "The features to look for:\n" +
        "- **Nagara** (north): a tall **curvilinear shikhara** over the sanctum, topped by a ribbed stone disc (**amalaka**) and a pot-shaped **kalasha**. Examples: Lingaraja at Bhubaneswar, the Khajuraho temples, the Sun Temple at Konark.\n" +
        "- **Dravida** (south): a **pyramid-shaped vimana** rising in storeys over the sanctum, walled courtyards, and in later temples tall gateway towers called **gopurams**. Examples: Brihadeeswara at Thanjavur, Meenakshi at Madurai, the Shore Temple at Mamallapuram.\n" +
        "- **Trabeate**: the older Indian way of spanning a gap with **beams and lintels** laid across pillars, giving flat ceilings and corbelled roofs.\n" +
        "- **Arcuate**: the Indo-Islamic way, with true **arches** and **domes**, used widely from the Sultanate and above all by the Mughals.\n" +
        "- **Decoration** in Sultanate buildings avoided human and animal figures and used **arabesque** (interlaced leaf and geometric patterns) and **calligraphy**.",
      table: {
        columns: ["Style", "Mark to look for", "Example"],
        rows: [
          { cells: ["Nagara", "Curved shikhara with amalaka on top", "Lingaraja, Bhubaneswar"], pyqExampleId: "b70953ee-1380-4260-a776-9c879706f00b" },
          { cells: ["Dravida", "Stepped vimana and gopurams", "Meenakshi, Madurai"], pyqExampleId: "8c22978b-9cf8-40ec-87c4-2c1f9f9b024b" },
          { cells: ["Trabeate", "Beams and lintels, flat ceilings", "Temples built before the Sultanate"] },
          { cells: ["Arcuate", "True arches and domes", "Mughal tombs and mosques"], pyqExampleId: "eb7a9af9-fdcf-4b60-906d-8518a0edaf08" },
          { cells: ["Sultanate ornament", "Arabesque and calligraphy, no figures", "Qutub Minar's carved bands"], pyqExampleId: "5f84e863-0aa0-4b19-a339-b678559ea225" },
        ],
      },
      pyqExampleId: "b70953ee-1380-4260-a776-9c879706f00b",
      selfCheckExample: {
        prompt: "A temple's sanctum has a tower that climbs in flat, stepped storeys, and the temple is entered through a tall gateway tower. Which style is it?",
        steps: ["A stepped, pyramid-shaped tower over the sanctum is a vimana.", "A gateway tower is a gopuram.", "Both belong to the southern style."],
        answer: "Dravida.",
      },
      practiceSet: [
        { prompt: "What is the ribbed stone disc on top of a Nagara shikhara called?", answer: "The amalaka" },
        { prompt: "What is the tall gateway tower of a Dravida temple called?", answer: "A gopuram" },
        { prompt: "Which building style spans openings with beams and lintels?", answer: "Trabeate" },
        { prompt: "Which pattern of interlaced leaves and geometric shapes decorates Sultanate buildings?", answer: "Arabesque" },
      ],
      traps: [
        {
          title: "Shikhara is north, vimana and gopuram are south",
          body: "A **curved shikhara** marks **Nagara**. A **stepped vimana** and **gopurams** mark **Dravida**, and a round dome over a relic belongs to a Buddhist stupa, not to either temple style.",
        },
        {
          title: "Konark and Lingaraja are in the east but are Nagara",
          body: "Odisha's temples are not a southern style. **Lingaraja**, **Konark** and the Khajuraho temples are all **Nagara**; Meenakshi and Brihadeeswara are the **Dravida** examples.",
        },
        {
          title: "Toranas, amalaka and kalasha are temple parts",
          body: "When asked how **Sultanate** buildings were decorated, rule out the temple words (torana, amalaka, kalasha). The answer is **arabesque** or calligraphy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmear-temples",
      name: "Famous temples and the dynasties that built them",
      intuition:
        "Each famous temple has one builder dynasty, and the wrong options are other dynasties of the same century. Tie the temple to its state first; the state usually leaves one dynasty standing.",
      definition:
        "Temples and their builders:\n" +
        "- **Kailasa Temple, Ellora** (Maharashtra): cut from a single rock in the eighth century under the **Rashtrakuta** king **Krishna I**.\n" +
        "- **Brihadeeswara Temple, Thanjavur** (Tamil Nadu): built by the **Chola** king **Rajaraja I**.\n" +
        "- **Thousand Pillar Temple, Hanamkonda** near Warangal (Telangana): built in **1163** by the **Kakatiya** king **Rudra Deva**. Warangal was the Kakatiya capital.\n" +
        "- **Lakshmana Temple, Khajuraho** (Madhya Pradesh): a **Chandela** temple whose sanctum holds a **Vaikuntha Vishnu**, a four-faced image with human, boar and lion faces.\n" +
        "- **Hoysala** temples are at **Belur** and **Halebidu** in Karnataka.\n" +
        "- **Sun temples**: **Konark** (Odisha, built by **Narasimhadeva I** of the **Eastern Ganga** dynasty), **Modhera** (Gujarat, under **Bhima I** of the **Chaulukya** or Solanki dynasty) and **Martand** (Kashmir, built by **Lalitaditya Muktapida**).",
      table: {
        columns: ["Temple", "Place", "Dynasty"],
        rows: [
          { cells: ["Kailasa (single rock)", "Ellora, Maharashtra", "Rashtrakuta"], pyqExampleId: "9ecf9375-e40a-476c-b698-479f9208e6a3" },
          { cells: ["Brihadeeswara", "Thanjavur, Tamil Nadu", "Chola"] },
          { cells: ["Thousand Pillar", "Hanamkonda, Telangana", "Kakatiya"], pyqExampleId: "1f4236b6-54a2-4a27-a063-04a75242450b" },
          { cells: ["Lakshmana (Vaikuntha Vishnu)", "Khajuraho, Madhya Pradesh", "Chandela"], pyqExampleId: "d0c22bb2-127b-4fac-b787-e40cdd586d91" },
          { cells: ["Konark Sun Temple", "Odisha", "Eastern Ganga"], pyqExampleId: "f2231bab-66a8-44e5-a5af-a528c86e426b" },
          { cells: ["Modhera Sun Temple", "Gujarat", "Chaulukya (Solanki)"] },
          { cells: ["Martand Sun Temple", "Kashmir", "Karkota (Lalitaditya)"] },
        ],
      },
      pyqExampleId: "9ecf9375-e40a-476c-b698-479f9208e6a3",
      selfCheckExample: {
        prompt: "Which dynasty built the Brihadeeswara Temple at Thanjavur, and under which king?",
        steps: ["Thanjavur was the Chola capital.", "The temple was built by Rajaraja I."],
        answer: "The Cholas, under Rajaraja I.",
      },
      practiceSet: [
        { prompt: "In which state is the Modhera Sun Temple?", answer: "Gujarat" },
        { prompt: "Which king built the Konark Sun Temple?", answer: "Narasimhadeva I of the Eastern Ganga dynasty" },
        { prompt: "Which dynasty built the temples at Belur and Halebidu?", answer: "The Hoysalas" },
        { prompt: "Which Kashmir ruler built the Martand Sun Temple?", answer: "Lalitaditya Muktapida" },
        { prompt: "Which dynasty built the Lakshmana Temple at Khajuraho?", answer: "The Chandelas" },
      ],
      traps: [
        {
          title: "Kailasa is Rashtrakuta, not Chalukya or Chola",
          body: "Ellora's **Kailasa** was cut under the **Rashtrakutas**. The Chalukyas built at Badami and Pattadakal, and the big Chola temple is **Brihadeeswara** at Thanjavur.",
        },
        {
          title: "Warangal points to the Kakatiyas",
          body: "The **Thousand Pillar Temple** is in Telangana, which leaves the **Kakatiyas**. The Hoysalas built in Karnataka, and the Rashtrakutas had faded by the tenth century.",
        },
        {
          title: "India has more than one great Sun temple",
          body: "Konark is the famous one, but **Modhera** in Gujarat and **Martand** in Kashmir are Sun temples too. When a list offers all three, all three are right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmear-islamic",
      name: "Sultanate and Mughal buildings",
      intuition:
        "Most questions here want a builder, a city or an architect. The Mughal buildings cluster in Agra and Delhi, so the trick is knowing which of the two cities each one stands in and which emperor ordered it.",
      definition:
        "Buildings to know:\n" +
        "- **Taj Mahal**, Agra (**Uttar Pradesh**), on the Yamuna: built by **Shah Jahan** for **Mumtaz Mahal**; its chief architect was **Ustad Ahmad Lahori**. A UNESCO World Heritage Site since **1983**.\n" +
        "- **Red Fort** and **Jama Masjid**, Delhi: also **Shah Jahan's**.\n" +
        "- **Humayun's Tomb**, Delhi: designed by **Mirak Mirza Ghiyas**.\n" +
        "- **Akbar's tomb** at **Sikandra** near Agra; **Fatehpur Sikri**, Akbar's capital.\n" +
        "- **Daulatabad Fort** (Maharashtra), the old Devagiri, renamed by Muhammad bin Tughlaq: inside it stand the **Chand Minar**, a **Jami Masjid**, the **Chini Mahal** and the **Bharat Mata Mandir**.",
      table: {
        columns: ["Building", "City", "Builder or architect"],
        rows: [
          { cells: ["Taj Mahal", "Agra, Uttar Pradesh", "Shah Jahan; architect Ustad Ahmad Lahori"], pyqExampleId: "27ffa9d7-aa29-4e67-a92f-86e0cee7f88f" },
          { cells: ["Red Fort", "Delhi", "Shah Jahan"] },
          { cells: ["Humayun's Tomb", "Delhi", "Designed by Mirak Mirza Ghiyas"], pyqExampleId: "b7b717ce-e2b3-4dc3-ab66-485096901183" },
          { cells: ["Akbar's tomb", "Sikandra, near Agra", "Begun by Akbar, finished by Jahangir"] },
          { cells: ["Chand Minar, Chini Mahal", "Daulatabad Fort, Maharashtra", "Inside the fort of old Devagiri"], pyqExampleId: "6c38dabb-1dff-4cf4-b787-a8ceb24508ac" },
        ],
      },
      pyqExampleId: "27ffa9d7-aa29-4e67-a92f-86e0cee7f88f",
      selfCheckExample: {
        prompt: "Who designed Humayun's Tomb in Delhi?",
        steps: ["Humayun's Tomb is the first great Mughal garden tomb in Delhi.", "Its architect was Mirak Mirza Ghiyas."],
        answer: "Mirak Mirza Ghiyas.",
      },
      practiceSet: [
        { prompt: "In which state is the Taj Mahal?", answer: "Uttar Pradesh" },
        { prompt: "For whom did Shah Jahan build the Taj Mahal?", answer: "His wife Mumtaz Mahal" },
        { prompt: "Which emperor built the Red Fort in Delhi?", answer: "Shah Jahan" },
        { prompt: "In which state is Daulatabad Fort?", answer: "Maharashtra" },
      ],
      traps: [
        {
          title: "Sikandra is in Agra, not inside Daulatabad",
          body: "**Sikandra** is the site of **Akbar's tomb** near Agra. The monuments inside **Daulatabad Fort** are the Chand Minar, the Jami Masjid, the Chini Mahal and the Bharat Mata Mandir.",
        },
        {
          title: "The Taj is in Uttar Pradesh, not Delhi",
          body: "Agra is in **Uttar Pradesh**. Delhi holds Shah Jahan's Red Fort and Jama Masjid, and Humayun's Tomb, but not the Taj.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmear-painting",
      name: "Regional painting styles and their states",
      intuition:
        "Painting questions are a straight pairing of a style with its state. The style's name often carries a place name, so the place tells you the state.",
      definition:
        "Pairs to know:\n" +
        "- **Cheriyal scroll painting**: from **Cheriyal** in Siddipet district, **Telangana**; long painted scrolls that storytellers unroll. It has a GI tag.\n" +
        "- **Kalamkari**: hand-painted or block-printed cloth of **Andhra Pradesh**.\n" +
        "- **Madhubani**: **Bihar**. **Pattachitra**: **Odisha**. **Warli**: **Maharashtra**.\n" +
        "- **Tanjore painting**: **Tamil Nadu**. **Mysore painting**: **Karnataka**. **Phad** scroll painting: **Rajasthan**.",
      table: {
        columns: ["Painting", "State"],
        rows: [
          { cells: ["Cheriyal scroll", "Telangana"], pyqExampleId: "92780158-30ae-4a48-bb2b-273eccee5161" },
          { cells: ["Kalamkari", "Andhra Pradesh"] },
          { cells: ["Madhubani", "Bihar"] },
          { cells: ["Pattachitra", "Odisha"] },
          { cells: ["Warli", "Maharashtra"] },
          { cells: ["Tanjore", "Tamil Nadu"] },
          { cells: ["Phad", "Rajasthan"] },
        ],
      },
      pyqExampleId: "92780158-30ae-4a48-bb2b-273eccee5161",
      selfCheckExample: {
        prompt: "Which painting tradition belongs to Odisha?",
        steps: ["Madhubani is Bihar's and Warli is Maharashtra's.", "Odisha's is Pattachitra, painted on cloth."],
        answer: "Pattachitra.",
      },
      practiceSet: [
        { prompt: "To which state does Madhubani painting belong?", answer: "Bihar" },
        { prompt: "To which state does Phad scroll painting belong?", answer: "Rajasthan" },
        { prompt: "Which state is Kalamkari painting from?", answer: "Andhra Pradesh" },
      ],
      traps: [
        {
          title: "Cheriyal is Telangana, Kalamkari is Andhra Pradesh",
          body: "The two Telugu states sit side by side in the options. **Cheriyal** scrolls come from **Telangana**; **Kalamkari** is the **Andhra Pradesh** craft.",
        },
      ],
    },
  ],
};
