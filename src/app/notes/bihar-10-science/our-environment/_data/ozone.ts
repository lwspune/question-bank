import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_OE_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Layer Depletion",
  title: "Ozone Layer Depletion",
  oneLineDefinition:
    "Ozone is a molecule of three oxygen atoms; high in the atmosphere it forms a layer that absorbs the sun's harmful ultraviolet rays, and CFCs from refrigerants and sprays have been thinning it since the 1980s.",
  whyItMatters:
    "4 questions. Three are short written answers: what ozone is and why it matters (2024), the harm done by aerosol chemicals (2025) and the steps taken to limit ozone depletion (2026). One is a 2025 MCQ on where CFCs are used.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsoe-uv-shield",
      name: "Ozone and why the ozone layer matters",
      intuition:
        "Ozone near the ground is a poison, but high up it is a sunscreen for the whole planet. The same gas is harmful or helpful depending on where it is.",
      definition:
        "- **Ozone** (O₃) is a molecule made of **three** oxygen atoms. It is a deadly poison at ground level.\n" +
        "- **How it forms high up:** ultraviolet (UV) rays split some oxygen molecules into free oxygen atoms, and each atom joins an oxygen molecule: \\(\\text{O}_2 \\xrightarrow{\\text{UV}} \\text{O} + \\text{O}\\), then \\(\\text{O} + \\text{O}_2 \\rightarrow \\text{O}_3\\)\n" +
        "- **Importance:** the ozone layer in the upper atmosphere **shields** the earth from the sun's **UV radiation**, which is harmful to living things. UV rays can cause **skin cancer** in human beings.\n" +
        "- A \"what is ozone, why is it important\" answer gives the formula, where the layer is, and the UV protection with one harm it prevents.",
      table: {
        columns: ["Fact", "Value"],
        rows: [
          { cells: ["Formula", "O₃, three oxygen atoms"] },
          { cells: ["Where the layer is", "Higher levels of the atmosphere"] },
          { cells: ["What it absorbs", "Ultraviolet rays from the sun"] },
          { cells: ["Harm it prevents", "Skin cancer and damage to living things"] },
        ],
      },
      practiceSet: [
        { prompt: "How many oxygen atoms are there in a molecule of ozone?", answer: "Three" },
        { prompt: "Which rays from the sun split oxygen molecules to start ozone formation?", answer: "Ultraviolet (UV) rays" },
        { prompt: "Is ozone at ground level helpful or harmful?", answer: "Harmful: it is a deadly poison there" },
      ],
      pyqExampleId: "55c665fa-8a41-4176-ad7b-e81249a6f99f",
      traps: [
        {
          title: "Ozone as ordinary oxygen",
          body: "Oxygen gas is O₂ with TWO atoms. Ozone is O₃ with THREE atoms.",
        },
        {
          title: "Ozone blocks all sunlight",
          body: "The layer absorbs the harmful ULTRAVIOLET part. Visible light still reaches the earth.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsoe-cfc-steps",
      name: "CFCs and the steps to save the ozone layer",
      intuition:
        "A chemical that keeps a fridge cold seemed harmless for decades. Then scientists found it drifting up and breaking ozone, so the whole world agreed to stop making it.",
      definition:
        "- The ozone in the atmosphere began to drop sharply in the **1980s**, linked to **chlorofluorocarbons (CFCs)**.\n" +
        "- CFCs are used as **refrigerants** (in refrigerators and air conditioners), in **fire extinguishers** and as propellants in **aerosol sprays**.\n" +
        "- **Harm:** CFCs rise to the upper atmosphere and break down ozone. More UV rays then reach the earth, causing skin cancer, eye damage (cataract), weaker immunity and harm to plants and animals.\n" +
        "- **Steps taken:** in **1987** the **United Nations Environment Programme (UNEP)** brought about an agreement to freeze CFC production at **1986 levels**. Manufacturers everywhere must now make **CFC-free refrigerators**, and CFCs are being replaced by safer substances.",
      table: {
        columns: ["Year or body", "Step"],
        rows: [
          { cells: ["1980s", "Ozone found to be falling sharply"] },
          { cells: ["1987, UNEP", "Agreement to freeze CFC production at 1986 levels"] },
          { cells: ["Now", "CFC-free refrigerators are compulsory; CFCs are being replaced"] },
        ],
      },
      practiceSet: [
        { prompt: "Expand CFC.", answer: "Chlorofluorocarbon" },
        { prompt: "Which body brought about the 1987 agreement on CFC production?", answer: "The United Nations Environment Programme (UNEP)" },
        { prompt: "Give one harmful effect on humans of a thinner ozone layer.", answer: "More skin cancer (or cataract, or weaker immunity) from extra UV rays" },
      ],
      pyqExampleId: "6fc93b53-3e95-4665-aae9-de8a10073eae",
      traps: [
        {
          title: "CFCs in jet engines",
          body: "CFCs are refrigerants, fire-extinguisher and spray chemicals. They are not jet fuels.",
        },
        {
          title: "Steps with no year or body",
          body: "A \"steps taken\" answer scores with the facts: UNEP, 1987, production frozen at 1986 levels, CFC-free refrigerators made compulsory.",
        },
      ],
    },
  ],
};
