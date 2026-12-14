import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EF_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Microbes in Sewage Treatment",
  oneLineDefinition:
    "What sewage is, and the four steps of treating it: preliminary (screening and grit chamber), primary (sedimentation), secondary (aeration with bacterial flocs that lower BOD) and tertiary (activated sludge and anaerobic digesters).",
  whyItMatters:
    "The 2024 board paper asked the steps of preliminary treatment; the exercise asks the whole process and why it is essential, and an MCQ on removing floating debris. The four steps in order, each with what it removes, is the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbef-sewage",
      name: "Steps of sewage treatment",
      intuition:
        "Clean dirty water in the order its dirt is easiest to remove: first catch the big floating rubbish, then let heavy bits sink, then let air-loving bacteria eat the dissolved muck, and finally let air-hating bacteria digest the bacteria themselves.",
      definition:
        "**Sewage** is municipal waste water carrying human excreta, household waste, dissolved organic matter and pathogens (bacteria, viruses, protozoa, nematodes, microfungi), plus hospital, slaughterhouse and industrial waste. It is **99.5 to 99.9% water** with 0.1 to 0.5% organic and inorganic matter. It must be treated to remove organic matter, salts and pathogens before it reaches rivers or human use.\n\n" +
        "The four steps:\n" +
        "- **Preliminary treatment:** **screening**, where sewage passes through screens or nets that hold back large floating and suspended objects; then the **grit chamber**, with pebbles and brick ballast, where coarse particles **settle by gravity**.\n" +
        "- **Primary (physical) treatment:** in the primary sedimentation tank **50 to 70% of solids settle** as **primary sludge**, and coliforms fall by 30 to 40%. The effluent still carries much dissolved organic matter.\n" +
        "- **Secondary (biological) treatment:** the effluent goes into **aeration tanks**, stirred and pumped with air. **Aerobic bacteria** grow into **flocs** (bacteria held together by slime and fungal hyphae) and consume most of the organic matter, so the **BOD falls sharply**.\n" +
        "- **Tertiary treatment:** in a settling tank the flocs sediment as **activated sludge**. A little goes back to the aeration tank; most goes to **anaerobic sludge digesters**, where anaerobic bacteria digest the bacteria and fungi, giving **methane, H₂S and CO₂** (biogas). The treated effluent can be released into rivers.",
      table: {
        columns: ["Step", "Where", "What it removes"],
        rows: [
          {
            cells: ["Preliminary", "Screens, grit chamber", "Large floating objects, coarse particles"],
            pyqExampleId: "1165867e-0954-497b-8824-02629b329106",
          },
          { cells: ["Primary", "Sedimentation tank", "50 to 70% of suspended solids (primary sludge)"] },
          { cells: ["Secondary", "Aeration tank", "Dissolved organic matter, by aerobic flocs (BOD falls)"] },
          { cells: ["Tertiary", "Settling tank, anaerobic digester", "Activated sludge digested; biogas formed"] },
        ],
      },
      pyqExampleId: "86ce8991-b3e3-4c57-bf4e-f7db3534d64f",
      selfCheckExample: {
        prompt: "Why does the BOD of sewage fall during secondary treatment?",
        steps: [
          "BOD measures the organic matter that microbes would use oxygen to break down.",
          "In the aeration tank, aerobic flocs consume most of that organic matter.",
        ],
        answer: "Because the aerobic bacteria in the flocs consume most of the organic matter, leaving little for oxygen demand.",
      },
      practiceSet: [
        { prompt: "What are flocs?", answer: "Masses of bacteria held together by slime and fungal hyphae to form mesh-like masses" },
        { prompt: "What is activated sludge?", answer: "The sediment of bacterial flocs in the settling tank after secondary treatment" },
        { prompt: "Which gases form in the anaerobic sludge digester?", answer: "Methane, hydrogen sulphide and carbon dioxide" },
        { prompt: "What happens in the grit chamber?", answer: "Coarse particles settle by gravity as sewage passes over pebbles and brick ballast" },
      ],
      traps: [
        {
          title: "Aerobic in the aeration tank, anaerobic in the digester",
          body: "Secondary treatment uses **aerobic** bacteria (air is pumped in); the sludge digester uses **anaerobic** bacteria and produces biogas.",
        },
        {
          title: "Screening is the first step",
          body: "The textbook puts screening and the grit chamber under **preliminary** treatment. Where an MCQ has no \"preliminary\" option, as in the exercise, removal of floating debris is keyed as **primary treatment**.",
        },
      ],
    },
  ],
};
