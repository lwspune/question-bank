import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_CS_MODULATION_NOTE: SubtopicNote = {
  subtopicName: "Modulation",
  title: "Modulation and the Modulation Index",
  oneLineDefinition:
    "Modulation loads a low-frequency message onto a high-frequency carrier; in amplitude modulation the carrier's amplitude follows the message, and the modulation index is μ = A_m/A_c = (A_max − A_min)/(A_max + A_min).",
  whyItMatters:
    "1 question, a 2026 short answer: find the modulation index of an AM wave from its largest and smallest amplitudes. The present NCERT book dropped this topic, but the sum takes one line once the formula is known.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpcs-need",
      name: "Why modulation is needed",
      intuition:
        "A voice signal has a wavelength of many kilometres. To send it straight out you would need an antenna kilometres tall. Riding the voice on a carrier of a much higher frequency shrinks the wavelength, so a short antenna works and many stations can share the air without mixing.",
      definition:
        "- **Size of the antenna:** an antenna must be about \\(\\lambda/4\\) long. Audio waves (20 Hz to 20 kHz) have wavelengths of many kilometres.\n" +
        "- **Power radiated:** for an antenna of length l, the power radiated grows as \\((l/\\lambda)^2\\), so short wavelengths radiate far better.\n" +
        "- **No mixing:** if every station sent bare audio, all signals would overlap; each carrier frequency gives a station its own slot.\n" +
        "- **Kinds:** amplitude (AM), frequency (FM) and phase modulation, according to which property of the carrier follows the message.",
      formula: { label: "Length of an antenna", latex: "l = \\frac{\\lambda}{4} = \\frac{c}{4\\nu}" },
      authoredExample: {
        prompt: "Compare the antenna length needed for a 10 kHz audio signal with that for a 1 MHz carrier.",
        steps: [
          "Audio: \\(\\lambda = \\dfrac{3 \\times 10^{8}}{10^{4}} = 3 \\times 10^{4}\\) m, so \\(l = 7.5\\) km.",
          "Carrier: \\(\\lambda = \\dfrac{3 \\times 10^{8}}{10^{6}} = 300\\) m, so \\(l = 75\\) m.",
        ],
        answer: "7.5 km against 75 m",
      },
      selfCheckExample: {
        prompt: "Find the antenna length for a carrier of 100 MHz.",
        steps: ["\\(\\lambda = \\dfrac{3 \\times 10^{8}}{10^{8}} = 3\\) m, so \\(l = 0.75\\) m."],
        answer: "0.75 m",
      },
      practiceSet: [
        { prompt: "Give one reason why modulation is needed.", answer: "Without it the antenna would have to be kilometres long (also: low radiated power, signals would mix)" },
        { prompt: "In AM, which property of the carrier changes?", answer: "Its amplitude" },
      ],
      traps: [
        {
          title: "The carrier carries the information",
          body: "The carrier is only the vehicle. The information is in the MESSAGE signal that changes the carrier.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpcs-am-index",
      name: "Modulation index and side bands",
      intuition:
        "In an AM wave the carrier's height swells and shrinks with the message. The modulation index tells how deep that swelling is: zero means no message, one means the dips just touch zero.",
      definition:
        "- **Modulation index:** \\(\\mu = \\dfrac{A_m}{A_c}\\), the message amplitude over the carrier amplitude.\n" +
        "- From the AM wave's largest and smallest amplitudes: \\(A_c = \\dfrac{A_{max} + A_{min}}{2}\\), \\(A_m = \\dfrac{A_{max} - A_{min}}{2}\\), so \\(\\mu = \\dfrac{A_{max} - A_{min}}{A_{max} + A_{min}}\\).\n" +
        "- Keep \\(\\mu \\le 1\\); above 1 the wave is over-modulated and distorted.\n" +
        "- **Side bands:** an AM wave contains \\(\\nu_c\\), \\(\\nu_c + \\nu_m\\) and \\(\\nu_c - \\nu_m\\). **Bandwidth** \\(= 2\\nu_m\\).",
      formula: { label: "Modulation index", latex: "\\mu = \\frac{A_m}{A_c} = \\frac{A_{max} - A_{min}}{A_{max} + A_{min}}" },
      authoredExample: {
        prompt: "An AM wave swings between amplitudes of 15 V and 5 V. Find the carrier amplitude, the message amplitude and the modulation index.",
        steps: [
          "\\(A_c = \\dfrac{15 + 5}{2} = 10\\) V; \\(A_m = \\dfrac{15 - 5}{2} = 5\\) V.",
          "\\(\\mu = \\dfrac{5}{10} = 0.5\\).",
        ],
        answer: "10 V, 5 V, μ = 0.5",
      },
      selfCheckExample: {
        prompt: "A 1 MHz carrier is amplitude modulated by a 5 kHz signal. Find the side band frequencies and the bandwidth.",
        steps: [
          "Side bands: 1000 + 5 = 1005 kHz and 1000 − 5 = 995 kHz.",
          "Bandwidth \\(= 2 \\times 5 = 10\\) kHz.",
        ],
        answer: "1005 kHz and 995 kHz; 10 kHz",
      },
      practiceSet: [
        { prompt: "A carrier of 20 V carries a message of 8 V. Find μ.", answer: "0.4" },
        { prompt: "What is the bandwidth of an AM wave with a message of 4 kHz?", answer: "8 kHz" },
      ],
      pyqExampleId: "8c74613c-db00-4890-a564-d85274aa77cd",
      traps: [
        {
          title: "Dividing by A_max",
          body: "μ divides the DIFFERENCE of the largest and smallest amplitudes by their SUM, not by the largest amplitude.",
        },
        {
          title: "μ greater than 1 is better",
          body: "Above 1 the carrier's dips go past zero and the message is distorted. Keep μ at most 1.",
        },
        {
          title: "Bandwidth equals the message frequency",
          body: "There are side bands on BOTH sides of the carrier, so the bandwidth is twice the message frequency.",
        },
      ],
    },
  ],
};
