import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_FEDERAL_NOTE: SubtopicNote = {
  subtopicName: "States, Union Territories and Centre-State Relations",
  title: "States, Union Territories and Centre-State Relations",
  oneLineDefinition:
    "Articles 1 to 4 on India's territory and new States, special provisions for some States, how Union Territories are run, and where the Constitution places the Centre-State relations.",
  whyItMatters:
    "Twelve questions in the bank, nine of them from the May shifts and eight of them EASY. Eight ask about States and Union Territories, four about Centre-State relations, and nearly all want an Article number or a name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcofe-territory",
      name: "India's Territory and New States",
      intuition:
        "Part I is four Articles long and answers two questions: what India's territory is made of, and how Parliament can add or reshape a State. The special provisions of Article 371 add a third idea, that States need not hold equal powers.",
      definition:
        "- **Article 1(3)**: the territory of India has **three** categories: the States, the Union Territories, and territories that may be acquired.\n" +
        "- **Article 3**: a new State is made by an **ordinary law of Parliament**. The President first refers the Bill to the State concerned, but Parliament need not accept its views.\n" +
        "- **Asymmetric federalism**: some States get special provisions that others do not (Articles 371 to 371J, such as **371A for Nagaland**). The units of the federation do not all hold equal powers.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["1", "India, that is Bharat, shall be a Union of States"] },
          { cells: ["2", "Parliament may admit or set up new States from outside India"] },
          { cells: ["3", "Parliament may form new States and change the area, boundary or name of a State"] },
          { cells: ["4", "Laws under Articles 2 and 3 are not amendments under Article 368"] },
          { cells: ["371A", "Special provisions for Nagaland"] },
          { cells: ["371J", "Special provisions for the Hyderabad-Karnataka region (98th Amendment, 2012)"] },
        ],
      },
      pyqExampleId: "30f1be64-0b1b-4715-b447-599e63a850b0",
      selfCheckExample: {
        prompt: "How many categories of territory does Article 1 of the Constitution name, and what are they?",
        steps: [
          "Article 1(3) lists the territory of India.",
          "It has the States, the Union Territories, and any territory acquired later.",
        ],
        answer: "Three: States, Union Territories, and territories acquired later.",
      },
      practiceSet: [
        { prompt: "Which Article gives special provisions for Nagaland?", answer: "Article 371A" },
        { prompt: "Under which Article can Parliament admit a new State from outside India?", answer: "Article 2" },
        { prompt: "Is a law that forms a new State treated as an amendment under Article 368?", answer: "No (Article 4)" },
      ],
      traps: [
        {
          title: "Article 2 brings in, Article 3 reshapes",
          body: "**Article 2** admits territory from **outside India**. **Article 3** forms States from Indian territory or changes their area, boundary or name.",
        },
        {
          title: "Special status is asymmetric federalism",
          body: "Giving one State provisions that others lack, as Article 371A does for Nagaland, is **asymmetric** federalism. It is not competitive or bargaining federalism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcofe-uts",
      name: "How Union Territories Are Run",
      intuition:
        "A Union Territory has no Governor and, in most cases, no assembly: the President runs it through an administrator. Only three have their own Legislative Assembly, and RRB asks which.",
      definition:
        "- **Article 239**: every Union Territory is run by the **President**, acting through an **administrator** the President appoints.\n" +
        "- **Article 240**: for Union Territories without a legislature, the President may make **regulations** for their peace, progress and good government (and for Puducherry while its assembly is dissolved or suspended).\n" +
        "- India has had **eight** Union Territories since 2020. **Three** of them (Delhi, Puducherry, Jammu and Kashmir) have a Legislative Assembly.",
      table: {
        columns: ["Union Territory", "Assembly", "Fact asked"],
        rows: [
          { cells: ["Delhi", "Yes", "Assembly under Article 239AA (69th Amendment, 1991)"] },
          { cells: ["Puducherry", "Yes", "Assembly under the Government of Union Territories Act, 1963"] },
          { cells: ["Jammu and Kashmir", "Yes", "A Union Territory since 31 October 2019"] },
          { cells: ["Ladakh", "No", "A Union Territory since 31 October 2019"] },
          { cells: ["Andaman and Nicobar Islands", "No", "The President may make regulations (Article 240)"] },
          { cells: ["Lakshadweep", "No", "The President may make regulations (Article 240)"] },
          { cells: ["Dadra and Nagar Haveli and Daman and Diu", "No", "Two UTs merged into one in 2020; the President may make regulations"] },
          { cells: ["Chandigarh", "No", "Run by an administrator"] },
        ],
      },
      pyqExampleId: "f7b054a2-951d-4ea5-85cb-1bc17db143cf",
      selfCheckExample: {
        prompt: "Under which Article, and through which Amendment of 1991, did Delhi get its Legislative Assembly?",
        steps: [
          "Delhi's assembly rests on a special Article, 239AA.",
          "That Article was inserted by the 69th Amendment in 1991.",
        ],
        answer: "Article 239AA, through the 69th Amendment.",
      },
      practiceSet: [
        { prompt: "Under Article 239, through whom does the President run a Union Territory?", answer: "An administrator appointed by the President" },
        { prompt: "Which Act of 1963 gave Puducherry a legislature?", answer: "The Government of Union Territories Act, 1963" },
        { prompt: "On which date did Ladakh become a Union Territory?", answer: "31 October 2019" },
        { prompt: "Does Lakshadweep have a Legislative Assembly?", answer: "No" },
      ],
      traps: [
        {
          title: "Parliament creates, the President appoints",
          body: "**Parliament** creates a Union Territory by law, but its **administrator is appointed by the President**. The Prime Minister and a nearby Chief Minister have no role.",
        },
        {
          title: "Only three Union Territories have assemblies",
          body: "**Delhi, Puducherry, and Jammu and Kashmir** have Legislative Assemblies. **Ladakh** became a Union Territory without one in 2019.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcofe-relations",
      name: "Centre-State Relations by Article",
      intuition:
        "The Constitution splits Centre-State relations into three kinds and gives each a block of Articles. Learn the three blocks, and an Article number tells you the kind at once.",
      definition:
        "- **Legislative relations**: how far each government's laws reach, the three Lists of the Seventh Schedule, and **residuary power with Parliament (Article 248)**.\n" +
        "- **Administrative relations**: the duty of States to follow Union laws (Article 256) and the Inter-State Council (Article 263).\n" +
        "- **Financial relations**: no tax without the authority of law (Article 265), the Finance Commission (Article 280), and **grants-in-aid** from the Consolidated Fund of India to States in need (**Article 275**).\n\n" +
        "**Commissions on Centre-State relations**: the **Sarkaria Commission** (1983) and the **Punchhi Commission** (2007, chaired by Justice Madan Mohan Punchhi).",
      table: {
        columns: ["Kind of relation", "Where", "Articles"],
        rows: [
          { cells: ["Legislative", "Part XI, Chapter I", "245 to 255"] },
          { cells: ["Administrative", "Part XI, Chapter II", "256 to 263"] },
          { cells: ["Financial", "Part XII", "264 to 293"] },
        ],
      },
      pyqExampleId: "1a8067e8-d4b5-49be-a8c7-cf9068c4f527",
      selfCheckExample: {
        prompt: "Articles 256 to 263 of the Constitution deal with which kind of Centre-State relations?",
        steps: [
          "Part XI has two chapters; Chapter I ends at Article 255.",
          "Chapter II, Articles 256 to 263, covers administrative relations.",
        ],
        answer: "Administrative relations.",
      },
      practiceSet: [
        { prompt: "Which Article lets Parliament give grants-in-aid to States in need of help?", answer: "Article 275" },
        { prompt: "Which commission on Centre-State relations was set up in 1983?", answer: "The Sarkaria Commission" },
        { prompt: "Who holds the residuary power to make laws on subjects in none of the three Lists?", answer: "Parliament (Article 248)" },
        { prompt: "Which Article provides for the Finance Commission?", answer: "Article 280" },
      ],
      traps: [
        {
          title: "Part XI is not about money",
          body: "**Part XI** covers legislative and administrative relations. **Financial** relations are in **Part XII**.",
        },
        {
          title: "Article 265 is a rule, not a grant",
          body: "**Article 265** says no tax may be levied without the authority of law. Grants to States in need come under **Article 275**.",
        },
      ],
    },
  ],
};
