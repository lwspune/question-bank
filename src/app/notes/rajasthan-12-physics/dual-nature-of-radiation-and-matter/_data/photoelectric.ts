import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect and its Experimental Study",
  title: "Photoelectric Effect: the Experiment, the Threshold and the Wave Theory",
  oneLineDefinition:
    "Light of high enough frequency knocks electrons out of a metal; in Lenard's tube the photocurrent levels off at a saturation value when the collector is positive and falls to zero at the stopping potential −V₀, and no electron comes out below the threshold frequency ν₀ = φ₀/h, which the wave theory of light cannot explain.",
  whyItMatters:
    "6 questions: one from 2020, one from 2023, two from 2025 and two from 2026. The same written question came in 2020 and 2026: two reasons why the wave theory of light cannot explain the photoelectric effect. 2023 asked for the definitions of work function and stopping potential. 2025 set a long answer: what the photoelectric effect is, the diagram of the experiment and the graph of photocurrent against potential. The objective parts were a blank on the ultraviolet radiation of Lenard's tube (2025) and an MCQ on which of four metals has the lowest threshold frequency (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpdn-lenard-tube",
      name: "Lenard's tube and the photocurrent against potential graph",
      intuition:
        "Picture electrons jumping off a plate like sparks off a grinder. A positive collector pulls them in; once every spark is being caught, pulling harder catches no more, so the current stops rising. Make the collector negative and it pushes back. The slower electrons turn round first, and at one particular voltage even the fastest cannot reach it.",
      definition:
        "- **Photoelectric effect:** the emission of electrons from a metal surface when light of suitable (high enough) frequency falls on it. Hertz found it in 1887; Hallwachs and Lenard studied it in detail.\n" +
        "- **Lenard's observation:** when ultraviolet radiation fell on the emitter plate of an evacuated glass tube with two electrodes, a current flowed in the circuit; it stopped as soon as the radiation was cut off.\n" +
        "- **The arrangement (describe it with a labelled diagram):** an evacuated glass or quartz tube holds a photosensitive emitter plate C and a collector plate A. Light from a source S enters through a quartz window W, which lets ultraviolet through, and falls on C. A battery keeps a variable potential difference between A and C, and a commutator reverses the polarity. A voltmeter reads the potential and a microammeter reads the photocurrent.\n" +
        "- **Collector positive (accelerating):** the photocurrent rises with potential and then stays at a constant **saturation current**, when every emitted electron reaches A.\n" +
        "- **Collector negative (retarding):** the current falls and becomes zero at a definite potential \\(-V_0\\).\n" +
        "- **Stopping potential \\(V_0\\):** the minimum negative potential on the collector at which the photocurrent becomes zero. It just stops the fastest electrons, so \\(eV_0 = K_{max}\\).\n" +
        "- **The graph:** photocurrent on the y-axis, collector potential on the x-axis. The curve starts from zero at \\(-V_0\\), rises, and flattens at the saturation current. For brighter light of the same frequency, the flat part is higher but \\(-V_0\\) stays where it was.",
      formula: {
        label: "Stopping potential and the fastest photoelectron",
        latex: "eV_0 = K_{max} = \\frac{1}{2}mv_{max}^2",
        symbols: [
          { symbol: "\\(V_0\\)", meaning: "stopping potential, in volt" },
          { symbol: "\\(K_{max}\\)", meaning: "maximum kinetic energy of the photoelectrons" },
          { symbol: "\\(v_{max}\\)", meaning: "speed of the fastest photoelectron" },
          { symbol: "\\(m\\)", meaning: "mass of an electron, 9.1 × 10⁻³¹ kg" },
        ],
      },
      authoredExample: {
        prompt: "In a photoelectric experiment the current becomes zero when the collector is at \\(-2.25\\) V. Find the maximum kinetic energy of the photoelectrons in joule and the speed of the fastest electron. (\\(e = 1.6 \\times 10^{-19}\\) C, \\(m = 9.1 \\times 10^{-31}\\) kg)",
        steps: [
          "Given: \\(V_0 = 2.25\\) V, \\(e = 1.6 \\times 10^{-19}\\) C, \\(m = 9.1 \\times 10^{-31}\\) kg.",
          "Formula: \\(K_{max} = eV_0\\) and \\(K_{max} = \\dfrac{1}{2}mv_{max}^2\\).",
          "Substitution: \\(K_{max} = 1.6 \\times 10^{-19} \\times 2.25 = 3.6 \\times 10^{-19}\\) J.",
          "\\(v_{max} = \\sqrt{\\dfrac{2K_{max}}{m}} = \\sqrt{\\dfrac{2 \\times 3.6 \\times 10^{-19}}{9.1 \\times 10^{-31}}} \\approx 8.9 \\times 10^{5}\\) m/s.",
          "Answer: \\(K_{max} = 3.6 \\times 10^{-19}\\) J (2.25 eV), \\(v_{max} \\approx 8.9 \\times 10^{5}\\) m/s.",
        ],
        answer: "K_max = 3.6 × 10⁻¹⁹ J; v_max ≈ 8.9 × 10⁵ m/s",
      },
      selfCheckExample: {
        prompt: "Two beams of the SAME intensity but frequencies \\(\\nu_1 < \\nu_2\\) (both above the threshold) fall in turn on one emitter. Compare their saturation currents and their stopping potentials.",
        steps: [
          "Equal intensity gives the same saturation current for both.",
          "The stopping potential grows with frequency, so the beam of frequency \\(\\nu_2\\) needs the larger (more negative) stopping potential.",
        ],
        answer: "Same saturation current; larger stopping potential for ν₂",
      },
      practiceSet: [
        { prompt: "Why is a quartz window used in the photoelectric tube?", answer: "Quartz lets ultraviolet radiation through to the emitter plate." },
        { prompt: "The collector is made more and more positive. Why does the photocurrent stop rising after a point?", answer: "Every emitted electron is already reaching the collector, so the current is at its saturation value." },
        { prompt: "Name two metals that give photoelectrons only with ultraviolet light.", answer: "Any two of zinc, cadmium and magnesium" },
        { prompt: "On what does the saturation current depend: the intensity or the frequency of the light?", answer: "On the intensity" },
      ],
      pyqExampleId: "11dd0d09-43dd-4a40-9b31-f7e28ad4aa64",
      traps: [
        {
          title: "Diagram and graph without labels",
          body: "In the long answer the diagram and the graph carry marks of their own. Label the emitter C, the collector A, the quartz window, the battery with commutator, the voltmeter and the microammeter; label the graph's axes, the saturation current and \\(-V_0\\).",
        },
        {
          title: "Stopping potential written as positive on the graph",
          body: "The current becomes zero when the collector is NEGATIVE. Mark the point as \\(-V_0\\) on the left of the origin, and write the definition as a negative (retarding) potential.",
        },
        {
          title: "Saturation current tied to frequency",
          body: "For beams of equal intensity the saturation current is the same at every frequency. Intensity moves the flat part of the graph; frequency moves the stopping potential.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpdn-threshold-order",
      name: "Work function and threshold frequency",
      intuition:
        "Every metal holds its free electrons behind a doorstep of a certain height, the work function. A photon must be at least that big to lift an electron over it. A low doorstep needs only a small photon, so a metal with a small work function starts working at a lower frequency.",
      definition:
        "- **Work function \\(\\phi_0\\):** the minimum energy an electron needs to come out of the surface of a metal. It is usually given in electron volt: 1 eV = \\(1.6 \\times 10^{-19}\\) J.\n" +
        "- **Threshold frequency \\(\\nu_0\\):** the minimum frequency of the incident light below which no photoelectrons are emitted, however intense the light. It depends on the metal.\n" +
        "- **The link:** \\(\\phi_0 = h\\nu_0\\), so \\(\\nu_0 = \\dfrac{\\phi_0}{h}\\). A larger work function means a higher threshold frequency.\n" +
        "- Light of photon energy \\(h\\nu\\) emits electrons from a metal only if \\(h\\nu > \\phi_0\\).\n" +
        "- Alkali metals (lithium, sodium, potassium, caesium, rubidium) have small work functions and respond even to visible light; zinc, cadmium and magnesium need ultraviolet.",
      formula: {
        label: "Threshold frequency from work function",
        latex: "\\nu_0 = \\frac{\\phi_0}{h}",
        symbols: [
          { symbol: "\\(\\nu_0\\)", meaning: "threshold frequency of the metal, in hertz" },
          { symbol: "\\(\\phi_0\\)", meaning: "work function, in joule" },
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
        ],
      },
      authoredExample: {
        prompt: "Three metals X, Y and Z have work functions 1.9 eV, 2.8 eV and 4.6 eV. Violet light whose photons carry 3.1 eV falls on each. Which metals emit photoelectrons, and which metal has the highest threshold frequency?",
        steps: [
          "Rule: emission needs \\(h\\nu > \\phi_0\\).",
          "X: \\(3.1 > 1.9\\), emits. Y: \\(3.1 > 2.8\\), emits. Z: \\(3.1 < 4.6\\), no emission.",
          "\\(\\nu_0 = \\phi_0/h\\) grows with \\(\\phi_0\\), so Z, with the largest work function, has the highest threshold frequency.",
        ],
        answer: "X and Y emit; Z has the highest threshold frequency",
      },
      selfCheckExample: {
        prompt: "Metal A has threshold frequency \\(5.5 \\times 10^{14}\\) Hz and metal B has \\(8.0 \\times 10^{14}\\) Hz. Which has the larger work function? Light of frequency \\(6.0 \\times 10^{14}\\) Hz falls on both: which emits?",
        steps: [
          "\\(\\phi_0 = h\\nu_0\\), so B, with the higher threshold frequency, has the larger work function.",
          "\\(6.0 \\times 10^{14}\\) Hz is above A's threshold and below B's, so only A emits.",
        ],
        answer: "B has the larger work function; only A emits",
      },
      practiceSet: [
        { prompt: "One metal has twice the work function of another. Compare their threshold frequencies.", answer: "The first has twice the threshold frequency, since ν₀ = φ₀/h." },
        { prompt: "Express 1 eV in joule.", answer: "1.6 × 10⁻¹⁹ J" },
        { prompt: "Why does sodium give photoelectrons with visible light while zinc does not?", answer: "Sodium's work function, and so its threshold frequency, is much lower than zinc's." },
      ],
      pyqExampleId: "043f9f85-a33a-425c-96c0-34579220476c",
      traps: [
        {
          title: "Lowest threshold picked from the largest work function",
          body: "Threshold frequency rises WITH work function. The metal with the smallest work function has the lowest threshold frequency, so read the numbers before you tick.",
        },
        {
          title: "Threshold frequency defined without its condition",
          body: "Write \"below which no electrons are emitted, however intense the light\". Leaving out the words about intensity makes the definition incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpdn-wave-theory-fails",
      name: "Why the wave theory of light fails",
      intuition:
        "The wave theory pictures light energy spread thinly and evenly over the whole wavefront, like rain falling on a wide field. Each electron would collect only a few drops at a time. The experiment shows something else: one electron gets its whole share at once, and the share depends on colour, not brightness.",
      definition:
        "- In the wave picture light is an electromagnetic wave, and its energy is absorbed **continuously** over the entire wavefront.\n" +
        "- A brighter wave has a larger amplitude, so the wave picture expects more energy for each electron.\n" +
        "- A 'write two reasons' answer needs two DIFFERENT points from the table, each saying what the wave theory expects and what the experiment shows. A third point is a safe extra.\n" +
        "- Einstein's photon picture explains all of them: one photon of energy \\(h\\nu\\) is absorbed by one electron, at once.",
      table: {
        columns: ["Point", "Wave theory expects", "Experiment shows"],
        rows: [
          { cells: ["Maximum kinetic energy", "It should rise with the intensity of light", "It depends only on frequency, not on intensity"] },
          { cells: ["Threshold frequency", "Light of any frequency should emit electrons if it is intense enough", "No emission below ν₀, however intense the light"] },
          { cells: ["Time lag", "An electron needs time (hours or more) to gather enough energy", "Emission is instantaneous, within about 10⁻⁹ s"] },
        ],
        caption: "The same question was set in 2020 and 2026, so learn these three points by heart.",
      },
      selfCheckExample: {
        prompt: "Very dim ultraviolet light falls on a zinc plate and electrons come out at once. Which prediction of the wave theory does this go against, and why?",
        steps: [
          "The wave theory says dim light spreads its energy so thinly that an electron would take a long time to collect enough to escape.",
          "Emission is instantaneous, so the time-lag prediction fails.",
        ],
        answer: "The time-lag prediction: the wave theory expects a delay, but emission is instantaneous",
      },
      practiceSet: [
        { prompt: "In the wave picture, how is light energy absorbed by the electrons of a metal?", answer: "Continuously, spread over the whole wavefront" },
        { prompt: "According to Einstein, does the intensity or the frequency of light decide whether electrons are emitted?", answer: "The frequency" },
        { prompt: "Name three phenomena that the wave theory of light does explain.", answer: "Interference, diffraction and polarisation" },
      ],
      pyqExampleId: "7dec0a0d-c355-4c6b-be34-d8db5e4e1ad7",
      traps: [
        {
          title: "Two reasons that are one",
          body: "\"Brighter light should give faster electrons\" and \"kinetic energy should depend on intensity\" are the same point. Give two different ones, such as the kinetic energy point and the threshold frequency point.",
        },
        {
          title: "Only half of each reason",
          body: "Each reason has two halves: what the wave theory predicts and what is actually seen. Writing only \"there is a threshold frequency\" does not say why waves fail.",
        },
      ],
    },
  ],
};
