import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 10 Social Science, Political Science Ch. 3 Gender, Religion and Caste. Checked against
 * the NCERT text; most-asked years and marks from CBSE board past papers, 2023-2026.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-10",
  subjectName: "Social Science",
  subjectRoute: "social-science",
  chapterName: "Gender, Religion and Caste",
  chapterSlug: "gender-religion-and-caste",
  source: "NCERT Democratic Politics II (CBSE Class 10), Chapter 3",
  keyPoints: [
    {
      term: "Gender division and sexual division of labour",
      text: "Gender division is based on **social expectations and stereotypes**, not biology. **Sexual division of labour:** all work inside the home is done or organised by women; men work outside. Women's paid work plus home work is often not valued.",
    },
    {
      term: "Feminist movements",
      text: "Agitations for equal rights: voting rights, better political and legal status, education and careers, and equality in personal and family life. A **feminist** is a woman or man who believes in equal rights and opportunities for women and men.",
    },
    {
      term: "Patriarchy and discrimination",
      text: "**Patriarchy:** literally rule by father; a system that values men more and gives them power over women. Literacy: women **54 per cent**, men **76 per cent**. Unequal pay despite the **Equal Remuneration Act, 1976**. Child sex ratio only **919**. Violence and harassment.",
    },
    {
      term: "Women in legislatures",
      text: "Women in Lok Sabha touched **14.36 per cent** for the first time in 2019; under 5 per cent in state assemblies. **One-third** of seats in panchayats and municipalities are reserved for women (more than **10 lakh** elected women).",
    },
    {
      term: "Women's Reservation Act, 2023",
      text: "**Nari Shakti Vandan Adhiniyam** gives **33 per cent** reservation of seats for women in Lok Sabha, State Legislative Assemblies and also the Delhi Assembly.",
    },
    {
      term: "Religion in politics",
      text: "Religious values can play a role in politics, and leaders may regulate religious practice to stop discrimination. Gandhiji said religion can never be separated from politics, meaning **moral values** common to all religions.",
    },
    {
      term: "Communalism",
      text: "Politics based on the idea that religion is the principal basis of social community. It is shown in everyday prejudices, a quest for one community's political dominance, mobilisation on religious lines, and communal violence.",
    },
    {
      term: "Secular state: constitutional provisions",
      text: "No official religion. Freedom to **profess, practice and propagate** any religion, or none. No discrimination on grounds of religion. The state may intervene to ensure equality within religious communities (bans **untouchability**).",
    },
    {
      term: "Caste system",
      text: "An extreme form of hereditary division of labour, sanctioned by rituals. It excluded and discriminated against 'outcaste' groups through untouchability. Phule, Gandhiji, Ambedkar and Periyar worked against it.",
    },
    {
      term: "Changes in caste and what remains",
      text: "Economic development, urbanisation, literacy, occupational mobility and weaker landlords are breaking caste hierarchy. But marriage within caste, untouchability and unequal access to education have not ended.",
    },
    {
      term: "Caste in politics",
      text: "Parties choose candidates by caste make-up and appeal to caste sentiment. But no constituency has a clear majority of one caste, no party gets all votes of a caste, and sitting MPs often lose.",
    },
    {
      term: "Politics in caste",
      text: "Caste gets politicised: groups add neighbouring sub-castes, form coalitions, and new groups like 'backward' and 'forward' appear. It helps Dalits and OBCs get access to decisions, but caste-only politics can divert from poverty and corruption.",
    },
    {
      term: "SC and ST population",
      text: "In the 2011 Census, **Scheduled Castes (Dalits) 16.6 per cent**, **Scheduled Tribes (Adivasis) 8.6 per cent**. Caste is still closely linked to economic status.",
    },
  ],
  formulas: [],
  derivations: [
    {
      title: "Describe the constitutional provisions that make India a secular state",
      steps: [
        "There is no official religion for the Indian state.",
        "All individuals and communities are free to profess, practise and propagate any religion, or not to follow any.",
        "The Constitution prohibits discrimination on grounds of religion.",
        "The state can intervene in religious matters to ensure equality within communities, for example by banning untouchability.",
      ],
    },
    {
      title: "In what ways do women face discrimination in India?",
      steps: [
        "Low literacy (54 per cent against 76 per cent for men) and fewer girls in higher studies, as parents spend more on sons.",
        "Unpaid and unrecognised household work; fewer women in highly paid jobs.",
        "Lower wages for the same work despite the Equal Remuneration Act, 1976.",
        "Son preference and sex-selective abortion (child sex ratio 919).",
        "Harassment, exploitation and domestic violence.",
      ],
    },
    {
      title: "How does caste take various forms in politics?",
      steps: [
        "Parties pick candidates by the caste make-up of the voters and give castes a place in government.",
        "Parties and candidates appeal to caste sentiment; some are seen as representing certain castes.",
        "One person one vote made leaders seek caste support and raised new consciousness among low castes.",
        "Yet voters are also moved by party loyalty, economic interests, performance and leaders.",
      ],
    },
  ],
  diagrams: [],
  mostAsked: [
    {
      topic: "Suggest measures to empower women: education, work, technology, sports, against violence, gender equality",
      marks: 2,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Secularism: constitutional provisions that make India a secular state",
      marks: 2,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Women's political representation: legislatures, local bodies, public life, world comparison",
      marks: 2,
      years: [2026, 2025, 2024, 2023],
    },
    {
      topic: "Discrimination against women, patriarchy and the feminist movements",
      years: [2025, 2024, 2023],
    },
    {
      topic: "Communalism, family laws and changes in the caste system",
      marks: 2,
      years: [2023],
    },
  ],
  mistakes: [
    {
      title: "Saying the gender division is natural",
      body: "It comes from **social expectations and stereotypes**, not biology.",
    },
    {
      title: "Saying secularism means the state cannot touch religion",
      body: "The Constitution lets the state **intervene** to ensure equality within religious communities, such as banning untouchability.",
    },
    {
      title: "Mixing communalism and casteism",
      body: "**Communalism** treats **religion** as the basis of community; **casteism** treats **caste** as the basis.",
    },
    {
      title: "Using 33 per cent for panchayats and Parliament as one law",
      body: "**One-third** reservation in panchayats and municipalities came earlier; the **2023** Act is for Lok Sabha and State Assemblies.",
    },
    {
      title: "Answering 'suggest measures' with problems only",
      body: "Write **actions** (laws, education, reservation, training), not just a list of how women suffer.",
    },
  ],
};

export default sheet;
