import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_SN_BODY_NOTE: SubtopicNote = {
  subtopicName: "The Body, Food and Health",
  title: "The Body, Food and Health",
  oneLineDefinition:
    "Each organ of the body has its own job; vitamins keep it working, germs cause diseases, and the way food is kept and cooked keeps it safe.",
  whyItMatters:
    "Thirteen questions are here: seven EASY, five MODERATE and one HARD. Five ask what an organ or sense does (digestion, bile, the liver and pancreas, the tongue, smell receptors) and eight are about health and food (vitamin K twice, an eye disease, ringworm, Hepatitis A, a mosquito disease, keeping food and cooking it).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6snbo-organs",
      name: "Organs and their jobs",
      intuition:
        "Follow food through the body: mouth, food pipe, stomach, small intestine, large intestine. Organs beside the path (liver, gall bladder, pancreas) pour in juices that help break the food down.",
      definition:
        "- The **stomach** churns food and mixes it with digestive juices.\n" +
        "- The **liver** is the largest gland: it makes **bile** and removes harmful substances.\n" +
        "- The **gall bladder**, a small pear-shaped bag under the liver, stores bile and releases it to digest fats.\n" +
        "- The **pancreas** makes **insulin** (controls blood sugar) and digestive juices.\n" +
        "- Our five senses: sight (eyes), hearing (ears), smell (nose, with about 400 kinds of smell receptors), taste (tongue) and touch (skin).",
      table: {
        columns: ["Organ", "Main job"],
        rows: [
          { cells: ["Brain", "controls the whole body"] },
          { cells: ["Heart", "pumps blood"] },
          { cells: ["Lungs", "take in oxygen and give out carbon dioxide"] },
          { cells: ["Small intestine", "finishes digestion and absorbs food"] },
          { cells: ["Large intestine", "takes back water"] },
          { cells: ["Kidneys", "filter blood and make urine"] },
          { cells: ["Skin", "the largest organ; feels touch"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which organ do we breathe with?",
        steps: ["Read the table."],
        answer: "The lungs",
      },
      practiceSet: [
        { prompt: "Which organs filter blood to make urine?", answer: "The kidneys" },
        { prompt: "Where is most food digested and absorbed?", answer: "In the small intestine" },
        { prompt: "Which is the largest gland in the body?", answer: "The liver" },
        { prompt: "Which organ pumps blood?", answer: "The heart" },
      ],
      pyqExampleId: "6578af0a-8595-49ef-af8b-c30d14385151",
      traps: [
        {
          title: "Small and large intestine",
          body: "Most digestion happens in the small intestine. The large intestine mainly takes back water.",
        },
        {
          title: "Taste and flavour",
          body: "The tongue tastes sweet, salty, sour and bitter. Much of a food's flavour comes from smell, which is why food tastes flat when you have a cold.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms6snbo-health",
      name: "Vitamins, diseases and food",
      intuition:
        "Each vitamin has a job, and its lack causes one disease. Each disease has a kind of germ and a way of spreading. Food lasts longer when germs cannot grow in it.",
      definition:
        "- Germs: **viruses** cause the common cold, chickenpox, Hepatitis A and dengue; **bacteria** cause typhoid, cholera and TB; **fungi** cause ringworm; a **protozoan** causes malaria.\n" +
        "- **Mosquitoes** spread malaria (Anopheles) and dengue and chikungunya (Aedes). Dirty water and food spread typhoid, cholera and Hepatitis A.\n" +
        "- **Cataract** makes the lens of the eye cloudy.\n" +
        "- Food keeps longer with **salt, sugar or oil**, or when dried or kept cold, because germs cannot grow. Moisture and air make it spoil.\n" +
        "- Cooking: **baking** in an oven (cake, bread), **steaming** (idli), boiling, frying.",
      table: {
        columns: ["Vitamin", "Lack of it causes", "Found in"],
        rows: [
          { cells: ["A", "night blindness", "carrots, milk, green vegetables"] },
          { cells: ["B1", "beriberi", "whole grains"] },
          { cells: ["C", "scurvy (bleeding gums)", "oranges, lemons, amla"] },
          { cells: ["D", "rickets (soft bones)", "sunlight on the skin, milk"] },
          { cells: ["K", "blood that does not clot", "green leafy vegetables"] },
        ],
      },
      selfCheckExample: {
        prompt: "Lack of which vitamin causes night blindness?",
        steps: ["Read the table."],
        answer: "Vitamin A",
      },
      practiceSet: [
        { prompt: "Lack of vitamin C causes which disease?", answer: "Scurvy" },
        { prompt: "Which mosquito spreads malaria?", answer: "The female Anopheles mosquito" },
        { prompt: "Which vitamin does the body make with the help of sunlight?", answer: "Vitamin D" },
        { prompt: "How is idli cooked?", answer: "By steaming" },
      ],
      pyqExampleId: "cf7a0113-f5af-4490-8041-75b1c1825746",
      traps: [
        {
          title: "Typhoid and typhus",
          body: "The names are close but the diseases differ: typhoid spreads through dirty food and water, typhus through lice, fleas and mites.",
        },
        {
          title: "Cooking destroys some vitamins",
          body: "Vitamin C is lost in long cooking, so raw fruit is its best source.",
        },
      ],
    },
  ],
};
