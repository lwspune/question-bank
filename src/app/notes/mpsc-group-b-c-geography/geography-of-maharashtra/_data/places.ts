import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_PLACES_NOTE: SubtopicNote = {
  subtopicName: "Towns, Places and Transport",
  title: "Towns, Places and Transport",
  oneLineDefinition:
    "Maharashtra's highways, railway firsts, hot springs, hill stations and the nicknames of its towns and districts.",
  whyItMatters:
    "Twenty questions in the bank: seven on roads and railways and thirteen on places. Two tables cover them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmpl-transport",
      name: "Roads and railways",
      intuition:
        "Two highways and two railway firsts are all the paper asks about transport in the state.",
      definition:
        "- **NH 17** (now NH 66) joins **Panvel** to **Goa** along the Konkan.\n" +
        "- The **Mumbai-Agra** highway passes through **Nashik** and **Dhule**, not Amalner or Daund.\n" +
        "- India's **first electric train** ran in **1925** from **Mumbai (Victoria Terminus) to Kurla**.\n" +
        "- The longest tunnel on the **Konkan Railway** is at **Karbude**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Highway from Panvel to Goa", "NH 17 (now NH 66)"], pyqExampleId: "7733d68a-1ef5-4b05-b173-cdd4ce5453b1" },
          { cells: ["Mumbai-Agra highway passes", "Nashik, Dhule"], pyqExampleId: "dedf9d33-3f23-4c08-a8da-a89498b96b68" },
          { cells: ["First electric train", "Mumbai to Kurla, 1925"], pyqExampleId: "5728c26e-8c19-4806-9b20-d2afcadbdc99" },
          { cells: ["Longest Konkan Railway tunnel", "Karbude"], pyqExampleId: "7dfd060b-55c2-4c6d-a474-4f807370d551" },
        ],
      },
      pyqExampleId: "dedf9d33-3f23-4c08-a8da-a89498b96b68",
      selfCheckExample: {
        prompt: "Through which of Amalner, Daund, Nashik and Dhule does the Mumbai-Agra highway not pass?",
        steps: [
          "The highway climbs the Kasara ghat to Nashik and runs north through Dhule.",
          "Amalner is off to the east in Jalgaon, and Daund is south-east of Pune.",
        ],
        answer: "Amalner and Daund.",
      },
      practiceSet: [
        { prompt: "Which highway joins Panvel and Goa?", answer: "NH 17 (now NH 66)" },
        { prompt: "Where is the longest tunnel of the Konkan Railway?", answer: "Karbude" },
      ],
      traps: [
        {
          title: "Mumbai to Kurla, not Byculla to Thane",
          body: "Byculla to Thane is the line of the **first train** of 1853. The **first electric** train, 1925, ran **Mumbai to Kurla**.",
        },
        {
          title: "NH 17, not NH 16",
          body: "Panvel-Goa was **NH 17** in the old numbering the paper uses.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmpl-places",
      name: "Places, springs and nicknames",
      intuition:
        "Place questions pair a spot with its district or its nickname; a short list carries most of them.",
      definition:
        "- **Sindhudurg** was the **first tourism district** (पर्यटन जिल्हा) of Maharashtra.\n" +
        "- Hot springs (गरम पाण्याचे झरे): **Salbardi** (Amravati), **Sav** (Raigad), **Vajreshwari** and **Akloli** (Thane), **Changdev** (Jalgaon).\n" +
        "- **Uruli Kanchan** has a nature-cure (medical tourism) centre; **Guhagar** lies **west** of Chiplun, on the coast.\n" +
        "- Nicknames: **Bhandara**, district of lakes; **Aurangabad** (Chhatrapati Sambhajinagar), city of gates; **Yashwant Lake** in **Nandurbar**.\n" +
        "- **Toranmal** is in **Nandurbar**, not Dhule; **Pal** is a hill station of Jalgaon.\n" +
        "- In Mumbai: **Tulsi**, **Vihar** and **Powai** lakes; flamingos winter at **Sewri** and **Mankhurd**.",
      table: {
        columns: ["Place", "Fact"],
        rows: [
          { cells: ["Sindhudurg", "First tourism district"], pyqExampleId: "0baaa08a-0f93-4a1e-ac33-5f5ae168c367" },
          { cells: ["Salbardi", "Hot spring, Amravati"], pyqExampleId: "24b907a2-f9f6-40e9-9ada-3ed4f9e1b04a" },
          { cells: ["Sav", "Hot spring, Raigad"], pyqExampleId: "24b907a2-f9f6-40e9-9ada-3ed4f9e1b04a" },
          { cells: ["Vajreshwari", "Hot spring, Thane"], pyqExampleId: "24b907a2-f9f6-40e9-9ada-3ed4f9e1b04a" },
          { cells: ["Changdev", "Hot spring, Jalgaon"], pyqExampleId: "24b907a2-f9f6-40e9-9ada-3ed4f9e1b04a" },
          { cells: ["Akloli", "Hot spring, Thane"], pyqExampleId: "b3b17118-b121-4111-ab23-f9bc534f9160" },
          { cells: ["Uruli Kanchan", "Nature-cure centre"], pyqExampleId: "b3b17118-b121-4111-ab23-f9bc534f9160" },
          { cells: ["Bhandara", "District of lakes"], pyqExampleId: "1c272424-a513-4315-a596-d47ae2fb1968" },
          { cells: ["Aurangabad", "City of gates"], pyqExampleId: "1c272424-a513-4315-a596-d47ae2fb1968" },
          { cells: ["Toranmal", "Nandurbar"], pyqExampleId: "014bc36c-387e-4207-9aae-081677b86ad2" },
          { cells: ["Tulsi, Vihar, Powai", "Lakes of Mumbai"], pyqExampleId: "0fa281af-9499-42f2-9cb9-12c1f99a81af" },
        ],
      },
      pyqExampleId: "24b907a2-f9f6-40e9-9ada-3ed4f9e1b04a",
      selfCheckExample: {
        prompt: "Which pairing is wrong: Pal-Jalgaon, Toranmal-Dhule, Mahabaleshwar-Satara or Lonavala-Pune?",
        steps: [
          "Pal, Mahabaleshwar and Lonavala are correctly placed.",
          "Toranmal lies in Shahada taluka of Nandurbar, not Dhule.",
        ],
        answer: "Toranmal-Dhule.",
      },
      practiceSet: [
        { prompt: "Which was the first tourism district of Maharashtra?", answer: "Sindhudurg" },
        { prompt: "Which district is called the district of lakes?", answer: "Bhandara" },
        { prompt: "In which district is the Salbardi hot spring?", answer: "Amravati" },
      ],
      traps: [
        {
          title: "Guhagar is west of Chiplun",
          body: "A statement puts Guhagar **east** of Chiplun. It is on the coast, to the **west**, so the statement is false.",
        },
        {
          title: "Udaipur is the city of lakes",
          body: "In the nickname table, **Udaipur** is the city of lakes and **Bhandara** the district of lakes; do not merge them.",
        },
      ],
    },
  ],
};
