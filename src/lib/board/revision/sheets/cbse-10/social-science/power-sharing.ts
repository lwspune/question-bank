import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Political Science Ch. 1 Power-sharing. Checked against
 * the NCERT text; most-asked years and marks from CBSE board past papers, 2023-2026.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Power-sharing",
  chapterSlug: "power-sharing",
  source: "NCERT Democratic Politics II (CBSE Class 10), Chapter 1",
  keyPoints: [
    {
      term: "Belgium: who lives there",
      text: "Small European country. **59 per cent** live in the Flemish region and speak **Dutch**, **40 per cent** in Wallonia speak **French**, **1 per cent** speak German. In the capital **Brussels, 80 per cent speak French** and 20 per cent Dutch.",
    },
    {
      term: "Why there was tension in Belgium",
      text: "The minority French-speaking community was relatively rich and powerful. The Dutch speakers, who got economic development and education much later, resented this. Tension grew in the **1950s and 1960s**, most of all in Brussels, where the Dutch-speaking majority of the country was a minority.",
    },
    {
      term: "Sri Lanka: who lives there",
      text: "Independent in **1948**. **Sinhala speakers 74 per cent** (mostly Buddhists), **Tamil speakers 18 per cent** (mostly Hindus or Muslims): **Sri Lankan Tamils** (13 per cent, natives, in the north and east) and **Indian Tamils** (came as plantation workers in colonial times). About 7 per cent are Christians.",
    },
    {
      term: "Majoritarianism",
      text: "A belief that the majority community should be able to rule a country in whichever way it wants, by disregarding the wishes and needs of the minority.",
    },
    {
      term: "Sri Lanka's majoritarian measures",
      text: "**1956 Act:** Sinhala the only official language. Preferential policies for Sinhala applicants for university positions and government jobs. A new constitution: the state shall protect and foster **Buddhism**.",
    },
    {
      term: "Civil war",
      text: "A violent conflict between opposing groups within a country that becomes so intense that it appears like a war. In Sri Lanka thousands of both communities were killed, many fled as refugees and many lost livelihoods. It **ended in 2009**.",
    },
    {
      term: "Belgian model: the arrangement",
      text: "Constitution amended **four times between 1970 and 1993**. Dutch and French-speaking ministers are **equal** in the central government. Many central powers went to the state governments, which are **not subordinate** to the centre. **Brussels** has a separate government with equal representation for both.",
    },
    {
      term: "Community government",
      text: "A third kind of government, elected by people of one language community (Dutch, French or German-speaking) **no matter where they live**. It has power over **cultural, educational and language** matters.",
    },
    {
      term: "Prudential and moral reasons",
      text: "**Prudential** (careful calculation of gains and losses): reduces conflict between social groups, so it keeps the political order stable. **Moral:** power sharing is the **very spirit of democracy**; people have a right to be consulted on how they are governed.",
    },
    {
      term: "Horizontal distribution",
      text: "Power shared among organs at the **same level**: **legislature, executive, judiciary**. No organ can use unlimited power and each checks the others, giving a balance of power. This is the system of **checks and balances**.",
    },
    {
      term: "Vertical distribution",
      text: "Power shared among **governments at different levels**: Union (central or federal), State, and lower levels such as municipality and panchayat. The constitution clearly lays down the powers of each level. Also called the federal division of power.",
    },
    {
      term: "Sharing among social groups",
      text: "Power may be shared among religious and linguistic groups: the **community government** in Belgium; **reserved constituencies** in India's assemblies and Parliament give weaker sections a fair share so they do not feel alienated.",
    },
    {
      term: "Parties, pressure groups, movements",
      text: "Parties compete, so power does not stay in one hand; allied parties may form a **coalition government**. Interest groups (traders, industrialists, farmers, workers) share power by sitting on government committees or influencing decisions.",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Describe the Belgian model of power sharing",
      steps: [
        "Recognised regional differences and cultural diversities; amended the constitution four times (1970 to 1993).",
        "Equal number of Dutch and French-speaking ministers in the central government.",
        "Many central powers given to state governments, not subordinate to the centre.",
        "Brussels: separate government with equal representation; community government for culture, education, language.",
      ],
    },
    {
      title: "How did majoritarianism lead to civil war in Sri Lanka?",
      steps: [
        "1956 Act made Sinhala the only official language; preference to Sinhalas in universities and jobs; state to foster Buddhism.",
        "Sri Lankan Tamils felt denied equal political rights and jobs; they felt alienated.",
        "Demands for Tamil as an official language, regional autonomy and equal opportunity were repeatedly denied.",
        "By the 1980s groups demanded an independent Tamil Eelam; distrust became civil war.",
      ],
    },
    {
      title: "Why is power sharing desirable in a democracy?",
      steps: [
        "It reduces the chance of conflict between social groups and so keeps political order stable.",
        "Imposing the majority's will looks attractive in the short run but undermines national unity in the long run.",
        "It is the very spirit of democracy: those affected by power have a right to be consulted.",
        "Citizens who participate get a stake in the system, which makes the government legitimate.",
      ],
    },
    {
      title: "Explain the different forms of power sharing",
      steps: [
        "Among organs (legislature, executive, judiciary): horizontal, with checks and balances.",
        "Among levels of government (Union, State, local): vertical or federal division.",
        "Among social groups: community government, reserved constituencies.",
        "Among parties, pressure groups and movements: competition, coalitions, influence on decisions.",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [
    {
      topic: "Why power sharing is desirable: prudential and moral reasons, stability, spirit of democracy",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Belgium: ethnic composition, Brussels, the Belgian model and its accommodation",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Sri Lanka: ethnic groups, 1956 Act, majoritarianism, civil war, and comparison with Belgium",
      marks: 1,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Horizontal power sharing: three organs, checks and balances, independent judiciary",
      marks: 1,
      years: [2026, 2025, 2024],
    },
    {
      topic: "Forms of power sharing: social groups, pressure groups, citizens",
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Vertical division of power: levels of government in India",
      marks: 3,
      years: [2025],
    },
  ],
  mistakes: [
    {
      title: "Mixing up horizontal and vertical",
      body: "**Horizontal** is between organs at the same level (legislature, executive, judiciary). **Vertical** is between higher and lower levels (Union, State, local).",
    },
    {
      title: "Swapping the two countries' majorities",
      body: "Belgium: **Dutch** speakers are the majority (59 per cent) but a minority in Brussels. Sri Lanka: **Sinhala** speakers are the majority (74 per cent), not Tamils or French.",
    },
    {
      title: "Giving only one kind of reason",
      body: "When asked why power sharing is good, give both **prudential** (less conflict, stability) and **moral** (spirit of democracy) reasons.",
    },
    {
      title: "Calling community government a state government",
      body: "Community government is elected by **one language community, wherever they live**. State governments belong to the two regions.",
    },
  ],
};

export default sheet;
