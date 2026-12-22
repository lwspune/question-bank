import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_RESPIRATORY_SYSTEM_NOTE: SubtopicNote = {
  subtopicName: "Human Respiratory System",
  title: "The Human Respiratory System",
  oneLineDefinition:
    "The air path from the nostrils to the alveoli: upper and lower tract, the three parts of the pharynx, the epiglottis, the C-shaped rings of the trachea, the lobes of the lungs and the wall of an alveolus.",
  whyItMatters:
    "14 questions, every one EASY: two from 2025 and twelve from 2026. The shifts ask which parts make the upper tract, what the palate and epiglottis do, why the trachea does not collapse and what lines it, which lung has three lobes, and what separates alveolar air from blood. Easy marks, but the wrong options are built from one swapped word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-upper-tract",
      name: "Nose, pharynx and larynx",
      intuition:
        "Air enters at the nostrils, is cleaned and warmed in the nasal chambers, then drops into a shared tube, the pharynx, where food also passes. A flap at the top of the windpipe decides which way each swallow goes.",
      definition:
        "**Upper respiratory system:** external nares, nasal cavities, internal nares, nasopharynx (with the nose, throat and nearby parts). **Lower respiratory system:** larynx, trachea, bronchi, bronchioles and lungs.\n\n" +
        "- **Nose:** two slit-like **external nares** open into the nasal cavity, which the **mesethmoid cartilage** splits into right and left chambers. Each chamber has a hairy **vestibule** (filters dust), a vascular **respiratory part** (warms and moistens air) and an **olfactory part** (smell).\n" +
        "- **Pharynx**, in three parts: **nasopharynx** (the top part, continuing from the internal nares), **oropharynx** (the **common passage for food and air**) and **laryngopharynx**. The **palate** lies between the nasopharynx and oropharynx. The pharynx carries **tonsils**, which are lymphoid organs.\n" +
        "- **Larynx (voice box):** a cartilage box with the **vocal cords**. It opens by the slit-like **glottis**, which is guarded by the leaf-like **epiglottis**, so food does not enter the trachea.",
      table: {
        columns: ["Part", "What the shifts tie it to"],
        rows: [
          { cells: ["Mesethmoid cartilage", "Divides the nasal cavity into right and left chambers"], pyqExampleId: "1cedf768-f3f2-4273-af6c-41b7a0e7300a" },
          { cells: ["Nasopharynx", "Continues from the internal nares"], pyqExampleId: "566915b0-a601-4621-8ce7-01d1dcc3650f" },
          { cells: ["Palate", "Separates nasopharynx from oropharynx"], pyqExampleId: "48b776d2-9ef3-4c43-a0ba-24432e141a62" },
          { cells: ["Oropharynx", "Common passage for food and air"] },
          { cells: ["Epiglottis", "Covers the glottis; keeps food out of the trachea"], pyqExampleId: "c1613613-3e8f-456b-af34-06fd0f153595" },
          { cells: ["Larynx", "Holds the vocal cords; produces sound"] },
        ],
      },
      pyqExampleId: "cb47fb8d-a76c-43b7-a344-b624dd9c849a",
      selfCheckExample: {
        prompt: "A boy laughs while swallowing and starts to choke. Which flap failed to cover which opening?",
        steps: [
          "During a swallow the epiglottis covers the glottis, the opening of the larynx.",
          "If it does not close in time, food enters the larynx and trachea.",
        ],
        answer: "The epiglottis failed to cover the glottis.",
      },
      practiceSet: [
        { prompt: "Which part of the pharynx is the shared path for food and air?", answer: "The oropharynx" },
        { prompt: "What is the slit-like opening of the larynx called?", answer: "The glottis" },
        { prompt: "Which region of a nasal chamber detects smell?", answer: "The olfactory (sensory) part" },
        { prompt: "Name the lymphoid organs found in the pharynx.", answer: "Tonsils" },
      ],
      traps: [
        {
          title: "Glottis is the opening, epiglottis is the lid",
          body: "Food is kept out by the **epiglottis**. The **glottis** is only the opening it covers, and it is the option a hurried student picks.",
        },
        {
          title: "The larynx is lower tract",
          body: "The upper tract stops at the **nasopharynx**. Any option that adds the **larynx or trachea** to the upper tract is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-trachea-rings",
      name: "Trachea, its rings and its lining",
      intuition:
        "The windpipe must stay open even when empty, yet let the food pipe behind it swell during a swallow. Rings shaped like a letter C do both: stiff in front, open at the back.",
      definition:
        "- The **trachea (wind pipe)** is a tube **10 to 12 cm** long, running through the neck **in front of the oesophagus** into the middle of the thoracic cavity.\n" +
        "- It is held open by **16 to 20 C-shaped, incomplete rings of cartilage**, which **prevent its collapse**. Without the rings, the trachea and bronchi would collapse. The open side of each C faces the oesophagus, so the food pipe can swell during a swallow.\n" +
        "- It is lined by **ciliated, pseudostratified epithelium** with **mucous glands**, which trap particles before they reach the lungs.\n" +
        "- In the middle of the thorax it splits into the right and left **primary bronchi**, also supported by C-shaped incomplete rings. These branch into secondary and tertiary bronchi, then **terminal bronchioles** that end in alveoli.",
      table: {
        columns: ["Feature", "Fact"],
        rows: [
          { cells: ["Length", "10 to 12 cm"] },
          { cells: ["Cartilage rings", "16 to 20, C-shaped and incomplete"], pyqExampleId: "18aff6bd-7f80-4590-8b5e-87c81cf17230" },
          { cells: ["Job of the rings", "Keep the trachea and bronchi from collapsing"], pyqExampleId: "8349a29d-32a5-4193-8fe5-021e9269c990" },
          { cells: ["Inner lining", "Ciliated pseudostratified epithelium with mucous glands"], pyqExampleId: "8bd9d740-f54b-4f3c-bb3f-4fa2bb6f2281" },
          { cells: ["Position", "In front of the oesophagus"] },
        ],
      },
      pyqExampleId: "e7e74ca4-511e-44a9-b81b-1b0b7e54e09d",
      selfCheckExample: {
        prompt: "Why are the cartilage rings of the trachea left open on one side?",
        steps: [
          "The oesophagus lies just behind the trachea.",
          "The open back of each C lets the food pipe swell during a swallow, while the stiff front keeps the airway open.",
        ],
        answer: "So the oesophagus behind can expand when food passes, while the trachea still stays open.",
      },
      practiceSet: [
        { prompt: "How many cartilage rings support the trachea?", answer: "16 to 20" },
        { prompt: "Which tube lies just behind the trachea?", answer: "The oesophagus" },
        { prompt: "What traps dust in the trachea before it reaches the lungs?", answer: "The mucus and cilia of its lining (mucous glands and ciliated epithelium)" },
        { prompt: "Into what does the trachea divide in the thorax?", answer: "The right and left primary bronchi" },
      ],
      traps: [
        {
          title: "Incomplete, not complete",
          body: "The rings are **C-shaped and incomplete**. \"Complete cartilage rings\" is the planted wrong statement.",
        },
        {
          title: "Squamous lines the alveolus, not the trachea",
          body: "The **trachea** is lined by **pseudostratified ciliated** epithelium. **Simple squamous** epithelium is the lining of the **alveolus**; the shifts swap the two.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-lungs-alveoli",
      name: "Lungs, pleura and alveoli",
      intuition:
        "The heart leans to the left, so the left lung is the smaller one. Inside, each lung is a bunch of grapes: tiny air sacs with walls one cell thick, wrapped in blood capillaries.",
      definition:
        "- **Two spongy, elastic lungs** sit in the **thoracic cavity**. Each is wrapped in a **double pleura**: outer **parietal** and inner **visceral**, with the **pleural cavity** between, filled with lubricating **pleural fluid**.\n" +
        "- The **right lung is larger with 3 lobes**; the **left lung is smaller with 2 lobes**.\n" +
        "- In each lobe, terminal bronchioles end in **air sacs, each with 10 to 12 alveoli**. There are about **700 million alveoli**, which give the surface for gas exchange.\n" +
        "- The **alveolar wall** is a single layer of **squamous epithelium** on a basement membrane of connective tissue. The capillary wall is also simple squamous epithelium, so **alveolar air and blood are separated by two layers of simple squamous epithelium** (the respiratory membrane).\n" +
        "- Order from outside in: **thoracic cavity, pleural membranes, lungs, alveoli**.\n" +
        "- The **diaphragm**, a dome-shaped muscular sheet, separates the thoracic and abdominal cavities.",
      table: {
        columns: ["Item", "Value or fact"],
        rows: [
          { cells: ["Right lung", "Larger, 3 lobes"], pyqExampleId: "be215d65-e229-45bc-8489-088ca5c28c6b" },
          { cells: ["Left lung", "Smaller, 2 lobes"] },
          { cells: ["Alveoli per air sac", "10 to 12"] },
          { cells: ["Alveoli in both lungs", "About 700 million"] },
          { cells: ["Alveolar wall", "Single layer of squamous epithelium"], pyqExampleId: "3101e2ed-1f29-4702-a446-7672fea59e88" },
          { cells: ["Between alveolar air and blood", "Two layers of simple squamous epithelium"], pyqExampleId: "88f99fcb-c8b0-47cf-85bf-96399bf351bf" },
          { cells: ["Outside to inside", "Thoracic cavity, pleura, lung, alveoli"], pyqExampleId: "4919728c-d2e7-48d3-9c72-402bac7957bd" },
        ],
      },
      pyqExampleId: "0e4f9b5b-f050-4c22-82a8-137322e3754a",
      selfCheckExample: {
        prompt: "Going inward from the chest wall, put these in order: visceral pleura, alveolus, pleural cavity, parietal pleura.",
        steps: [
          "The parietal pleura is the outer layer, lining the chest side.",
          "The pleural cavity with its fluid lies between the two layers; the visceral pleura covers the lung, and the alveoli are inside the lung.",
        ],
        answer: "Parietal pleura, pleural cavity, visceral pleura, alveolus.",
      },
      practiceSet: [
        { prompt: "What fills the space between the two pleural layers?", answer: "Pleural fluid, a lubricant" },
        { prompt: "Name the inner layer of the pleura.", answer: "The visceral pleura" },
        { prompt: "What sheet of muscle separates the thoracic cavity from the abdominal cavity?", answer: "The diaphragm" },
        { prompt: "Which tissue makes the wall of a lung capillary?", answer: "Simple squamous epithelium" },
      ],
      traps: [
        {
          title: "Right is larger, with three",
          body: "The **right** lung is **larger, 3 lobes**; the **left** is **smaller, 2 lobes**. Every lobe question in the shifts swaps the sides once.",
        },
        {
          title: "Two layers, both squamous",
          body: "The barrier between alveolar air and blood is **two layers of simple squamous epithelium**, the alveolus's and the capillary's. No muscle or transitional epithelium sits in it.",
        },
      ],
    },
  ],
};
