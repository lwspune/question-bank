import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_BC_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Depletion",
  title: "Ozone Depletion and the Montreal Protocol",
  oneLineDefinition:
    "The stratospheric ozone shield against UV rays, how chlorine from CFCs breaks it down to form the ozone hole over Antarctica, the harm UV-B does, and the Montreal Protocol of 1987.",
  whyItMatters:
    "Three exercise questions: why the Montreal Protocol is essential, where the ozone hole was discovered, and which source produces CFCs. All three come from one paragraph of facts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbbc-ozone",
      name: "Ozone layer, CFCs and the ozone hole",
      intuition:
        "High above us a thin layer of ozone soaks up the sun's most damaging ultraviolet light. One chlorine atom from a CFC can destroy ozone molecule after molecule without being used up, so a little CFC thins the shield a lot.",
      definition:
        "- **Ozone** (O₃) is a form of oxygen in the **stratosphere** (12 to 15 km up). It is formed and broken by UV rays in a balance that keeps its level steady.\n" +
        "- The ozone layer is a **shield** that absorbs the sun's **UV radiation** and protects life. Its thickness is measured in **Dobson units (DU)** and is greater over the poles than at the equator.\n" +
        "- **CFCs** (from air conditioners and fire extinguishers, made by **industries**) rise to the stratosphere, where UV rays release **chlorine (Cl) atoms**. Cl breaks ozone into molecular oxygen and acts as a **catalyst**, so it stays and keeps destroying ozone.\n" +
        "- Depletion is most marked over the **Antarctic**, where the thinned area is called the **ozone hole**.\n" +
        "- **UV-B** (280 to 322 nm) damages **DNA** and causes mutations, skin aging and **skin cancers**; in the eye it inflames the cornea (**snow blindness**) and causes cataract.\n" +
        "- The **Montreal Protocol** was signed at Montreal (Canada) in **1987** to control the emission of ozone-depleting substances; later protocols set roadmaps for developed and developing countries to cut CFCs.",
      table: {
        columns: ["Fact", "Detail"],
        rows: [
          { cells: ["Where ozone is", "Stratosphere, 12 to 15 km"] },
          { cells: ["Unit of thickness", "Dobson unit (DU)"] },
          {
            cells: ["Main destroyer", "Chlorine from CFCs, acting as a catalyst"],
            pyqExampleId: "a735a13c-1dc9-41a9-96bd-73a1f0f07161",
          },
          {
            cells: ["Ozone hole", "Over the Antarctic"],
            pyqExampleId: "c36644b2-f7ee-465a-ad48-da2ea26bf978",
          },
          { cells: ["Treaty", "Montreal Protocol, 1987"] },
        ],
      },
      pyqExampleId: "720238b5-188f-4b9e-bde2-6b0435b63b87",
      selfCheckExample: {
        prompt: "Why does a small amount of CFC cause so much ozone loss?",
        steps: [
          "UV rays free chlorine atoms from CFCs.",
          "Chlorine breaks ozone but is not used up, acting as a catalyst.",
        ],
        answer: "Each chlorine atom acts as a catalyst and stays in the stratosphere, destroying many ozone molecules.",
      },
      practiceSet: [
        { prompt: "Where was the ozone hole discovered?", answer: "Over the Antarctic region" },
        { prompt: "In which unit is ozone thickness measured?", answer: "Dobson units (DU)" },
        { prompt: "When and where was the Montreal Protocol signed?", answer: "In 1987, at Montreal, Canada" },
        { prompt: "Give two effects of UV-B on humans.", answer: "Any two of: DNA damage and mutation, skin aging, skin cancer, snow blindness, cataract" },
      ],
      traps: [
        {
          title: "CFCs come from industry, not exhausts",
          body: "Diesel trucks and jet planes give out CO, NOx and CO₂; rice fields give out methane. **CFCs** are made and used by **industries** (air conditioners, fire extinguishers).",
        },
        {
          title: "Ozone hole is over Antarctica",
          body: "Depletion happens all over the stratosphere, but the **hole** is over the **Antarctic**, the South Pole, not the Arctic.",
        },
      ],
    },
  ],
};
