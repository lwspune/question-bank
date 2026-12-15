import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_MH_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Biocontrol Agents and Biofertilisers",
  title: "Biocontrol Agents and Biofertilisers",
  oneLineDefinition:
    "Living things that control pests and diseases in place of chemicals (ladybirds, dragonflies, Bt, Trichoderma, baculoviruses), and microbes that enrich the soil with nutrients (Rhizobium, cyanobacteria, mycorrhizal fungi).",
  whyItMatters:
    "This page has 6 of the chapter's 14 questions. Four are on biocontrol (a match of agents with their targets, the beetle that eats aphids, what baculoviruses attack, which microbe is not an agent) and two on biofertilisers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbmh-biocontrol",
      name: "Biocontrol agents",
      intuition:
        "Instead of spraying poison that kills friend and foe alike, use a natural enemy that goes after the pest alone. Each agent has its own target, so CUET asks you to pair them.",
      definition:
        "- **Biocontrol** is the use of biological methods to control plant diseases and pests, in place of chemical pesticides. Organic farmers aim to keep pests at manageable levels, not to eradicate them.\n" +
        "- **Ladybird** (a beetle) controls **aphids**; **dragonflies** control **mosquitoes**.\n" +
        "- ***Bacillus thuringiensis*** (Bt) controls butterfly **caterpillars**: its spores, sprayed on plants, are eaten by the larvae, and a toxin released in the gut kills them. The Bt toxin gene has also been put into plants, such as Bt cotton.\n" +
        "- ***Trichoderma***, a free-living fungus common in root ecosystems, controls several **plant pathogens**.\n" +
        "- **Baculoviruses**, mostly of the genus ***Nucleopolyhedrovirus***, are pathogens used as biocontrol agents. They are species-specific and narrow-spectrum, with no negative impact on plants, mammals, birds or fish, so they suit **integrated pest management** (IPM), especially in ecologically sensitive areas.\n" +
        "- *Lactobacillus* is a curd-making bacterium; it is not a biocontrol agent.",
      table: {
        columns: ["Biocontrol agent", "Controls"],
        rows: [
          { cells: ["Ladybird", "Aphids"] },
          { cells: ["Dragonflies", "Mosquitoes"] },
          { cells: ["Bacillus thuringiensis", "Caterpillars"] },
          { cells: ["Trichoderma", "Plant pathogens"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does Bt kill a caterpillar?",
        steps: ["The caterpillar eats the Bt spores on the leaf.", "In its gut a toxin is released."],
        answer: "A toxin released in the larva's gut kills it",
      },
      practiceSet: [
        { prompt: "Which insect controls mosquitoes?", answer: "Dragonflies" },
        { prompt: "Which fungus controls plant pathogens?", answer: "Trichoderma" },
        { prompt: "What does IPM stand for?", answer: "Integrated pest management" },
      ],
      pyqExampleId: "c89d7b1d-17d4-4a7d-97ef-aad40e8f971d",
      traps: [
        {
          title: "Ladybird eats aphids, dragonfly eats mosquitoes",
          body: "The two insect predators are easy to swap in a match list. The beetle is the ladybird, and its prey is aphids.",
        },
        {
          title: "Trichoderma is a fungus, not an insect",
          body: "Trichoderma controls plant pathogens in the soil around roots. It is a free-living fungus, not a beetle or a virus.",
        },
        {
          title: "Bt kills caterpillars, not aphids",
          body: "Bacillus thuringiensis targets the caterpillars (larvae) of butterflies and moths. Aphids are the ladybird's prey.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbmh-biofertilisers",
      name: "Biofertilisers",
      intuition:
        "Biofertilisers are living things that add nutrients to the soil. Some bacteria pull nitrogen out of the air, some fungi reach far into the soil to bring back phosphorus, and blue-green algae fix nitrogen in flooded rice fields.",
      definition:
        "- **Biofertilisers** are organisms that enrich the nutrient quality of the soil: mainly bacteria, fungi and cyanobacteria.\n" +
        "- ***Rhizobium*** lives **symbiotically** in the **root nodules of legumes** and fixes atmospheric nitrogen into organic forms the plant uses.\n" +
        "- Some other bacteria fix atmospheric nitrogen while living free in the soil, enriching its nitrogen content.\n" +
        "- **Mycorrhiza**: fungi such as many members of the genus ***Glomus*** live with plant roots. The fungus **absorbs phosphorus** from the soil and passes it to the plant; such plants also resist root-borne pathogens and tolerate salinity and drought better, and grow more.\n" +
        "- **Cyanobacteria** (blue-green algae), autotrophic microbes of water and land, fix atmospheric nitrogen: ***Anabaena***, ***Nostoc***, ***Oscillatoria***. In paddy fields they are important biofertilisers and also add organic matter to the soil.",
      table: {
        columns: ["Biofertiliser", "What it does"],
        rows: [
          { cells: ["Rhizobium", "Fixes nitrogen in legume root nodules"] },
          { cells: ["Glomus (mycorrhiza)", "Absorbs phosphorus for the plant"] },
          { cells: ["Anabaena, Nostoc, Oscillatoria", "Fix nitrogen; paddy fields"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are cyanobacteria useful in rice fields?",
        steps: ["They fix atmospheric nitrogen.", "They also add organic matter to the soil."],
        answer: "They fix nitrogen and add organic matter",
      },
      practiceSet: [
        { prompt: "Where does Rhizobium fix nitrogen?", answer: "In the root nodules of legumes" },
        { prompt: "Which nutrient does a mycorrhizal fungus help the plant absorb?", answer: "Phosphorus" },
        { prompt: "Name two nitrogen-fixing cyanobacteria.", answer: "Anabaena and Nostoc (also Oscillatoria)" },
      ],
      pyqExampleId: "1b798fc1-77cc-44b7-a042-d803c0957a1c",
      traps: [
        {
          title: "Glomus is a fungus, not a cyanobacterium",
          body: "Glomus forms mycorrhiza and brings in phosphorus. Anabaena, Nostoc and Oscillatoria are cyanobacteria that fix nitrogen.",
        },
        {
          title: "Mycorrhiza is fungus plus root",
          body: "A mycorrhiza is an association between a fungus and a plant root, not between a bacterium and a root nodule.",
        },
      ],
    },
  ],
};
