import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_ME_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Domestic Electric Circuits and Safety",
  oneLineDefinition:
    "Mains power reaches a home as 220 V, 50 Hz AC on a live (red) and a neutral (black) wire, with a green earth wire for safety; appliances are connected in parallel on 5 A and 15 A circuits, and a fuse in the live wire melts to cut off a dangerous current from overloading or a short circuit.",
  whyItMatters:
    "27 questions, twenty of them from the board papers of 2023 to 2026. The wire colours, the earth wire, the fuse, and overloading against short circuiting come up every year from 2023, and a 2025 case-based set worked a current rating out with P = VI.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsme-domestic-circuit",
      name: "The domestic circuit: wires, earthing and AC",
      intuition:
        "Two wires bring the power in, one at a high potential and one at zero; the third wire is a safety escape route to the ground. Every appliance hangs across the first two wires on its own branch, so each gets the full 220 V and can be switched alone.",
      definition:
        "- Power comes through the **mains**, by overhead poles or underground cables, on two wires: the **live** wire (**red** insulation, positive) and the **neutral** wire (**black**, negative). The potential difference between them is **220 V**.\n" +
        "- The **earth** wire (**green**) is connected to a **metal plate buried deep** in the earth near the house.\n" +
        "- **Earthing**: the metal body of an iron, toaster, refrigerator or heater is joined to the earth wire. If the live wire touches the body through a fault, the current leaks to earth through this low-resistance path and keeps the body at the **potential of the earth**, so the user does not get a severe shock.\n" +
        "- In the house the wires pass the **electricity meter**, the **main fuse** and the **main switch** to the **distribution box**, which feeds separate circuits.\n" +
        "- **Two circuits**: a **15 A** circuit for **high-power** appliances (geyser, heater, air cooler) and a **5 A** circuit for **bulbs and fans**.\n" +
        "- Appliances are connected **in parallel**, each with its own switch, so each gets the **same potential difference** and can be switched on or off without affecting the others.\n" +
        "- Household supply is **AC** at **50 Hz**: its direction reverses periodically. A dry cell gives **DC**, which flows one way only. AC is used for long-distance transmission because it can be sent over long distances **without much loss of energy**.",
      table: {
        columns: ["Wire", "Insulation", "Job"],
        rows: [
          { cells: ["Live", "Red", "Brings the current in, at high potential"] },
          { cells: ["Neutral", "Black", "Return path, at zero potential"] },
          { cells: ["Earth", "Green", "Safety: leaks a fault current to the ground"] },
        ],
      },
      practiceSet: [
        { prompt: "Give the colour of the live, neutral and earth wires.", answer: "Live red, neutral black, earth green" },
        { prompt: "What is the potential difference between the live and neutral wires in Indian homes, and the frequency of the supply?", answer: "220 V; 50 Hz AC" },
        { prompt: "Why are metallic appliances earthed?", answer: "A leakage current from a fault flows to earth through the earth wire, keeping the body at earth's potential so the user is not severely shocked" },
        { prompt: "Why are household appliances connected in parallel?", answer: "Each gets the full 220 V and can be switched on or off independently" },
      ],
      pyqExampleId: "3baad7e4-c3a8-46db-913e-abdf7554e82c",
      traps: [
        {
          title: "Green for the live wire",
          body: "Green is the earth wire; red is live and black is neutral (board 2025 MCQ, and the NCERT true-or-false exercise).",
        },
        {
          title: "Parallel connection gives each appliance the same current",
          body: "Parallel connection gives each the same potential difference; each draws its own current depending on its power (board 2024 MCQ).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsme-safety",
      name: "Overloading, short circuit and the fuse",
      intuition:
        "Too much current heats the wires like the element of a heater. The fuse is a deliberately weak link: a short wire that melts first, so the expensive wiring and appliances do not.",
      definition:
        "- **Short circuit**: the **live and neutral wires come into direct contact**, through damaged insulation or a fault in an appliance. The resistance of the circuit becomes almost **zero**, so the current **increases abruptly**.\n" +
        "- **Overloading**: the circuit draws **more current than it is rated for**, by connecting **too many appliances to one socket**, by an accidental **rise in the supply voltage**, or by a short circuit. Adding appliances in parallel **lowers** the total resistance and raises the current.\n" +
        "- Both heat the wires (\\(H = I^2Rt\\)) and can cause a **fire**.\n" +
        "- **Electric fuse**: a wire of **low melting point**, connected **in series** in the **live** wire. When the current exceeds its rating, Joule heating **melts** it and **breaks the circuit**, protecting the wiring and appliances. A burnt fuse must be replaced by one of the **same rating**.\n" +
        "- A **miniature circuit breaker (MCB)** does the same job and can be reset.\n" +
        "- **Current rating**: find the current an appliance draws, \\(I = \\dfrac{P}{V}\\). Up to 5 A it runs on the 5 A circuit; above that it needs the 15 A circuit, or its fuse will melt.\n" +
        "- **Precautions against overloading**: do not connect too many appliances to one socket, do not run several high-power appliances at once on the same circuit, use fuses or MCBs of the proper rating.",
      formula: {
        label: "Current drawn by an appliance",
        latex: "I = \\dfrac{P}{V}",
      },
      authoredExample: {
        prompt: "A room heater is rated 1.5 kW, 220 V. Can it be run safely on a 5 A circuit?",
        steps: [
          "\\(I = \\dfrac{P}{V} = \\dfrac{1500}{220} \\approx 6.8\\) A.",
          "This is more than 5 A, so the 5 A fuse would melt.",
          "The heater must be run on the 15 A circuit.",
        ],
        answer: "No; it draws about 6.8 A, so it needs the 15 A circuit",
      },
      selfCheckExample: {
        prompt: "Find the current drawn by a 750 W mixer on 220 V mains, and say which circuit it can use.",
        steps: [
          "\\(I = \\dfrac{750}{220} \\approx 3.4\\) A.",
          "This is less than 5 A, so the 5 A circuit can carry it.",
        ],
        answer: "About 3.4 A; the 5 A circuit",
      },
      practiceSet: [
        { prompt: "When does a short circuit occur?", answer: "When the live wire and the neutral wire come into direct contact" },
        { prompt: "What happens to the current at the time of a short circuit?", answer: "It increases heavily, because the resistance becomes almost zero" },
        { prompt: "How is a fuse connected, and in which wire?", answer: "In series, in the live wire" },
        { prompt: "Give one precaution to avoid overloading.", answer: "Do not connect too many appliances to a single socket (or use a fuse of proper rating)" },
      ],
      pyqExampleId: "ab4def49-cd33-4391-92af-2e4f13d55efc",
      traps: [
        {
          title: "Overloading raises the resistance",
          body: "Appliances added in parallel lower the total resistance, which is why the current rises (board 2024 MCQ).",
        },
        {
          title: "Fuse in the neutral wire, or in parallel",
          body: "A fuse goes in series in the live wire, so that when it melts the appliance is cut off from the high potential.",
        },
      ],
    },
  ],
};
