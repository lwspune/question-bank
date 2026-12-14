import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents: Biopesticides and Bioherbicides",
  oneLineDefinition:
    "Using natural enemies, here microbes, to control pests, diseases and weeds: Bacillus thuringiensis, Trichoderma, microbial pesticides, and mycoherbicides such as Phytophthora, Alternaria and Fusarium.",
  whyItMatters:
    "The 2024 board paper asked the role of three mycoherbicides (Phytophthora, Alternaria, Fusarium); the exercise asks a note on biocontrol agents. Learn each agent with the pest or weed it controls.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-biocontrol",
      name: "Biocontrol agents and mycoherbicides",
      intuition:
        "Every pest has its own disease. Spray a crop with the bacterium that sickens caterpillars, or a field with the fungus that kills a weed, and the problem is controlled without poisoning the soil or the farmer.",
      definition:
        "**Biocontrol** is the use of biological methods, natural enemies, to control diseases, pests and weeds; the organisms used are **biocontrol agents**. Microbes act by causing disease in the pest, competing with it or killing it. They reduce our dependence on toxic chemical pesticides.\n\n" +
        "Examples:\n" +
        "- ***Bacillus thuringiensis* (Bt):** dried spores mixed with water are sprayed on plants such as brassicas and fruit trees. Larvae eat them, and in the larval gut the toxin (**cry protein**) is released and kills them; used against butterfly caterpillars.\n" +
        "- ***Trichoderma*:** free-living fungi of the root zone (rhizosphere); they produce **viridin, gliotoxin and gliovirin**, which inhibit soil-borne fungal pathogens causing root rot.\n" +
        "- Other microbial pesticides: the fungus *Beauveria bassiana* (aphids, mealy bugs, mites, white flies), the protozoan *Nosema locustae* (grasshoppers, crickets), and viruses such as **nucleopolyhedrovirus (NPV)** and granulovirus (caterpillars, gypsy moth).\n\n" +
        "**Bioherbicides** kill weeds, the unwanted plants that compete with crops and host pathogens:\n" +
        "- Fungal (**mycoherbicides**): ***Phytophthora palmivora*** controls **milk weed** in orchards; ***Alternaria crassa*** controls **water hyacinth**; ***Fusarium*** spp. control most weeds.\n" +
        "- Bacterial: *Pseudomonas*, *Xanthomonas* and *Agrobacterium* attack several weeds.\n" +
        "- Insects: the Tyrea moth controls *Senecio*; *Cactoblastis cactorum* controls cacti.",
      table: {
        columns: ["Mycoherbicide", "Weed controlled"],
        rows: [
          { cells: ["Phytophthora palmivora", "Milk weed in orchards"] },
          { cells: ["Alternaria crassa", "Water hyacinth"] },
          { cells: ["Fusarium spp.", "Most weeds"] },
        ],
      },
      pyqExampleId: "ac4ccff3-769c-4ca8-b6bb-df53701a9d11",
      selfCheckExample: {
        prompt: "How does Bt kill caterpillars?",
        steps: [
          "The caterpillar eats the sprayed Bt spores.",
          "In its gut the cry protein toxin is released, which kills the larva.",
        ],
        answer: "The cry protein toxin released from Bt spores in the larval gut kills the caterpillar.",
      },
      practiceSet: [
        { prompt: "Which weed is controlled by Alternaria crassa?", answer: "Water hyacinth" },
        { prompt: "Name the toxin of Bacillus thuringiensis.", answer: "Cry protein" },
        { prompt: "Name two substances produced by Trichoderma against soil pathogens.", answer: "Any two of: viridin, gliotoxin, gliovirin" },
        { prompt: "Name a viral biocontrol agent.", answer: "Nucleopolyhedrovirus (NPV) or granulovirus" },
      ],
      traps: [
        {
          title: "Mycoherbicides are fungi that kill weeds",
          body: "*Phytophthora*, *Alternaria* and *Fusarium* are named here as **weed killers**, not as crop diseases. Write the weed each controls.",
        },
      ],
    },
  ],
};
