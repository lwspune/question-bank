import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_OP_ENVIRONMENT_NOTE: SubtopicNote = {
  subtopicName: "Organism and Its Environment",
  title: "Organism and Its Environment",
  oneLineDefinition:
    "How wide a range of temperature an organism can bear, whether it holds its inside steady or lets it follow the outside, and the body features that let it live in icy seas and dry deserts.",
  whyItMatters:
    "2 questions, both from the 2023 paper: a written question on stenothermal organisms with the diagram of organismic response, and a very short answer on one adaptation of seals in polar seas. The present NCERT book has dropped this section and the 2025 and 2026 papers did not ask it, so give it less time than the rest of the chapter.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbop-tolerance",
      name: "Thermal tolerance and the three response lines",
      intuition:
        "Picture a room with a thermostat and a room without one. A regulator has the thermostat and keeps its inside steady. A conformer has none, so its inside warms and cools with the weather. A partial regulator keeps steady only while the outside stays within limits.",
      definition:
        "- This topic belongs to the older NCERT chapter that was taught before the rationalised book. The present book leaves it out, but the 2023 Rajasthan paper asked it.\n" +
        "- **Eurythermal** organisms can bear and thrive over a **wide range** of temperature. Most organisms are **stenothermal**: they can live only within a **narrow range** of temperature.\n" +
        "- The same idea for salt: **euryhaline** organisms bear a wide range of salinity, **stenohaline** ones a narrow range.\n" +
        "- Tolerance limits help fix where a species can live. Mango trees do not grow in cold countries such as Canada and Germany, and snow leopards are not found in the forests of Kerala.\n" +
        "- **Regulators** keep their internal state constant by physiological means (**homeostasis**). Birds and mammals hold a steady body temperature; we sweat in summer and shiver in winter.\n" +
        "- **Conformers** cannot do this: their body temperature or body-fluid concentration changes with the surroundings. About 99 per cent of animals and nearly all plants are conformers.\n" +
        "- **Partial regulators** can regulate only over a limited range of outside conditions; beyond that range they simply conform.\n" +
        "- **The diagram of organismic response:** put the external level on the x-axis and the internal level on the y-axis. The **regulator** is a flat horizontal line. The **conformer** is a straight line rising at 45 degrees from the origin, because inside equals outside. The **partial regulator** is flat over a middle stretch and slopes like the conformer outside it. Label both axes and all three lines.",
      table: {
        columns: ["Kind of organism", "Internal level", "Line on the graph"],
        rows: [
          { cells: ["Regulator", "Held constant whatever the outside does", "Flat, parallel to the x-axis"] },
          { cells: ["Conformer", "Changes with the outside", "Straight line at 45 degrees through the origin"] },
          { cells: ["Partial regulator", "Constant over a limited range only", "Flat in the middle, sloping beyond it"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A small sea animal keeps the salt level of its body fluid unchanged while the sea becomes slightly saltier, but once the sea becomes much saltier its body fluid changes along with the sea. Which of the three response lines does it follow?",
        steps: [
          "Over a small change outside, its inside stays steady: it regulates.",
          "Past that limit its inside follows the outside: it conforms.",
          "Regulating over a limited range and conforming beyond it is the mark of a partial regulator.",
        ],
        answer: "It is a partial regulator",
      },
      practiceSet: [
        { prompt: "What is a eurythermal organism?", answer: "One that can bear and thrive over a wide range of temperature" },
        {
          prompt: "In the diagram of organismic response, which level is plotted on the y-axis?",
          answer: "The internal level of the organism",
        },
        { prompt: "Are most animals and nearly all plants regulators or conformers?", answer: "Conformers" },
      ],
      pyqExampleId: "ef8fb112-3232-463c-a2ae-f0b3a594a532",
      traps: [
        {
          title: "Steno means narrow, not cold",
          body: "Stenothermal means a narrow range of temperature, whether that range is warm or cold. Eurythermal means a wide range. Writing \"lives in cold water\" for stenothermal is wrong.",
        },
        {
          title: "The flat line is the regulator",
          body: "A horizontal line means the inside does not change, so it belongs to the regulator. The conformer's line rises at 45 degrees. Unlabelled axes or lines lose the diagram's marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbop-adaptations",
      name: "Adaptations to cold seas and dry deserts",
      intuition:
        "Cold places punish an animal that lets its heat escape, and deserts punish one that wastes water. The features that survive over many generations are the ones that save heat or save water.",
      definition:
        "- An **adaptation** is any feature of an organism, of body form, body working or behaviour, that lets it survive and reproduce in its habitat. Adaptations to temperature and water were also taught only in the older NCERT chapter.\n" +
        "- **Seals** in polar seas have a thick layer of fat, **blubber**, below the skin. It works as an insulator and cuts down the loss of body heat.\n" +
        "- **Allen's rule:** mammals from colder climates generally have **shorter ears and limbs**, so less heat is lost from them.\n" +
        "- A small animal has a large surface area for its volume and loses heat fast in the cold, which is why very small animals are rarely found in polar regions.\n" +
        "- The **kangaroo rat** of North American deserts gets the water it needs from the **oxidation of its internal fat**, where water is a by-product, and it makes **very concentrated urine**.\n" +
        "- Many desert plants have a **thick cuticle** and **stomata sunk in deep pits**, and use the **CAM** pathway, which keeps the stomata closed during the day. In **Opuntia** the leaves are reduced to spines and the flat green stem does the photosynthesis.\n" +
        "- Behaviour helps too: a desert lizard **basks in the sun** when its body is too cold and **moves into shade** when the day gets hot.",
      table: {
        columns: ["Organism", "Habitat", "Adaptation"],
        rows: [
          { cells: ["Seal", "Polar sea", "Thick blubber under the skin that keeps heat in"] },
          { cells: ["Mammals of cold climates", "Cold regions", "Shorter ears and limbs (Allen's rule)"] },
          { cells: ["Kangaroo rat", "North American desert", "Water from fat oxidation, very concentrated urine"] },
          { cells: ["Opuntia", "Desert", "Leaves reduced to spines, green flattened stem"] },
          { cells: ["Desert lizard", "Desert", "Basks in the sun when cold, rests in shade when hot"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two related fox species are compared. One has long ears and long legs, the other short ears and short legs. Which one is more likely to live in the Arctic, and which rule explains it?",
        steps: [
          "Ears and limbs lose heat because they stick out from the body.",
          "In a cold climate shorter ears and limbs save heat.",
        ],
        answer: "The short-eared, short-legged fox; Allen's rule",
      },
      practiceSet: [
        {
          prompt: "How does the kangaroo rat of North American deserts meet its water needs?",
          answer: "From the oxidation of its internal fat, where water is a by-product; it also makes very concentrated urine",
        },
        { prompt: "Name a desert plant whose leaves are reduced to spines.", answer: "Opuntia" },
      ],
      pyqExampleId: "b6ab6ae5-22b1-4640-b9c3-d07e09dca627",
      traps: [
        {
          title: "Blubber is fat, not fur",
          body: "The seal's adaptation for a one-mark answer is the thick fat layer (blubber) below the skin that insulates the body. \"Thick fur\" is not the book's answer.",
        },
        {
          title: "Allen's rule is about ears and limbs",
          body: "Allen's rule says mammals of colder climates have shorter ears and limbs. It does not say they have thicker skin or more hair.",
        },
      ],
    },
  ],
};
