import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_DOMESTIC_NOTE: SubtopicNote = {
  subtopicName: "Domestic Electric Circuits",
  title: "Domestic Circuits: Wires, Earthing, Fuse and Short Circuit",
  oneLineDefinition:
    "Mains power reaches a house on a red live wire and a black neutral wire at 220 V, with a green earth wire for safety; a fuse in the circuit melts when a short circuit or overloading sends too much current.",
  whyItMatters:
    "6 questions, one or more every year from 2023 to 2026. Written answers in 2023 and 2026 ask when a short circuit occurs, 2025 asks the job of the earth wire, and the one-line parts ask for the fuse (2023), the current in a short circuit (2024) and the colour of the live wire (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtsme-three-wires",
      name: "Live, neutral and earth wires, and earthing",
      intuition:
        "Suppose a worn live wire inside an electric press touches its metal body. The body is now live, and anyone touching it could get a shock. An earth wire joined to the body gives that stray current an easy road into the ground, so it does not pass through the person.",
      definition:
        "- The mains supply comes to a house on overhead poles or underground cables. In India it is **AC at 220 V and 50 Hz**.\n" +
        "- **Live wire:** usually **red** insulation. **Neutral wire:** **black** insulation. The potential difference between them is **220 V**.\n" +
        "- **Earth wire:** **green** insulation, joined to a **metal plate buried deep in the earth** near the house.\n" +
        "- **Function of the earth wire:** it is a **safety measure** for appliances with a **metal body** (electric press, toaster, table fan, refrigerator). The metal body is joined to the earth wire, which gives a **low-resistance path** for the current.\n" +
        "- **Why earth a metal appliance:** if current leaks to the metal body, the body stays at the **earth's potential**, so the user does not get a **severe electric shock**.\n" +
        "- Inside the house there are usually two circuits: **15 A** for geysers and air coolers, **5 A** for bulbs and fans.",
      table: {
        columns: ["Wire", "Insulation colour", "Its job"],
        rows: [
          { cells: ["Live", "Red", "Brings the supply into the house"] },
          { cells: ["Neutral", "Black", "Completes the circuit back to the supply"] },
          { cells: ["Earth", "Green", "Carries leakage current from a metal body into the ground"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the potential difference between the live and neutral wires of a house in India?", answer: "220 V" },
        { prompt: "Which circuit, the 5 A or the 15 A one, is used for an air cooler?", answer: "The 15 A circuit" },
        { prompt: "True or false: the earth wire is joined to a metal plate buried deep in the ground.", answer: "True" },
      ],
      pyqExampleId: "a0e04e23-744f-4359-82c6-32bc75176dff",
      traps: [
        {
          title: "Green is the live wire",
          body: "Green insulation is the earth wire. The live wire is red and the neutral wire is black, so \"a green wire is usually the live wire\" is false.",
        },
        {
          title: "Only the function, not the reason",
          body: "A two-part answer needs both: what the earth wire does (a low-resistance path to the ground) and why a metal appliance is earthed (its body stays at earth's potential, so no severe shock).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtsme-fuse-short-circuit",
      name: "Short circuit, overloading and the fuse",
      intuition:
        "A fuse is a weak link put in on purpose. When the current climbs too high, the fuse wire heats up and melts before the house wiring or the appliance is harmed, and the circuit breaks.",
      definition:
        "- **Short circuit:** happens when the **live wire and the neutral wire come into direct contact**, for example when the **insulation is damaged** or the **appliance is faulty**. The current in the circuit then **increases abruptly**.\n" +
        "- **Overloading:** too much current, caused by a short circuit, by an accidental **rise in the supply voltage**, or by joining **too many appliances to one socket**.\n" +
        "- **Electric fuse:** the **most important safety device** against short-circuiting and overloading. When the current is too large, the **Joule heating** in the fuse wire melts it and **breaks the circuit**.\n" +
        "- **Use of a fuse wire:** it protects the circuit and the appliances from damage by stopping an unduly high current.\n" +
        "- **Protection from shock** to the user comes from the **earth wire**; protection of the equipment from a large current comes from the **fuse**.\n" +
        "- **Choosing a fuse:** work out the normal current with \\(I = \\frac{P}{V}\\) and use a fuse rated a little above it.",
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
        prompt: "A mixer of power 880 W runs on the 220 V mains. What current does it draw, and which fuse suits it: 3 A, 5 A or 15 A?",
        steps: [
          "Given: \\(P = 880\\) W, \\(V = 220\\) V.",
          "Formula: \\(I = \\frac{P}{V}\\).",
          "Substitution: \\(I = \\frac{880}{220} = 4\\) A.",
          "A 3 A fuse would melt in normal use. A 15 A fuse would let a dangerous current pass. The 5 A fuse is just above 4 A.",
        ],
        answer: "4 A; a 5 A fuse",
      },
      practiceSet: [
        { prompt: "At the meter board of a house, what do the mains wires pass through before they enter the electricity meter?", answer: "The main fuse" },
        { prompt: "Give two causes of overloading in a house.", answer: "Any two of: a short circuit, a sudden rise in the supply voltage, too many appliances on one socket" },
        { prompt: "What melts a fuse wire when the current becomes too large?", answer: "The heat produced by the current (Joule heating)" },
      ],
      pyqExampleId: "9ab7d1a2-f6af-4837-b833-91129f188f80",
      traps: [
        {
          title: "Current falls in a short circuit",
          body: "In a short circuit the resistance becomes very small, so the current increases abruptly. It never falls or stays the same.",
        },
        {
          title: "Short circuit without its cause",
          body: "Say which wires touch (live and neutral, directly) and why (damaged insulation or a faulty appliance). \"When wires touch\" alone is too thin.",
        },
        {
          title: "Fuse and earth wire mixed up",
          body: "The fuse saves the wiring and the appliances from too much current. The earth wire saves the user from a shock. Name the right one for the question asked.",
        },
      ],
    },
  ],
};
