import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OP_ABIOTIC_NOTE: SubtopicNote = {
  subtopicName: "Major Abiotic Factors",
  title: "Major Abiotic Factors and Responses to Them",
  oneLineDefinition:
    "Temperature, water, light and soil as the key abiotic factors, the eury and steno ranges of tolerance, and the four ways an organism responds to a changed environment: regulate, conform, migrate, suspend.",
  whyItMatters:
    "Four questions. The 2024 board paper asked regulate, conform and migrate. The exercise asks seed dormancy against hibernation, whether a marine fish survives in fresh water, and hibernation against aestivation and ectotherms against endotherms.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbop-abiotic-factors",
      name: "Temperature, water, light and soil",
      intuition:
        "Every organism has a range of conditions it can bear. A few can bear a wide range; most only a narrow one. Move a sea fish into a river and the saltiness of the water falls outside its range, so water rushes into its body and it cannot cope.",
      definition:
        "The key abiotic factors:\n" +
        "- **Temperature** is the most ecologically relevant factor. It falls from the equator to the poles and from plains to mountain tops; it reaches 50 °C in tropical deserts. Organisms tolerating a wide range are **eurythermal**; most are **stenothermal** (narrow range).\n" +
        "- **Water:** salinity is under **5 ppt** in fresh water, **30 to 35 ppt** in the sea, and up to **100 ppt** in hypersaline lagoons. Wide tolerance: **euryhaline**; narrow: **stenohaline**. Many freshwater animals cannot live long in sea water, and the reverse, because of **osmotic problems**.\n" +
        "- **Light:** needed for photosynthesis; herbs on the forest floor are adapted to low light. Its daily and seasonal changes (**photoperiod**) time the foraging, breeding and migration of animals.\n" +
        "- **Soil:** its composition, grain size, pH and minerals decide water holding and the vegetation, which in turn decides the animals.",
      table: {
        columns: ["Factor", "Wide tolerance", "Narrow tolerance"],
        rows: [
          { cells: ["Temperature", "Eurythermal", "Stenothermal"] },
          { cells: ["Salinity", "Euryhaline", "Stenohaline"] },
        ],
        caption: "\"Eury\" means wide and \"steno\" means narrow.",
      },
      pyqExampleId: "d9b0f3b2-12b1-4c10-8d5a-aac85717933c",
      selfCheckExample: {
        prompt: "A fish lives in both rivers and the sea. Is it euryhaline or stenohaline?",
        steps: [
          "River water is under 5 ppt and sea water 30 to 35 ppt.",
          "Living in both needs a wide salinity tolerance.",
        ],
        answer: "Euryhaline.",
      },
      practiceSet: [
        { prompt: "What is the salinity of sea water?", answer: "30 to 35 ppt" },
        { prompt: "What are organisms with a narrow range of temperature tolerance called?", answer: "Stenothermal" },
        { prompt: "Which abiotic factor is the most ecologically relevant?", answer: "Temperature" },
        { prompt: "What is photoperiod?", answer: "The duration of light, whose daily and seasonal changes time animals' foraging, breeding and migration" },
      ],
      traps: [
        {
          title: "Give the reason with the yes or no",
          body: "\"Will a marine fish survive in fresh water?\" needs the reason: it is **stenohaline**, and the drop from **30 to 35 ppt** to **under 5 ppt** causes **osmotic problems**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbop-responses",
      name: "Regulate, conform, migrate, suspend",
      intuition:
        "When conditions turn harsh an organism has four choices: keep its insides steady anyway, let its insides change with the outside, leave for a better place, or shut down and wait it out.",
      definition:
        "Responses to a changed environment:\n" +
        "- **Regulate:** keep **homeostasis** by physiological and behavioural changes (constant body temperature and osmotic concentration). All **birds and mammals** regulate (thermoregulation, osmoregulation).\n" +
        "- **Conform:** most animals and plants cannot keep a constant internal environment; their body temperature changes with the surroundings, and in aquatic animals the body fluids change with the water.\n" +
        "- **Migrate:** move away for a while to a better area and return later, as many birds do in winter.\n" +
        "- **Suspend:** lower the metabolic activity. Seeds go into **dormancy**; animals go into **hibernation** in winter (polar bear) or **aestivation** in summer (some snails and fish).\n" +
        "- Animals that regulate their body temperature are **endotherms**; those whose temperature follows the surroundings are **ectotherms**.",
      table: {
        columns: ["Basis", "Hibernation", "Aestivation"],
        rows: [
          {
            cells: ["Season", "Winter", "Summer"],
            pyqExampleId: "77edd66e-69eb-4b76-86eb-d13dec6a1faf",
          },
          { cells: ["Stress avoided", "Cold", "Heat"] },
          { cells: ["Example", "Polar bear", "Some snails and fish"] },
        ],
      },
      pyqExampleId: "babffd9c-a8d5-4c8f-8f79-d326c1f8fd7f",
      selfCheckExample: {
        prompt: "How is seed dormancy like hibernation, and how is it different?",
        steps: [
          "Both suspend activity by lowering metabolism to survive a stressful period.",
          "Dormancy is in plant seeds and ends in germination; hibernation is in animals, in winter.",
        ],
        answer: "Both are ways to suspend activity through a stressful time. Dormancy is shown by seeds, which germinate when moisture and temperature are favourable; hibernation is an animal's winter rest.",
      },
      practiceSet: [
        { prompt: "Which animals regulate their internal environment?", answer: "All birds and mammals" },
        { prompt: "Give an example of an animal that hibernates.", answer: "Polar bear" },
        { prompt: "What is aestivation?", answer: "Suspension of activity in summer to avoid the heat, as in some snails and fish" },
        { prompt: "What are conformers?", answer: "Organisms whose internal temperature or osmotic concentration changes with the surroundings" },
      ],
      traps: [
        {
          title: "Hibernation is winter, aestivation summer",
          body: "**H**ibernation: winter cold. **A**estivation: summer heat. Swapping the seasons undoes the whole distinction.",
        },
        {
          title: "Explain each term with an example",
          body: "For regulate, conform and migrate, each term needs what it means and who does it: birds and mammals regulate; most animals and plants conform; birds migrate in winter.",
        },
      ],
    },
  ],
};
