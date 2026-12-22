import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_LIVING_NOTE: SubtopicNote = {
  subtopicName: "Making a Living",
  title: "Making a Living",
  oneLineDefinition:
    "People earn a living in villages as farmers and agricultural labourers and in towns as casual workers, self-employed people and permanent employees, and their goods reach us through a chain of markets.",
  whyItMatters:
    "14 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper. The papers ask why agricultural labourers earn little and migrate, where rural people borrow, why farmers fall into distress, why employers prefer casual workers, how to match a job to its form of employment, and how markets work: weekly markets and shops, the market chain, cooperatives, and what a ginning mill does.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspli-rural",
      name: "Rural livelihoods, credit and migration",
      intuition:
        "In a village most people depend on the land, but not everyone owns it, and a failed monsoon hits the landless and the indebted first.",
      definition:
        "- **Agricultural labourers** own **no land** but earn their living by working on others' fields. Many move from place to place for such work as **migrant labourers**. **Small and marginal farmers** own a little land.\n" +
        "- Labourers' wages stay **low** because they **depend on landowners for regular work**, and there are more workers than work, so they cannot bargain.\n" +
        "- Farmers borrow for seeds, fertiliser and equipment. When the **monsoon fails** and crops fail, they **cannot repay their loans**, and this distress has led to many **farmers' suicides**.\n" +
        "- **Institutional (formal) sources of credit:** **cooperatives** and **banks**. **Informal sources:** **moneylenders**, **landlords**, traders, relatives; they are unregulated and often charge high interest.\n" +
        "- **Migration** to towns rises in the **season when there is no farm work**. **Non-farm work** in villages (dairy, small industry, shops) and **employment guarantee** programmes give income at home and can **reduce migration**. Higher-paying city jobs are a separate pull.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          {
            cells: ["Landless people who live by farming are agricultural labourers and often migrant labourers", "True (marginal and small farmers own land)"],
            pyqExampleId: "5f371bfa-b159-4083-9133-29811b55ac68",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Agricultural labourers get low wages because they depend on landowners for regular work", "True"],
            pyqExampleId: "bbc974cb-d2b7-4950-9767-33ce1777b3a1",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Non-farm investment reduces migration, because migration peaks when there is no farm work", "Both true, and the second explains the first"],
            pyqExampleId: "d2e4011b-0b79-499d-a7e5-59551e79d866",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Failed monsoons and unpaid loans cause farmers' distress and suicides", "Both true, and the second explains the first"],
            pyqExampleId: "e17c9de0-95bd-46c4-a3fb-bdadc32793fe",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["Employment guarantee reduces migration; city jobs pay more", "Both true, but the second is not the reason for the first"],
            pyqExampleId: "b7d8946d-9a88-4f98-b841-d58b908ad55c",
            noteAmber: "Paper II, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Ramu owns no land and works on a landowner's fields at sowing and harvest. In the dry months he goes to the city to work at building sites. What are the two names for his work?",
        steps: [
          "He owns no land but lives by farm work: an agricultural labourer.",
          "He moves to another place in the lean season for work: a migrant labourer.",
        ],
        answer: "Agricultural labourer and migrant labourer",
      },
      practiceSet: [
        { prompt: "Why are informal loans often risky for a poor farmer?", answer: "They are unregulated and often charge very high interest." },
        { prompt: "What can a failed monsoon do to a farmer who has borrowed for seeds?", answer: "The crop fails, he cannot repay the loan, and he falls into distress." },
        { prompt: "In which season does migration from villages rise?", answer: "When there is no farm work." },
        { prompt: "Do marginal farmers own land?", answer: "Yes, a small amount." },
      ],
      pyqExampleId: "6f6c88cd-8cac-4a69-8df4-eb9f57cd0a9c",
      traps: [
        {
          title: "Owning no land is not the reason for low wages",
          body: "Landlessness explains why a person works for wages at all. Low wages come from dependence on landowners and weak bargaining power.",
        },
        {
          title: "True and true is not always 'explains'",
          body: "In two-statement items, check the link: city wages explain migration, not why a rural job scheme reduces it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspli-urban",
      name: "Urban livelihoods and casual work",
      intuition:
        "A casual worker is hired for the day and can be sent home the next morning with nothing.",
      definition:
        "- Forms of work in a town: **self-employed** people (vegetable vendors, street hawkers, small shopkeepers), **casual** and **daily-wage** workers (masons, domestic workers, loaders), **permanent** employees with a salary (an office worker, a supervisor in a shop) and **businesspersons** who own a business.\n" +
        "- **Casual workers** have **no job security**, no written contract and no benefits. They often have to do **more than one job** to survive.\n" +
        "- Employers prefer them because they can be **hired and fired at will**, paid **the lowest possible wages**, spared the **salary and benefits** of permanent staff, and made to work long hours **without overtime pay**. They are not hired because they work harder.\n" +
        "- **Street vendors** have a **right to earn a livelihood**; they are not doing anything unlawful, and towns are expected to set aside spaces for them.",
      table: {
        columns: ["Worker", "Form of employment"],
        rows: [
          {
            cells: ["Mason; domestic worker; vegetable vendor", "Daily-wage labourer; casual worker; self-employed"],
            pyqExampleId: "af143964-ae7a-4f21-a9a9-8b026831815b",
            noteAmber: "Paper II, August 2023: a supervisor in a shop is a salaried employee, not a businessperson.",
          },
          {
            cells: ["Worker who can be removed without notice and paid the lowest wages", "Casual worker"],
            pyqExampleId: "586b0845-d851-4f0a-9f5b-4943f54c38d6",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Street vendor", "Self-employed, with a right to a livelihood"],
            pyqExampleId: "5f349ad1-e291-4580-a9fb-1d2d9ed6e406",
            noteAmber: "Paper II, 15 December 2024.",
          },
          { cells: ["Clerk in a government office", "Permanent (salaried) employee"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Meena works as a cook in three houses each morning and sells snacks in the evening, with no contract anywhere. What kind of worker is she, and why does she do several jobs?",
        steps: [
          "She has no contract or job security: a casual worker (and self-employed in the evening).",
          "No single job gives regular, enough income, so she takes more than one.",
        ],
        answer: "A casual worker; one job does not give enough regular income",
      },
      practiceSet: [
        { prompt: "Is a vegetable vendor self-employed or a casual worker?", answer: "Self-employed." },
        { prompt: "Is a mason who is hired by the day a permanent worker?", answer: "No. He is a daily-wage (casual) worker." },
        { prompt: "Name one thing a permanent worker has that a casual worker lacks.", answer: "Any one: job security, a regular salary, paid leave or other benefits." },
        { prompt: "Does a street vendor have a right to earn a livelihood?", answer: "Yes." },
      ],
      pyqExampleId: "d40f68cb-24df-483d-97af-a61274062b54",
      traps: [
        {
          title: "Cheap, not hardworking",
          body: "Options saying casual workers are preferred for being more hardworking, more literate or already covered by state benefits are wrong. They are preferred because they are cheap and easy to fire.",
        },
        {
          title: "Employee is not owner",
          body: "A supervisor in a shop earns a salary; only the person who owns the business is a businessperson.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspli-markets",
      name: "Markets and the market chain",
      intuition:
        "A shirt on a shop shelf has passed through many hands, from the cotton farmer to the shopkeeper, and each one takes a share of the price.",
      definition:
        "- **Weekly markets** are **cheaper**: sellers have few costs (no rent or electricity bills) and often buy directly from producers. **Permanent shops** charge more because owners pay **rent, electricity and government fees**.\n" +
        "- **Phone and internet shopping** have taken customers from **neighbourhood shops**.\n" +
        "- **Market chain:** **producer → wholesaler → retailer → consumer**. The wholesaler buys in bulk and sells smaller lots to retailers, who sell to us.\n" +
        "- In a **cooperative**, small producers pool their produce and sell together, so they get a **fairer price** and cut out middlemen. In the **putting-out system**, subcontracting and outsourcing, a merchant or company fixes the price and the small producer earns little.\n" +
        "- A **ginning mill** separates cotton fibre from the seeds; the cotton is pressed into **bales** and sent to spinning mills.",
      table: {
        columns: ["Arrangement", "Who gains most"],
        rows: [
          {
            cells: ["Cooperative", "The small producers themselves"],
            pyqExampleId: "6943bd3d-9f3a-4cb9-83fd-537c5a159b8f",
            noteAmber: "Paper II, 15 December 2024.",
          },
          { cells: ["Putting-out system", "The merchant who supplies the work and fixes the price"] },
          {
            cells: ["Weekly market", "Buyers, through cheaper prices"],
            pyqExampleId: "49bf8ace-d6b8-4a35-a475-6d6b3000557b",
            noteAmber: "Paper II, 8 February 2026: all three statements on markets were true.",
          },
          {
            cells: ["Ginning mill", "Turns raw cotton into cotton bales"],
            pyqExampleId: "913c4c90-956c-4963-bc83-f377962413cb",
            noteAmber: "Paper II, 1 March 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Weavers in a village each sell their cloth to a merchant who sets the price, and they earn very little. Which arrangement would help them most?",
        steps: [
          "Selling one by one to a merchant who fixes the price leaves them no bargaining power.",
          "Forming a cooperative lets them sell together and keep more of the price.",
        ],
        answer: "Forming a cooperative",
      },
      practiceSet: [
        { prompt: "Why do small weavers earn more by selling through a cooperative?", answer: "They sell together, bargain better and cut out middlemen." },
        { prompt: "Why are goods in a permanent shop often costlier than in a weekly market?", answer: "The shop owner pays rent, electricity and government fees." },
        { prompt: "What does a ginning mill separate cotton fibre from?", answer: "Its seeds." },
        { prompt: "Name the system in which a merchant supplies raw material and buys back the finished goods.", answer: "The putting-out system." },
      ],
      pyqExampleId: "6a78d923-ab95-40e3-a94a-ad514382be3d",
      traps: [
        {
          title: "Producer first, consumer last",
          body: "Any chain that starts with the wholesaler or puts the retailer before the wholesaler is wrong.",
        },
        {
          title: "Only the cooperative is fair to small producers",
          body: "Putting-out, subcontracting and outsourcing all leave the price in someone else's hands.",
        },
      ],
    },
  ],
};
