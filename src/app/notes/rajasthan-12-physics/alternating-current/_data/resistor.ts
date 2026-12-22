import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_AC_RESISTOR_NOTE: SubtopicNote = {
  subtopicName: "AC Voltage Applied to a Resistor",
  title: "AC in a Resistor: Peak, RMS and Reading the AC Equation",
  oneLineDefinition:
    "An ac source v = v_m sin ωt drives a current i = i_m sin ωt through a resistor, in step with the voltage; the frequency is ν = ω/2π, the current averages to zero over a cycle, and the heating is set by the rms value I = i_m/√2, so rms : peak = 1 : √2.",
  whyItMatters:
    "2 questions, both MCQs of the objective section: the frequency of a current read from its equation (2023) and the ratio of the rms value to the peak value (2026). Neither needs more than one line, but both feed every later numerical in the chapter.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpac-ac-equation",
      name: "Reading an ac equation: peak, angular frequency, frequency and phase",
      intuition:
        "An equation such as i = i_m sin(ωt + φ) packs four facts into one line. The number in front of sin is the highest value, the number multiplying t is how fast the angle turns, and the angle added at the end only says where the wave starts. Only ω decides how many cycles fit into a second.",
      definition:
        "- **General form:** \\(i = i_m\\sin(\\omega t + \\phi)\\) or \\(v = v_m\\sin(\\omega t + \\phi)\\).\n" +
        "- **Peak value:** \\(i_m\\) (or \\(v_m\\)), the number in front of sin.\n" +
        "- **Angular frequency:** \\(\\omega\\), the number multiplying t, in rad/s.\n" +
        "- **Frequency:** \\(\\nu = \\dfrac{\\omega}{2\\pi}\\), in hertz. **Time period:** \\(T = \\dfrac{1}{\\nu} = \\dfrac{2\\pi}{\\omega}\\).\n" +
        "- **Phase constant:** \\(\\phi\\), the angle added inside the bracket. It shifts the start of the wave and has no effect on the frequency.\n" +
        "- **In a resistor:** \\(v = v_m\\sin\\omega t\\) gives \\(i = \\dfrac{v_m}{R}\\sin\\omega t\\), so the current and the voltage reach their peaks and their zeros together: they are **in phase**.",
      formula: {
        label: "Frequency and time period from the angular frequency",
        latex: "\\nu = \\frac{\\omega}{2\\pi}, \\qquad T = \\frac{1}{\\nu} = \\frac{2\\pi}{\\omega}",
        symbols: [
          { symbol: "\\(\\omega\\)", meaning: "angular frequency, the number multiplying t (rad/s)" },
          { symbol: "\\(\\nu\\)", meaning: "frequency in hertz" },
          { symbol: "\\(T\\)", meaning: "time period, the time for one full cycle" },
        ],
      },
      authoredExample: {
        prompt: "An ac voltage is \\(v = 155\\sin\\left(160\\pi t + \\dfrac{\\pi}{4}\\right)\\) volt. Write its peak value, angular frequency, frequency, time period and phase constant.",
        steps: [
          "Compare with \\(v = v_m\\sin(\\omega t + \\phi)\\).",
          "Peak value: \\(v_m = 155\\) V.",
          "Angular frequency: \\(\\omega = 160\\pi\\) rad/s.",
          "Frequency: \\(\\nu = \\dfrac{\\omega}{2\\pi} = \\dfrac{160\\pi}{2\\pi} = 80\\) Hz.",
          "Time period: \\(T = \\dfrac{1}{80} = 0.0125\\) s.",
          "Phase constant: \\(\\phi = \\dfrac{\\pi}{4}\\) (45°).",
        ],
        answer: "155 V; 160π rad/s; 80 Hz; 0.0125 s; π/4",
      },
      selfCheckExample: {
        prompt: "A current is \\(i = 8\\sin(500\\pi t)\\) ampere. What is its frequency?",
        steps: ["\\(\\omega = 500\\pi\\), so \\(\\nu = \\dfrac{500\\pi}{2\\pi} = 250\\) Hz."],
        answer: "250 Hz",
      },
      practiceSet: [
        { prompt: "An ac supply has an angular frequency of 314 rad/s. Find its frequency.", answer: "\\(\\nu = \\dfrac{314}{2 \\times 3.14} = 50\\) Hz" },
        { prompt: "What is the time period of an ac of frequency 25 Hz?", answer: "\\(T = \\dfrac{1}{25} = 0.04\\) s" },
        { prompt: "In a pure resistor, what is the phase difference between the current and the voltage?", answer: "Zero; they are in phase" },
      ],
      pyqExampleId: "6fb2d763-b880-4ce6-bfca-cddb0ba0e8ed",
      traps: [
        {
          title: "ω read as the frequency",
          body: "The number multiplying t is the ANGULAR frequency. Divide it by 2π to get the frequency in hertz. An option equal to ω/π or to 2 × the answer is the usual wrong pick.",
        },
        {
          title: "The phase angle mixed into the frequency",
          body: "The angle added inside the bracket only shifts where the wave starts. Leave it out when you find ν or T.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpac-rms-peak",
      name: "RMS value and its ratio to the peak value",
      intuition:
        "A current that flows forward and back in equal measure has an ordinary average of zero, yet a heater warms up on it. So ac is rated by the steady dc that would warm the same resistor just as fast. Squaring the current before averaging removes the sign, and that is why the rms value is taken.",
      definition:
        "- **Mean over a full cycle:** zero, because the negative half cancels the positive half.\n" +
        "- **Mean power in R:** \\(\\bar{p} = \\overline{i_m^2R\\sin^2\\omega t} = \\tfrac{1}{2}i_m^2R\\), since the mean of \\(\\sin^2\\omega t\\) over a cycle is 1/2.\n" +
        "- **RMS (effective) value:** the dc giving the same mean power, \\(I^2R = \\tfrac{1}{2}i_m^2R\\), so \\(I = \\dfrac{i_m}{\\sqrt{2}} = 0.707\\,i_m\\). In the same way \\(V = \\dfrac{v_m}{\\sqrt{2}}\\).\n" +
        "- **Ratio:** rms : peak = \\(1 : \\sqrt{2}\\); peak : rms = \\(\\sqrt{2} : 1\\).\n" +
        "- **Ratings are rms:** a 230 V supply peaks at \\(\\sqrt{2} \\times 230 \\approx 325\\) V, and \\(P = VI = I^2R = V^2/R\\) holds with rms values.",
      formula: {
        label: "RMS values of current and voltage",
        latex: "I = \\frac{i_m}{\\sqrt{2}} = 0.707\\, i_m, \\qquad V = \\frac{v_m}{\\sqrt{2}}",
        symbols: [
          { symbol: "\\(i_m\\)", meaning: "peak value of the current" },
          { symbol: "\\(I\\)", meaning: "rms value of the current" },
          { symbol: "\\(v_m\\)", meaning: "peak value of the voltage" },
          { symbol: "\\(V\\)", meaning: "rms value of the voltage" },
        ],
      },
      authoredExample: {
        prompt: "A resistor of 85 Ω is joined to an ac source whose peak voltage is 340 V. Find the rms voltage, the rms current and the mean power.",
        steps: [
          "Given: \\(v_m = 340\\) V, \\(R = 85\\) Ω.",
          "RMS voltage: \\(V = \\dfrac{v_m}{\\sqrt{2}} = \\dfrac{340}{1.414} \\approx 240.4\\) V.",
          "RMS current: \\(I = \\dfrac{V}{R} = \\dfrac{240.4}{85} \\approx 2.83\\) A.",
          "Mean power: \\(P = \\dfrac{v_m^2}{2R} = \\dfrac{340^2}{170} = \\dfrac{115600}{170} = 680\\) W.",
        ],
        answer: "About 240 V; about 2.83 A; 680 W",
      },
      selfCheckExample: {
        prompt: "A lamp works on a 230 V rms ac line. What is the highest voltage across it in a cycle?",
        steps: ["\\(v_m = \\sqrt{2}\\,V = 1.414 \\times 230 \\approx 325\\) V."],
        answer: "About 325 V",
      },
      practiceSet: [
        { prompt: "The rms value of an alternating current is 4 A. Find its peak value.", answer: "\\(i_m = \\sqrt{2} \\times 4 \\approx 5.66\\) A" },
        { prompt: "What is the mean value of an alternating current over one full cycle?", answer: "Zero" },
        { prompt: "Is the mean power used by a resistor on ac zero, since the mean current is zero?", answer: "No. The mean power is \\(\\tfrac{1}{2}i_m^2R = I^2R\\); only the mean current is zero." },
      ],
      pyqExampleId: "e81eec86-a97a-4905-b39a-10112ae0b3f0",
      traps: [
        {
          title: "Ratio written the wrong way up",
          body: "RMS is the SMALLER value: rms : peak = 1 : √2. The option √2 : 1 is peak : rms, the reverse of what was asked.",
        },
        {
          title: "RMS taken as half the peak",
          body: "Half the peak (1 : 2) is the other trap option. The rms value is 0.707 of the peak, not 0.5.",
        },
        {
          title: "A rated value divided by √2 again",
          body: "The volts and watts printed on an appliance are already rms values. Use them straight in \\(P = VI\\); divide by √2 only when the peak is given.",
        },
      ],
    },
  ],
};
