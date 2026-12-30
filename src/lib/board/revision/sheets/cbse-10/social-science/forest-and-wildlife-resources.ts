import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Geography Ch. 2. Checked against the NCERT
 * text of Contemporary India II and the CBSE board past papers 2023-2026.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Forest and Wildlife Resources",
  chapterSlug: "forest-and-wildlife-resources",
  source: "NCERT Contemporary India II (CBSE Class 10), Chapter 2",
  keyPoints: [
    {
      term: "Biodiversity",
      text: "Immensely rich wildlife and cultivated species, diverse in form and function but closely integrated in a system through many networks of interdependencies. Forests are the primary producers on which all other living beings depend."
    },
    {
      term: "Why conserve forests and wildlife",
      text: "Conservation preserves ecological diversity and our life support systems (water, air, soil) and the genetic diversity of plants and animals for better growth of species and breeding."
    },
    {
      term: "Indian Wildlife (Protection) Act, 1972",
      text: "Provisions for protecting habitats; an all India list of protected species; ban on hunting; legal protection to habitats; restrictions on trade in wildlife. National parks and wildlife sanctuaries were set up afterwards."
    },
    {
      term: "Animals under special projects",
      text: "Tiger, one-horned rhinoceros, Kashmir stag (hangul), freshwater and saltwater crocodile, gharial and Asiatic lion. Later: Indian elephant, black buck (chinkara), great Indian bustard (godawan), snow leopard."
    },
    {
      term: "Project Tiger",
      text: "Launched in **1973**, when tigers had fallen to 1,827 from about 55,000 at the turn of the century. Threats: poaching for trade, shrinking habitat, fewer prey, growing human population. India and Nepal hold about two-thirds of surviving tigers."
    },
    {
      term: "Tiger reserves by state",
      text: "Corbett (Uttarakhand), Sunderbans (West Bengal), Bandhavgarh (Madhya Pradesh), Sariska (Rajasthan), Manas (Assam), Periyar (Kerala). Kaziranga (Assam) protects rhinos."
    },
    {
      term: "Protected insects and plants",
      text: "Notifications under the Wildlife Act in 1980 and 1986 added several hundred butterflies, moths, beetles and one dragonfly. In 1991 six plant species were added for the first time."
    },
    {
      term: "Reserved, protected, unclassed forests",
      text: "**Reserved:** more than half of forest land, most valuable for conservation. **Protected:** almost one-third, protected from further depletion. **Unclassed:** other forests and wastelands of government, private individuals and communities."
    },
    {
      term: "Permanent forests",
      text: "Reserved and protected forests are **permanent forest estates**, kept for timber, forest produce and protection. Madhya Pradesh has the largest area under them: 75 per cent of its forest area. North-eastern states have mostly unclassed forests."
    },
    {
      term: "Communities and conservation",
      text: "In Sariska villagers fought mining by citing the Wildlife Protection Act. Five villages in Alwar declared 1,200 hectares as Bhairodev Dakav Sonchuri, banning hunting."
    },
    {
      term: "Chipko and Beej Bachao Andolan",
      text: "**Chipko** (Himalayas) resisted deforestation and showed that community afforestation with indigenous species works. **Beej Bachao Andolan** (Tehri) and Navdanya show diversified crops without synthetic chemicals are viable."
    },
    {
      term: "Joint Forest Management (JFM)",
      text: "Since **1988**, when Odisha passed the first resolution. Village institutions protect **degraded** forest land managed by the forest department, and get non-timber forest produce and a share of the timber."
    },
    {
      term: "Sacred groves and tradition",
      text: "Nature worship preserved virgin forests called **Sacred Groves**. Mundas and Santhal worship mahua and kadamba; tribals of Odisha and Bihar worship tamarind and mango at weddings; Bishnois protect blackbuck, nilgai and peacocks."
    }
  ],
  formulas: [],
  derivations: [
    {
      title: "How have communities conserved forests and wildlife in India?",
      steps: [
        "Villagers in Sariska fought mining; Alwar villages declared their own sanctuary.",
        "Chipko resisted deforestation; Beej Bachao Andolan and Navdanya promote diverse, chemical-free farming.",
        "Sacred groves and worship of trees, animals and springs protect nature.",
        "Joint Forest Management involves villages in restoring degraded forests."
      ]
    },
    {
      title: "What steps has the government taken to protect forests and wildlife?",
      steps: [
        "Indian Wildlife (Protection) Act, 1972: protected species list, hunting ban, habitat protection.",
        "National parks and wildlife sanctuaries.",
        "Projects such as Project Tiger (1973) for threatened animals.",
        "Forests classed as reserved and protected; Joint Forest Management since 1988."
      ]
    }
  ],
  diagrams: [],
  mostAsked: [
    {
      topic: "Role of communities: JFM, Chipko, Beej Bachao Andolan, local people",
      marks: 1,
      years: [
        2026,
        2024,
        2023
      ]
    },
    {
      topic: "National parks and tiger reserves: match each with its state",
      marks: 1,
      years: [
        2026,
        2025,
        2024
      ]
    },
    {
      topic: "Reserved, protected and unclassed forests; permanent forests",
      years: [
        2026,
        2025,
        2023
      ]
    },
    {
      topic: "Why conserve, ways to conserve, and threats to forests and wildlife",
      marks: 2,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Sacred groves, tribal beliefs and cultural values that protect nature",
      marks: 1,
      years: [
        2025,
        2024
      ]
    },
    {
      topic: "Wildlife Protection Act 1972 and government steps",
      marks: 1,
      years: [
        2026,
        2025,
        2023
      ]
    },
    {
      topic: "Project Tiger and India's role in saving the tiger",
      marks: 1,
      years: [
        2024
      ]
    }
  ],
  mistakes: [
    {
      title: "Mixing up reserved and protected forests",
      body: "**Reserved** is more than half and most valuable. **Protected** is almost one-third, kept from further depletion. Unclassed is the rest."
    },
    {
      title: "Confusing the two years",
      body: "Wildlife (Protection) Act: **1972**. Project Tiger: **1973**. First JFM resolution: **1988**, Odisha."
    },
    {
      title: "Mixing up Chipko and Beej Bachao Andolan",
      body: "**Chipko** is about saving trees in the Himalayas. **Beej Bachao Andolan**, in Tehri, is about saving seeds and diverse farming."
    },
    {
      title: "Saying JFM protects dense virgin forests",
      body: "JFM works mostly on **degraded** forest land managed by the forest department."
    }
  ]
};

export default sheet;
