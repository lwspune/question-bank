import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_HMO_REVOLTS_NOTE: SubtopicNote = {
  subtopicName: "Revolt of 1857 and Popular Uprisings",
  title: "Revolt of 1857 and Popular Uprisings",
  oneLineDefinition:
    "The armed risings against Company rule: the chiefs, militias and sepoys before 1857, the tribal and peasant revolts from Bengal to the Khasi Hills, and the great revolt of 1857 with its leaders city by city.",
  whyItMatters:
    "This page holds 16 questions, the most of any page here, and half of them are MODERATE. Only five are about 1857 itself: RRB asked more about the smaller risings, each a pairing of leader, region and year, and the wrong options are usually the leaders of the other risings on this page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbhmore-early",
      name: "Chiefs, militias and sepoys before 1857",
      intuition:
        "Before 1857 the resistance came from people the Company had stripped of land or position: southern chiefs, an old peasant militia in Odisha, Bundela chiefs, and sepoys at Vellore. Learn each by its region first, because the options often differ by state.",
      definition:
        "In time order:\n" +
        "- **Poligar rebellions (1799, and 1800 to 1801)**: the **palayakkarars** (local chiefs) of the **Tirunelveli** region, present-day **Tamil Nadu**, led by **Veerapandiya Kattabomman**, who was hanged in 1799.\n" +
        "- **Vellore Mutiny (10 July 1806)**: sepoys at Vellore fort rose against new rules on dress, turbans and caste marks.\n" +
        "- **Paika Rebellion (1817)**: the **Paikas** of **Khurda**, **Odisha**, were a **hereditary peasant militia** who held rent-free land for military and police service. When the British took Khurda (1803) and resumed their land, they rose under **Bakshi Jagabandhu**.\n" +
        "- **Bundela rising (1842)**: Bundela chiefs such as **Madhukar Shah** rose in **Sagar and Jabalpur**, in Bundelkhand, against British revenue demands.",
      table: {
        columns: ["Rising", "Year", "Leader", "Where (today)"],
        rows: [
          { cells: ["Poligar rebellion", "1799 and 1800 to 1801", "Veerapandiya Kattabomman", "Tirunelveli, Tamil Nadu"], pyqExampleId: "7db80fd2-e34d-4106-a69c-7994325ca8e9" },
          { cells: ["Vellore Mutiny", "1806", "Sepoys of the Vellore garrison", "Vellore, Tamil Nadu"], pyqExampleId: "26f8eefe-9798-4de2-80f4-0c0bab9fa91a" },
          { cells: ["Paika Rebellion", "1817", "Bakshi Jagabandhu", "Khurda, Odisha"], pyqExampleId: "ebb33cd4-e172-49fa-a750-447207407142" },
          { cells: ["Bundela rising", "1842", "Madhukar Shah and other Bundela chiefs", "Sagar and Jabalpur, Madhya Pradesh"], pyqExampleId: "5fc809be-8087-4b0a-b842-5a6291803b24" },
        ],
      },
      pyqExampleId: "324c1c55-1833-49fc-9c82-4c0b654517ea",
      selfCheckExample: {
        prompt: "A rising in Odisha in 1817 is described as led by men who held rent-free land in return for military service. Name the rising and its leader.",
        steps: ["Rent-free land for military service describes the Paikas of Khurda.", "Their leader was Bakshi Jagabandhu."],
        answer: "Paika Rebellion; Bakshi Jagabandhu.",
      },
      practiceSet: [
        { prompt: "Which Poligar chief of Tamil Nadu was hanged by the British in 1799?", answer: "Veerapandiya Kattabomman" },
        { prompt: "In which present-day state is Vellore, where the sepoys mutinied in 1806?", answer: "Tamil Nadu" },
        { prompt: "In which part of Odisha did the Paika Rebellion break out?", answer: "Khurda" },
        { prompt: "Which region rose in the Bundela rising of 1842?", answer: "Bundelkhand (Sagar and Jabalpur)" },
      ],
      traps: [
        {
          title: "Vellore is 1806, not 1857",
          body: "The Vellore Mutiny came **fifty-one years before** the great revolt. When the options give 1806, 1817 and 1857, the Vellore answer is 1806; 1817 is the Paika Rebellion.",
        },
        {
          title: "The Paikas were a militia, not zamindars",
          body: "A question on what made the Paika Rebellion different wants the **hereditary militia** with land held for service. Big zamindars, traders and foreign mercenaries are the distractors.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmore-tribal",
      name: "Tribal and peasant risings",
      intuition:
        "Forest laws, outsiders' land rents and moneylenders pushed tribes and peasants into revolt. RRB gives a leader and asks the revolt, or gives the revolt and asks the state, so learn each leader with his region.",
      definition:
        "In time order:\n" +
        "- **Sanyasi and Fakir rebellion (1760s to 1800)**, **Bengal**: wandering monks and fakirs, among them **Majnu Shah** of the Madari order, fought the Company's revenue men. Bankim's Anandamath is set in it.\n" +
        "- **Faraizi movement (from 1818)**, **eastern Bengal**: founded by **Haji Shariatullah**; his son **Dudu Mian** told the peasants not to pay taxes to the zamindars and the British.\n" +
        "- **Khasi uprising (1829 to 1833)**, **Khasi Hills** (Meghalaya): **Tirot Sing** of Nongkhlaw fought a British road through his land.\n" +
        "- **Bhumij revolt (1832 to 1833)**, the **Jungle Mahals**: led by **Ganga Narayan Singh** in Barabhum and Manbhum, now Purulia and the nearby districts of **West Bengal**.\n" +
        "- **Santhal Hul (1855 to 1856)**, the **Rajmahal Hills**: the brothers **Sidhu and Kanhu Murmu** rose against the British, zamindars and moneylenders.\n" +
        "- **Rampa rebellion (1922 to 1924)**, **Andhra Pradesh**: **Alluri Sitarama Raju** led a guerrilla war against the forest laws.",
      table: {
        columns: ["Rising", "Leader", "Region (today)"],
        rows: [
          { cells: ["Sanyasi and Fakir rebellion", "Majnu Shah", "Bengal"], pyqExampleId: "6d48ca87-48ec-463d-93c9-01b6fb7c9f6c" },
          { cells: ["Faraizi movement", "Haji Shariatullah, Dudu Mian", "Eastern Bengal (Bangladesh)"], pyqExampleId: "fe571fd2-aa2d-4431-b083-02ebd3dd06ba" },
          { cells: ["Khasi uprising", "Tirot Sing", "Khasi Hills, Meghalaya"], pyqExampleId: "552d3ce9-6d2d-405b-a79f-0037a1743124" },
          { cells: ["Bhumij revolt", "Ganga Narayan Singh", "Jungle Mahals, West Bengal"], pyqExampleId: "53064ddc-ac17-457e-8d60-ea9259fe29b7" },
          { cells: ["Santhal Hul", "Sidhu and Kanhu Murmu", "Rajmahal Hills, Jharkhand"], pyqExampleId: "359ccca7-0cc4-4f72-b64f-26d91c0fb065" },
          { cells: ["Rampa rebellion", "Alluri Sitarama Raju", "Godavari agency, Andhra Pradesh"], pyqExampleId: "e0e62a5e-7b00-4ef8-b741-04a4934f89ec" },
        ],
      },
      pyqExampleId: "359ccca7-0cc4-4f72-b64f-26d91c0fb065",
      selfCheckExample: {
        prompt: "Tirot Sing and Ganga Narayan Singh both rose in the early 1830s. Which people did each lead?",
        steps: ["Tirot Sing was a chief of the Khasi Hills.", "Ganga Narayan Singh led the Bhumij of the Jungle Mahals."],
        answer: "Tirot Sing: the Khasis. Ganga Narayan Singh: the Bhumij.",
      },
      practiceSet: [
        { prompt: "Who founded the Faraizi movement in Bengal?", answer: "Haji Shariatullah" },
        { prompt: "In which hills did the Santhal Hul of 1855 break out?", answer: "The Rajmahal Hills" },
        { prompt: "Against what laws was the Rampa rebellion of 1922 mainly fought?", answer: "The forest laws" },
        { prompt: "Which order did the fakir Majnu Shah belong to?", answer: "The Madari order" },
      ],
      traps: [
        {
          title: "Rampa is Andhra, not Maharashtra or Odisha",
          body: "The Rampa rebellion was in the **Godavari agency** of **Andhra Pradesh**, and it came late (1922 to 1924), long after the other risings on this page.",
        },
        {
          title: "Father and son, not two brothers",
          body: "**Sidhu and Kanhu** were brothers who led the Santhals. **Shariatullah and Dudu Mian** were father and son who led the Faraizis. RRB offers one pair as a distractor for the other.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbhmore-1857",
      name: "The revolt of 1857",
      intuition:
        "The revolt began with a rifle cartridge and spread from Meerut to Delhi in a day. After that each city had its own leader, and RRB asks the city, the leader, or what happened to the old emperor.",
      definition:
        "The sequence:\n" +
        "- **Cause**: the new **Enfield rifle** used cartridges said to be greased with **cow and pig fat**, which had to be **bitten open**. This offended Hindu and Muslim sepoys alike.\n" +
        "- **29 March 1857**: **Mangal Pandey** of the **34th Bengal Native Infantry** attacked his officers at **Barrackpore**; he was hanged in April.\n" +
        "- **10 May 1857**: the sepoys at **Meerut** rose and marched to **Delhi**, where they proclaimed the old Mughal emperor **Bahadur Shah Zafar** their leader.\n" +
        "- **After the revolt**: Bahadur Shah Zafar was tried and **exiled to Rangoon**, where he died in **1862**.\n\n" +
        "At **Kanpur** the leader was **Nana Sahib**, adopted son of the last Peshwa **Baji Rao II**; his general in the field was **Tantia Tope**, and his adviser was **Azimullah Khan**.",
      table: {
        columns: ["Centre", "Leader"],
        rows: [
          { cells: ["Delhi", "Bahadur Shah Zafar (with Bakht Khan)"], pyqExampleId: "915c274d-4038-453a-9512-e6b566649d81" },
          { cells: ["Kanpur", "Nana Sahib, with Tantia Tope as general"], pyqExampleId: "d3df617c-e4d5-43c9-a70e-adb01986fb4b" },
          { cells: ["Lucknow", "Begum Hazrat Mahal"] },
          { cells: ["Jhansi", "Rani Lakshmibai"] },
          { cells: ["Jagdishpur (Bihar)", "Kunwar Singh"] },
          { cells: ["Faizabad", "Maulvi Ahmadullah Shah"] },
        ],
      },
      pyqExampleId: "4badbd62-0de3-4542-beb7-7ebd81196e86",
      selfCheckExample: {
        prompt: "Which two cities mark the first day of the revolt of 1857, and on what date?",
        steps: ["The sepoys rose at Meerut on 10 May 1857.", "They marched to Delhi and reached it the next day, where they turned to Bahadur Shah Zafar."],
        answer: "Meerut and Delhi; the rising began on 10 May 1857.",
      },
      practiceSet: [
        { prompt: "Who led the revolt of 1857 at Lucknow?", answer: "Begum Hazrat Mahal" },
        { prompt: "Who led the revolt of 1857 at Jagdishpur in Bihar?", answer: "Kunwar Singh" },
        { prompt: "Where was Bahadur Shah Zafar sent into exile after 1857?", answer: "Rangoon (Burma)" },
        { prompt: "At which cantonment did Mangal Pandey attack his officers in March 1857?", answer: "Barrackpore" },
      ],
      traps: [
        {
          title: "Leader at Kanpur, general at Kanpur",
          body: "**Nana Sahib** was the leader at Kanpur; **Tantia Tope** commanded his forces in the field. Azimullah Khan was his adviser, and Baji Rao II had died in 1851, before the revolt.",
        },
        {
          title: "Mangal Pandey did not lead the revolt",
          body: "He was hanged in April 1857, a month before Meerut. The leader the rebels chose was **Bahadur Shah Zafar**.",
        },
      ],
    },
  ],
};
