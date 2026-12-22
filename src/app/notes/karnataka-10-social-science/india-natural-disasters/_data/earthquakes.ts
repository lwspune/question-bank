import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_ND_EARTHQUAKES_NOTE: SubtopicNote = {
  subtopicName: "Earthquakes",
  title: "Earthquakes: Why They Destroy So Much and How to Prepare",
  oneLineDefinition:
    "An earthquake is a sudden shaking of the earth's surface caused by movements of rocks deep inside the earth. It strikes without warning, so we cannot stop it, but safe buildings and preparation reduce the loss.",
  whyItMatters:
    "2 questions, both 3-mark written answers: list the preventive measures for earthquakes (2023, an OR choice) and justify that earthquakes are most destructive (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxnd-quake-effects",
      name: "Earthquakes and why they are so destructive",
      intuition:
        "Rocks inside the earth are under huge strain. When they suddenly slip, the energy races out as waves that shake everything on the surface. Floods and cyclones give a little warning; an earthquake gives none.",
      definition:
        "- **Earthquake:** a sudden shaking or trembling of the earth's surface caused by movement of rocks inside the earth.\n" +
        "- **Focus:** the point inside the earth where the earthquake starts. **Epicentre:** the point on the surface directly above the focus. Shaking is strongest near the epicentre.\n" +
        "- A **seismograph** records the waves. Strength is given on the **Richter scale**; each step up of one means shaking about ten times larger.\n" +
        "- In India the **Himalayan region** is the most earthquake-prone. Severe earthquakes struck **Latur (Maharashtra) in 1993** and **Bhuj (Gujarat) in 2001**.\n" +
        "- **Why most destructive:** they come suddenly and without warning; they affect a vast area; they bring down buildings, bridges, roads, dams and railway lines and kill many people; they break water, power and phone lines and start fires, landslides and floods; an earthquake under the sea causes a **tsunami**, as on 26 December 2004, which struck the coasts of Tamil Nadu and the Andaman and Nicobar Islands.",
      authoredExample: {
        prompt: "Distinguish between the focus and the epicentre of an earthquake. (2 marks)",
        steps: [
          "Focus: the point inside the earth where the earthquake starts.",
          "Epicentre: the point on the earth's surface directly above the focus, where the shaking is strongest.",
        ],
        answer: "The focus is underground where the quake begins; the epicentre is the surface point right above it",
      },
      selfCheckExample: {
        prompt: "One earthquake measures 5 on the Richter scale and another measures 7. About how many times larger is the shaking of the second?",
        steps: [
          "Each step of one on the Richter scale means shaking about ten times larger.",
          "From 5 to 7 is two steps, so \\(10 \\times 10 = 100\\).",
        ],
        answer: "About 100 times larger",
      },
      practiceSet: [
        { prompt: "Name the instrument that records earthquake waves.", answer: "Seismograph" },
        { prompt: "Which region of India is the most earthquake-prone?", answer: "The Himalayan region" },
        { prompt: "What is a tsunami?", answer: "Huge sea waves caused by an earthquake under the sea, which flood the coast" },
      ],
      pyqExampleId: "e7cc21f6-ce71-4f02-b1a1-d33ff9b51d36",
      traps: [
        {
          title: "Focus and epicentre swapped",
          body: "The focus is deep inside the earth. The epicentre is on the surface above it. Do not call the underground point the epicentre.",
        },
        {
          title: "A Richter step as one more unit of damage",
          body: "The scale goes up in steps of ten. A quake of 7 shakes about ten times more than one of 6, not a little more.",
        },
        {
          title: "\"Justify\" answered with a definition",
          body: "To justify that earthquakes are most destructive, give reasons: no warning, a vast area, buildings and services destroyed, fires and tsunamis. A definition alone earns little.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxnd-quake-prevent",
      name: "Preventive measures for earthquakes",
      intuition:
        "Earthquakes do not kill people; falling buildings do. So most of the preparation is about how and where we build, and about knowing what to do when the ground starts to shake.",
      definition:
        "- **Safe buildings:** construct earthquake-resistant buildings that follow the building codes.\n" +
        "- **In prone areas:** avoid tall buildings and heavy structures; use light materials such as wood and bamboo.\n" +
        "- **Study and warn:** map the earthquake-prone zones and set up seismic stations to watch the earth's movements.\n" +
        "- **Educate people:** during shaking, take cover under a strong table, keep away from glass and walls, and move to open ground when it is safe.\n" +
        "- **Be ready for relief:** keep disaster management teams, first aid and relief material prepared.",
      table: {
        columns: ["Measure", "Why it helps"],
        rows: [
          { cells: ["Earthquake-resistant buildings", "They do not collapse easily, so fewer people are trapped"] },
          { cells: ["Light materials such as wood and bamboo", "A falling wall of light material does less harm"] },
          { cells: ["Mapping prone zones and seismic stations", "Shows where to build carefully and watches earth movements"] },
          { cells: ["Teaching people what to do", "People take cover and avoid panic"] },
          { cells: ["Ready relief teams and first aid", "The injured are rescued and treated quickly"] },
        ],
        caption: "Board 2023 asked you to list the preventive measures (3 marks, an OR choice).",
      },
      selfCheckExample: {
        prompt: "A town in a highly earthquake-prone zone plans a new market. Give two pieces of advice on how to build it.",
        steps: [
          "Build it to the earthquake-resistant building codes.",
          "Keep it low, avoid heavy structures and use light materials where possible.",
        ],
        answer: "Follow the building codes, and keep the building low and light",
      },
      practiceSet: [
        { prompt: "Why should tall buildings be avoided in earthquake-prone areas?", answer: "Tall, heavy buildings collapse more easily and cause more deaths" },
        { prompt: "What should a student do in a classroom when the ground starts to shake?", answer: "Take cover under a strong desk, away from windows, and move to open ground when it is safe" },
      ],
      pyqExampleId: "122d92df-8f9f-4a14-99aa-d0bfa347a810",
      traps: [
        {
          title: "Claiming earthquakes can be prevented",
          body: "\"Preventive measures\" means measures that prevent loss, not the quake itself. No one can stop an earthquake.",
        },
        {
          title: "Running out during the shaking",
          body: "Running down stairs while the building shakes is dangerous. Take cover first, then move to open ground once it is safe.",
        },
      ],
    },
  ],
};
