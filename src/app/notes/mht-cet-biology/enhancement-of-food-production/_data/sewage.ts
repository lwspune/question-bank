import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_SEWAGE_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Sewage Treatment",
  title: "Sewage Treatment: The Four Stages, Flocs and BOD",
  oneLineDefinition:
    "How a town's waste water is cleaned in four stages, and how aerobic bacteria in flocs cut its BOD before anaerobic bacteria digest the sludge.",
  whyItMatters:
    "3 questions: one from 2025 (9 April, Shift II) and two from 2026 (25 April Shift II, 26 April Shift I). They ask the aim of the biological stage, the name of the mesh of bacteria and fungal hyphae, and the stage in which activated sludge forms. Know which stage does what and these are quick marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-sewage-stages",
      name: "The four stages of sewage treatment",
      intuition:
        "Cleaning sewage is like cleaning a muddy bucket: first pull out the big rubbish, then let the mud settle, then let microbes eat what is dissolved, then settle the microbes out and disinfect the water before it goes to the river.",
      definition:
        "**Sewage** is municipal waste water carrying human excreta, household waste, dissolved organic matter and pathogens, plus waste from hospitals, slaughter houses and industry. It is about **99.5% to 99.9% water** and 0.1% to 0.5% organic and inorganic matter.\n" +
        "- **Preliminary treatment:** **screening** removes floating and suspended objects; **grit chambers** of pebbles and brick ballast let coarse particles settle by gravity.\n" +
        "- **Primary (physical) treatment:** in the primary sedimentation tank **50% to 70% of the solids** settle as **primary sludge**, and coliforms fall by about 30% to 40%.\n" +
        "- **Secondary (biological) treatment:** the effluent goes to **aeration tanks**, stirred and pumped with air. Aerobic bacteria grow into **flocs**, eat most of the organic matter and so lower the **BOD**.\n" +
        "- **Final settling and digestion:** in a settling tank the flocs sediment as **activated sludge**. A small part goes back to the aeration tank; most goes to **anaerobic sludge digesters**, where anaerobic bacteria digest it and release **methane, H₂S and CO₂**. The effluent is **chlorinated** to kill pathogens and released into rivers.",
      table: {
        columns: ["Stage", "Where", "What happens"],
        rows: [
          { cells: ["Preliminary", "Screens, grit chambers", "Floating objects removed; coarse grit settles"] },
          { cells: ["Primary (physical)", "Primary sedimentation tank", "50% to 70% of solids settle as primary sludge"] },
          { cells: ["Secondary (biological)", "Aeration tank", "Aerobic bacteria form flocs and lower the BOD"] },
          { cells: ["Settling and digestion", "Settling tank, anaerobic sludge digester", "Activated sludge settles; methane, H₂S and CO₂ form; effluent chlorinated"] },
        ],
      },
      pyqExampleId: "51e2a57b-01a2-491f-aa49-4ecee9affc41",
      selfCheckExample: {
        prompt: "In a town's treatment plant, sewage first passes through a net and then through tanks full of pebbles and broken bricks. Name the two units and the stage they belong to.",
        steps: [
          "The net holds back floating and suspended objects: that is screening.",
          "Pebbles and brick ballast let heavy grit settle: that is the grit chamber.",
          "Both come before the primary tank, in preliminary treatment.",
        ],
        answer: "Screening and the grit chamber, in preliminary treatment.",
      },
      practiceSet: [
        { prompt: "What share of the solids settles in the primary sedimentation tank?", answer: "About 50% to 70%" },
        { prompt: "What is the matter that settles in the primary tank called?", answer: "Primary sludge" },
        { prompt: "Why is the treated effluent chlorinated before release?", answer: "Chlorine kills the pathogenic bacteria" },
        { prompt: "About how much of sewage is water?", answer: "99.5% to 99.9%" },
      ],
      traps: [
        {
          title: "Activated sludge and the secondary stage",
          body: "Balbharati describes the settling tank under its tertiary step, but NCERT and the 2026 paper count activated sludge as part of **secondary (biological) treatment**. When secondary is an option, it is the expected answer.",
        },
        {
          title: "Primary is physical, secondary is biological",
          body: "No microbes do the work in the primary tank; solids just settle. Microbes do the cleaning in the **secondary** stage.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-flocs-bod",
      name: "Flocs, BOD and activated sludge",
      intuition:
        "BOD is a measure of how much food for microbes is left in the water. The more organic matter, the more oxygen the microbes use up eating it. Biological treatment lets microbes eat it inside the plant, so they do not strip the oxygen from the river.",
      definition:
        "- **Flocs** are masses of bacteria held together by **slime and fungal hyphae** into mesh-like structures. They form in the aeration tank as aerobic bacteria grow.\n" +
        "- **BOD (biochemical oxygen demand)** is the amount of oxygen microbes need to break down the organic matter in water. More organic matter means a higher BOD.\n" +
        "- As the flocs eat the organic matter, the **BOD of the effluent falls sharply**. Reducing BOD is the purpose of biological treatment.\n" +
        "- When the flocs settle, the sediment is called **activated sludge**. Part of it is fed back into the aeration tank as a ready supply of microbes.\n" +
        "- In the **anaerobic sludge digester**, anaerobic bacteria digest the bacteria and fungi of the sludge, giving methane, hydrogen sulphide and CO₂.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Flocs", "Bacteria held together by slime and fungal hyphae in a mesh"] },
          { cells: ["BOD", "Oxygen microbes need to break down the organic matter in water"] },
          { cells: ["Purpose of biological treatment", "To reduce the BOD"] },
          { cells: ["Activated sludge", "Flocs settled out after aeration; part goes back to the aeration tank"] },
          { cells: ["Anaerobic sludge digester", "Anaerobic bacteria digest the sludge, giving methane, H₂S and CO₂"] },
        ],
      },
      pyqExampleId: "2e6a84b3-a62e-42da-91cc-39a7fd7940cc",
      selfCheckExample: {
        prompt: "Water from a clean river has a low BOD, while untreated sewage has a very high BOD. Which holds more organic matter, and how does the aeration tank bring the sewage's BOD down?",
        steps: [
          "A high BOD means microbes need a lot of oxygen, so there is a lot of organic matter.",
          "In the aeration tank, aerobic bacteria in flocs eat that organic matter.",
          "With less organic matter left, the BOD falls.",
        ],
        answer: "The sewage; flocs of aerobic bacteria eat its organic matter, so its BOD drops.",
      },
      practiceSet: [
        { prompt: "Which gases come off in an anaerobic sludge digester?", answer: "Methane, hydrogen sulphide and CO₂" },
        { prompt: "Are the bacteria in the aeration tank aerobic or anaerobic?", answer: "Aerobic" },
        { prompt: "What is done with a small part of the activated sludge?", answer: "It is passed back into the aeration tank" },
        { prompt: "Does more organic matter in water mean a higher or a lower BOD?", answer: "A higher BOD" },
      ],
      traps: [
        {
          title: "Flocs are not the sludge",
          body: "The living mesh of bacteria and hyphae in the aeration tank is the **floc**. Only when it settles out does it become **activated sludge**. Do not pick activated sludge for the mesh.",
        },
        {
          title: "Treatment lowers BOD",
          body: "\"Increase its BOD\" is the reversed option. Biological treatment **reduces** BOD, because the microbes use up the organic matter inside the plant.",
        },
      ],
    },
  ],
};
