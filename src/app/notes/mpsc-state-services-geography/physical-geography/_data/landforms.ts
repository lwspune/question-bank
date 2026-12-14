import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PG_LANDFORMS_NOTE: SubtopicNote = {
  subtopicName: "Landforms and Oceans",
  title: "Landforms and Oceans",
  oneLineDefinition:
    "Which landforms the Earth's internal forces make and which rivers, glaciers, wind and waves make, the kinds of weathering and streams, the ocean floor, and salinity.",
  whyItMatters:
    "Twelve questions in the bank, eight of them on landforms and the forces that make them. Most ask for the odd one out, so learn the agent behind each landform.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscspgla-landforms",
      name: "Landforms and their agents",
      intuition:
        "Internal forces break and lift the crust; external agents (rivers, ice, wind, waves) wear it down and build it up again.",
      definition:
        "- Internal forces make **graben, horst and rift valleys**. A **residual mountain** is what erosion leaves behind.\n" +
        "- **Tilted** plateaus: Deccan, Arabian, Brazilian. The **Tibetan** plateau lies between ranges: it is intermontane.\n" +
        "- Chemical weathering (रासायनिक विदारण): **solution, oxidation, carbonation**. Corrosion is erosion by running water, not weathering.\n" +
        "- U-shaped valley, **glacier**; gorge, **river**; barkhan, **wind**; arch, **sea waves**.\n" +
        "- Wave **erosion** makes sea cliffs, bays, sea caves and stacks; wave-built terraces, sand bars and lagoons are **deposits**.\n" +
        "- Streams: **consequent**, down the original slope; **obsequent**, against the dip; **subsequent**, along a weak outcrop; **braided**, a maze of channels.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Not made by internal forces", "Residual mountain"], pyqExampleId: "7189a6b4-9f00-439a-be07-9af50b942447" },
          { cells: ["Not a tilted plateau", "Tibetan plateau"], pyqExampleId: "e5dc6d0b-4473-4600-9081-b10152f2ebbb" },
          { cells: ["Not chemical weathering", "Corrosion"], pyqExampleId: "f4b2775a-820c-42ac-a733-7ed1f711093e" },
          { cells: ["U-valley, gorge, barkhan, arch", "Glacier, river, wind, sea waves"], pyqExampleId: "3f2fb0d3-f96d-468c-88fe-fce21852bd99" },
          { cells: ["Made by wave erosion", "Cliff, bay, sea cave, stack"], pyqExampleId: "a16734bd-e536-4558-95e3-b637b9829ba8" },
          { cells: ["Consequent; obsequent", "Original slope; against the dip"], pyqExampleId: "1b61ac92-7254-4180-8fd7-20da5c5dc283" },
          { cells: ["Subsequent; braided", "Along an outcrop; maze of channels"], pyqExampleId: "1b61ac92-7254-4180-8fd7-20da5c5dc283" },
        ],
      },
      pyqExampleId: "3f2fb0d3-f96d-468c-88fe-fce21852bd99",
      selfCheckExample: {
        prompt: "Is a lagoon made by wave erosion?",
        steps: ["A lagoon forms behind a sand bar.", "The bar is built of sand the waves laid down."],
        answer: "No, it is a depositional landform.",
      },
      practiceSet: [
        { prompt: "Which agent makes a barkhan?", answer: "Wind" },
        { prompt: "What kind of plateau is the Tibetan plateau?", answer: "Intermontane" },
      ],
      traps: [
        {
          title: "A residual mountain is erosion's work",
          body: "Graben, horst and rift valley come from faulting. The **residual mountain** is the odd one out.",
        },
        {
          title: "Lagoons and bars are deposits",
          body: "Options B, C and D each include a lagoon or sand bar. Only option A lists **erosional** forms alone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscspgla-oceans",
      name: "Ocean floor and salinity",
      intuition:
        "Salinity (क्षारता) is high where evaporation is strong and fresh water is little, and low where rain and rivers dilute the sea.",
      definition:
        "- The ocean floor has four main divisions: **continental shelf, continental slope, deep-sea plain, oceanic deeps**.\n" +
        "- Salinity rising: **Baltic Sea**, **Andaman Sea**, **Caribbean Sea**, **Dead Sea**.\n" +
        "- Salinity is **low at the equator** because heavy rain dilutes the sea.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Divisions of the ocean floor", "Shelf, slope, deep-sea plain, deeps"], pyqExampleId: "3ac3c8a5-ea2c-4ae0-95d4-f249a555afaa" },
          { cells: ["Seas by rising salinity", "Baltic, Andaman, Caribbean, Dead Sea"], pyqExampleId: "721439c1-e88c-4a99-8e5d-ed0e378ac259" },
          { cells: ["Low equatorial salinity: reason", "Heavy rain, and it explains it"], pyqExampleId: "96329ae1-cebd-463c-a0f2-46746cb50d2b" },
        ],
      },
      pyqExampleId: "721439c1-e88c-4a99-8e5d-ed0e378ac259",
      selfCheckExample: {
        prompt: "Why is the Baltic Sea so fresh?",
        steps: ["It is cool, so little water evaporates.", "Many rivers pour fresh water into it."],
        answer: "Low evaporation and much river water dilute it.",
      },
      practiceSet: [
        { prompt: "Which is saltier, the Andaman Sea or the Caribbean Sea?", answer: "The Caribbean Sea" },
        { prompt: "Name the four main divisions of the ocean floor.", answer: "Continental shelf, continental slope, deep-sea plain, oceanic deeps" },
      ],
      traps: [
        {
          title: "Baltic least, Dead Sea most",
          body: "Option A gives the order backwards. Rising salinity starts at the **Baltic** and ends at the **Dead Sea**.",
        },
        {
          title: "Ridges and plateaus are not the four",
          body: "Options add a continental ridge or a sea plateau. The four divisions are **shelf, slope, deep-sea plain and deeps**.",
        },
      ],
    },
  ],
};
