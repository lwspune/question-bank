import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_WR_HARVESTING_NOTE: SubtopicNote = {
  subtopicName: "Rainwater Harvesting",
  title: "Rainwater Harvesting: Old Ways and New",
  oneLineDefinition:
    "Rainwater harvesting collects and stores rainwater, groundwater, river water and flood water to suit local conditions; India has an old tradition of it, from the kuls of the Western Himalayas to the tankas of Rajasthan, and it is being adapted today.",
  whyItMatters:
    "1 question: the 2026 MCQ asked which state was the first to make rooftop rainwater harvesting compulsory for all houses. The book's exercise also sets two longer answers here: how rainwater harvesting is carried out in the semi-arid regions of Rajasthan, and how traditional methods are being adapted today.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtxwr-tanka",
      name: "Rooftop harvesting with tankas in Rajasthan",
      intuition:
        "Many thought water harvesting was a good alternative to big dams, both for people and for the environment. In the dry towns of Rajasthan every house was its own small reservoir: the roof caught the rain and a tank under the house kept it.",
      definition:
        "- In the semi-arid and arid regions of Rajasthan, especially **Bikaner, Phalodi and Barmer**, almost every house had an underground tank, a **tanka**, for drinking water.\n" +
        "- A tanka was built in the **main house or the courtyard** and joined to the **sloping roof** by a pipe. Rain from the roof ran down the pipe into the tank.\n" +
        "- The **first spell of rain was not collected**, because it cleaned the roofs and pipes. Water from the later showers was stored.\n" +
        "- The water lasted till the next rainfall, so it was a very reliable source of drinking water in summer. This rainwater, **palar pani**, is thought to be the purest form of natural water.\n" +
        "- Tankas could be as large as a big room: one in Phalodi was 6.1 m deep, 4.27 m long and 2.44 m wide. Rooms built beside a tanka stayed cool in summer.\n" +
        "- **Today** the practice is on the decline in western Rajasthan, because the perennial **Indira Gandhi Canal** gives plenty of water. Some houses keep their tankas as they do not like the taste of tap water.\n" +
        "- **A modern rooftop system:** rain is collected through a PVC pipe, filtered using sand and bricks, carried by an underground pipe to a sump for use, and the extra water goes to a well that recharges the groundwater.",
      authoredExample: {
        prompt: "Describe, in points, how rooftop rainwater was stored for drinking in the houses of western Rajasthan.",
        steps: [
          "Each house had an underground tank, a tanka, in the main house or the courtyard.",
          "A pipe joined the tanka to the sloping roof, so rain falling on the roof flowed down into it.",
          "The first spell of rain was let go to clean the roof and pipe; the later showers were stored.",
          "The stored water, palar pani, lasted till the next rains and was the drinking water in summer.",
          "Rooms beside the tanka kept cool, which helped people beat the summer heat.",
        ],
        answer: "Roof, pipe, underground tanka; first rain let go, later rain stored for drinking till the next monsoon",
      },
      practiceSet: [
        { prompt: "Why was the first spell of rain not collected in a tanka?", answer: "It cleaned the roofs and the pipes" },
        { prompt: "What is rainwater commonly called in western Rajasthan?", answer: "Palar pani" },
        { prompt: "Why is rooftop harvesting on the decline in western Rajasthan?", answer: "The perennial Indira Gandhi Canal gives plenty of water" },
      ],
      traps: [
        {
          title: "Saying rooftop harvesting is growing in Rajasthan",
          body: "The book says it is on the decline in western Rajasthan because of the Indira Gandhi Canal. It is the rest of India, rural and urban, where rooftop harvesting is being adapted successfully.",
        },
        {
          title: "Storing the first rain",
          body: "The first spell of rain washes dust off the roof and pipe, so it is not collected. A describe answer that leaves this step out misses a point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxwr-systems",
      name: "Harvesting systems and where they are found",
      intuition:
        "People knew their rainfall and their soil well, so each region built the system that suited it: channels in the hills, flood channels on the plains, storage fields in the desert and roof tanks in dry towns.",
      definition:
        "- **Hill and mountain regions:** diversion channels for farming, such as the guls or kuls of the Western Himalayas. A kul can lead to a circular village tank, from which water is released when needed.\n" +
        "- **Flood plains:** inundation channels to irrigate fields, as in Bengal.\n" +
        "- **Arid and semi-arid regions:** fields turned into rain fed storage structures, where water stands and moistens the soil, such as **khadins** in Jaisalmer and **johads** in other parts of Rajasthan.\n" +
        "- **Modern adaptations:** rooftop harvesting in Shillong (Meghalaya) and in Gendathur (Karnataka), a law in Tamil Nadu, and bamboo drip irrigation in Meghalaya.",
      table: {
        columns: ["System", "Where", "Key fact"],
        rows: [
          { cells: ["Guls or kuls", "Western Himalayas", "Diversion channels that carry water to fields"] },
          { cells: ["Inundation channels", "Flood plains of Bengal", "Carry flood water to irrigate fields"] },
          { cells: ["Khadins and johads", "Khadins in Jaisalmer, johads in other parts of Rajasthan", "Fields hold rainwater, which stands and moistens the soil"] },
          { cells: ["Tankas", "Bikaner, Phalodi and Barmer in Rajasthan", "Underground tanks fed from the roof, for drinking water"] },
          { cells: ["Rooftop harvesting", "Shillong, Meghalaya", "Nearly every house has it; it gives 15 to 25 per cent of a household's water, though Cherrapunjee and Mawsynram, 55 km away, get the highest rainfall in the world"] },
          { cells: ["Rooftop harvesting", "Gendathur, a village in Mysuru, Karnataka", "Nearly 200 households use it; each house can collect about 50,000 litres a year"] },
          {
            cells: ["Rooftop harvesting by law", "Tamil Nadu", "First state to make it compulsory for all houses; the law punishes defaulters"],
            noteAmber: "Board 2026 asked which state did this first.",
          },
          { cells: ["Bamboo drip irrigation", "Meghalaya", "A 200-year-old system: stream and spring water runs through bamboo pipes, and 18 to 20 litres entering ends as 20 to 80 drops a minute at the plant"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the diversion channels of the Western Himalayas called?", answer: "Guls or kuls" },
        { prompt: "In which state is a 200-year-old bamboo drip irrigation system found?", answer: "Meghalaya" },
        { prompt: "Where are khadins found?", answer: "In Jaisalmer, Rajasthan" },
      ],
      pyqExampleId: "847944fe-9de9-43fb-8c7e-e52998969573",
      traps: [
        {
          title: "Picking Meghalaya for the rooftop law",
          body: "Shillong in Meghalaya has rooftop harvesting in nearly every house, but the state that first made it compulsory by law for all houses is Tamil Nadu.",
        },
        {
          title: "Putting Gendathur in Tamil Nadu",
          body: "Gendathur is a remote village in Mysuru, Karnataka. It is known for being rich in rainwater because its houses harvest rain from their roofs.",
        },
        {
          title: "Mixing up the hill and plain systems",
          body: "Guls or kuls are channels in the Western Himalayas. Inundation channels belong to the flood plains of Bengal. Khadins and johads are storage fields of Rajasthan.",
        },
      ],
    },
  ],
};
