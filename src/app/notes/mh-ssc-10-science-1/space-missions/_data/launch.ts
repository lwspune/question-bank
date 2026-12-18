import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_SM_LAUNCH_NOTE: SubtopicNote = {
  subtopicName: "Satellite Launch Vehicles",
  title: "Satellite Launch Vehicles: Newton's Third Law, Stages and PSLV",
  oneLineDefinition:
    "Satellite launch vehicles place satellites in their orbits; they work on Newton's third law, and are built in stages so that their weight drops step by step after launch.",
  whyItMatters:
    "6 questions, four of them from board papers: the law behind a launch vehicle as an MCQ (2022), the odd one out among INSAT, GSAT, IRS and PSLV (2022), what a satellite launch vehicle is with one Indian example (2024), and the Diwali rocket as a launcher with the law behind it (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-sm-thirdlaw",
      name: "How a launch vehicle works: Newton's third law",
      intuition:
        "Push hot gas out of the back with great force and the gas pushes the vehicle forward just as hard. That reaction is what lifts a launch vehicle, a Diwali rocket and a released balloon.",
      definition:
        "- **Satellite launch vehicles** are used to place satellites in their specific orbits.\n" +
        "- Their working is based on **Newton's third law of motion**.\n" +
        "- The vehicle burns a specific type of fuel. The gas produced expands because of its high temperature and is **expelled forcefully through the nozzles at the rear**. As a reaction, a **thrust** acts on the vehicle and drives it high into space.\n" +
        "- The **structure** of the launch vehicle and its **fuel** are decided by the **weight of the satellite** and the **type of orbit**.\n" +
        "- The Diwali fire-cracker 'rocket' is also a sort of launcher: its fuel is lit with a fuse and it is projected into the sky just like a satellite launcher.",
      table: {
        columns: ["Example", "What is thrown out backwards", "What moves forward"],
        rows: [
          {
            cells: ["Satellite launch vehicle", "Hot gases of the burnt fuel, through the rear nozzles", "The vehicle, driven high into space by the thrust"],
            pyqExampleId: "5f10a26e-4f56-4386-baac-e5c7a24f6d64",
            noteAmber: "Board 2022 asked, as an MCQ, the law on which a launch vehicle works.",
          },
          {
            cells: ["Diwali 'rocket'", "Gases of the fuel lit by the fuse", "The rocket, projected into the sky"],
          },
          {
            cells: ["Balloon released with its end open", "The air inside, forcefully ejected", "The balloon, in the opposite direction"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A balloon is blown up and released with its end open. Why does it move, and in which direction?",
        steps: [
          "The air in the balloon is forcefully ejected through the open end (action).",
          "By Newton's third law an equal and opposite reaction acts on the balloon.",
        ],
        answer: "It is pushed in the direction opposite to the escaping air, by Newton's third law",
      },
      practiceSet: [
        { prompt: "What drives a launch vehicle high into space?", answer: "The thrust that acts as a reaction to the hot gases expelled through its rear nozzles" },
        { prompt: "What decides the structure and the fuel of a launch vehicle?", answer: "The weight of the satellite and the type of its orbit" },
        { prompt: "What is a satellite launch vehicle used for?", answer: "To place satellites in their specific orbits" },
      ],
      pyqExampleId: "5f10a26e-4f56-4386-baac-e5c7a24f6d64",
      traps: [
        {
          title: "The wrong law of motion",
          body: "A launch vehicle works on Newton's THIRD law (action and reaction). The first law, the second law and the law of gravitation are the wrong options.",
        },
        {
          title: "Action without reaction",
          body: "Saying 'gases come out of the back' is half the answer. Add that, as a reaction, a thrust acts on the vehicle in the opposite direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-sm-stages",
      name: "Multi-stage launch vehicles, PSLV and India's launchers",
      intuition:
        "Fuel is most of a launch vehicle's weight. Throw away each empty tank and engine as soon as it is used up, and the lighter vehicle left behind can go faster.",
      definition:
        "- **Why stages:** the fuel forms a major part of the total weight, so the vehicle must carry a heavy load of fuel. With more than one stage, the weight is **reduced step by step** after launch.\n" +
        "- **Two-stage example:** the first stage's fuel and engine give the vehicle a velocity and take it to a height. When that fuel is exhausted, the empty tank and engine are detached and fall into the sea or on unpopulated land. The second stage then fires; the vehicle is now lighter and moves faster. Almost all vehicles have two or more stages.\n" +
        "- **PSLV (made by ISRO), from bottom to top:** first stage solid fuel, second stage liquid fuel, third stage solid fuel, fourth stage liquid fuel, then the place for the satellite; engines using solid fuel give the initial thrust.\n" +
        "- Launch vehicles are **costly** because they can be used only once. The USA developed the **space shuttle**, which returns to the earth (all but its fuel tank) and can be reused.\n" +
        "- India has launch vehicles that put satellites weighing **up to 2500 kg** into all types of orbits. **PSLV and GSLV** are the two important launchers.\n" +
        "- Satellite launch centres: Thumba (Thiruvananthapuram), Sriharikota, Chandipur (Odisha).",
      table: {
        columns: ["Name", "What it is", "Full form"],
        rows: [
          {
            cells: ["PSLV", "Satellite launch vehicle", "Polar Satellite Launch Vehicle"],
            pyqExampleId: "a1bebe81-7767-476b-9d5f-ce5eb142fbaa",
            noteAmber: "Board 2022 asked the odd one out among INSAT, GSAT, IRS and PSLV.",
          },
          { cells: ["GSLV", "Satellite launch vehicle", "Geosynchronous Satellite Launch Vehicle"] },
          { cells: ["INSAT", "Satellite series", "Indian National Satellite"] },
          { cells: ["GSAT", "Satellite series", "Geosynchronous Satellite"] },
          { cells: ["IRS", "Satellite series", "Indian Remote Sensing Satellite"] },
          { cells: ["IRNSS", "Satellite series", "Indian Regional Navigation Satellite System"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a two-stage launch vehicle, what happens when the fuel of the first stage is exhausted, and why does it help?",
        steps: [
          "The empty fuel tank and engine of the first stage are detached and fall into the sea or on unpopulated land.",
          "The fuel of the second stage is ignited.",
          "The vehicle now carries less weight, so it can move with a higher speed.",
        ],
        answer: "The first stage is dropped and the second fires; the lighter vehicle moves faster",
      },
      practiceSet: [
        { prompt: "Which fuel does each stage of the PSLV use, from the first to the fourth?", answer: "Solid, liquid, solid, liquid" },
        { prompt: "Why did the USA develop the space shuttle?", answer: "Launch vehicles can be used only once and are costly; the space shuttle returns to the earth (except its fuel tank) and can be reused" },
        { prompt: "Name the three satellite launch centres of India.", answer: "Thumba (Thiruvananthapuram), Sriharikota and Chandipur (Odisha)" },
      ],
      pyqExampleId: "a1bebe81-7767-476b-9d5f-ce5eb142fbaa",
      traps: [
        {
          title: "PSLV called a satellite",
          body: "PSLV and GSLV are launch vehicles. INSAT, GSAT, IRS and IRNSS are the satellites they carry.",
        },
        {
          title: "A stages answer that skips the weight",
          body: "The benefit is that the weight is reduced step by step, so the vehicle can reach a higher speed. Mention the detached tank and engine.",
        },
        {
          title: "No diagram for 'explain with a schematic diagram'",
          body: "A labelled sketch of the PSLV with its four stages, their fuels and the place for the satellite carries marks of its own.",
        },
      ],
    },
  ],
};
