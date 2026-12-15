import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_BA_CROPS_NOTE: SubtopicNote = {
  subtopicName: "GM Crops, Bt Crops and RNA Interference",
  title: "GM Crops, Bt Crops and RNA Interference",
  oneLineDefinition:
    "What genetically modified crops do for farming, how the Bt toxin kills an insect and which cry gene targets which pest, and how RNA interference protects tobacco from a root nematode.",
  whyItMatters:
    "This page has 5 of the chapter's 14 questions. Three are on Bt toxin (where it is activated, the order of its action, the gene against corn borer), one asks what GM plants are useful for, and one matches transgenes with their uses.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbba-gm-crops",
      name: "Genetically modified crops",
      intuition:
        "A GM crop carries a gene moved into it from another organism, chosen to fix a weakness: a pest it cannot resist, a stress it cannot bear, a nutrient it lacks. Every benefit NCERT lists makes farming better, not worse.",
      definition:
        "- **Genetically modified organisms (GMOs)** are plants, bacteria, fungi and animals whose genes have been altered by manipulation.\n" +
        "- GM plants have been useful in many ways. They are made more **tolerant to abiotic stresses**: cold, drought, salt, heat.\n" +
        "- They **reduce reliance on chemical pesticides** (pest-resistant crops).\n" +
        "- They help to **reduce post-harvest losses**.\n" +
        "- They **increase the efficiency of mineral usage** by plants, which prevents early exhaustion of soil fertility.\n" +
        "- They **enhance nutritional value**: golden rice is vitamin A-enriched rice.\n" +
        "- They create tailor-made plants that supply alternative resources (starches, fuels, pharmaceuticals) to industries.",
      table: {
        columns: ["GM crops", "Effect"],
        rows: [
          { cells: ["Stress tolerance", "Survive cold, drought, salt, heat"] },
          { cells: ["Pesticides", "Less needed"] },
          { cells: ["Post-harvest losses", "Reduced"] },
          { cells: ["Mineral usage", "More efficient"] },
          { cells: ["Nutrition", "Enhanced (golden rice, vitamin A)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Golden rice is an example of which benefit of GM crops?",
        steps: ["It carries genes that make it rich in vitamin A."],
        answer: "Enhanced nutritional value",
      },
      practiceSet: [
        { prompt: "Name two abiotic stresses GM crops can tolerate.", answer: "Any two of cold, drought, salt, heat" },
        { prompt: "Which vitamin is golden rice enriched in?", answer: "Vitamin A" },
        { prompt: "How do GM crops protect soil fertility?", answer: "By increasing the efficiency of mineral usage" },
      ],
      pyqExampleId: "ef726b95-4356-4477-a544-de7d3394c460",
      traps: [
        {
          title: "Golden rice is about nutrition",
          body: "Golden rice is enriched in vitamin A. It is not a pest-resistant crop like Bt cotton.",
        },
        {
          title: "Abiotic means non-living",
          body: "Cold, drought, salt and heat are abiotic stresses. Pests and pathogens are biotic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbba-bt",
      name: "Bt toxin and Bt crops",
      intuition:
        "The bacterium Bacillus thuringiensis makes a protein that is harmless while it sits in the bacterium and becomes a poison only inside the right insect's gut. Move the gene into a crop, and the crop makes its own insecticide.",
      definition:
        "- *Bacillus thuringiensis* (Bt) forms **protein crystals** during a particular phase of its growth. They contain a toxic insecticidal protein.\n" +
        "- The toxin exists as an **inactive protoxin**, so it does not kill the bacterium.\n" +
        "- The insect **ingests** the inactive protoxin. In the insect's gut the crystals are **solubilised** and the protoxin is converted into the **active toxin**.\n" +
        "- The active toxin **binds** to the surface of the **midgut epithelial cells** and **creates pores** that cause cell swelling and lysis, and the insect dies.\n" +
        "- The toxin is coded by the ***cry*** genes. The proteins coded by ***cry*IAc** and ***cry*IIAb** control **cotton bollworms**; that of ***cry*IAb** controls the **corn borer**.\n" +
        "- Bt toxins are specific to insect groups: lepidopterans (tobacco budworm, armyworm), coleopterans (beetles) and dipterans (flies, mosquitoes). **Bt cotton** carries the gene.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["1", "Insect eats the inactive protoxin"] },
          { cells: ["2", "Gut conditions turn it into the active toxin"] },
          { cells: ["3", "Toxin binds the midgut epithelial cells"] },
          { cells: ["4", "Pores form; cells swell and lyse; insect dies"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the Bt toxin not kill the bacterium that makes it?",
        steps: ["Inside the bacterium the protein is stored as crystals of an inactive protoxin."],
        answer: "It is made as an inactive protoxin",
      },
      practiceSet: [
        { prompt: "What does the protein of cryIAc control?", answer: "Cotton bollworms" },
        { prompt: "Which cells does the active Bt toxin bind?", answer: "The midgut epithelial cells" },
        { prompt: "Which genes code for Bt toxin?", answer: "The cry genes" },
      ],
      pyqExampleId: "76b97ee0-0c08-409b-8304-c97aac17b156",
      traps: [
        {
          title: "Binding comes before the pores",
          body: "The active toxin first binds to the midgut cells and then makes pores in them. Swelling and lysis are the last step.",
        },
        {
          title: "Bt is a bacterium, Bt cotton a plant",
          body: "Bacillus thuringiensis is the bacterium that gives the gene. Bt cotton is the transgenic plant that carries it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbba-rnai",
      name: "RNA interference and pest-resistant tobacco",
      intuition:
        "A nematode feeding on tobacco roots needs its own proteins to survive. If the plant makes both the message for one of those proteins and its mirror image, the two pair up, and the nematode's message is silenced: the gene is never translated.",
      definition:
        "- The nematode ***Meloidogyne incognita*** infects the roots of tobacco plants and greatly reduces yield.\n" +
        "- **RNA interference (RNAi)** takes place in all eukaryotic organisms as a method of cellular defence. It silences a specific mRNA when a complementary double-stranded RNA (dsRNA) binds to it and prevents its translation.\n" +
        "- The complementary RNA may come from an infection by viruses with RNA genomes, or from mobile genetic elements (transposons) that replicate through an RNA intermediate.\n" +
        "- Using *Agrobacterium* vectors, nematode-specific genes were introduced into the host plant. They produced both **sense** and **antisense RNA**, which formed dsRNA; this started RNAi and silenced the nematode's mRNA, so the parasite could not survive in the transgenic host.\n" +
        "- Other transgenes in the same lists: **α-1-antitrypsin**, a protein used to treat **emphysema**; *cry*IAc against **cotton bollworms**.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Meloidogyne incognita", "Nematode on tobacco roots"] },
          { cells: ["RNAi", "Silencing of an mRNA by complementary dsRNA"] },
          { cells: ["Sense and antisense RNA", "Pair to form dsRNA"] },
          { cells: ["Vector used", "Agrobacterium"] },
        ],
      },
      selfCheckExample: {
        prompt: "In RNAi, what stops the target mRNA from being translated?",
        steps: ["A complementary RNA binds the mRNA, forming double-stranded RNA."],
        answer: "Binding of complementary RNA (dsRNA formation)",
      },
      practiceSet: [
        { prompt: "Which organism infects tobacco roots?", answer: "The nematode Meloidogyne incognita" },
        { prompt: "Which vector carried the nematode genes into tobacco?", answer: "Agrobacterium" },
        { prompt: "What is α-1-antitrypsin used to treat?", answer: "Emphysema" },
      ],
      pyqExampleId: "a655c6b5-460c-4c51-8f2c-d3befa04a682",
      traps: [
        {
          title: "RNAi silences, it does not delete",
          body: "RNA interference stops an mRNA from being translated. The gene itself stays in the DNA.",
        },
        {
          title: "Meloidogyne is a nematode",
          body: "Meloidogyne incognita is a roundworm that attacks roots, not an insect or a fungus.",
        },
      ],
    },
  ],
};
