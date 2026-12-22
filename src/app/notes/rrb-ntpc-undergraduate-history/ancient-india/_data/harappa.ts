import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_HAN_HARAPPA_NOTE: SubtopicNote = {
  subtopicName: "Harappan and Indus Valley Civilization",
  title: "Harappan and Indus Valley Civilization",
  oneLineDefinition:
    "The age and town plan of the Harappan cities, what each main site is famous for, and how the Harappans cast their bronze figures.",
  whyItMatters:
    "Fourteen questions in the bank, ten of them EASY, so this is the page that pays most for the least work. Lothal and its dockyard alone were asked three times, the grid of streets twice and Dholavira twice: learn one fact per site and most of the page is done.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rruhanha-plan",
      name: "Age, town plan and beliefs",
      intuition:
        "The Harappans were planners, not palace builders. Their cities show order everywhere (straight streets, drains, one size of brick) and show no sign of a king's palace or a royal tomb.",
      definition:
        "- **Age:** a **Bronze Age** civilisation. Its mature phase ran from about 2600 to 1900 BCE. Iron came to India much later.\n" +
        "- **Discovery:** Harappa (on the Ravi) was dug by **Daya Ram Sahni** in 1921 and Mohenjo-daro (on the Indus) by **R. D. Banerji** in 1922.\n" +
        "- **Town plan:** a raised **citadel** in the west and a larger **lower town** in the east. The streets ran north to south and east to west and **cut each other at right angles**: a **grid** of rectangular blocks.\n" +
        "- **Building:** baked bricks of one standard shape, covered drains along the streets, public buildings such as baths and granaries, and a plain, useful style. **No palaces, temples or royal tombs** have been found.\n" +
        "- **Beliefs:** many terracotta female figures show the worship of a **Mother Goddess**. A seal shows a horned figure seated among animals, called Pashupati.\n" +
        "- **Script:** found on seals, still **not deciphered**.",
      table: {
        columns: ["Feature", "What the Harappans had"],
        rows: [
          { cells: ["Metal age", "Bronze Age (copper and bronze tools)"], pyqExampleId: "33fb7c98-08bb-4f37-b74c-a2466f06f9f7" },
          { cells: ["Street plan", "Grid: straight streets meeting at right angles"], pyqExampleId: "ae94d12e-b9bb-4a28-a068-3c0c814c6a42" },
          { cells: ["Grand buildings", "None: no palace, temple or royal tomb found"], pyqExampleId: "6500b8de-2258-4e82-bb13-bfc50433ab0d" },
          { cells: ["Chief female deity", "Mother Goddess (terracotta figurines)"], pyqExampleId: "ace71467-ce30-444b-a78a-82ea702fcfda" },
          { cells: ["Script", "On seals; not yet read"] },
        ],
      },
      pyqExampleId: "0d2020ec-7ba9-4fad-860f-1d9c9cb8a092",
      selfCheckExample: {
        prompt: "Which of these is NOT a feature of a Harappan city: covered drains, a citadel on a raised mound, a royal burial chamber, bricks of one standard size?",
        steps: [
          "Covered drains, a raised citadel and standard bricks are all found in Harappan cities.",
          "No royal tomb or burial chamber has been found at any Harappan site.",
        ],
        answer: "A royal burial chamber.",
      },
      practiceSet: [
        { prompt: "In which metal age did the Harappan civilisation flourish?", answer: "The Bronze Age" },
        { prompt: "Who first dug at Harappa, and in which year?", answer: "Daya Ram Sahni, in 1921" },
        { prompt: "In which part of a Harappan city was the raised citadel usually placed?", answer: "The west" },
        { prompt: "What do the many terracotta female figures found at Harappan sites suggest?", answer: "The worship of a Mother Goddess" },
        { prompt: "Has the Harappan script been deciphered?", answer: "No" },
      ],
      traps: [
        {
          title: "Iron is too late",
          body: "The Harappans used copper and bronze. An option that says Iron Age is wrong: iron came with the later Vedic period.",
        },
        {
          title: "Zig-zag and circular streets",
          body: "Options that offer narrow zig-zag lanes or roads radiating from a square are made up. Harappan streets were straight and crossed at right angles.",
        },
        {
          title: "Saraswati and Lakshmi are not Harappan",
          body: "Those goddesses come from much later texts. The Harappan chief female deity is called simply the Mother Goddess.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanha-sites",
      name: "Harappan sites and what each is known for",
      intuition:
        "Every site question is one pairing: site to feature. Lothal is the port, Mohenjo-daro the bath, Dholavira the stone city that saved water, Kalibangan the ploughed field.",
      definition:
        "- **Lothal** (Gujarat): a large **brick-lined dockyard**, joined by a channel to an old course of the Sabarmati so boats could come in. It is the clearest proof of sea trade. Also bead making.\n" +
        "- **Mohenjo-daro** (Sindh): the **Great Bath**, the earliest known public water tank, inside the citadel; a large granary; the bronze **Dancing Girl**.\n" +
        "- **Dholavira** (Rann of Kutch, Gujarat): built mostly of **stone**, not brick. Known for its **water conservation**: large reservoirs cut in the rock, with steps down to the water. A UNESCO World Heritage Site.\n" +
        "- **Kalibangan** (Rajasthan): a **ploughed field** and fire altars.\n" +
        "- **Rakhigarhi** (Haryana): one of the largest Harappan sites.\n" +
        "- **Chanhudaro** (Sindh): bead making, and no citadel. **Surkotada** (Gujarat): bones linked with the horse.\n\n" +
        "**Speed move:** drains and city walls are found at almost every Harappan city, so they never single one site out. Pick the option that only one site has.",
      table: {
        columns: ["Site", "State or region", "Known for"],
        rows: [
          { cells: ["Lothal", "Gujarat", "Dockyard (sea trade); beads"], pyqExampleId: "8a6daeaf-025e-49cb-863c-3ce4cc2a2629" },
          { cells: ["Mohenjo-daro", "Sindh (Pakistan)", "Great Bath; granary; Dancing Girl"], pyqExampleId: "d0c59d3d-dd50-4b0b-affb-823dd6405f95" },
          { cells: ["Dholavira", "Kutch, Gujarat", "Stone walls; rock-cut reservoirs with steps"], pyqExampleId: "c76ea107-7bab-40fc-909c-1a8938351bf1" },
          { cells: ["Kalibangan", "Rajasthan", "Ploughed field; fire altars"] },
          { cells: ["Rakhigarhi", "Haryana", "One of the largest Harappan sites"] },
        ],
      },
      pyqExampleId: "792c89f8-08f1-4c13-8f78-77b70bad806e",
      selfCheckExample: {
        prompt: "Which Harappan site shows a ploughed field, and in which present state is it?",
        steps: ["The ploughed field was found at Kalibangan.", "Kalibangan is in Rajasthan, on the Ghaggar."],
        answer: "Kalibangan, Rajasthan.",
      },
      practiceSet: [
        { prompt: "Which Harappan city had the Great Bath?", answer: "Mohenjo-daro" },
        { prompt: "Which Harappan site was built mainly of stone rather than brick?", answer: "Dholavira" },
        { prompt: "Which Harappan site is best known for water reservoirs cut into the rock?", answer: "Dholavira" },
        { prompt: "Which Harappan site in Haryana is one of the largest of the civilisation?", answer: "Rakhigarhi" },
        { prompt: "Which Harappan town had no citadel?", answer: "Chanhudaro" },
      ],
      traps: [
        {
          title: "The Great Bath is not at Lothal",
          body: "Lothal has the dockyard. The Great Bath is at Mohenjo-daro.",
        },
        {
          title: "A warehouse or a seal does not prove a port",
          body: "Seals and stores show trade of any kind. What proves Lothal was a port is the brick basin linked by a channel to a river.",
        },
        {
          title: "Dholavira is stone, not brick",
          body: "Harappa and Mohenjo-daro are brick cities. Dholavira's walls and reservoirs are of stone, and its special feature is how it stored water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruhanha-metal",
      name: "Bronze casting and the Daimabad hoard",
      intuition:
        "To make a solid metal figure, the Harappans first shaped it in wax. Learn that one method and the one hoard of bronzes found in Maharashtra.",
      definition:
        "**The lost-wax method** (cire perdue), in four steps:\n" +
        "1. Make the figure in **wax**.\n" +
        "2. Cover it with **clay** and let the clay dry.\n" +
        "3. **Heat** it: the wax melts and runs out through a small hole, leaving a hollow mould.\n" +
        "4. **Pour** molten bronze into the mould, let it cool and break the clay.\n\n" +
        "The bronze **Dancing Girl** of Mohenjo-daro was made this way.\n\n" +
        "**Daimabad** (Ahmednagar district, Maharashtra, on the Pravara) is a Late Harappan and Chalcolithic site. It gave a hoard of solid **cast bronzes**: a chariot with a rider drawn by oxen, a rhinoceros, an elephant and a buffalo. Other Chalcolithic sites of Maharashtra such as **Inamgaon** and **Chandoli** are known for houses and burials, not for metal sculpture.",
      table: {
        columns: ["Item", "Fact"],
        rows: [
          { cells: ["Casting method", "Lost-wax (cire perdue)"] },
          { cells: ["Best-known Harappan bronze", "Dancing Girl, Mohenjo-daro"] },
          { cells: ["Site with a hoard of cast bronzes", "Daimabad, Maharashtra"], pyqExampleId: "bd6ed98e-b470-4004-9c81-afe126f3831d" },
          { cells: ["Daimabad figures", "Chariot with rider, rhinoceros, elephant, buffalo"] },
          { cells: ["Inamgaon and Chandoli", "Chalcolithic villages and burials, Maharashtra"], pyqExampleId: "7e5a2056-d7a8-4f25-baaf-5f511d7e8ee0" },
        ],
      },
      pyqExampleId: "e7c96733-095a-463d-beae-8e65568b3a20",
      selfCheckExample: {
        prompt: "In the lost-wax method, what happens to the wax figure, and what fills the space it leaves?",
        steps: [
          "The wax figure is covered in clay and heated.",
          "The wax melts and drains out, leaving a hollow mould.",
          "Molten bronze is poured into that hollow.",
        ],
        answer: "The wax melts out; molten bronze fills the hollow.",
      },
      practiceSet: [
        { prompt: "In the lost-wax method, what is the figure first made of?", answer: "Wax" },
        { prompt: "Which Harappan bronze figure is the best-known example of lost-wax casting?", answer: "The Dancing Girl of Mohenjo-daro" },
        { prompt: "In which state is Daimabad?", answer: "Maharashtra" },
        { prompt: "Name two animals among the Daimabad bronzes.", answer: "Any two of rhinoceros, elephant, buffalo (and oxen with the chariot)" },
      ],
      traps: [
        {
          title: "Sand and die casting are modern names",
          body: "Options such as die casting or sand casting are factory methods. The Harappan answer is the lost-wax method.",
        },
        {
          title: "Not every Maharashtra site is Daimabad",
          body: "Inamgaon, Chandoli and Tekwada are Chalcolithic sites of the same region, but the cast bronze hoard came from Daimabad.",
        },
      ],
    },
  ],
};
