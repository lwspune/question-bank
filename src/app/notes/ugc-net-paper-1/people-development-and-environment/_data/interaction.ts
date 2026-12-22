import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_PD_INTERACTION_NOTE: SubtopicNote = {
  subtopicName: "Human and environment interaction",
  title: "Human and environment interaction",
  oneLineDefinition:
    "How energy moves through a food chain, the words for substances that harm the body, and the two ways people respond to environmental change: adaptation and mitigation.",
  whyItMatters:
    "5 questions, one each from five shifts. Three are ecology basics: trophic levels in a food chain, and net primary productivity. One matches allergens, carcinogens, mutagens and teratogens to their effects, and one asks whether indigenous resource management is an adaptation or a mitigation response.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnpdin-ecosystem",
      name: "Trophic levels and productivity",
      intuition:
        "Count the steps from the sun. A plant is one step away, the animal that eats it two, and each meat eater one step further.",
      definition:
        "- The **trophic level** of an organism is its place in a food chain, set by the source of its food.\n" +
        "- **First level:** producers, the green plants that make food by photosynthesis. **Second:** herbivores (primary consumers). **Third:** carnivores that eat herbivores (secondary consumers). **Fourth:** carnivores that eat those (tertiary consumers), often the top predator.\n" +
        "- **Gross primary productivity (GPP):** all the biomass plants make by photosynthesis in a given time.\n" +
        "- **Net primary productivity (NPP):** what is left of it after the plants' own respiration. This is the food available to consumers.\n" +
        "- **Secondary productivity** is the rate at which consumers build new biomass. **Standing crop** is the amount of living matter present at one moment, not a rate and not a position.",
      table: {
        columns: ["Term", "Meaning", "Example"],
        rows: [
          {
            cells: ["Trophic level", "Place in a food chain, set by the food source", "Producer, herbivore, carnivore"],
            pyqExampleId: "e1a00e31-01d6-406d-8fd2-e97976d63823",
            noteAmber: "22 August 2024, Shift 1: the place decided by the source of food is the trophic level.",
          },
          {
            cells: ["First trophic level", "Producers", "Trees, grass, algae"],
            pyqExampleId: "5db69800-4299-4095-b984-a14962b2f84d",
            noteAmber: "23 August 2024, Shift 2: trees first, grasshopper second, fish third, lion fourth.",
          },
          { cells: ["Second trophic level", "Herbivores (primary consumers)", "Grasshopper, deer, cow"] },
          { cells: ["Third trophic level", "Carnivores eating herbivores", "Frog, small fish"] },
          { cells: ["Gross primary productivity", "Total biomass made by photosynthesis in a period", "All the sugar a crop makes in a season"] },
          { cells: ["Net primary productivity", "Gross productivity less the plants' respiration", "Biomass left for grazers"] },
          { cells: ["Standing crop", "Living matter present at one time", "Mass of all trees in a forest today"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In the chain grass, rabbit, snake, hawk, give the trophic level of each, and say which is the primary consumer.",
        steps: [
          "Grass makes its own food: first level, the producer.",
          "The rabbit eats grass: second level, the primary consumer.",
          "The snake eats the rabbit: third level. The hawk eats the snake: fourth level.",
        ],
        answer: "Grass 1, rabbit 2 (primary consumer), snake 3, hawk 4",
      },
      practiceSet: [
        { prompt: "At which trophic level is a cow that eats only grass?", answer: "The second (a primary consumer)." },
        { prompt: "Which is the larger figure for the same forest in the same year: gross or net primary productivity?", answer: "Gross. Net is what remains after the plants' respiration." },
        { prompt: "Is standing crop a rate of production?", answer: "No. It is the living matter present at one moment." },
        { prompt: "What do producers use to make food?", answer: "Sunlight, by photosynthesis." },
      ],
      pyqExampleId: "73164a23-2f81-47f6-a9c9-48c8efe0c0d0",
      traps: [
        {
          title: "Primary productivity belongs to plants",
          body: "Gross and net primary productivity describe producers. Secondary productivity describes consumers, so an option such as 'net secondary productivity' cannot be the plants' output.",
        },
        {
          title: "Numbering starts at the producer",
          body: "The plant is the first trophic level, not the herbivore. Count one for the producer, then add one for each step of eating.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnpdin-response",
      name: "Harmful substances and responses to change",
      intuition:
        "Read the Greek or Latin root: carcino is cancer, muta is change, terato is a malformed birth. For responses, ask whether the action removes the cause or helps people live with the effect.",
      definition:
        "- **Allergens** set off the immune system (pollen, dust mites).\n" +
        "- **Carcinogens** cause cancer (asbestos, benzene, tobacco smoke).\n" +
        "- **Mutagens** damage or alter the genetic material, DNA.\n" +
        "- **Teratogens** harm the growing embryo or foetus and cause birth defects.\n" +
        "- **Mitigation** cuts the cause of climate change, mainly greenhouse gas emissions (clean energy, decarbonisation).\n" +
        "- **Adaptation** adjusts how people live so that they cope with the change (drought-tolerant crops, water harvesting). Indigenous knowledge and community resource management are counted here.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          { cells: ["Allergen", "Activates the immune system"] },
          { cells: ["Carcinogen", "Causes cancer"] },
          { cells: ["Mutagen", "Damages or alters genetic material"] },
          { cells: ["Teratogen", "Hampers the growth of an embryo"] },
          { cells: ["Mitigation", "Reduces the cause, chiefly emissions"] },
          {
            cells: ["Adaptation", "Adjusts to live with the change"],
            pyqExampleId: "23d56a36-e47c-46eb-8721-3e321c856cf4",
            noteAmber: "22 August 2024, Shift 2: indigenous knowledge and resource management is an adaptation response.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A dry district builds check dams and switches to millets that need little water. A city replaces its coal-fired buses with electric ones run on solar power. Which response is each?",
        steps: [
          "The district does not change the climate; it changes farming and water use to cope with drought. That is adaptation.",
          "The city cuts the emissions that drive the change. That is mitigation.",
        ],
        answer: "District: adaptation. City: mitigation",
      },
      practiceSet: [
        { prompt: "The drug thalidomide caused birth defects. What kind of substance is it?", answer: "A teratogen" },
        { prompt: "Pollen that triggers hay fever is an example of what?", answer: "An allergen" },
        { prompt: "Asbestos fibres cause lung cancer. What are such substances called?", answer: "Carcinogens" },
        { prompt: "Families in a flood plain raise their houses on stilts. Adaptation or mitigation?", answer: "Adaptation: it helps them live with floods." },
      ],
      pyqExampleId: "9bbe6ba3-99dd-457f-8aa0-a1b4d6c9583c",
      traps: [
        {
          title: "Mutagen is not 'causes cancer'",
          body: "A mutagen changes DNA. Some mutations do lead to cancer, but the term for a cancer-causing substance is carcinogen. Match the definition, not a possible result.",
        },
        {
          title: "Local practice is adaptation",
          body: "Traditional crop choices, water harvesting and community forest rules help people cope with the environment. They are adaptation, even when they also save some carbon.",
        },
      ],
    },
  ],
};
