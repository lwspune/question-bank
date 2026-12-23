import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OE_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Evolution of Life",
  title: "Chemical Evolution of Life",
  oneLineDefinition:
    "How simple gases in a reducing atmosphere turned into organic molecules, then protobionts and the first cell, with Urey and Miller's test and the RNA world.",
  whyItMatters:
    "8 questions: two from 2025 and six from 2026. Three ask about the primitive atmosphere, two of them naming hydrogen as its most active element. Three ask for the steps in order or test what the hot dilute soup held, and one pairs each scientist with his idea (Fox with microspheres). One pairs two statements on ribozymes and the RNA world.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetboech-atmosphere",
      name: "The primitive atmosphere",
      intuition:
        "Picture the young Earth before plants: very hot, no oxygen to breathe, no ozone to block the sun. In that air the lightest and most eager element, hydrogen, grabbed the others and made the first simple compounds.",
      definition:
        "- The Earth formed about **4.6 billion years ago** from a hot, rotating cloud of gas and dust called a **nebula**. Heavy elements such as iron and nickel sank to the core; light ones such as hydrogen, helium, nitrogen, oxygen and carbon stayed at the surface and formed the first atmosphere.\n" +
        "- That atmosphere was **reducing**: it had **no free oxygen**.\n" +
        "- It had **no ozone layer**, so ultraviolet rays reached the surface directly and supplied energy for reactions.\n" +
        "- It was rich in hydrogen, carbon, nitrogen and sulphur. **Hydrogen was the most active** element: it reacted with the others to form **methane (CH₄), ammonia (NH₃), water (H₂O) and hydrogen sulphide (H₂S)**.",
      table: {
        columns: ["Feature", "Primitive atmosphere"],
        rows: [
          { cells: ["Type", "Reducing"] },
          { cells: ["Free oxygen", "Absent"] },
          { cells: ["Ozone layer", "Absent, so UV rays reached the surface"] },
          { cells: ["Most active element", "Hydrogen"], pyqExampleId: "aa763266-29df-488c-b9ae-d537fc2600e5" },
          { cells: ["First compounds formed", "Methane, ammonia, water, hydrogen sulphide"] },
        ],
      },
      pyqExampleId: "a3b8b5d2-9d21-4c03-8480-6a961535d765",
      selfCheckExample: {
        prompt: "Why could ultraviolet rays drive chemical reactions on the early Earth but not reach the ground with the same force today?",
        steps: [
          "The early atmosphere had no free oxygen, so no ozone could form from it.",
          "With no ozone layer, ultraviolet rays reached the surface directly and gave energy to the reactions.",
          "Today the ozone layer absorbs most of the ultraviolet light.",
        ],
        answer: "The early atmosphere had no ozone layer; today ozone screens out most ultraviolet rays.",
      },
      practiceSet: [
        { prompt: "Was the primitive atmosphere oxidising or reducing?", answer: "Reducing, with no free oxygen" },
        { prompt: "Name the four simple compounds formed when hydrogen reacted with other elements on the early Earth.", answer: "Methane, ammonia, water and hydrogen sulphide" },
        { prompt: "About how long ago did the Earth form?", answer: "About 4.6 billion years ago" },
        { prompt: "What is the cloud of hot gas and dust from which the Earth formed called?", answer: "A nebula" },
      ],
      traps: [
        {
          title: "Oxygen is the wrong guess for most active",
          body: "Oxygen is the reactive gas we know today, so a hurried student picks it. In the early atmosphere there was **no free oxygen**; the **most active element was hydrogen**.",
        },
        {
          title: "A NOT question lists three true features",
          body: "In 'which is NOT a feature of the primitive atmosphere', reducing, no free oxygen and no ozone layer are all true features. Mark the one option that is not among these.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboech-steps",
      name: "Steps of chemical evolution and Urey and Miller's test",
      intuition:
        "Chemical evolution is a ladder: gases, then small organic molecules, then big ones, then nucleic acids that can copy themselves, then little bubbles that grow and split, and only then a real cell. An order question just asks you to climb the ladder without skipping a rung.",
      definition:
        "The theory was first put forward by **Haeckel** and developed by **Oparin (1924)** and **Haldane (1929)**. Its steps, in order:\n" +
        "- **Origin of the Earth and its primitive atmosphere.**\n" +
        "- **Ammonia, water and methane** form, as hydrogen reacts with other elements.\n" +
        "- **Simple organic molecules** form under UV rays, lightning and volcanic heat: sugars, amino acids, purines, pyrimidines, fatty acids and glycerol. They collect in the water bodies, which **Haldane** called the **hot dilute soup** or **primitive broth**.\n" +
        "- **Complex organic molecules** form by polymerisation: polysaccharides, fats, proteins and nucleotides.\n" +
        "- **Nucleic acids** form and gain the power to copy themselves.\n" +
        "- **Protobionts** form: **coacervates** (Oparin's name; lipid and protein droplets) and the more stable **microspheres** (Sidney Fox's name, also called protenoids). They grow and divide, and turn into the first living systems, the **eobionts** or protocells.\n" +
        "- **The first cell** appears: **anaerobic and heterotrophic**.\n\n" +
        "**Urey and Miller** tested the idea in a spark discharge apparatus. They passed **methane, ammonia and hydrogen in the ratio 1 : 2 : 2** with water vapour through an **electric spark**, standing in for lightning, for several days. The liquid collected turned brown and held **amino acids, urea and lactic acid**.",
      table: {
        columns: ["Step", "What forms"],
        rows: [
          { cells: ["1", "Earth and a reducing atmosphere"] },
          { cells: ["2", "Simple organic molecules in the hot dilute soup"], pyqExampleId: "c3b5394c-475c-4acd-ab22-69a9c8a37c36" },
          { cells: ["3", "Complex organic molecules such as proteins"] },
          { cells: ["4", "Nucleic acids that copy themselves"], pyqExampleId: "a1a71f65-b970-4946-bdb5-98dbb4685e1c" },
          { cells: ["5", "Protobionts, then eobionts, then the first cell"] },
        ],
      },
      pyqExampleId: "30169f92-6ee3-475b-bc0f-b032cbf93df5",
      selfCheckExample: {
        prompt: "Put these in order: microspheres, amino acids in the primitive broth, the first anaerobic cell, proteins.",
        steps: [
          "Amino acids are simple organic molecules, so they come first, in the broth.",
          "Amino acids join by polymerisation into proteins, a complex organic molecule.",
          "Proteins and other molecules gather into microspheres, a kind of protobiont.",
          "The first cell comes last.",
        ],
        answer: "Amino acids, proteins, microspheres, the first anaerobic cell.",
      },
      practiceSet: [
        { prompt: "In what ratio were methane, ammonia and hydrogen used in Urey and Miller's apparatus?", answer: "1 : 2 : 2" },
        { prompt: "What did the electric spark in Urey and Miller's apparatus imitate?", answer: "Lightning" },
        { prompt: "What did Sidney Fox call his protobionts?", answer: "Microspheres (protenoids)" },
        { prompt: "Was the first cell aerobic or anaerobic?", answer: "Anaerobic, and heterotrophic" },
      ],
      traps: [
        {
          title: "The soup held only simple molecules",
          body: "The hot dilute soup was a broth of **simple** molecules: sugars, amino acids, bases. **Enzymes and DNA** are complex molecules that formed **later**. A reason that puts them in the soup is false.",
        },
        {
          title: "Coacervates before the first cell",
          body: "Coacervates and microspheres are **non-living** droplets that only grow and divide. Placing the first cell before them, or before the complex organic molecules, reverses the ladder.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetboech-rna",
      name: "Ribozymes and the RNA world",
      intuition:
        "A cell needs a molecule to store instructions and a molecule to speed up reactions. Today DNA does the first job and proteins the second. RNA can do both, so the first life may have run on RNA alone.",
      definition:
        "- In **1980**, **Sidney Altman** and **Thomas Cech** found that **RNA can act as a biocatalyst**. A catalytic RNA is a **ribozyme**. They received the **Nobel Prize in Chemistry in 1989**.\n" +
        "- The **RNA world hypothesis** says the first life was based on nucleic acids, most probably **RNA**. It was proposed by **Carl Woese, Francis Crick and Leslie Orgel** in the 1960s, long before ribozymes were found.\n" +
        "- Support: RNA is found in all cells, it is related to DNA, it can mutate, copy itself and catalyse reactions, and in the **ribosome** protein synthesis is catalysed by RNA.\n" +
        "- **Repeated replication and mutation** produced RNA molecules of many sizes and catalytic powers. Later the stable, double stranded **DNA** took over as the store of information.",
      table: {
        columns: ["Point", "Answer"],
        rows: [
          { cells: ["A catalytic RNA", "Ribozyme"] },
          { cells: ["Discoverers of ribozymes", "Sidney Altman and Thomas Cech (1980)"] },
          { cells: ["Nobel Prize for it", "Chemistry, 1989"] },
          { cells: ["Proposers of the RNA world", "Woese, Crick and Orgel"] },
          { cells: ["Where RNA still catalyses protein synthesis", "The ribosome"] },
        ],
      },
      pyqExampleId: "74c884f5-b30c-418b-b196-a95e0b2b16c0",
      selfCheckExample: {
        prompt: "Why does the discovery of ribozymes support the idea that early life ran on RNA?",
        steps: [
          "Early life needed a molecule that could both carry information and speed up reactions.",
          "RNA carries information, and ribozymes show that RNA can also act as a catalyst.",
          "So one kind of molecule could have done both jobs before proteins and DNA took them over.",
        ],
        answer: "Ribozymes show that RNA can be a catalyst as well as a carrier of information.",
      },
      practiceSet: [
        { prompt: "What is a ribozyme?", answer: "An RNA molecule that acts as a catalyst" },
        { prompt: "Name the two scientists who found that RNA can act as a biocatalyst.", answer: "Sidney Altman and Thomas Cech" },
        { prompt: "Which molecule, by the RNA world hypothesis, later took over as the stable store of genetic information?", answer: "DNA, the double stranded molecule" },
        { prompt: "In which cell part is protein synthesis catalysed by RNA?", answer: "The ribosome" },
      ],
      traps: [
        {
          title: "Not every catalyst is a protein",
          body: "A student who learnt that all enzymes are proteins marks 'RNA acts as a biocatalyst' false. **Ribozymes are catalytic RNA**, so that statement is **true**.",
        },
      ],
    },
  ],
};
