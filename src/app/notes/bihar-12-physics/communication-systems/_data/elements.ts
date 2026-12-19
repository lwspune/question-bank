import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CS_ELEMENTS_NOTE: SubtopicNote = {
  subtopicName: "Elements of a Communication System",
  title: "Elements of a Communication System",
  oneLineDefinition:
    "Every communication system has a transmitter, a channel and a receiver; repeaters along the way pick up, amplify and resend a weakening signal, whose loss of strength (attenuation) is measured in decibel.",
  whyItMatters:
    "6 questions: three from 2024 and three from 2026. The MCQs ask the unit of attenuation, the modem, who invented the World Wide Web, what a repeater is and an example of broadcast mode; one short answer asks you to explain www and fax. The present NCERT book dropped this chapter, so learn it from these notes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpcs-blocks",
      name: "Transmitter, channel, receiver and repeater",
      intuition:
        "Think of passing a message across a crowded hall. You turn your words into a signal (transmitter), the air carries it (channel) and a friend turns it back into words (receiver). If the hall is very long, someone in the middle listens and shouts it on again: that is a repeater.",
      definition:
        "- **Transmitter:** turns the message into a signal fit for the channel (a transducer, then modulation and amplification).\n" +
        "- **Channel:** the path, such as wires, optical fibre or free space. The signal weakens and picks up **noise** on the way.\n" +
        "- **Receiver:** picks the signal up, removes the carrier (demodulation) and gives back the message.\n" +
        "- **Repeater:** a receiver and a transmitter together. It picks up the signal, amplifies it and sends it on, so the range grows. A communication satellite is a repeater in space.\n" +
        "- **Point-to-point mode:** one sender, one receiver: the telephone.\n" +
        "- **Broadcast mode:** one sender, many receivers at once: radio and television.\n" +
        "- **Transducer:** turns one form of energy into another, such as a microphone (sound to electrical) or a loudspeaker (electrical to sound).",
      table: {
        columns: ["Part or term", "What it does", "Example"],
        rows: [
          { cells: ["Transmitter", "Makes the signal and sends it out", "Radio station"] },
          { cells: ["Channel", "Carries the signal", "Free space, cable, optical fibre"] },
          { cells: ["Receiver", "Recovers the message", "Radio set"] },
          { cells: ["Repeater", "Receiver + transmitter: picks up, amplifies, resends", "Satellite, relay tower"], noteAmber: "Board 2026 asked: a repeater is a combination of a receiver and a transmitter." },
          { cells: ["Broadcast", "One to many", "Radio, television"] },
          { cells: ["Point-to-point", "One to one", "Telephone"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the three basic parts of a communication system.", answer: "Transmitter, channel and receiver" },
        { prompt: "Is a telephone call broadcast or point-to-point?", answer: "Point-to-point" },
        { prompt: "Give one example of a transducer.", answer: "A microphone (or a loudspeaker)" },
      ],
      pyqExampleId: "7f37142c-a4c4-470e-88e7-9a4d7bb73ef8",
      traps: [
        {
          title: "Repeater as only an amplifier",
          body: "A repeater must first RECEIVE the signal and then TRANSMIT it again; it is a receiver and a transmitter together, not a receiver alone.",
        },
        {
          title: "Telephone as broadcast",
          body: "Broadcast means one sender reaching many receivers. A telephone links one person to one person, so it is point-to-point.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpcs-attenuation",
      name: "Attenuation in decibel",
      intuition:
        "Signal strength can fall by factors of hundreds or millions along a long cable, so instead of writing huge ratios we count how many powers of ten it fell by. Ten times weaker is a loss of 10 dB, a hundred times weaker is 20 dB.",
      definition:
        "- **Attenuation:** the loss of strength of a signal as it travels through the channel.\n" +
        "- It is measured on a logarithmic scale in **decibel (dB)**.\n" +
        "- Loss in dB \\(= 10 \\log_{10} \\dfrac{P_{in}}{P_{out}}\\).\n" +
        "- A **gain** (from an amplifier or repeater) is measured the same way, with the powers the other way round.",
      formula: { label: "Attenuation in decibel", latex: "\\text{loss (dB)} = 10 \\log_{10} \\frac{P_{in}}{P_{out}}" },
      authoredExample: {
        prompt: "A signal of 50 mW enters a cable and 0.5 mW comes out. Find the attenuation in dB.",
        steps: [
          "\\(\\dfrac{P_{in}}{P_{out}} = \\dfrac{50}{0.5} = 100\\).",
          "Loss \\(= 10 \\log_{10} 100 = 10 \\times 2 = 20\\) dB.",
        ],
        answer: "20 dB",
      },
      selfCheckExample: {
        prompt: "A cable has an attenuation of 30 dB. By what factor does the power fall?",
        steps: ["\\(10 \\log_{10} x = 30\\) gives \\(\\log_{10} x = 3\\), so \\(x = 1000\\)."],
        answer: "1000 times",
      },
      practiceSet: [
        { prompt: "In what unit is attenuation measured?", answer: "Decibel (dB)" },
        { prompt: "A power falls to one tenth. What is the loss in dB?", answer: "10 dB" },
      ],
      pyqExampleId: "9948a50f-c104-4728-b257-584d7756f846",
      traps: [
        {
          title: "Attenuation in ohm",
          body: "Ohm, mho and siemens are units of resistance and conductance. Attenuation is a ratio of powers, given in decibel.",
        },
        {
          title: "20 dB means 20 times weaker",
          body: "The scale is logarithmic: 20 dB means a factor of 10², that is 100 times weaker.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpcs-services",
      name: "Modem, fax, internet and the web",
      intuition:
        "These are the everyday services built on the blocks above. Each one is really a transmitter and receiver pair with a clever job: a modem turns computer data into a signal a phone line can carry, a fax machine turns a page into a signal and back.",
      definition:
        "- **Modem** (MOdulator + DEModulator): modulates digital data onto a carrier to send it, and demodulates the incoming signal back into data. It does both jobs.\n" +
        "- **Fax** (facsimile): scans a printed or written page, turns it into electrical signals, sends them over a telephone line, and the receiving machine prints an exact copy.\n" +
        "- **Internet:** a worldwide network of computers linked together.\n" +
        "- **World Wide Web (www):** a system of linked pages (hypertext) stored on computers of the internet, opened in a web browser by their addresses (URLs). It was invented by **Tim Berners-Lee** at CERN in 1989.\n" +
        "- **Mobile telephony:** a region is divided into cells, each with a base station; the phone talks to the nearest one by radio waves.",
      table: {
        columns: ["Service", "What it does", "Remember"],
        rows: [
          { cells: ["Modem", "Modulates and demodulates", "Board 2024: the device that does both"], noteAmber: "Board 2024 asked: the device that works for both modulation and demodulation is the modem." },
          { cells: ["Fax", "Sends an exact copy of a page by phone line", "Facsimile = exact copy"] },
          { cells: ["Internet", "Network of computers across the world", "The roads"] },
          { cells: ["www", "Linked pages viewed in a browser", "Tim Berners-Lee, 1989"] },
          { cells: ["Mobile phone", "Radio link to the nearest base station", "Cells of a region"] },
        ],
      },
      practiceSet: [
        { prompt: "What does the word modem stand for?", answer: "Modulator-demodulator" },
        { prompt: "Who invented the World Wide Web?", answer: "Tim Berners-Lee" },
        { prompt: "Over what does a fax machine send a document?", answer: "A telephone line" },
      ],
      pyqExampleId: "ad92cbe8-d274-42a9-aa12-87a650dd4607",
      traps: [
        {
          title: "Internet and www are the same",
          body: "The internet is the network of computers; the World Wide Web is the system of linked pages that runs on it.",
        },
        {
          title: "Radar or fax as a modem",
          body: "Radar finds objects by reflected radio waves and fax copies pages. Only the modem both modulates and demodulates.",
        },
      ],
    },
  ],
};
