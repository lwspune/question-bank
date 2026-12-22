import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_MARGINALISED_NOTE: SubtopicNote = {
  subtopicName: "Social Justice and the Marginalised",
  title: "Social Justice and the Marginalised",
  oneLineDefinition:
    "Marginalised groups are pushed to the edges of society; they confront this by invoking Fundamental Rights, through protective laws such as the 1989 and 2006 Acts, and through a government that enforces laws protecting the weak.",
  whyItMatters:
    "14 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper; six of them come from the three 2026 papers. The papers ask what marginalisation does, what makes Adivasi societies distinct and how to counter their marginalisation, which Fundamental Rights the marginalised invoke, what the 1989 Atrocities Act and the 2006 Forest Rights Act cover, why reservation exists, and why laws protecting the weak must be enforced.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspma-adivasis",
      name: "Marginalisation and the Adivasis",
      intuition:
        "To be marginalised is to be made to stand at the edge of the playground while the game goes on in the middle.",
      definition:
        "- **To be marginalised** is to be forced to the **sides or fringes** of society, not at the centre of things. It can come from a different language, customs or religion, from poverty, or from being treated as of **low social status**.\n" +
        "- It brings **low social status**, **unequal access** to education and resources, and **deprivation**, and it **reduces** opportunities for development. Economic, social, cultural and political factors work together.\n" +
        "- **Adivasis** ('original inhabitants') live in close association with forests. They are about **8 per cent** of India's population, with **over 500** groups. They are numerous in Chhattisgarh, Jharkhand, Madhya Pradesh, Odisha, Gujarat, Maharashtra, Rajasthan, Andhra Pradesh, West Bengal and the north-eastern states.\n" +
        "- Adivasi societies are distinct because there is **very little hierarchy** among them (they are not organised by caste or ruled by kings), they practise a **range of tribal religions** (worship of ancestors, village and nature spirits) and they speak **their own languages**. Santhali has the most speakers.\n" +
        "- They are often shown in a **stereotyped** way, in colourful costumes and headgear, dancing, as **'exotic', primitive and backward**.\n" +
        "- Marginalisation is countered by **knowing and respecting** their history and culture (for example, teaching it in schools), by **protecting cultural diversity**, social movements and government policy. Forcing a group to give up its ways and join the 'mainstream' erases its identity.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          {
            cells: ["Marginalisation brings low status, unequal access to resources and deprivation", "True (it does not bring ample opportunities)"],
            pyqExampleId: "3e9f9b07-d85c-4a8e-908e-243860175921",
            noteAmber: "Paper II, 15 December 2024.",
          },
          {
            cells: ["Adivasi societies are distinct for their tribal religions, own languages and little hierarchy", "True (they are not organised by caste)"],
            pyqExampleId: "ec2cac7d-efca-4acf-8077-dfbbf5fb7d9a",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Of North, South, East and West India, Adivasis are most concentrated in the East", "True: the central and eastern tribal belt"],
            pyqExampleId: "fa71f808-68a5-4ec3-8831-9233408ded87",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Absorbing a community into the mainstream culture helps end its marginalisation", "False: it erases the group's identity"],
            pyqExampleId: "a64b7a7a-077f-46af-afa2-a1a305c798d6",
            noteAmber: "Paper II, 8 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A school magazine shows Adivasis only as dancers in feathered headgear. Why is this a problem?",
        steps: [
          "It fixes one image on more than 500 different groups.",
          "Showing them as exotic is a stereotype, and stereotypes feed marginalisation.",
        ],
        answer: "It stereotypes Adivasis as exotic, which adds to their marginalisation",
      },
      practiceSet: [
        { prompt: "What does the word Adivasi literally mean?", answer: "Original inhabitants." },
        { prompt: "About what share of India's population is Adivasi?", answer: "About 8 per cent." },
        { prompt: "Which Adivasi language has the largest number of speakers?", answer: "Santhali." },
        { prompt: "Are Adivasi societies organised around the caste system?", answer: "No. There is very little hierarchy among them." },
      ],
      pyqExampleId: "a5b10be6-fd39-4e47-8e60-25d698e26525",
      traps: [
        {
          title: "Mainstreaming is not inclusion",
          body: "Options asking Adivasis to migrate, adopt the majority's way of life or be shown as exotic all deepen marginalisation. Knowing and respecting their history counters it.",
        },
        {
          title: "No caste among Adivasis",
          body: "'Prevalence of the caste system' is the wrong statement in Adivasi items; little hierarchy is what marks them out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspma-safeguards",
      name: "Rights, reservation and protective laws",
      intuition:
        "When the powerful ignore a group, the group points to the Constitution and says: these rights are ours too.",
      definition:
        "- Marginalised groups **invoke Fundamental Rights**. Dalits use the **Right to Equality**: **Article 17** abolishes untouchability and **Article 15** bars discrimination on grounds of religion, race, caste, sex or place of birth. Minorities draw on the **Right to Freedom of Religion** and **Cultural and Educational Rights**.\n" +
        "- **Reservation** of seats in legislatures, government jobs and education for Scheduled Castes and Scheduled Tribes makes up for **centuries of discrimination** and **educational deprivation**. It is not a reward for low marks or a way of winning votes.\n" +
        "- **The Scheduled Castes and the Scheduled Tribes (Prevention of Atrocities) Act, 1989** protects **Dalits and Adivasis**. It punishes humiliation (such as forcing a person to eat or drink an obnoxious substance), violence, crimes against Dalit and Adivasi women, and **taking over their land** or letting others exploit it.\n" +
        "- **The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006** aims to **undo historical injustice** to forest dwellers. It recognises their right to **homestead, cultivable and grazing land** and to **non-timber forest produce**, and says their rights include **conserving forests and biodiversity**.\n" +
        "- Manual scavenging was banned by a 1993 law; a 2013 Act also provides for the rehabilitation of manual scavengers.",
      table: {
        columns: ["Law or right", "Who it protects", "Covers"],
        rows: [
          {
            cells: ["Atrocities Act, 1989", "Scheduled Castes and Scheduled Tribes", "Violence, humiliation, seizure of land (marrying a Dalit is no offence)"],
            pyqExampleId: "623353ba-9460-4d4c-afc5-8ae6f720c09e",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Forest Rights Act, 2006", "Forest dwellers", "Land, non-timber forest produce, conserving forests (not timber)"],
            pyqExampleId: "797e8649-850a-4063-b411-90f438de34b0",
            noteAmber: "Paper II, 15 December 2024.",
          },
          {
            cells: ["Reservation", "Scheduled Castes and Scheduled Tribes", "Making up for historical suppression and educational deprivation"],
            pyqExampleId: "2cbbace7-b7f0-47ba-9ced-25ce2b3e0d4c",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Right to Equality; Cultural and Educational Rights", "Dalits; minorities", "Being treated with dignity and as equals"],
            pyqExampleId: "a52778b9-f2f2-41a5-a182-39a5128e9dd9",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A Dalit family is stopped from entering a village temple. Which Article of the Constitution can they point to?",
        steps: [
          "Stopping Dalits from entering a temple is a practice of untouchability.",
          "Article 17 abolishes untouchability and makes its practice a punishable crime.",
        ],
        answer: "Article 17, which abolishes untouchability",
      },
      practiceSet: [
        { prompt: "Which Article bars discrimination on grounds of religion, race, caste, sex or place of birth?", answer: "Article 15." },
        { prompt: "Does the 2006 Forest Rights Act give forest dwellers a right to timber?", answer: "No. It recognises non-timber forest produce." },
        { prompt: "Name two crimes the 1989 Act punishes.", answer: "Any two: violence against SC/ST people, forcing them to eat obnoxious substances, taking over their land, assaulting SC/ST women." },
        { prompt: "Is reservation meant to make up for low marks in examinations?", answer: "No. It makes up for historical suppression and educational deprivation." },
      ],
      pyqExampleId: "c399d7c7-891d-4050-be52-17f3d84f1c67",
      traps: [
        {
          title: "1989 Act: Dalits and Adivasis only",
          body: "The Atrocities Act protects Scheduled Castes and Scheduled Tribes. Minorities and women as such are not its subject.",
        },
        {
          title: "Timber is the excluded item",
          body: "In Forest Rights Act items, the right to timber is the one NOT covered. Homestead, cultivable and grazing land and non-timber produce are.",
        },
        {
          title: "Reservation is not a vote bank",
          body: "Options calling reservation compensation for low grades or a way to win votes misstate its purpose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspma-justice",
      name: "Law, enforcement and social justice",
      intuition:
        "A law that protects workers is only a piece of paper until an inspector actually visits the factory.",
      definition:
        "- Markets tend to be **exploitative of people**, whether as **workers, consumers or producers**. Laws such as the minimum wages law protect them.\n" +
        "- Making a law is not enough: it must be **enforced**. **Enforcement is even more important when the law protects the weak from the strong**, because the poor often accept low wages out of fear of losing work.\n" +
        "- Many such laws rest on Fundamental Rights. The **Right against Exploitation** says no one can be forced to work for low wages or under bondage, and no child below 14 may work in factories, mines or hazardous work.\n" +
        "- **Social justice** provisions remove social and economic inequality: **equal pay for equal work**, the ban on **human trafficking**, special schemes for disadvantaged groups such as girls.\n" +
        "- **Public services** are provided by the government for everyone: **police, courts, public schools**, water and health. The Constitution treats the **right to water** as part of the Right to Life under Article 21.\n" +
        "- **Rosa Parks**, an African-American woman, refused to give up her bus seat to a white man in **December 1955**. This started the **Civil Rights Movement** in the USA.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          {
            cells: ["Police, judicial and educational services are public services", "True (construction is mainly done by private firms)"],
            pyqExampleId: "f595edd7-653b-4dd3-b5ed-eae3b4ea5f47",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["The woman whose bus protest in 1955 started the US Civil Rights Movement", "Rosa Parks (not Rosa Luxemburg)"],
            pyqExampleId: "5b74fc62-d0a7-488c-af73-176fb07af25b",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["Equal pay for equal work, the ban on trafficking, schemes for girls", "Provisions that promote social justice"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A state has a minimum wages law, but no inspector ever visits the brick kilns, and the workers there are paid far less. What is missing?",
        steps: [
          "The law exists, so making the law is not the gap.",
          "Without inspection and punishment the law is not enforced, and the weak workers cannot claim it themselves.",
        ],
        answer: "Enforcement of the law",
      },
      practiceSet: [
        { prompt: "Why do poor workers often accept wages below the legal minimum?", answer: "They fear losing work or facing reprisals." },
        { prompt: "Which Fundamental Right says no one can be forced to work for low wages?", answer: "The Right against Exploitation." },
        { prompt: "Under which Article is the right to water read as part of the right to life?", answer: "Article 21." },
        { prompt: "In which country did the Civil Rights Movement begin after the 1955 bus protest?", answer: "The USA." },
      ],
      pyqExampleId: "0dee5cf1-afa8-40af-a920-ad344ce520be",
      traps: [
        {
          title: "'Only' makes a statement false",
          body: "Markets exploit workers, consumers and producers. A statement that they exploit workers ONLY is false.",
        },
        {
          title: "Parks, not Luxemburg",
          body: "Rosa Parks led the 1955 bus protest. Rosa Luxemburg was a German socialist, a name set as a distractor.",
        },
      ],
    },
  ],
};
