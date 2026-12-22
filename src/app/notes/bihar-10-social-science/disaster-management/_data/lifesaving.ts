import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_LIFESAVING_NOTE: SubtopicNote = {
  subtopicName: "Life-saving Measures",
  title: "Life-saving Measures",
  oneLineDefinition:
    "Lives are saved by building safely before a disaster and by knowing what to do during one: safe houses in earthquake areas, raised homes in flood areas, and drills, first aid and quick rescue.",
  whyItMatters:
    "1 question: the 2024 paper asked, as a written answer, what kinds of houses are built in earthquake-prone areas. Learn the features of a safe house and the simple steps that save lives in a flood or an earthquake.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-safe-houses",
      name: "Safe houses and what to do in a disaster",
      intuition:
        "In an earthquake it is usually not the shaking that kills, but the building falling on people. So the first life-saving step is a house that bends without breaking, or one so light that it hurts little if it falls.",
      definition:
        "- **Houses in earthquake areas:** light houses of wood or bamboo, which do little harm if they fall; or buildings of **reinforced concrete** with an earthquake-resistant design, built to the building code on firm ground.\n" +
        "- Such buildings are kept **low**, with **simple, regular shapes** and **strong foundations**; heavy roofs and very tall buildings are avoided.\n" +
        "- **During an earthquake:** drop, take cover under a strong table, and hold on; keep away from glass, and go out to an open space once the shaking stops.\n" +
        "- **In flood areas:** build houses on raised plinths or high ground, move to a safe place when warned, and drink boiled or clean water.\n" +
        "- **For everyone:** mock drills, a first aid kit, emergency phone numbers, and stored food, water and a torch.",
      table: {
        columns: ["Feature of a safe house", "Why it helps"],
        rows: [
          { cells: ["Light material such as wood or bamboo", "Causes little injury if it falls"], pyqExampleId: "921e2c23-d298-4074-a41a-63982434519b", noteAmber: "Board 2024 asked what types of houses are built in earthquake-prone areas." },
          { cells: ["Reinforced concrete, earthquake-resistant design", "Bends with the shaking instead of breaking"] },
          { cells: ["Low height, simple regular shape", "Shakes less and has no weak corners"] },
          { cells: ["Strong foundation on firm ground", "Does not sink or tilt"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is a heavy stone roof dangerous in an earthquake zone?",
        steps: [
          "Shaking can make the walls give way.",
          "A heavy roof then falls on the people inside and crushes them.",
        ],
        answer: "If the walls fail, the heavy roof falls and can kill the people below",
      },
      practiceSet: [
        { prompt: "What should you do indoors when an earthquake starts?", answer: "Drop, take cover under a strong table and hold on, away from glass" },
        { prompt: "How should houses be built in a flood-prone area?", answer: "On raised plinths or on higher ground" },
        { prompt: "Name two things to keep ready at home for a disaster.", answer: "A first aid kit and stored drinking water (also food, a torch, emergency numbers)" },
      ],
      pyqExampleId: "921e2c23-d298-4074-a41a-63982434519b",
      traps: [
        {
          title: "Tall buildings as safe in earthquakes",
          body: "Low buildings with a regular shape are safer. Tall buildings and heavy roofs are avoided in high-risk zones.",
        },
        {
          title: "Running out while the ground shakes",
          body: "Indoors, drop, take cover and hold on until the shaking stops; running down stairs during shaking causes injuries.",
        },
      ],
    },
  ],
};
