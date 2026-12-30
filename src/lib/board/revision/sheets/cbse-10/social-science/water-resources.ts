import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Geography Ch. 3. Checked against the NCERT
 * text of Contemporary India II and the CBSE board past papers 2023-2026.
 * Dam, river and state pairs of the map work follow the book's map of major
 * rivers and dams.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Water Resources",
  chapterSlug: "water-resources",
  source: "NCERT Contemporary India II (CBSE Class 10), Chapter 3",
  keyPoints: [
    {
      term: "Water is renewable",
      text: "Freshwater comes from surface run off and ground water, continually renewed and recharged through the **hydrological cycle**. So water is a renewable resource."
    },
    {
      term: "Water scarcity",
      text: "Mostly caused by over-exploitation, excessive use and unequal access among social groups; also a large and growing population, and expanding irrigated areas. Irrigated agriculture is the largest consumer of water."
    },
    {
      term: "Scarcity due to bad quality",
      text: "Water may be enough in quantity but polluted by domestic and industrial wastes, chemicals, pesticides and fertilisers, so it is hazardous to use."
    },
    {
      term: "Jal Jeevan Mission (JJM)",
      text: "Goal: every rural household gets an assured supply of potable piped water, 55 litres per person per day, regularly and for the long term, through working tap connections."
    },
    {
      term: "Atal Bhujal Yojana",
      text: "For water stressed Gram Panchayats in Gujarat, Haryana, Karnataka, Madhya Pradesh, Maharashtra, Rajasthan and Uttar Pradesh. Aim: change community behaviour from consumption to conservation and smart water management."
    },
    {
      term: "Ancient hydraulic works",
      text: "Sringaverapura near Allahabad (1st century B.C.); dams and lakes under Chandragupta Maurya; Bhopal Lake (11th century); tank at Hauz Khas by Iltutmish (14th century)."
    },
    {
      term: "Multi-purpose projects",
      text: "Dams serve irrigation, electricity, domestic and industrial water, flood control, recreation, inland navigation and fish breeding. Nehru called them the \"temples of modern India\". Bhakra Nangal: hydel power and irrigation. Hirakud: water conservation and flood control."
    },
    {
      term: "Why large dams are opposed",
      text: "Disturb river flow and sediment; poorer habitat and blocked fish migration; submerge vegetation and soil. They displace people, can trigger floods, deprive flood plains of silt, and induced earthquakes, water-borne diseases, pests and pollution."
    },
    {
      term: "Sardar Sarovar Project",
      text: "On the Narmada in Gujarat; covers Maharashtra, Madhya Pradesh, Gujarat and Rajasthan. Meets water needs of drought prone and desert areas; irrigation to 18.45 lakh hectare in Gujarat, and in Barmer and Jalore of Rajasthan."
    },
    {
      term: "Irrigation and disputes",
      text: "Irrigation has shifted farmers to water intensive and commercial crops, causing salinisation of soil. In the Krishna-Godavari dispute, Karnataka and Andhra Pradesh object to Maharashtra diverting more water at Koyna."
    },
    {
      term: "Traditional water harvesting",
      text: "**Guls** or **kuls** in the Western Himalayas; inundation channels in Bengal; **khadins** in Jaisalmer and **johads** in Rajasthan; rooftop harvesting and underground **tankas** in Bikaner, Phalodi and Barmer."
    },
    {
      term: "Rooftop harvesting today",
      text: "Gendathur in Mysuru, Karnataka: about 200 households. Shillong: almost every household. Tamil Nadu was the first state to make rooftop harvesting compulsory in all houses."
    },
    {
      term: "Bamboo drip irrigation",
      text: "In **Meghalaya**, a 200-year-old system: bamboo pipes carry stream and spring water over hundreds of metres; 18 to 20 litres a minute becomes 20 to 80 drops at the plant."
    },
    {
      term: "Pradhan Mantri Krishi Sinchayee Yojana",
      text: "Objectives: water on every farm (har khet ko pani), more area under assured irrigation, less wastage (per drop more crop), sustainable water conservation."
    }
  ],
  formulas: [],
  derivations: [
    {
      title: "How have industrialisation and urbanisation increased water scarcity?",
      steps: [
        "Industries are heavy users of freshwater.",
        "They also need power, much of it from hydroelectric projects.",
        "Large, dense cities with urban lifestyles need more water and energy.",
        "Housing societies pump their own groundwater, so it gets over-exploited and depleted."
      ]
    },
    {
      title: "Compare the merits and demerits of multi-purpose river projects",
      steps: [
        "Merits: irrigation, hydel power, water supply, flood control, navigation and fish breeding.",
        "Demerits: river flow and sediment disturbed; aquatic life cannot migrate; land and vegetation submerged.",
        "People displaced; floods triggered by silted reservoirs; water disputes.",
        "Water harvesting is seen as a viable alternative."
      ]
    },
    {
      title: "Describe how rooftop rainwater harvesting is done in Rajasthan",
      steps: [
        "Rain falls on the sloping roof and travels down a pipe.",
        "It is stored in an underground tanka inside the house or courtyard.",
        "The first spell of rain is not collected, as it cleans the roof and pipes.",
        "Stored water (palar pani) lasts till the next rains, the main drinking source in summer."
      ]
    }
  ],
  diagrams: [
    {
      title: "Map work: locate the dams",
      labels: [
        "Salal, Chenab (Jammu and Kashmir)",
        "Bhakra Nangal, Satluj (Himachal Pradesh, Punjab)",
        "Tehri, on the Bhagirathi (Ganga), Uttarakhand",
        "Rana Pratap Sagar, Chambal (Rajasthan)",
        "Sardar Sarovar, Narmada (Gujarat)",
        "Hirakud, Mahanadi (Odisha)"
      ]
    }
  ],
  mostAsked: [
    {
      topic: "Map work: locate a dam (Hirakud, Salal, Bhakra Nangal, Tehri, Sardar Sarovar)",
      marks: 3,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Match a dam with its river, or place dams and projects on the right state",
      marks: 1,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Traditional and ancient water conservation: Bhopal Lake, bamboo drip irrigation",
      marks: 1,
      years: [
        2026,
        2025,
        2024,
        2023
      ]
    },
    {
      topic: "Multi-purpose projects: merits, floods, irrigation, water disputes",
      marks: 1,
      years: [
        2026,
        2025,
        2023
      ]
    },
    {
      topic: "Rainwater harvesting: rooftop method, Rajasthan, why it is a good alternative",
      marks: 1,
      years: [
        2023
      ]
    },
    {
      topic: "Sardar Sarovar Project: states covered, benefits, sustainability",
      marks: 1,
      years: [
        2026,
        2025
      ]
    },
    {
      topic: "Water supply and government schemes: industry and cities, Jal Jeevan Mission, PMKSY",
      marks: 3,
      years: [
        2026,
        2025
      ]
    }
  ],
  mistakes: [
    {
      title: "Saying low rainfall is the only cause of scarcity",
      body: "Cities with ample water can still face scarcity from large population, over-use, unequal access or pollution."
    },
    {
      title: "Mixing up dam and river pairs",
      body: "Salal is on the Chenab, Gandhi Sagar and Rana Pratap Sagar on the Chambal, Hirakud on the Mahanadi, Sardar Sarovar on the Narmada."
    },
    {
      title: "Mixing up khadins, johads, kuls and tankas",
      body: "**Kuls** are channels in the Western Himalayas; **khadins** (Jaisalmer) and **johads** store water in fields; **tankas** are underground tanks."
    },
    {
      title: "Saying dams only control floods",
      body: "Big dams have mostly been unsuccessful in controlling floods during excessive rain, and silted reservoirs have triggered floods."
    }
  ]
};

export default sheet;
