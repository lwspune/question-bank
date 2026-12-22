import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_CIRCUITS_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Domestic Circuits: Mains Supply and Safety Devices",
  oneLineDefinition:
    "Houses in India get AC at 220 V and 50 Hz on a red live wire and a black neutral wire, with a green earth wire for safety; a fuse of low melting point and an MCB cut the supply when the current becomes too large.",
  whyItMatters:
    "4 questions, all MCQs: one from 2024 and three from 2026. They asked the colour of the neutral wire (2024), the frequency of the AC supply (2026), the melting point a fuse wire needs (2026) and which device is not a safety device (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-mains",
      name: "The mains supply and its three wires",
      intuition:
        "Open a switchboard and you see three wires of different colours. The colours are a code: they tell an electrician at a glance which wire carries the supply, which takes it back, and which is there only to keep people safe.",
      definition:
        "- Houses in India receive **AC electric power at 220 V** with a **frequency of 50 Hz**.\n" +
        "- **Live wire (positive):** **red** insulation. **Neutral wire (negative):** **black** insulation. The potential difference between them is **220 V**.\n" +
        "- **Earth wire:** **green** insulation, joined to a **metal plate buried deep in the ground** near the house.\n" +
        "- At the meter board the wires pass through the **main fuse** into the **electricity meter**, then through the **main switch** to the wires of the house.\n" +
        "- Two separate circuits are usual: a **15 A** circuit for heavy appliances such as geysers and air coolers, and a **5 A** circuit for bulbs and fans.\n" +
        "- Appliances are joined **in parallel**, so each gets the full 220 V and each can be switched on or off by itself.",
      table: {
        columns: ["Wire", "Colour", "Job"],
        rows: [
          { cells: ["Live", "Red", "Brings in the supply at 220 V"] },
          { cells: ["Neutral", "Black", "Takes the current back"] },
          { cells: ["Earth", "Green", "Leads leakage current safely to the ground"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the colour of the earth wire in a house circuit?", answer: "Green" },
        { prompt: "Why are household appliances joined in parallel?", answer: "Each gets the full 220 V and can be switched on or off without affecting the others" },
        { prompt: "What is the potential difference between the live and neutral wires in an Indian house?", answer: "220 V" },
      ],
      pyqExampleId: "fd5475d8-40ed-4efe-aefb-55541b17fd67",
      traps: [
        {
          title: "60 Hz for India",
          body: "Some countries use 60 Hz, but the AC supply in Indian houses is 50 Hz at 220 V.",
        },
        {
          title: "Neutral and earth colours swapped",
          body: "In the book's code the neutral wire is black and the earth wire is green. Red is the live wire.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsme-safety",
      name: "Fuse, MCB and earthing: the safety devices",
      intuition:
        "A fuse is the weakest point of the circuit, on purpose. When too much current flows it melts first and breaks the circuit, so the wiring and the appliances are saved. An MCB does the same job but can simply be switched back on.",
      definition:
        "- **Short circuit:** the live wire and the neutral wire **touch directly** (worn insulation, a faulty appliance). The resistance becomes tiny and the current **rises suddenly**.\n" +
        "- **Overloading:** too much current, caused by too many appliances on one socket, or a sudden rise in the supply voltage.\n" +
        "- **Fuse:** a short wire of **low melting point**, put **in series** in the live wire. Too large a current heats it and it **melts**, breaking the circuit.\n" +
        "- **MCB (miniature circuit breaker):** switches the circuit off by itself when the current is too large, and can be reset.\n" +
        "- **Earth wire:** joined to the **metal body** of an appliance (iron, toaster, refrigerator), it gives leakage current a **low-resistance path** to the ground, so the user does not get a severe shock.\n" +
        "- A **voltmeter**, an **ammeter** or a **galvanometer** only **measures**: none of them is a safety device.\n" +
        "- **Choosing a fuse or circuit:** find the normal current from \\(I = \\frac{P}{V}\\), then pick a rating a little above it.",
      formula: {
        label: "Current drawn by an appliance",
        latex: "I = \\frac{P}{V}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "current in amperes" },
          { symbol: "\\(P\\)", meaning: "power of the appliance in watts" },
          { symbol: "\\(V\\)", meaning: "supply voltage in volts" },
        ],
      },
      authoredExample: {
        prompt: "A geyser rated 2.2 kW is used on the 220 V mains. Find the current it draws, and say whether it should be on the 5 A circuit or the 15 A circuit.",
        steps: [
          "Given: \\(P = 2.2\\ \\text{kW} = 2200\\) W, \\(V = 220\\) V.",
          "Formula: \\(I = \\frac{P}{V}\\).",
          "Substitution: \\(I = \\frac{2200}{220} = 10\\) A.",
          "10 A is more than the 5 A circuit can carry, so the geyser goes on the 15 A circuit.",
        ],
        answer: "10 A; the 15 A circuit",
      },
      selfCheckExample: {
        prompt: "A television of power 110 W runs on 220 V. What current does it draw?",
        steps: [
          "\\(I = \\frac{P}{V} = \\frac{110}{220}\\).",
          "\\(I = 0.5\\) A.",
        ],
        answer: "0.5 A",
      },
      practiceSet: [
        { prompt: "Why must a fuse wire have a low melting point?", answer: "So that it melts and breaks the circuit as soon as the current becomes too large" },
        { prompt: "What happens to the current in a circuit at the moment of a short circuit?", answer: "It increases suddenly" },
        { prompt: "Why is the metal body of an electric iron earthed?", answer: "Leakage current goes to the ground through the earth wire, so the user does not get a severe shock" },
      ],
      pyqExampleId: "236cb5c7-57c7-485c-851c-c5e273360094",
      traps: [
        {
          title: "A voltmeter called a safety device",
          body: "A fuse, an MCB and an earth wire protect the circuit or the user. A voltmeter only measures potential difference, so it is the odd one out.",
        },
        {
          title: "Fuse with a high melting point",
          body: "A fuse must melt easily, so its melting point is low. A wire with a high melting point would not melt in time and would not protect anything.",
        },
        {
          title: "Fuse placed in the neutral wire",
          body: "The fuse is put in series in the live wire. In the neutral wire it would break the circuit but leave the appliance still joined to the live supply.",
        },
      ],
    },
  ],
};
