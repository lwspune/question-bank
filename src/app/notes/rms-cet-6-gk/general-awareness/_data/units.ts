import type { SubtopicNote } from "@/app/notes/_types";

export const RMS6_GA_UNITS_NOTE: SubtopicNote = {
  subtopicName: "Instruments, Units and Short Forms",
  title: "Instruments, Units and Short Forms",
  oneLineDefinition:
    "Each instrument measures or shows one thing, each quantity has its unit, and short forms stand for a full name; the unitary method finds the cost of any number of things.",
  whyItMatters:
    "Nine questions are here: eight EASY and one MODERATE. Four are about instruments and inventions (a vaccine, a microscope, an altimeter, Braille) and five about units, sums and short forms (the unit of current, seconds in an hour, the cost of mangoes, NRI and four business short forms).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms6gaun-instruments",
      name: "Instruments and inventions",
      intuition:
        "Instrument names are built from parts: -meter measures, -scope lets you see, -graph records. The first part tells you what.",
      definition:
        "- **Braille** is writing in raised dots that blind people read by touch, made by Louis Braille.\n" +
        "- Inventions and discoveries: **penicillin** (Alexander Fleming), **polio vaccine** (Jonas Salk), **rabies vaccine** (Louis Pasteur), **telephone** (Alexander Graham Bell), **electric bulb** (Thomas Edison), **aeroplane** (the Wright brothers).",
      table: {
        columns: ["Instrument", "Measures or shows"],
        rows: [
          { cells: ["Thermometer", "temperature"] },
          { cells: ["Barometer", "air pressure"] },
          { cells: ["Altimeter", "height above sea level (altitude)"] },
          { cells: ["Hygrometer", "humidity, the water in the air"] },
          { cells: ["Anemometer", "wind speed"] },
          { cells: ["Seismograph", "earthquakes"] },
          { cells: ["Microscope", "very small things"] },
          { cells: ["Telescope", "faraway objects"] },
          { cells: ["Periscope", "things above the water, from a submarine"] },
          { cells: ["Stethoscope", "sounds of the heart and lungs"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does a thermometer measure?",
        steps: ["Read the table."],
        answer: "Temperature",
      },
      practiceSet: [
        { prompt: "What does an anemometer measure?", answer: "Wind speed" },
        { prompt: "Who discovered penicillin?", answer: "Alexander Fleming" },
        { prompt: "Which instrument records earthquakes?", answer: "A seismograph" },
        { prompt: "Who invented the telephone?", answer: "Alexander Graham Bell" },
      ],
      pyqExampleId: "b60e7526-81fa-4fe3-a6dc-5d8d5489f244",
      traps: [
        {
          title: "Hygrometer and hydrometer",
          body: "A hygrometer measures humidity in the air; a hydrometer measures how dense a liquid is. One letter apart, two different jobs.",
        },
        {
          title: "-meter and -scope",
          body: "A -meter gives a reading; a -scope helps you see. If the question asks to see something, look for -scope.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms6gaun-units",
      name: "Units, the unitary method and short forms",
      intuition:
        "To find the cost of some things from the cost of others, first find the cost of one, then multiply. Units work the same way: know what one big unit holds in small units, then multiply.",
      definition:
        "- Units: current **ampere**, potential difference **volt**, power **watt**, charge **coulomb**, resistance **ohm**, force **newton**, energy **joule**.\n" +
        "- Time: 60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day.\n" +
        "- Short forms: **NRI** Non-Resident Indian; **PIN** Postal Index Number; **ATM** Automated Teller Machine; **GST** Goods and Services Tax; **BSNL** Bharat Sanchar Nigam Limited; **FMCG** Fast Moving Consumer Goods; **PDS** Public Distribution System; **CTC** Cost To Company; **NCC** National Cadet Corps.",
      formula: {
        label: "Unitary method",
        latex: "\\text{cost of } n = \\dfrac{\\text{cost of } m}{m} \\times n",
        symbols: [
          { symbol: "m", meaning: "the number whose cost is given" },
          { symbol: "n", meaning: "the number whose cost you want" },
        ],
      },
      authoredExample: {
        prompt: "8 pens cost ₹96. How much do 5 pens cost?",
        steps: [
          "Cost of 1 pen: \\(96 \\div 8 = 12\\) rupees.",
          "Cost of 5 pens: \\(5 \\times 12 = 60\\) rupees.",
        ],
        answer: "₹60",
      },
      selfCheckExample: {
        prompt: "4 kg of rice cost ₹180. How much do 3 kg cost?",
        steps: ["One kg costs \\(180 \\div 4 = 45\\) rupees.", "\\(3 \\times 45 = 135\\)."],
        answer: "₹135",
      },
      practiceSet: [
        { prompt: "How many seconds are there in 2 hours?", answer: "7,200" },
        { prompt: "What is the unit of power?", answer: "The watt" },
        { prompt: "What does PIN in PIN code stand for?", answer: "Postal Index Number" },
        { prompt: "6 books cost ₹300. How much do 9 books cost?", answer: "₹450" },
      ],
      pyqExampleId: "5fe4ae43-b000-41d2-b4ea-763c348aa9a7",
      traps: [
        {
          title: "Multiplying before finding one",
          body: "Do not multiply the given cost by the new number straight away. Divide down to one first, then multiply up.",
        },
        {
          title: "Unit of what?",
          body: "Volt, watt, ampere and coulomb all belong to electricity, so they appear together. Match each to its quantity.",
        },
      ],
    },
  ],
};
