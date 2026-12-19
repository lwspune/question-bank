import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_SE_PHYSICAL_NOTE: SubtopicNote = {
  subtopicName: "Physical Factors Affecting Location of Industries",
  title: "Physical Factors in the Location of Industries",
  oneLineDefinition:
    "The six physical factors that decide where an industry can be set up, and why perishable or bulky raw materials pull factories to their source.",
  whyItMatters:
    "Eleven questions, five from board papers: no industry in central Australia (2025), an essay on location factors, the cotton textile assertion, sugar mills near cane fields and fruit processing in Konkan (all 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgse-physical-factors",
      name: "The six physical factors",
      intuition:
        "Before money and markets, a factory needs a bearable climate, materials, water, power, workers, transport and flat land.",
      definition:
        "1. **Climate**: a harsh climate (very hot, humid, dry or cold) hinders industry, as in north-west and extreme north India. The **moderate** climate of the western coast suits it. Cotton thread breaks in dry air, so cotton mills gathered in **humid** coastal Maharashtra and Gujarat; dry areas now use costly humidifiers.\n" +
        "2. **Raw material**: from farms, mines, forests and fisheries.\n" +
        "3. **Water and power**: water for cooling, smelting and washing puts factories near rivers and lakes. **Coal** is heavy, so coal-using industries stay near mines; **electricity and oil** travel by wires and pipelines, so those industries can be far away.\n" +
        "4. **Labour**: construction, mining and textiles need **semi-skilled** labour; food processing and ornament making need **skilled** labour. Labour colonies grow near large industries.\n" +
        "5. **Transport**: the cost and time to carry goods is **economic distance**. Low transport cost is the key factor; light, non-perishable goods such as cotton or pulpwood can come cheaply by water, so such industries sit near ports.\n" +
        "6. **Site**: flat land, large areas and good transport. High urban land prices now push industry to rural areas, such as **Lote Parshuram** near Chiplun and **Chakan** near Pune.",
      table: {
        columns: ["Factor", "Example from the book"],
        rows: [
          { cells: ["Climate", "Humid coast suits cotton textiles"], pyqExampleId: "5f8db3c2-8332-4028-849b-a6a4b1198efa" },
          { cells: ["Water and power", "Coal-using industries near mines"] },
          { cells: ["Transport", "Cotton and pulpwood by water to ports"], pyqExampleId: "2d354ce1-0f45-4a3c-9e6e-bdb6ac2485fb" },
          { cells: ["Site", "Lote Parshuram, Chakan"] },
        ],
      },
      pyqExampleId: "0c98cffd-8e60-48a8-9067-2c7823345b81",
      selfCheckExample: {
        prompt: "Why can an industry run on electricity be set up far from a power station?",
        steps: ["Compare how coal and electricity are carried."],
        answer: "Electricity is sent easily over long distances by wires, while heavy coal is costly to move.",
      },
      practiceSet: [
        { prompt: "What is economic distance?", answer: "The cost of transportation and the time required to carry goods" },
        { prompt: "Why were cotton mills concentrated on the coast of Maharashtra and Gujarat?", answer: "The humid climate stops cotton thread from breaking" },
        { prompt: "Why are industries now set up in rural areas?", answer: "Land is not available in cities and its price is high" },
      ],
      traps: [
        {
          title: "Climate, not water, for Mumbai's cotton",
          body: "Mumbai's cotton textiles grew because **humid air** keeps thread from breaking. A reason about industries needing water is true but does **not explain** this.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgse-raw-material-pull",
      name: "Industries tied to their raw material",
      intuition:
        "If the raw material spoils fast or is heavy to haul, the factory goes to the raw material, not the other way round.",
      definition:
        "Industries using **perishable, heavy, bulky** or **weight-losing** raw materials are located **near the raw material**.\n\n" +
        "- **Sugar mills**: sugarcane loses weight and sugar after harvest.\n" +
        "- **Jute mills** stand close to the jute-growing areas.\n" +
        "- **Fruit processing** is found near **Mahabaleshwar** and **Nagpur**, and in **Ratnagiri** and **Sindhudurg** in Konkan, because fruit is perishable and must be processed soon.\n" +
        "- **Iron and steel** stands in mineral-rich areas such as **Dhanbad**, because its raw materials are heavy.",
      table: {
        columns: ["Industry", "Raw material", "Why near the source"],
        rows: [
          { cells: ["Sugar", "Sugarcane", "Loses weight and sugar after cutting"], pyqExampleId: "6057c8b0-0dc5-48d4-938b-d86f388ed140" },
          { cells: ["Fruit processing", "Mango, cashew, local fruit", "Perishable"] },
          { cells: ["Iron and steel", "Iron ore, coal", "Heavy and bulky"], pyqExampleId: "8093232d-31d9-404b-9f1e-6f2a75a22d3b" },
        ],
      },
      pyqExampleId: "cc3d090a-9ca1-4a76-ae49-fb0a1cc826e3",
      selfCheckExample: {
        prompt: "Name two places in Maharashtra, outside Konkan, where fruit processing is found.",
        steps: ["The book names them along with the fruit grown nearby."],
        answer: "Mahabaleshwar and Nagpur.",
      },
      practiceSet: [
        { prompt: "Name two industries located close to their raw material.", answer: "Any two of sugar, jute, fruit processing and iron and steel" },
        { prompt: "Why is iron and steel found near Dhanbad?", answer: "Its heavy raw materials are mined in that area" },
        { prompt: "What kind of raw material pulls a factory to its source?", answer: "Perishable, heavy, bulky or weight-losing raw material" },
      ],
      traps: [
        {
          title: "Name the property of the raw material",
          body: "A reason answer must say **why** the raw material cannot travel: it is **perishable** (fruit), **loses weight** (sugarcane) or is **heavy** (iron ore).",
        },
      ],
    },
  ],
};
