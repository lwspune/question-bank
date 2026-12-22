import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_BIOFERTILIZERS_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biofertilizers",
  title: "Biofertilizers: Nitrogen Fixers, Mycorrhiza and Phosphate Solubilizers",
  oneLineDefinition:
    "Live bacteria, cyanobacteria and fungi that enrich the soil, the plant each one serves, and how they differ from chemical and organic fertilizers.",
  whyItMatters:
    "10 questions: two from 2025 (both 9 April shifts) and eight from six shifts of 2026, all EASY. Five are on nitrogen fixers (which is free-living, which is a cyanobacterium, which partner each Rhizobium has), three on mycorrhiza (Hartig net, Frank 1885, VAM in dry land) and two on telling biofertilizers from other fertilizers. Learn the partner table and the ecto and endo difference.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-nitrogen-fixers",
      name: "Nitrogen-fixing biofertilizers and their partners",
      intuition:
        "Air is mostly nitrogen, but plants cannot use it as a gas. Certain bacteria and cyanobacteria can, and they hand the fixed nitrogen to the plant, some living inside its roots and some living free in the soil around them.",
      definition:
        "**Biofertilizers** are ready-to-use preparations of **live** bacteria or fungi that enrich the soil's nutrients. Most fix nitrogen. Nitrogen fixers (**diazotrophs**) turn atmospheric N₂ into nitrogen compounds via ammonia.\n" +
        "- **Symbiotic** fixers live with a plant: *Rhizobium*, *Anabaena*, *Frankia*.\n" +
        "- **Free-living (non-symbiotic)** fixers: *Azotobacter*, *Nostoc*, *Clostridium*, *Beijerinckia*, *Klebsiella*.\n" +
        "- **Rhizobium:** rod shaped, motile, aerobic, gram negative, non spore forming; carries **Nod and Nif genes**; forms root nodules on **legumes**. *R. leguminosarum* is specific to **pea**, *R. phaseoli* to **bean**.\n" +
        "- **Azotobacter:** free-living, aerobic, non-photosynthetic, non-nodule-forming; associated with roots of grasses; used for **non-leguminous** crops such as rice, cotton and vegetables. It supplies **nitrogen and antibiotics** to the soil.\n" +
        "- **Azospirillum:** free-living, aerobic; on roots of corn, wheat and jowar; fixes **20 to 40 kg N per hectare** in non-legumes.\n" +
        "- **Cyanobacteria (BGA):** *Anabaena*, *Nostoc*, *Plectonema*, *Oscillatoria*. They fix N₂ in colourless cells called **heterocysts** and also release growth-promoting substances, organic acids and vitamins. *Anabaena* lives with the water fern **Azolla** (in the dorsal lobe of its leaf; used in rice fields), in the coralloid roots of **Cycas** and in the thallus of **Anthoceros**.",
      table: {
        columns: ["Biofertilizer", "Type", "Partner or use"],
        rows: [
          { cells: ["*Rhizobium leguminosarum*", "Symbiotic bacterium", "Pea"] },
          { cells: ["*Rhizobium phaseoli*", "Symbiotic bacterium", "Bean"] },
          {
            cells: ["*Azotobacter*", "Free-living, aerobic bacterium", "Non-legumes: rice, cotton, vegetables; also gives antibiotics"],
            noteAmber: "MHT-CET 2026 (23 April, Shift II): Azotobacter is free-living, aerobic, non-photosynthetic and non-nodule-forming. It is not used for legumes and not tied to gymnosperm roots.",
            pyqExampleId: "1330dcd7-8567-4265-87eb-1ffa63c9bc97",
          },
          { cells: ["*Azospirillum*", "Free-living, aerobic bacterium", "Roots of corn, wheat, jowar"] },
          {
            cells: ["*Anabaena*", "Cyanobacterium (symbiotic)", "Azolla in rice fields, Cycas, Anthoceros"],
            noteAmber: "MHT-CET 2025 (9 April, Shift I): Anabaena, Nostoc and Oscillatoria are cyanobacteria; Rhizobium is not.",
            pyqExampleId: "47a620b7-2ac5-4253-b715-e46325a9a802",
          },
          { cells: ["*Beijerinckia*, *Clostridium*, *Klebsiella*", "Free-living bacteria", "Fix nitrogen in the soil"] },
        ],
      },
      pyqExampleId: "198eab82-3d73-442e-be53-b497dc682678",
      selfCheckExample: {
        prompt: "A rice farmer grows a tiny floating water fern in his flooded field, and the soil gains nitrogen. Name the fern, the microbe inside it and the cells in which nitrogen is fixed.",
        steps: [
          "The water fern used in rice fields is Azolla.",
          "It carries the cyanobacterium *Anabaena* in the dorsal lobe of its leaves.",
          "*Anabaena* fixes nitrogen in its heterocysts.",
        ],
        answer: "Azolla; *Anabaena*; heterocysts.",
      },
      practiceSet: [
        { prompt: "Name the two sets of genes Rhizobium carries for nodule formation and nitrogen fixation.", answer: "Nod genes and Nif genes" },
        { prompt: "About how much nitrogen does Azospirillum fix per hectare?", answer: "20 to 40 kg" },
        { prompt: "Name two free-living nitrogen-fixing bacteria other than Azotobacter.", answer: "Any two of: *Beijerinckia*, *Clostridium*, *Klebsiella*" },
        { prompt: "Is Rhizobium gram positive or gram negative?", answer: "Gram negative" },
      ],
      traps: [
        {
          title: "Azotobacter is for non-legumes",
          body: "Legumes get *Rhizobium*. **Azotobacter** is the biofertilizer for **non-leguminous** crops. A statement that it serves all legumes is false.",
        },
        {
          title: "Rhizobium is not a cyanobacterium",
          body: "In a which-is-NOT-cyanobacterial question, *Anabaena*, *Nostoc* and *Oscillatoria* are blue-green algae. **Rhizobium** is an ordinary bacterium.",
        },
        {
          title: "Anabaena with Azolla is symbiotic",
          body: "A non-symbiotic question offers \"Anabaena with Azolla\", VAM and Rhizobium as distractors: all three live with a plant. The free-living answer is **Azotobacter**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-mycorrhiza",
      name: "Mycorrhiza: ecto, endo and VAM",
      intuition:
        "A mycorrhiza is a fungus that partners a root. Its hyphae reach far into the soil like extra root hairs, bringing back water and phosphorus, and in return the plant feeds the fungus.",
      definition:
        "**Mycorrhiza** is a symbiotic association of a fungus with roots or rhizomes of higher plants. It was discovered by **Frank (1885)**. Two main types:\n" +
        "- **Ectomycorrhiza:** a well-developed mycelium forms a **mantle** on the outside of the root, raising its absorbing surface. Some hyphae enter the root and form the **Hartig net** in the **intercellular spaces of the cortex**.\n" +
        "- **Endomycorrhiza:** hyphae enter the cortical cells and form finely branched **arbuscules inside the cells** and **vesicles** mostly between them, hence **VAM (vesicular arbuscular mycorrhiza)**, now called AM fungi. Plants with VAM grow luxuriantly in **less irrigated lands** and turn less productive fields productive.\n\n" +
        "Benefits: selective absorption of P, Zn, Cu, Ca, N, Mn, Br and Fe; more water uptake; growth hormones; protection from other microbes by secreting antibiotics.",
      table: {
        columns: ["Feature", "Ectomycorrhiza", "Endomycorrhiza (VAM)"],
        rows: [
          { cells: ["Outside the root", "Thick mantle of mycelium", "No mantle"] },
          { cells: ["Inside the root", "Hartig net between cortical cells", "Arbuscules inside cells, vesicles between them"] },
          {
            cells: ["Best known for", "More surface for water and nutrients", "Good growth in less irrigated land"],
            noteAmber: "MHT-CET 2026 (24 April, Shift I) asked which biofertilizer lets plants grow luxuriantly in less irrigated lands: VAM.",
            pyqExampleId: "b11939c9-3798-4dc0-89de-3a48c20773fb",
          },
        ],
      },
      pyqExampleId: "3fead720-ebad-4413-9862-00a8f072309e",
      selfCheckExample: {
        prompt: "A wheat crop in a dry field grows well after a fungal inoculant forms tiny tree-like branches inside its root cortex cells. Name this type of mycorrhiza and give two ways it helps the crop.",
        steps: [
          "Branches inside the cells are arbuscules, the mark of endomycorrhiza (VAM).",
          "VAM increases water uptake.",
          "It also helps the root absorb phosphorus and other minerals.",
        ],
        answer: "Endomycorrhiza (VAM); it raises water uptake and phosphorus absorption.",
      },
      practiceSet: [
        { prompt: "What are VAM fungi now called?", answer: "AM fungi" },
        { prompt: "What is the outer fungal layer of an ectomycorrhiza called?", answer: "The mantle" },
        { prompt: "Name four minerals that mycorrhiza help a plant absorb.", answer: "Any four of: P, Zn, Cu, Ca, N, Mn, Br, Fe" },
        { prompt: "How does a mycorrhiza protect its host from other microbes?", answer: "By secreting antibiotics" },
      ],
      traps: [
        {
          title: "Hartig net means ecto",
          body: "The Hartig net lies **between** cortical cells and belongs to the **ectomycorrhiza**. Endomycorrhiza goes **inside** the cells as arbuscules, so it is the hurried wrong pick.",
        },
        {
          title: "Frank 1885 is mycorrhiza",
          body: "Frank's discovery of 1885 was **mycorrhiza**. Do not tie it to fungal herbicides, pest biocontrol or sewage microbes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-fertilizer-kinds",
      name: "Chemical, organic and biofertilizers, and phosphate solubilizers",
      intuition:
        "Three ways to feed a field: pour on factory salts, add rotted plant and animal matter, or add living microbes that keep making nutrients. The CET asks you to tell them apart from one line of description.",
      definition:
        "- **Inorganic (chemical) fertilizers** are synthetic: mineral salts of N, P and K mixed **in definite proportion** and dusted in the field. Overuse pollutes soil, air and ground water and makes the soil acidic.\n" +
        "- **Organic fertilizers** are of biological origin: farmyard manure (FYM), compost and green manure. They increase soil fertility.\n" +
        "- **Biofertilizers** are **live** bacterial or fungal formulations that enrich the soil's nutrient quality. They are cheap, free of pollution and keep soil fertile over the long term.\n\n" +
        "By function, bacterial biofertilizers are nitrogen fixing, **phosphate solubilizing** or **compost making**; cyanobacterial ones are nitrogen fixing; fungal ones are mycorrhizae.\n" +
        "- **Phosphate solubilizers** dissolve insoluble phosphate such as rock phosphate: *Pseudomonas striata*, *Bacillus polymyxa*, *Agrobacterium*, *Micrococcus*, *Aspergillus*.\n" +
        "- **Compost** is made by bacteria, fungi, actinobacteria, protozoa and rotifers breaking down organic matter into humus.",
      table: {
        columns: ["Kind", "Made of", "Key point"],
        rows: [
          { cells: ["Chemical fertilizer", "NPK salts in definite proportion", "Overuse pollutes and acidifies soil"] },
          { cells: ["Organic fertilizer", "FYM, compost, green manure", "Raises soil fertility"] },
          { cells: ["Biofertilizer", "Live bacteria, cyanobacteria or fungi", "Fixes nitrogen, frees phosphate, makes compost"] },
          {
            cells: ["Phosphate solubilizer", "*Pseudomonas striata*, *Bacillus polymyxa*, *Agrobacterium*", "Dissolves rock phosphate"],
            noteAmber: "MHT-CET 2026 (24 April, Shift I): Agrobacterium with phosphate solubilizing, Frankia with symbiotic fixation and Beijerinckia with free-living fixation were all correct. Bt as a mycoherbicide was the wrong pair.",
            pyqExampleId: "a720f7a3-9c05-4cb5-9c5f-8b248e8cd628",
          },
        ],
      },
      pyqExampleId: "f9940736-5c32-43a1-8274-edecbfa92867",
      selfCheckExample: {
        prompt: "A farmer spreads rock phosphate on his field, but the crop still shows phosphorus shortage. Which kind of biofertilizer should he add, and name two microbes of that kind.",
        steps: [
          "Rock phosphate is insoluble, so the roots cannot take it up.",
          "Phosphate-solubilizing biofertilizers dissolve it.",
          "Examples: *Pseudomonas striata* and *Bacillus polymyxa*.",
        ],
        answer: "A phosphate-solubilizing biofertilizer, such as *Pseudomonas striata* or *Bacillus polymyxa*.",
      },
      practiceSet: [
        { prompt: "Name three organic fertilizers.", answer: "Farmyard manure, compost and green manure" },
        { prompt: "What happens to soil when chemical fertilizers are overused?", answer: "It is polluted and turns acidic" },
        { prompt: "Name three kinds of organism found in active compost.", answer: "Any three of: bacteria, fungi, actinobacteria, protozoa, rotifers" },
        { prompt: "By function, which type are cyanobacterial biofertilizers?", answer: "Nitrogen fixing" },
      ],
      traps: [
        {
          title: "\"Definite proportion\" means chemical",
          body: "Adding inorganic minerals in a fixed proportion describes **chemical fertilizers**. It is the incorrect line in any statement about organic fertilizers or biofertilizers.",
        },
        {
          title: "Bt is no mycoherbicide",
          body: "*Myco* means fungus. *Bacillus thuringiensis* is a **bacterium** used as a **bio-insecticide**, so pairing it with \"free-living mycoherbicide\" is the wrong match.",
        },
      ],
    },
  ],
};
