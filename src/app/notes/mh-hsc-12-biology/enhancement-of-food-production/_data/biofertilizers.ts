import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_BIOFERTILIZERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilizers",
  title: "Microbes as Biofertilizers: Nitrogen Fixers and Mycorrhiza",
  oneLineDefinition:
    "Living microbes that enrich soil: symbiotic and free-living nitrogen fixers (Rhizobium, Azotobacter, Azospirillum), cyanobacteria and Azolla, phosphate solubilisers, and mycorrhizal fungi (ecto and endo, VAM).",
  whyItMatters:
    "Six questions, three from the board: mycorrhiza with its types and benefits (2024), the biofertilizer for rice (2025), and what a biofertilizer is with a labelled T.S. of a root nodule (2026). The exercise adds free-living and anaerobic nitrogen fixers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-n-fixers",
      name: "Biofertilizers and nitrogen-fixing microbes",
      intuition:
        "Air is four-fifths nitrogen, but plants cannot use it directly. Certain bacteria and cyanobacteria can, so farmers add them to the soil or seed as living fertilizer.",
      definition:
        "**Biofertilizers** are commercial, ready-to-use preparations of **live bacterial or fungal** microbes which, applied to plants, soil or compost, enrich soil fertility by their biological activity. They are cheap and eco-friendly.\n\n" +
        "Nitrogen-fixing microbes (**diazotrophs**) convert atmospheric nitrogen into usable compounds:\n" +
        "- **Symbiotic:** *Rhizobium*, *Anabaena*, *Frankia*. ***Rhizobium*** is rod shaped, aerobic, gram negative, with Nod and Nif genes; it forms **root nodules** on legumes (*R. leguminosarum* on pea, *R. phaseoli* on beans).\n" +
        "- **Free-living:** *Azotobacter*, *Nostoc*, *Clostridium*, *Beijerinckia*, *Klebsiella*. ***Azotobacter*** is an aerobic, non-photosynthetic bacterium used for non-legumes such as rice, cotton and vegetables. ***Azospirillum*** fixes 20 to 40 kg N per hectare around roots of corn, wheat and jowar. *Rhodospirillum* is a free-living **anaerobic** nitrogen fixer.\n" +
        "- **Cyanobacteria (BGA):** *Anabaena*, *Nostoc*, *Plectonema*, *Oscillatoria*; *Anabaena* fixes nitrogen in colourless **heterocysts** and lives in *Cycas* coralloid roots.\n" +
        "- ***Azolla***, a free-floating water fern, carries *Anabaena* in the cavities of its dorsal leaf lobes and is used as a biofertilizer in **rice fields**.\n" +
        "- **Phosphate solubilisers:** *Pseudomonas striata*, *Bacillus polymyxa*, *Aspergillus*, which dissolve rock phosphate.\n\n" +
        "Benefits: low cost, usable by marginal farmers; no pollution; raise soil fertility and improve its texture, pH and water holding; BGA secrete growth substances and vitamins; *Azotobacter* adds nitrogen and antibiotics.",
      table: {
        columns: ["Biofertilizer", "Type", "Crop"],
        rows: [
          { cells: ["Rhizobium", "Symbiotic bacterium (root nodules)", "Legumes"] },
          {
            cells: ["Azotobacter", "Free-living aerobic bacterium", "Rice, cotton, vegetables"],
            pyqExampleId: "725a2c24-d239-475f-8c84-0675e21918e2",
          },
          { cells: ["Azospirillum", "Free-living bacterium", "Corn, wheat, jowar"] },
          {
            cells: ["Azolla (with Anabaena)", "Water fern with cyanobacterium", "Rice"],
            pyqExampleId: "1f8e2643-9cec-4b10-a93f-8cc23a74563c",
          },
          {
            cells: ["Rhodospirillum", "Free-living anaerobic bacterium", "Nitrogen fixer"],
            pyqExampleId: "3a8e9d03-990b-4bb0-888d-e06fda3e6955",
          },
        ],
      },
      pyqExampleId: "0088fd9b-63ac-4f69-a782-a5cdbcb5371f",
      selfCheckExample: {
        prompt: "Why are healthy root nodules pink?",
        steps: ["Nodules contain leghaemoglobin, a red pigment that keeps oxygen low around the nitrogen-fixing enzyme."],
        answer: "Because of leghaemoglobin, which protects nitrogenase from oxygen.",
      },
      practiceSet: [
        { prompt: "What is a biofertilizer?", answer: "A ready-to-use preparation of live bacterial or fungal microbes that enriches soil fertility by its biological activity" },
        { prompt: "Name two bacterial biofertilizers.", answer: "Any two of: Rhizobium, Azotobacter, Azospirillum" },
        { prompt: "Which biofertilizer is used in rice fields?", answer: "Azolla (with Anabaena)" },
        { prompt: "Where does Anabaena fix nitrogen?", answer: "In its heterocysts" },
        { prompt: "Name a free-living anaerobic nitrogen fixer.", answer: "Rhodospirillum (also Clostridium)" },
      ],
      traps: [
        {
          title: "Azotobacter is free-living, Rhizobium symbiotic",
          body: "*Azotobacter* lives free in the soil; *Rhizobium* lives in root nodules of legumes. In \"free-living bacterial biofertilizer\" the answer is *Azotobacter*.",
        },
        {
          title: "Label the nodule diagram fully",
          body: "The T.S. of a root nodule needs: bacterial colonies in cortical cells, the cortex, root xylem and phloem. A circle with dots is not enough.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbef-mycorrhiza",
      name: "Mycorrhiza",
      intuition:
        "A fungus wraps or threads through a plant's roots, spreading its hyphae far into the soil. It brings water and minerals back to the root; the plant pays in sugar.",
      definition:
        "**Mycorrhiza** is a symbiotic association of a fungus with the roots or rhizomes of higher plants, discovered by **Frank (1885)**. Two types:\n" +
        "- **Ectomycorrhizae:** a well-developed mycelium forms a **mantle outside the root**, increasing its absorptive surface; some hyphae enter the cortex and form the **Hartig net** in intercellular spaces.\n" +
        "- **Endomycorrhizae:** hyphae grow between and **inside cortical cells**, forming branched **arbuscules** inside cells and **vesicles** between them, hence **VAM (vesicular arbuscular mycorrhizae)**, now called AM fungi. VAM plants grow well even on less irrigated land.\n\n" +
        "Benefits:\n" +
        "- Selective absorption of **P**, Zn, Cu, Ca, N, Mn and Fe.\n" +
        "- Better **water uptake**.\n" +
        "- Growth promoted by hormones they secrete.\n" +
        "- **Protection** of the host from other microbes by the antibiotics they secrete.",
      table: {
        columns: ["Basis", "Ectomycorrhiza", "Endomycorrhiza (VAM)"],
        rows: [
          { cells: ["Fungus grows", "As a mantle outside the root", "Inside and between cortical cells"] },
          { cells: ["Inside the root", "Hartig net in intercellular spaces", "Arbuscules in cells, vesicles between cells"] },
        ],
      },
      pyqExampleId: "eccebf42-a017-46f6-99e2-7132cf7b0b76",
      selfCheckExample: {
        prompt: "Why are endomycorrhizae called VAM?",
        steps: ["Their hyphae form vesicles between cells and arbuscules inside cells."],
        answer: "Because they form vesicles and arbuscules: vesicular arbuscular mycorrhizae.",
      },
      practiceSet: [
        { prompt: "What is mycorrhiza?", answer: "A symbiotic association of a fungus with the roots of higher plants" },
        { prompt: "Name the two types of mycorrhiza.", answer: "Ectomycorrhizae and endomycorrhizae (VAM)" },
        { prompt: "Give two benefits of mycorrhiza.", answer: "Any two of: absorption of phosphorus and other minerals, better water uptake, growth hormones, protection by antibiotics" },
        { prompt: "Who discovered mycorrhiza?", answer: "Frank, in 1885" },
      ],
      traps: [
        {
          title: "Mycorrhiza is a fungal biofertilizer",
          body: "Mycorrhiza is the **fungal** biofertilizer; its main gift is **phosphorus** uptake, not nitrogen fixation.",
        },
      ],
    },
  ],
};
