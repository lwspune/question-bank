import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EI_LENZ_NOTE: SubtopicNote = {
  subtopicName: "Lenz's Law and Conservation of Energy",
  title: "Lenz's Law and Conservation of Energy",
  oneLineDefinition:
    "An induced current always flows so as to oppose the change that made it, which is energy conservation at work; in solid metal the same opposition appears as eddy currents.",
  whyItMatters:
    "4 questions, one in each year from 2023 to 2026. Lenz's law was asked to be stated in 2024 and 2025. Eddy currents with two uses came in 2023, and with their effect on energy losses and their uses in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppei-lenz-law",
      name: "Lenz's law and the direction of induced current",
      intuition:
        "Push a magnet's north pole towards a coil and the coil answers by making a north pole of its own facing the magnet, pushing back. Pull the magnet away and the coil turns that face into a south pole, pulling it back. You always have to work against the coil, and that work is where the electrical energy comes from.",
      definition:
        "- **Lenz's law:** the induced emf has a direction such that the current it drives opposes the change in flux that produced it. It is the minus sign in \\(e = -N\\dfrac{d\\Phi}{dt}\\).\n" +
        "- **Flux increasing:** the induced current makes a field opposite to the original. **Flux decreasing:** it makes a field along the original, trying to keep it.\n" +
        "- **Energy:** if the induced current helped the change, a small push would grow on its own and give energy from nothing. Opposition means mechanical work must be done, and it appears as electrical energy. So Lenz's law follows from the conservation of energy.\n" +
        "- For direction: find which way the flux changes, decide the induced field, then use the right-hand rule for the current.",
      formula: {
        label: "The sign in Faraday's law",
        latex: "e = -N\\frac{d\\Phi}{dt}",
      },
      authoredExample: {
        prompt: "A coil lies flat on a table. The south pole of a magnet is lowered towards it from above. Which way does the induced current flow, seen from above?",
        steps: [
          "Field lines go INTO a south pole, so the field at the coil points upward and is growing.",
          "The induced current must make a downward field, so the top face of the coil becomes a south pole.",
          "A face is a south pole where the current looks clockwise.",
        ],
        answer: "Clockwise, seen from above",
      },
      selfCheckExample: {
        prompt: "The same magnet is now lifted away from the coil. What happens to the induced current?",
        steps: ["The upward flux now decreases, so the coil makes an upward field: anticlockwise seen from above."],
        answer: "It reverses: anticlockwise seen from above",
      },
      practiceSet: [
        { prompt: "State Lenz's law.", answer: "The induced current flows in a direction that opposes the change in flux producing it" },
        { prompt: "Lenz's law is a consequence of which conservation law?", answer: "Conservation of energy" },
      ],
      pyqExampleId: "caac4a79-d601-400d-be93-5f7fcd7e4915",
      traps: [
        {
          title: "Opposing the field in place of the change",
          body: "The induced current opposes the CHANGE in flux, not the field. When the flux falls, the induced field points the same way as the original.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppei-eddy",
      name: "Eddy currents: losses and uses",
      intuition:
        "A solid metal plate has no wires, but it is full of closed paths for charge. When the flux through it changes, currents whirl round inside it like eddies in a stream. They heat the metal and, by Lenz's law, drag against whatever motion caused them.",
      definition:
        "**Eddy (Foucault) currents** are induced currents circulating in the body of a conductor when the flux through it changes or it moves in a field. They oppose the change that makes them.\n" +
        "- **Losses:** they heat the iron cores of transformers, motors and generators, wasting energy, and they slow moving parts.\n" +
        "- **Reducing them:** make the core of thin sheets (laminations) insulated from each other, or cut slots in a plate. The long paths through the metal are broken, the resistance rises and the currents shrink.\n" +
        "- **Uses:** the table lists where the heating or the drag is wanted.",
      table: {
        columns: ["Use", "How eddy currents help"],
        rows: [
          { cells: ["Magnetic braking in electric trains", "Electromagnets near the rails induce eddy currents in them; the drag slows the train smoothly"], pyqExampleId: "87f0d4b1-3fc9-4edd-9fa0-7191704adfb4" },
          { cells: ["Electromagnetic damping", "Eddy currents in the metal core of a galvanometer coil stop the pointer quickly at its reading"] },
          { cells: ["Induction furnace", "Rapidly changing fields make large eddy currents that melt the metal"] },
          { cells: ["Electric power meter", "A shiny aluminium disc turns because of eddy currents induced in it"] },
          { cells: ["Induction cooktop", "Eddy currents in the iron vessel heat it directly"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the core of a transformer laminated?", answer: "To reduce eddy currents and the energy they waste as heat" },
        { prompt: "Give two uses of eddy currents.", answer: "Magnetic braking in trains and electromagnetic damping (also induction furnaces)" },
      ],
      pyqExampleId: "87f0d4b1-3fc9-4edd-9fa0-7191704adfb4",
      traps: [
        {
          title: "Laminations along the wrong direction",
          body: "The sheets lie along the field and the insulation cuts across the eddy-current paths. That is what breaks the loops.",
        },
      ],
    },
  ],
};
