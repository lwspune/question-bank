import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EE_SUCCESSION_NOTE: SubtopicNote = {
  subtopicName: "Ecological Succession",
  title: "Ecological Succession",
  oneLineDefinition:
    "How communities replace one another on bare ground or water until a stable climax is reached, primary against secondary succession, and the stages of a xerarch and a hydrarch sere.",
  whyItMatters:
    "Five questions, four of them board questions: what does not evolve further and the aquatic pioneer species (both 2024), an example of primary succession and the organisms that turn rock into soil (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbee-succession",
      name: "Succession, seres and the climax",
      intuition:
        "Bare land never stays bare. Hardy pioneers move in first and slowly change the place, making soil and shade. That lets other species in, which push the pioneers out. Step by step the community changes until one settles that stays as long as the climate stays the same: the climax.",
      definition:
        "Ecological succession:\n" +
        "- **Ecological succession** is the gradual and predictable change in the **species composition** of an area. It is sequential and environmentally regulated.\n" +
        "- The first species to invade are the **pioneer species**; the final stable community is the **climax community**, which **does not evolve further**.\n" +
        "- The whole sequence of communities from pioneer to climax is a **sere**; each transitional community is a **seral community**. Through the seral stages the number of species and the total biomass increase.\n" +
        "- Steps: **nudation, invasion, ecesis, aggregation, competition and co-action, reaction, stabilisation**.\n\n" +
        "Primary and secondary:\n" +
        "- **Primary succession** starts where **no living organisms** were present before: a newly formed volcanic island, newly cooled lava, bare rock, a new pond. It is **very slow**, because soil must form first (hundreds to thousands of years).\n" +
        "- **Secondary succession** starts where a community was **destroyed**: abandoned farmland, burned or cut forests, flooded land. Soil is already there, so it is **faster**.\n" +
        "- Both hydrarch and xerarch successions end in a **mesic** climax, neither too wet nor too dry.",
      table: {
        columns: ["Basis", "Primary succession", "Secondary succession"],
        rows: [
          {
            cells: ["Starting area", "No life before: volcanic island, cooled lava, bare rock, new pond", "Life destroyed: abandoned farm, burnt or cut forest, flooded land"],
            pyqExampleId: "6a5e6185-cc03-49a8-aabf-0f63578e250b",
          },
          { cells: ["Soil at the start", "Absent; must be formed", "Present"] },
          { cells: ["Speed", "Very slow", "Faster"] },
          {
            cells: ["Ends in", "A climax community", "A climax community, reached sooner"],
            pyqExampleId: "2eb6d05a-ef1b-4c09-bd51-b41e806d4507",
          },
        ],
      },
      pyqExampleId: "dd18fe0c-dd12-4277-ac50-48836ccb84f5",
      selfCheckExample: {
        prompt: "A landslide strips a hillside down to bare rock. Which type of succession follows, and why?",
        steps: [
          "The landslide removes the soil as well as the plants.",
          "Succession on bare rock with no soil is primary succession.",
        ],
        answer: "Primary succession, because it starts on bare rock with no soil and no living organisms.",
      },
      practiceSet: [
        { prompt: "What is the community in the final stage of succession called?", answer: "The climax community" },
        { prompt: "What is a sere?", answer: "The entire sequence of communities that replace one another in an area, from pioneer to climax" },
        { prompt: "Give two areas where secondary succession occurs.", answer: "Abandoned farmland and a burnt or cut forest (also flooded land)" },
        { prompt: "Why is secondary succession faster than primary?", answer: "Soil is already present" },
      ],
      traps: [
        {
          title: "Pioneers change, climax stays",
          body: "Pioneer and seral communities are **replaced**; only the **climax** community does not evolve further while the environment stays the same.",
        },
        {
          title: "After a fire is secondary",
          body: "Grass returning after a wildfire, or wild plants on an abandoned field, is **secondary** succession: soil was left behind. Lichens on a new volcanic island is **primary**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbee-seres",
      name: "Xerarch and hydrarch succession",
      intuition:
        "On dry rock, lichens come first because they can etch the rock with acids and start soil. In a pond, tiny floating algae come first, and plants slowly fill the pond with mud until it becomes land and then forest.",
      definition:
        "Xerarch (on rock, dry to mesic):\n" +
        "- Pioneers are **crustose lichens**. They secrete **acids that dissolve rock**, helping weathering and **soil formation**.\n" +
        "- **Bryophytes (mosses)** take hold in the little soil formed, then herbs and grasses, then shrubs, and after several stages a **climax forest**.\n\n" +
        "Hydrarch (in water, wet to mesic):\n" +
        "- Pioneers are the **small phytoplankton**, replaced in turn by the stages in the table, ending in a climax forest.\n" +
        "- Draw a sere as numbered stages from pioneer to climax, each labelled with its typical plant.",
      table: {
        columns: ["Hydrarch stage", "Example plant"],
        rows: [
          {
            cells: ["1. Phytoplankton (pioneer)", "Small phytoplankton"],
            pyqExampleId: "871753db-f5c4-40ee-8d40-4f26cd9f5dab",
          },
          { cells: ["2. Rooted submerged plants", "*Hydrilla*"] },
          { cells: ["3. Rooted floating plants, then free-floating", "Lotus; *Pistia*"] },
          { cells: ["4. Reed swamp", "*Typha*"] },
          { cells: ["5. Marsh meadow", "*Cyperus*"] },
          { cells: ["6. Scrub", "*Alnus*"] },
          { cells: ["7. Climax forest", "*Quercus*"] },
        ],
      },
      pyqExampleId: "c4c7ef82-aace-475d-90c9-4bf6165798c9",
      selfCheckExample: {
        prompt: "Why must lichens come before mosses on bare rock?",
        steps: [
          "Mosses need at least a thin layer of soil to take hold.",
          "Lichens secrete acids that dissolve rock and start soil formation.",
        ],
        answer: "Only lichens can live on bare rock; their acids weather it into the first soil, in which mosses can then grow.",
      },
      practiceSet: [
        { prompt: "Name the pioneer species of primary succession on rock.", answer: "Crustose lichens" },
        { prompt: "Name the pioneer species of primary succession in water.", answer: "Small phytoplankton" },
        { prompt: "Give an example of a reed swamp plant.", answer: "*Typha*" },
        { prompt: "What kind of climax do both hydrarch and xerarch successions reach?", answer: "A mesic climax, neither too wet nor too dry" },
      ],
      traps: [
        {
          title: "Name the organism and its role",
          body: "\"Organisms and their role in turning rock into soil\" needs both: **lichens** (acids dissolve rock, start soil) and **mosses** (grow in that soil and add to it).",
        },
        {
          title: "Phytoplankton, not Hydrilla",
          body: "The aquatic **pioneer** is phytoplankton; *Hydrilla* is the next stage, the rooted submerged plants.",
        },
      ],
    },
  ],
};
