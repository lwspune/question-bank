import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PFR_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Local Self-Government and Panchayati Raj",
  title: "Panchayats and Municipalities",
  oneLineDefinition:
    "How village and town government got a place in the Constitution: the committees that shaped Panchayati Raj, the 73rd Amendment for Panchayats, the 74th for Municipalities, and the State Election Commission that runs their polls.",
  whyItMatters:
    "Fifteen questions in the bank, six from the May shifts and nine from the June shifts, eleven of them EASY. Most pair a number with its subject: a Part, a Schedule, an Article or a count of functions, and the two amendments are built so alike that their numbers are the whole test.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupfrlg-committees",
      name: "The Committees Before 1992",
      intuition:
        "Panchayati Raj began as a scheme, not as part of the Constitution. A string of committees argued about how many tiers it needed and whether it deserved constitutional status, and the last of them won that argument.",
      definition:
        "- The **Balwant Rai Mehta Committee** was set up in January **1957** and reported in November **1957**. It asked for **democratic decentralisation** through **three tiers**: gram panchayat (village), panchayat samiti (block) and zila parishad (district).\n" +
        "- The National Development Council accepted it in **1958**. **Rajasthan** started Panchayati Raj first, in **Nagaur district** on **2 October 1959**.\n" +
        "- Later committees changed the design, and the **73rd Amendment (1992)** finally gave Panchayats a place in the Constitution.",
      table: {
        columns: ["Committee", "Report", "Main idea"],
        rows: [
          { cells: ["Balwant Rai Mehta", "1957", "Three tiers: village, block and district"] },
          { cells: ["Ashok Mehta", "1978", "Two tiers: Mandal Panchayat and Zila Parishad"] },
          { cells: ["G.V.K. Rao", "1985", "The district as the main unit of planning"] },
          { cells: ["L.M. Singhvi", "1986", "Constitutional status for Panchayati Raj"] },
        ],
      },
      pyqExampleId: "82dc0b22-4844-4ca3-b14d-14f0ca05473e",
      selfCheckExample: {
        prompt: "Which committee, reporting in 1978, suggested a two-tier Panchayati Raj in place of three tiers?",
        steps: [
          "Balwant Rai Mehta (1957) is the three-tier committee, so it is not the one.",
          "The 1978 report that cut the tiers to two was the Ashok Mehta Committee's.",
        ],
        answer: "The Ashok Mehta Committee.",
      },
      practiceSet: [
        { prompt: "Which State was the first to start Panchayati Raj, in 1959?", answer: "Rajasthan" },
        { prompt: "In which district was Panchayati Raj first started on 2 October 1959?", answer: "Nagaur" },
        { prompt: "Which committee of 1986 recommended constitutional status for Panchayati Raj?", answer: "The L.M. Singhvi Committee" },
      ],
      traps: [
        {
          title: "Balwant Rai Mehta and Ashok Mehta are different committees",
          body: "**Balwant Rai Mehta (1957)** asked for **three** tiers; **Ashok Mehta (1978)** asked for **two**. The shared surname is the trap.",
        },
        {
          title: "1957 is the report, 1959 is the start",
          body: "The Balwant Rai Mehta report came in **1957**, the National Development Council accepted it in **1958**, and Rajasthan began in **1959**. Match the year to the event the question names.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrlg-panchayats",
      name: "The 73rd Amendment: Part IX and the Eleventh Schedule",
      intuition:
        "The 73rd Amendment turned panchayats from a State scheme into a body every State must have, with fixed terms, reserved seats and its own share of money. The State still writes the details, because local government is a State subject.",
      definition:
        "- The **73rd Amendment Act, 1992** came into force on **24 April 1993**, now marked as National Panchayati Raj Day. It added **Part IX (Articles 243 to 243-O)** and the **Eleventh Schedule** with **29 subjects** for Panchayats.\n" +
        "- Local government is in the **State List**, so the **State Legislature** makes the laws on Panchayats within the frame Part IX sets, for example how chairpersons are represented in higher tiers (**Article 243C(3)**).\n" +
        "- The **Finance Commission of India** (Article 280) was in the Constitution from the start; the 73rd Amendment created the **State Finance Commission**.\n" +
        "- The **People's Plan Campaign** (Sabki Yojana Sabka Vikas), run across the country from **2 October 2018**, has each Gram Panchayat draw up its Gram Panchayat Development Plan in special **Gram Sabha** meetings, so planning starts from the village.",
      table: {
        columns: ["Article", "Provides for"],
        rows: [
          { cells: ["243A", "The Gram Sabha, all the voters of a village"] },
          { cells: ["243B", "Panchayats at village, intermediate and district level; a State under 20 lakh people may skip the middle tier"] },
          { cells: ["243C", "Composition of Panchayats, by State law"] },
          { cells: ["243D", "Reserved seats for Scheduled Castes and Scheduled Tribes, and at least one-third for women"] },
          { cells: ["243E", "A term of five years"] },
          { cells: ["243G", "Powers and duties, with the 29 subjects of the Eleventh Schedule"] },
          { cells: ["243H", "Taxes and funds of Panchayats"] },
          { cells: ["243-I", "A State Finance Commission every five years to review Panchayat finances"] },
        ],
      },
      pyqExampleId: "846b0256-c42c-48a8-b1b3-7362945f7b52",
      selfCheckExample: {
        prompt: "Under Part IX, which body reviews the finances of the Panchayats, and how often is it formed?",
        steps: [
          "Article 243-I names the body: a State Finance Commission, not the Finance Commission of India.",
          "The Governor forms it every five years.",
        ],
        answer: "A State Finance Commission, every five years.",
      },
      practiceSet: [
        { prompt: "What is the term of a Panchayat under Article 243E?", answer: "Five years" },
        { prompt: "At least what share of Panchayat seats is reserved for women under Article 243D?", answer: "One-third" },
        { prompt: "On which date did the 73rd Amendment come into force?", answer: "24 April 1993" },
        { prompt: "Which tier of Panchayati Raj may a State with under 20 lakh people leave out?", answer: "The intermediate (block) level" },
        { prompt: "Which Article lets the State levy taxes for Panchayats and give them funds?", answer: "Article 243H" },
      ],
      traps: [
        {
          title: "Part IX is Panchayats, Part IXA is Municipalities",
          body: "The 73rd Amendment added **Part IX**; the 74th added **Part IXA**. Part XI is Centre-State relations and has nothing to do with local bodies.",
        },
        {
          title: "Two finance commissions",
          body: "The **State Finance Commission** (Article 243-I) came from the 73rd Amendment. The **Finance Commission of India** (Article 280) was in the original Constitution, so it is the odd one out in a list of 73rd Amendment provisions.",
        },
        {
          title: "Gram Sabha and Panchayat are two Articles",
          body: "**Article 243A** is the **Gram Sabha**, the village's voters. **Article 243B** sets up the **Panchayats**, the elected bodies. The two are often offered side by side.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrlg-municipal",
      name: "The 74th Amendment: Part IXA and the Twelfth Schedule",
      intuition:
        "The 74th Amendment did for towns and cities what the 73rd did for villages, passed in the same year with a parallel set of Articles. Learn it as the urban mirror and the numbers fall into place.",
      definition:
        "- The **74th Amendment Act, 1992** came into force on **1 June 1993**. It added **Part IXA (Articles 243P to 243ZG)** and the **Twelfth Schedule** with **18 subjects** for Municipalities, such as urban planning, water supply, fire services and slum improvement.\n" +
        "- **Article 243Q** sets up three kinds of municipality: a **Nagar Panchayat** for an area changing from rural to urban, a **Municipal Council** for a smaller urban area and a **Municipal Corporation** for a larger one.\n" +
        "- **Article 243W** lets the State Legislature give municipalities powers over the Twelfth Schedule subjects.",
      table: {
        columns: ["Article", "Provides for"],
        rows: [
          { cells: ["243P", "Definitions"] },
          { cells: ["243Q", "Constitution of municipalities: Nagar Panchayat, Municipal Council, Municipal Corporation"] },
          { cells: ["243R", "Composition of municipalities"] },
          { cells: ["243S", "Wards committees where a municipality has three lakh people or more"] },
          { cells: ["243U", "A term of five years"] },
          { cells: ["243W", "Powers and duties, with the 18 subjects of the Twelfth Schedule"] },
          { cells: ["243ZC", "Areas to which Part IXA does not apply"] },
          { cells: ["243ZD", "The District Planning Committee"] },
          { cells: ["243ZE", "The Metropolitan Planning Committee"] },
        ],
      },
      pyqExampleId: "c9de2aed-445b-45b6-afbd-c9b1c2b580ea",
      selfCheckExample: {
        prompt: "Under Article 243Q, what kind of municipality is set up for an area that is changing from a rural area to an urban one?",
        steps: [
          "Article 243Q has three kinds, sized by the area they serve.",
          "The one for an area in transition from village to town is the Nagar Panchayat.",
        ],
        answer: "A Nagar Panchayat.",
      },
      practiceSet: [
        { prompt: "How many subjects does the Twelfth Schedule list for municipalities?", answer: "18" },
        { prompt: "Which Article provides for wards committees in municipalities?", answer: "Article 243S" },
        { prompt: "Which Article provides for a Metropolitan Planning Committee?", answer: "Article 243ZE" },
        { prompt: "On which date did the 74th Amendment come into force?", answer: "1 June 1993" },
      ],
      tricks: [
        {
          title: "The higher number goes with the city",
          body: "Pair them off: **73rd** with Part **IX**, the **Eleventh** Schedule and **29** subjects for villages; **74th** with Part **IXA**, the **Twelfth** Schedule and **18** subjects for towns. Each urban item is one step on from its rural partner, except the count, which falls from 29 to 18.",
        },
      ],
      traps: [
        {
          title: "29 for Panchayats, 18 for Municipalities",
          body: "The **Eleventh** Schedule holds **29** subjects and the **Twelfth** holds **18**. Swapping the two counts is an easy slip under time pressure.",
        },
        {
          title: "243Q forms them, 243W gives them powers",
          body: "**Article 243Q** creates municipalities. Their powers over the Twelfth Schedule subjects come from **Article 243W**. Article 243P only defines terms.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrlg-elections",
      name: "The State Election Commission",
      intuition:
        "Two bodies run India's elections. The Election Commission of India runs the national and State polls; each State has its own State Election Commission for the polls closest to home.",
      definition:
        "- The 73rd and 74th Amendments put Panchayat and Municipal elections under a **State Election Commission** in each State: **Article 243K** for Panchayats and **Article 243ZA** for Municipalities.\n" +
        "- The **State Election Commissioner** is appointed by the **Governor**, and can be removed only in the way a High Court judge is removed.\n" +
        "- The **Election Commission of India** (Article 324) runs elections to Parliament, the State Legislatures and the offices of President and Vice-President. It does not run local body polls.",
      table: {
        columns: ["Body", "Runs elections to", "Article"],
        rows: [
          { cells: ["State Election Commission", "Panchayats", "243K"] },
          { cells: ["State Election Commission", "Municipalities", "243ZA"] },
          { cells: ["Election Commission of India", "Parliament, State Legislatures, President and Vice-President", "324"] },
        ],
      },
      pyqExampleId: "d4218834-6ceb-4847-8241-4456424a97be",
      selfCheckExample: {
        prompt: "Who appoints the State Election Commissioner of a State?",
        steps: [
          "The State Election Commission is a State body set up under Article 243K.",
          "Its head is appointed by the State's Governor.",
        ],
        answer: "The Governor of the State.",
      },
      practiceSet: [
        { prompt: "Which Article puts municipal elections under the State Election Commission?", answer: "Article 243ZA" },
        { prompt: "Which body conducts the election of the Vice-President of India?", answer: "The Election Commission of India" },
        { prompt: "Which Article of the Constitution sets up the Election Commission of India?", answer: "Article 324" },
      ],
      traps: [
        {
          title: "The State Election Commission is not a branch of the ECI",
          body: "The **State Election Commission** is a separate body for each State. The **Election Commission of India** has no role in Panchayat or Municipal polls.",
        },
        {
          title: "The Governor appoints but cannot simply remove",
          body: "The Governor **appoints** the State Election Commissioner, but removal follows the process for a **High Court judge**, so the Governor alone cannot remove one.",
        },
      ],
    },
  ],
};
