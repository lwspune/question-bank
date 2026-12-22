import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_DEFORESTATION_NOTE: SubtopicNote = {
  subtopicName: "Deforestation",
  title: "Deforestation: Forest Cover, Jhum Cultivation and Reforestation",
  oneLineDefinition:
    "The loss of forest to other uses, the forest cover India's National Forest Policy asks for, slash and burn farming in the north east, the effects of deforestation and the people who led reforestation.",
  whyItMatters:
    "2 questions, both from the 2026 shifts: the National Forest Policy's 33% for plains and 67% for hills, and the region where Jhum cultivation is followed. Both are single facts, quick marks once learnt.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-forest-cover",
      name: "Forest cover, its loss and its return",
      intuition:
        "Hills need more forest than plains because their slopes wash away fastest when the trees go. That is why the forest policy asks for twice the cover on hills that it asks for on plains.",
      definition:
        "- **Deforestation** is the conversion of forest area into non-forest area. Almost **40%** of forests have been lost in the tropics and only **1%** in temperate regions.\n" +
        "- India's forest cover was about **30%** at the start of the 20th century and **19.4%** at its end. The **National Forest Policy 1988** recommends **33% for the plains** and **67% for the hills**.\n" +
        "- Causes: clearing for farmland, timber, firewood and cattle. **Slash and burn agriculture (Jhum cultivation)** is practised in **north eastern India**: trees are cut and burnt, the ash used as fertiliser, and the land left to recover after a few years of farming.\n" +
        "- Effects: more **CO₂** in the air (trees hold much carbon), loss of biodiversity through habitat destruction, a disturbed hydrological cycle, soil erosion and, at worst, desertification.\n" +
        "- **Reforestation** restores a lost forest. **Saalumara Thimmakka** of Karnataka planted and tended 385 banyan trees along 4 km of highway (Padma Shri, 2019). **Moirangthem Loiya** of Manipur restored the 300 acre Punshilok forest over 17 years.\n" +
        "- **People's role:** in **1731** the **Bishnoi** community of Jodhpur, led by **Amrita Devi**, hugged trees to save them and gave their lives. The government's **Amrita Devi Bishnoi Wildlife Protection Award** honours such courage, and **Joint Forest Management (1980s)** gives local communities forest products in return for protecting forests.",
      table: {
        columns: ["Item", "Figure or place"],
        rows: [
          { cells: ["National Forest Policy 1988, plains", "33% forest cover"] },
          { cells: ["National Forest Policy 1988, hills", "67% forest cover"] },
          { cells: ["India's forest cover, 20th century", "About 30% at the start, 19.4% at the end"] },
          { cells: ["Forest lost, tropics against temperate", "Almost 40% against 1%"] },
          {
            cells: ["Jhum (slash and burn) cultivation", "North eastern India"],
            noteAmber: "25 April 2026 Shift II: Jhum cultivation is followed in the north east.",
            pyqExampleId: "1698e396-037b-450c-81ff-ef5e51bb25a0",
          },
        ],
      },
      pyqExampleId: "05dc194f-6f97-49ae-a5a8-3c6a7e389ba9",
      selfCheckExample: {
        prompt: "India's forest cover fell from about 30% to 19.4% over the 20th century. By how many percentage points did it fall?",
        steps: [
          "Fall = 30 − 19.4.",
          "30 − 19.4 = 10.6.",
        ],
        answer: "By about 10.6 percentage points.",
      },
      practiceSet: [
        { prompt: "What is deforestation?", answer: "The conversion of forest area into non-forest area" },
        { prompt: "Which community gave their lives to protect trees near Jodhpur in 1731?", answer: "The Bishnoi community, led by Amrita Devi" },
        { prompt: "Give two effects of deforestation.", answer: "Any two of: more CO₂ in the air, loss of biodiversity, disturbed hydrological cycle, soil erosion, desertification" },
        { prompt: "What does Joint Forest Management give local communities?", answer: "Forest products such as fruits, gum, rubber and medicine, in return for protecting the forest" },
      ],
      traps: [
        {
          title: "Hills get the bigger figure",
          body: "The two numbers are easy to reverse. **Plains 33%, hills 67%**: the steep, erosion-prone hills need more cover. '67, 33' is the swapped option.",
        },
        {
          title: "Jhum is north east",
          body: "Shifting cultivation is sometimes linked loosely with forests anywhere. In the book, **Jhum** is the slash and burn farming of **north eastern** India.",
        },
      ],
    },
  ],
};
