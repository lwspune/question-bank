import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_ORGANS_NOTE: SubtopicNote = {
  subtopicName: "Organs of Respiratory Exchange",
  title: "Organs of Respiratory Exchange",
  oneLineDefinition:
    "Which animal breathes through which surface, from the plasma membrane of a sponge to the cloaca of a diving turtle, and what makes a surface good for gas exchange.",
  whyItMatters:
    "7 questions, all EASY and all from the 2026 shifts. Five of them pair an animal with its respiratory organ (Limulus, scorpion, Harpadon, salamander, turtle, sponge, earthworm), often as a four-pair match; the other two ask what frog skin needs and what else the lungs give out.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-animal-surfaces",
      name: "Animal and its respiratory surface",
      intuition:
        "Match the organ to the animal's home. Simple water animals let gases pass through every cell. Water animals with a bigger body grow gills. Land animals hide the surface inside, as tubes, book lungs or lungs, so it stays wet.",
      definition:
        "The Balbharati table of respiratory surfaces, the source of almost every match in the shifts:\n" +
        "- **Protists, sponges, coelenterates:** gases pass through the **plasma membrane** of the cells, all of which touch water.\n" +
        "- **Flatworms (Planaria), annelids (earthworm, Nereis, leech) and frogs:** the **general body surface, the moist skin**.\n" +
        "- **Insects:** **tracheal tubes** opening by **spiracles**.\n" +
        "- **Spiders and scorpions (arachnids):** **book lungs**.\n" +
        "- **Limulus**, the king crab, an aquatic arthropod: **book gills**.\n" +
        "- **Tadpoles of frogs, salamanders and newts:** **external gills**.\n" +
        "- **Fish** (Harpadon, the Bombay duck, is the bank's example): **internal gills**.\n" +
        "- **Reptiles, birds, mammals:** **lungs**. **Turtles under water** also take up oxygen through the **cloaca**.",
      table: {
        columns: ["Animal", "Habitat", "Respiratory surface"],
        rows: [
          { cells: ["Sponges, coelenterates", "Water", "Plasma membrane"], pyqExampleId: "53dcfe91-79b1-49d0-83dc-c7cebe0acd0d" },
          { cells: ["Earthworm, Nereis, leech", "Moist soil or water", "Moist body surface (skin)"], pyqExampleId: "56debdef-905c-4e45-8924-52b279a6736f" },
          { cells: ["Insects", "Land", "Tracheal tubes and spiracles"] },
          { cells: ["Scorpion, spider", "Land", "Book lungs"] },
          {
            cells: ["Limulus", "Water", "Book gills"],
            noteAmber: "10 May 2026 Shift I: book lungs went to the scorpion, book gills to Limulus, internal gills to Harpadon and external gills to the salamander's tadpole.",
            pyqExampleId: "ec20d7e6-be4a-4b39-bd76-51c431c55d4e",
          },
          { cells: ["Tadpoles of frog, salamander, newt", "Water", "External gills"] },
          { cells: ["Fish such as Harpadon", "Water", "Internal gills"] },
          { cells: ["Turtle under water", "Water", "Cloaca"], pyqExampleId: "42ceb657-b675-46f8-b1cf-25d265f013b0" },
        ],
      },
      pyqExampleId: "9a50d28d-f672-4192-9598-2344c7afd01c",
      selfCheckExample: {
        prompt: "A spider and a cockroach both live on land. Name the respiratory organ of each.",
        steps: [
          "A spider is an arachnid, and arachnids breathe by book lungs.",
          "A cockroach is an insect, and insects carry air in tracheal tubes that open by spiracles.",
        ],
        answer: "The spider uses book lungs; the cockroach uses tracheal tubes with spiracles.",
      },
      practiceSet: [
        { prompt: "Name the respiratory organ of a frog tadpole.", answer: "External gills" },
        { prompt: "Which aquatic arthropod in the Balbharati table breathes by book gills?", answer: "Limulus (the king crab)" },
        { prompt: "Name the respiratory surface of a leech.", answer: "Its moist body surface (skin)" },
        { prompt: "Which reptile can take up oxygen through its cloaca while under water?", answer: "The turtle" },
      ],
      traps: [
        {
          title: "Book lungs on land, book gills in water",
          body: "The hurried pick swaps them. **Book lungs** belong to land arachnids (**scorpion, spider**); **book gills** belong to the water arthropod **Limulus**.",
        },
        {
          title: "Coelenterates have no organ at all",
          body: "For sponges and coelenterates the answer is the **plasma membrane**, not the skin and not gills: every cell touches water and does its own exchange.",
        },
        {
          title: "External gills belong to the tadpole",
          body: "A salamander tadpole carries **external gills**; a fish has **internal gills**. Do not give the fish's gills to the tadpole.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrc-good-surface",
      name: "What a good respiratory surface needs",
      intuition:
        "Gases cross a surface only by diffusion, and diffusion is slow over distance. So the surface must be wide, thin, wet and full of blood, whether it is frog skin or a human alveolus.",
      definition:
        "A respiratory surface works well only if it is:\n" +
        "- **large** in surface area,\n" +
        "- **thin, highly vascular and permeable** to gases,\n" +
        "- **moist**, since a gas must first dissolve in water.\n\n" +
        "**Frog skin** fits all three: it is **thin, moist and richly supplied with blood**. A thick, dry or scaly skin cannot exchange gases.\n\n" +
        "**Plants:** air spaces in the stem, leaf and root are continuous; gases enter through **stomata** on leaves and young stems and through **lenticels** in the bark of woody plants.\n\n" +
        "**The lungs do more than exchange gases.** They also give out **carbon dioxide, water vapour and volatile substances** such as those from spices. They never give out oxygen.",
      table: {
        columns: ["Feature", "Why it helps"],
        rows: [
          { cells: ["Large area", "More gas crosses at the same time"] },
          { cells: ["Thin and permeable", "Short path for diffusion"] },
          { cells: ["Highly vascular", "Blood carries the gas away at once"] },
          { cells: ["Moist", "Gases dissolve before they diffuse"], pyqExampleId: "e191ed28-2a96-4034-a2f9-08208a3310a8" },
        ],
      },
      pyqExampleId: "c79bb489-0380-444e-b531-7ddf9e1abba3",
      selfCheckExample: {
        prompt: "A toad's skin is dry and warty. Can it be a main surface for gas exchange? Give the reason.",
        steps: [
          "A respiratory surface must be thin and moist so gases can dissolve and diffuse.",
          "A dry, warty skin is neither.",
        ],
        answer: "No. A good respiratory surface must be thin, moist and well supplied with blood.",
      },
      practiceSet: [
        { prompt: "Through which pores do gases pass in the bark of a woody tree?", answer: "Lenticels" },
        { prompt: "Name two things, besides carbon dioxide, that the lungs give out.", answer: "Water vapour and volatile substances (such as those in spices)" },
        { prompt: "Why must a respiratory surface be moist?", answer: "Gases dissolve in the moisture before they diffuse across" },
        { prompt: "Name the three features of a good respiratory surface.", answer: "Large area; thin, vascular and permeable; moist" },
      ],
      traps: [
        {
          title: "Lungs do not excrete oxygen",
          body: "In a list of what the lungs give out, **oxygen** is the planted wrong item. They give out **CO₂, water vapour and volatile substances**.",
        },
      ],
    },
  ],
};
