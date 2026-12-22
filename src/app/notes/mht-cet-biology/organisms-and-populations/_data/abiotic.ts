import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OP_ABIOTIC_NOTE: SubtopicNote = {
  subtopicName: "Major Abiotic Factors",
  title: "Major Abiotic Factors: Temperature, Water, Light and Soil",
  oneLineDefinition:
    "The four key abiotic factors of a habitat, the salt content of fresh water, sea water and hypersaline lagoons, and the eury and steno words for wide and narrow tolerance.",
  whyItMatters:
    "3 questions, all EASY and all from the 2026 shifts. One names an animal held to a narrow band of temperature, one asks the salt content of stream water, and one asks what the high temperature of a hot spring does to the organisms living there. Each is a single fact from this page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbopab-factors",
      name: "The four key factors and the ranges of tolerance",
      intuition:
        "Every enzyme works best in a band of temperature, and every cell needs its water to stay at the right saltiness. So the two big questions for any organism are how hot or cold it can bear, and how salty or fresh its water can be. A few organisms bear a wide band; most bear only a narrow one.",
      definition:
        "- The key abiotic factors of any habitat are **temperature, water, light and soil**.\n" +
        "- **Temperature** is the **most ecologically relevant** factor. On land it runs from below zero at the poles and on high mountains to about **50 °C** in tropical deserts in summer. It falls from the equator to the poles and from the plains to the mountain tops. **Hot springs** reach **80 to 100 °C**.\n" +
        "- Temperature acts through **enzyme kinetics**: it sets the speed of the cell's enzymes and so the whole **metabolism**, activity and physiology of the organism.\n" +
        "- Organisms that bear a **wide** range of temperature are **eurythermal**; the vast majority bear only a **narrow** range and are **stenothermal**.\n" +
        "- **Water:** salinity is measured in **parts per thousand (ppt)**. It is **less than 5 ppt** in streams, lakes and rivers, **30 to 35 ppt** in seas and oceans, and may reach **100 ppt** in some **hypersaline lagoons**.\n" +
        "- Organisms tolerant of a wide range of salinity are **euryhaline**; those held to a narrow range are **stenohaline**. Many freshwater animals cannot live long in sea water, and sea animals cannot live long in fresh water, because of **osmotic problems**.\n" +
        "- **Light** drives photosynthesis; herbs and shrubs of the forest floor are adapted to very low light. Its daily and seasonal change (**photoperiod**) times animals' foraging, breeding and migration.\n" +
        "- **Soil:** composition and grain size decide percolation and water holding; with pH, minerals and topography they decide the vegetation, and the vegetation decides the animals.",
      table: {
        columns: ["Habitat", "Salt or heat", "What it means for life there"],
        rows: [
          {
            cells: ["Streams, lakes and rivers", "Less than 5 ppt salt", "A sea animal moved here meets osmotic problems"],
            pyqExampleId: "0b1b78aa-febc-4367-8998-63f33572ae19",
          },
          { cells: ["Seas and oceans", "30 to 35 ppt salt", "A freshwater animal moved here meets osmotic problems"] },
          { cells: ["Some hypersaline lagoons", "Up to 100 ppt salt", "Only organisms with a very wide salt tolerance"] },
          {
            cells: ["Hot springs", "80 to 100 °C", "The heat sets the enzyme kinetics of the cells"],
            pyqExampleId: "93b55a21-fb7e-48c9-83e8-8ada8d619b7a",
          },
        ],
        caption: "Eury means wide and steno means narrow; thermal is for temperature and haline for salt.",
      },
      pyqExampleId: "0abfea80-0619-490a-bf68-dde69ce0e40a",
      selfCheckExample: {
        prompt: "A crab lives in an estuary where the water changes from nearly fresh at low tide to as salty as the sea at high tide. Is it euryhaline or stenohaline?",
        steps: [
          "Nearly fresh water is under 5 ppt and sea water is 30 to 35 ppt.",
          "Bearing both means a wide tolerance of salt.",
        ],
        answer: "Euryhaline.",
      },
      practiceSet: [
        { prompt: "Which abiotic factor is the most ecologically relevant?", answer: "Temperature" },
        { prompt: "What is the salinity of sea water?", answer: "30 to 35 ppt" },
        { prompt: "What word describes an organism that bears a wide range of temperatures?", answer: "Eurythermal" },
        { prompt: "Why do many freshwater animals die if kept in sea water for long?", answer: "Because of osmotic problems: the salt content of sea water is far outside their range" },
      ],
      traps: [
        {
          title: "Thermal for heat, haline for salt",
          body: "A narrow range of **temperature** is **stenothermal**; a narrow range of **salt** is **stenohaline**. The hurried pick takes the right prefix with the wrong ending, so read which factor the stem names.",
        },
        {
          title: "Fresh water is under 5 ppt",
          body: "**30 to 35 ppt** is the sea, not a stream. Streams, lakes and rivers stay **below 5 ppt**, and only hypersaline lagoons climb to about **100 ppt**.",
        },
        {
          title: "Temperature acts on enzymes",
          body: "Ask what heat does inside the cell: it sets the **enzyme kinetics** and with it the metabolism. Options about protection from pathogens or predators describe no effect of temperature.",
        },
      ],
    },
  ],
};
