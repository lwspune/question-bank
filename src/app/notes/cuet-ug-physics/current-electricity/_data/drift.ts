import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Current, Drift and Resistivity",
  title: "Current, Drift and Resistivity",
  oneLineDefinition:
    "Current as a slow drift of free electrons, the quantities that describe it, what resistance and resistivity depend on, and how they change when a conductor is heated.",
  whyItMatters:
    "This page has 11 questions, the most in the chapter, and every year asked at least two. Four test the definitions themselves: two match-the-list items (2023 and 2026), and in 2025 what makes a conductor carry a current and the path of an electron between collisions. Four use resistivity: a stretched wire (2024), the turns of a coil and what resistivity depends on (2025), and an order of conductivities (2026). Three are about heating: two numerical and one on drift and thermal speed.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpce-drift",
      name: "Current, drift velocity, mobility and current density",
      intuition:
        "Free electrons in a metal already move fast in random directions, so on their own they carry no net charge anywhere. Apply a field and each electron gets a small push opposite to the field between collisions. The result is a slow average drift laid on top of the random motion. Current is the charge this drift carries across a section each second.",
      definition:
        "- Current: \\(I = \\dfrac{\\Delta Q}{\\Delta t}\\). Current density: \\(J = \\dfrac{I}{A}\\), in A m\\(^{-2}\\).\n" +
        "- Drift velocity: \\(v_d = \\dfrac{eE\\tau}{m}\\), where \\(\\tau\\) is the relaxation time, the average time between collisions.\n" +
        "- Current and drift: \\(I = neAv_d\\), so \\(J = nev_d\\). Here n is the number of free electrons per unit volume.\n" +
        "- **Mobility** is drift speed per unit field: \\(\\mu = \\dfrac{v_d}{E}\\), in m\\(^{2}\\) V\\(^{-1}\\) s\\(^{-1}\\).\n" +
        "- **Emf** is work done per unit charge; **electric field** is force per unit charge.\n" +
        "- With no field an electron moves in a straight line between collisions; with a field its path between collisions is in general curved.\n" +
        "- A current-carrying wire stays neutral: as many electrons enter one end as leave the other.",
      formula: {
        label: "Current and drift",
        latex: "I = neAv_d, \\qquad v_d = \\frac{eE\\tau}{m}, \\qquad J = \\frac{I}{A} = nev_d, \\qquad \\mu = \\frac{v_d}{E}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "free electrons per unit volume" },
          { symbol: "\\(\\tau\\)", meaning: "relaxation time" },
          { symbol: "\\(v_d\\)", meaning: "drift velocity" },
          { symbol: "\\(\\mu\\)", meaning: "mobility" },
        ],
      },
      authoredExample: {
        prompt:
          "A copper wire of cross-section \\(2 \\times 10^{-6}\\ \\text{m}^{2}\\) carries a current of 3.2 A. Copper has \\(8 \\times 10^{28}\\) free electrons per cubic metre. Find the drift velocity.",
        steps: [
          "\\(v_d = \\dfrac{I}{neA}\\).",
          "\\(neA = 8 \\times 10^{28} \\times 1.6 \\times 10^{-19} \\times 2 \\times 10^{-6} = 2.56 \\times 10^{4}\\).",
          "\\(v_d = \\dfrac{3.2}{2.56 \\times 10^{4}} = 1.25 \\times 10^{-4}\\ \\text{m/s}\\).",
        ],
        answer: "\\(1.25 \\times 10^{-4}\\ \\text{m/s}\\), about a tenth of a millimetre per second",
      },
      selfCheckExample: {
        prompt:
          "Electrons in a metal have a relaxation time of \\(2.5 \\times 10^{-14}\\) s. Take \\(e/m = 1.76 \\times 10^{11}\\) C/kg. Find their drift speed in a field of 5 V/m.",
        steps: [
          "\\(v_d = \\dfrac{e}{m}E\\tau = 1.76 \\times 10^{11} \\times 5 \\times 2.5 \\times 10^{-14}\\).",
          "\\(5 \\times 2.5 \\times 10^{-14} = 1.25 \\times 10^{-13}\\), so \\(v_d = 2.2 \\times 10^{-2}\\ \\text{m/s}\\).",
        ],
        answer: "\\(2.2 \\times 10^{-2}\\ \\text{m/s}\\)",
      },
      practiceSet: [
        { prompt: "The current in a wire is doubled with nothing else changed. What happens to the drift velocity?", answer: "It doubles" },
        { prompt: "Find the current density in a wire of cross-section 0.5 mm² carrying 2 A.", answer: "\\(4 \\times 10^{6}\\ \\text{A m}^{-2}\\)" },
        { prompt: "Is a wire carrying a steady current electrically charged?", answer: "No, it stays neutral" },
        { prompt: "Which quantity is defined as drift velocity per unit electric field?", answer: "Mobility" },
      ],
      pyqExampleId: "36908b9b-d433-4221-bb2c-f7c263143ae4",
      traps: [
        {
          title: "Drift is slow, the signal is not",
          body: "Drift velocity is a fraction of a millimetre per second. A bulb lights at once because the field sets up along the whole wire almost instantly, not because electrons race from the switch.",
        },
        {
          title: "Electrons drift against the field",
          body: "Current is taken in the direction of the field, but the electrons themselves drift the opposite way, because their charge is negative.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-resistivity",
      name: "Resistance, resistivity and conductivity",
      visualizationSlug: "resistance-wire-geometry",
      intuition:
        "Resistance depends on the shape of a conductor: longer means more, thicker means less. Resistivity is the part that belongs to the material alone. Metals have a low resistivity because they have many free electrons. Conductivity is just the reciprocal of resistivity.",
      definition:
        "- \\(R = \\dfrac{\\rho L}{A}\\). Resistivity \\(\\rho\\) depends on the **material and the temperature**, never on the length or area.\n" +
        "- From the drift picture: \\(\\rho = \\dfrac{m}{ne^{2}\\tau}\\). Conductivity \\(\\sigma = \\dfrac{1}{\\rho}\\), in \\(\\Omega^{-1}\\) m\\(^{-1}\\); resistivity is in \\(\\Omega\\) m.\n" +
        "- A wire stretched to n times its length keeps its volume, so its area falls to \\(\\dfrac{1}{n}\\) and \\(R' = n^{2}R\\). Halving the radius quarters the area and makes the length four times, so R becomes 16 times.\n" +
        "- Resistivity from low to high: metals (copper about \\(1.7 \\times 10^{-8}\\), iron about \\(10^{-7}\\) \\(\\Omega\\) m), alloys such as nichrome, graphite (carbon) about \\(3.5 \\times 10^{-5}\\), semiconductors, and insulators such as glass and rubber (\\(10^{10}\\) and above). Conductivity runs the other way.\n" +
        "- A wire wound into a coil of N turns of radius r has length \\(L = N \\times 2\\pi r\\).",
      formula: {
        label: "Resistance and resistivity",
        latex: "R = \\frac{\\rho L}{A}, \\qquad \\rho = \\frac{m}{ne^{2}\\tau}, \\qquad \\sigma = \\frac{1}{\\rho}, \\qquad R_{\\text{stretched}} = n^{2}R",
      },
      authoredExample: {
        prompt:
          "A wire 10 m long with cross-section 0.8 mm² is made of a metal of resistivity \\(1.6 \\times 10^{-8}\\ \\Omega\\,\\text{m}\\). Find its resistance.",
        steps: [
          "\\(A = 0.8\\ \\text{mm}^{2} = 0.8 \\times 10^{-6}\\ \\text{m}^{2}\\).",
          "\\(R = \\dfrac{\\rho L}{A} = \\dfrac{1.6 \\times 10^{-8} \\times 10}{0.8 \\times 10^{-6}} = 0.2\\ \\Omega\\).",
        ],
        answer: "0.2 Ω",
      },
      selfCheckExample: {
        prompt: "A wire of resistance 5 Ω is stretched uniformly to three times its length. What is its new resistance, and has its resistivity changed?",
        steps: [
          "The volume is fixed, so the area falls to a third while the length triples.",
          "\\(R' = n^{2}R = 9 \\times 5 = 45\\ \\Omega\\). Resistivity is unchanged: same material, same temperature.",
        ],
        answer: "45 Ω; the resistivity is unchanged",
      },
      practiceSet: [
        { prompt: "A wire of resistance R is cut into four equal pieces. What is the resistance of each piece?", answer: "R/4" },
        { prompt: "Which has the larger resistivity, copper or nichrome?", answer: "Nichrome" },
        { prompt: "Write resistivity in terms of n, e, m and the relaxation time.", answer: "\\(\\rho = \\dfrac{m}{ne^{2}\\tau}\\)" },
        { prompt: "What is the SI unit of conductivity?", answer: "\\(\\Omega^{-1}\\ \\text{m}^{-1}\\) (siemens per metre)" },
      ],
      pyqExampleId: "2cb0c1dd-4ebd-44a5-b35f-1a43cb164c83",
      traps: [
        {
          title: "Resistivity belongs to the material",
          body: "Cutting, stretching or coiling a wire changes its resistance, never its resistivity. Only the material or the temperature changes ρ.",
        },
        {
          title: "Area goes as the radius squared",
          body: "Use the radius, not the diameter, in \\(A = \\pi r^{2}\\), and square it. A wire of diameter 1.4 mm has radius 0.7 mm.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpce-temperature",
      name: "How resistance changes with temperature",
      intuition:
        "Heat a metal and its ions vibrate more, so electrons collide more often. The relaxation time falls, the drift velocity at a given voltage falls, and the resistance rises. The electrons' random thermal speed rises at the same time. A semiconductor goes the other way: heating frees many more charge carriers, so its resistance falls.",
      definition:
        "- Metals: \\(R_T = R_0\\left[1 + \\alpha(T - T_0)\\right]\\), with \\(\\alpha\\) positive. A rise in kelvin equals the same rise in °C.\n" +
        "- A platinum resistance thermometer reads temperature from resistance: \\(t = \\dfrac{R_t - R_0}{R_{100} - R_0} \\times 100\\) °C.\n" +
        "- Semiconductors: resistance falls as temperature rises.\n" +
        "- Alloys such as manganin and nichrome change very little, so they are used in standard resistors.\n" +
        "- At a fixed voltage, a hotter metal wire has a smaller drift velocity but a larger thermal speed.",
      formula: {
        label: "Temperature coefficient",
        latex: "R_T = R_0\\left[1 + \\alpha (T - T_0)\\right], \\qquad t = \\frac{R_t - R_0}{R_{100} - R_0} \\times 100",
      },
      authoredExample: {
        prompt:
          "A copper coil has a resistance of 25 Ω at 15 °C. Its temperature coefficient of resistance is \\(4 \\times 10^{-3}\\ ^{\\circ}\\text{C}^{-1}\\). Find its resistance at 40 °C.",
        steps: [
          "\\(T - T_0 = 40 - 15 = 25\\ ^{\\circ}\\text{C}\\).",
          "\\(R = 25\\left[1 + 4 \\times 10^{-3} \\times 25\\right] = 25 \\times 1.1 = 27.5\\ \\Omega\\).",
        ],
        answer: "27.5 Ω",
      },
      selfCheckExample: {
        prompt:
          "A platinum wire has a resistance of 2.0 Ω at 0 °C and 2.6 Ω at 100 °C. Placed in a liquid it reads 2.3 Ω. What is the liquid's temperature?",
        steps: [
          "\\(t = \\dfrac{2.3 - 2.0}{2.6 - 2.0} \\times 100 = \\dfrac{0.3}{0.6} \\times 100\\).",
          "\\(t = 50\\ ^{\\circ}\\text{C}\\).",
        ],
        answer: "50 °C",
      },
      practiceSet: [
        { prompt: "Is the temperature coefficient of resistance of a metal positive or negative?", answer: "Positive" },
        { prompt: "What happens to the resistance of a semiconductor when it is heated?", answer: "It falls" },
        { prompt: "A wire's resistance rises by 10% when it is heated through 50 K. Find α.", answer: "\\(2 \\times 10^{-3}\\ \\text{K}^{-1}\\)" },
        { prompt: "Why is manganin used for standard resistors?", answer: "Its resistance changes very little with temperature" },
      ],
      pyqExampleId: "ca7b6825-1c69-4e1b-8623-4c5c870ef7cb",
      traps: [
        {
          title: "Convert the reference temperature when the answer is in kelvin",
          body: "The rise \\(T - T_0\\) is the same in °C and K, but if the options are in kelvin, a starting temperature of 27 °C is 300 K. Add the rise to 300, not to 27.",
        },
        {
          title: "Hotter means slower drift, faster random motion",
          body: "At the same voltage a heated metal wire has a smaller drift velocity (shorter relaxation time) and a larger thermal velocity. Options that move both the same way are wrong.",
        },
      ],
    },
  ],
};
