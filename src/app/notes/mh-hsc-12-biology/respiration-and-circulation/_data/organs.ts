import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_ORGANS_NOTE: SubtopicNote = {
  subtopicName: "Organs of Respiratory Exchange",
  title: "Organs of Respiratory Exchange: Respiratory Surfaces in Plants and Animals",
  oneLineDefinition:
    "What a respiratory surface needs, how plants exchange gases through stomata and lenticels, and the respiratory organs of animals from protists to mammals.",
  whyItMatters:
    "Six questions, three from the board: a table of organisms and their respiratory organs (2024), matching surfaces to organisms and the features of a respiratory surface (both 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-resp-surface",
      name: "Respiration and the respiratory surface",
      intuition:
        "Gases cross a surface by diffusion, so the surface must be big, thin, wet and full of blood vessels. Every breathing organ, from a leaf to a lung, follows those rules.",
      definition:
        "**Respiration** is the orderly oxidation of organic compounds to release chemical energy as **ATP**: C₆H₁₂O₆ + 6O₂ gives 6CO₂ + 6H₂O + 38 ATP. The site of gas exchange is the **respiratory surface**.\n\n" +
        "**Features of a respiratory surface:**\n" +
        "- a **large surface area**;\n" +
        "- **thin**, highly **vascular** and **permeable**;\n" +
        "- **moist**.\n\n" +
        "**Gas exchange in plants** is by diffusion: O₂ enters the air spaces through **stomata** of leaves and young stems; roots take O₂ dissolved in the soil water film; woody stems with bark exchange gases through **lenticels**.",
      table: {
        columns: ["Feature", "Why it is needed"],
        rows: [
          { cells: ["Large surface area", "More gas crosses at once"] },
          { cells: ["Thin and permeable", "Short diffusion distance"], pyqExampleId: "f9845615-d428-4606-b5be-fe49005fa682" },
          { cells: ["Highly vascular", "Blood carries gases away quickly"] },
          { cells: ["Moist", "Gases dissolve before diffusing"] },
        ],
      },
      pyqExampleId: "820148fe-1ceb-4613-8786-263e96d14d44",
      selfCheckExample: {
        prompt: "Why must an earthworm keep its skin moist to stay alive?",
        steps: ["Its skin is its respiratory surface.", "Gases must dissolve in a moist film before they can diffuse across."],
        answer: "A dry skin cannot exchange gases, so it would suffocate.",
      },
      practiceSet: [
        { prompt: "Give the features of a respiratory surface.", answer: "Large surface area; thin, vascular and permeable; moist" },
        { prompt: "Through what do woody stems exchange gases?", answer: "Lenticels" },
      ],
      traps: [
        {
          title: "Thin, not thick",
          body: "A respiratory surface must be **thin**, only a cell or two thick. A statement giving it a thickness like 1 mm is the incorrect one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrc-resp-organs",
      name: "Respiratory organs in animals",
      intuition:
        "Small water animals just breathe through their skin or cell membrane. Bigger and land animals need special organs: gills in water, tubes or lungs on land.",
      definition:
        "Animals show a wide variety of respiratory surfaces, depending on body organization and the medium they live in.\n\n" +
        "- **Insects** breathe by **tracheal tubes and spiracles**: air is carried straight to the tissues without blood, so it is called **direct respiration**.\n" +
        "- **Spiders and scorpions** (arachnids) use **book lungs**; **Limulus** (an aquatic arthropod) uses **book gills**.\n" +
        "- **Turtles** under water use the **cloaca**.",
      table: {
        columns: ["Organism", "Habitat", "Respiratory surface or organ"],
        rows: [
          { cells: ["Protists, sponges, coelenterates", "Aquatic", "Plasma membrane"], pyqExampleId: "91e4e4fc-1940-4912-bfe6-7719b77a4d64" },
          { cells: ["Flatworms, annelids, frog", "Aquatic or semiaquatic", "General body surface (moist skin)"] },
          { cells: ["Insects", "Terrestrial", "Tracheal tubes and spiracles"], pyqExampleId: "af7cf228-addc-4a63-b06f-88b7d105c1b4" },
          { cells: ["Spiders, scorpions", "Terrestrial", "Book lungs"] },
          { cells: ["Limulus", "Aquatic", "Book gills"], pyqExampleId: "732d5983-11a8-42b3-a030-eebf5bf01a22" },
          { cells: ["Frog tadpoles, salamanders", "Aquatic", "External gills"] },
          { cells: ["Fish", "Aquatic", "Internal gills"] },
          { cells: ["Reptiles, birds, mammals", "Terrestrial", "Lungs"] },
          { cells: ["Turtles", "Under water", "Cloaca"] },
        ],
      },
      pyqExampleId: "1ab0df4d-bdf5-4280-9e76-7d97b3aafb29",
      selfCheckExample: {
        prompt: "A frog breathes through gills as a tadpole. What does it use as an adult in water?",
        steps: ["Adult amphibians use their moist skin (and lungs on land)."],
        answer: "Its moist skin (general body surface).",
      },
      practiceSet: [
        { prompt: "Why is respiration in insects called direct respiration?", answer: "Tracheal tubes carry air straight to the tissues without blood" },
        { prompt: "What is the respiratory organ of a scorpion?", answer: "Book lungs" },
        { prompt: "What is the respiratory organ of Limulus?", answer: "Book gills" },
      ],
      traps: [
        {
          title: "Book lungs or book gills",
          body: "**Book lungs**: land arachnids (spiders, scorpions). **Book gills**: the aquatic arthropod **Limulus**.",
        },
      ],
    },
  ],
};
