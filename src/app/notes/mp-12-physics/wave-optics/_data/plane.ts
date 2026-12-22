import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_WO_PLANE_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Reflection of Plane Waves",
  title: "Refraction of Plane Waves: What Changes and What Does Not",
  oneLineDefinition:
    "When a plane wave crosses into a new medium its speed and wavelength change in the same ratio (sin i/sin r = v₁/v₂ = λ₁/λ₂) but its frequency stays the source's, so the energy of each photon, hν, is unchanged and the intensity depends on how many photons arrive.",
  whyItMatters:
    "2 questions, both from 2026: a one-word answer on which property of light stays the same in refraction, and a written OR question (Q20) in three parts on why the frequency does not change, whether slower light carries less energy, and what decides intensity in the photon picture.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppwo-refraction",
      name: "Speed, wavelength and frequency in refraction",
      intuition:
        "Think of a marching band walking from a road onto sand. Each row slows down and the rows bunch closer, but the drummer still beats at the same rate. Light does the same: in glass it slows and its waves crowd together, yet the number of waves passing each second is fixed by the source.",
      definition:
        "**Huygens' construction for refraction** (plane wavefront AB meets surface PP′ at angle i):\n" +
        "- While B travels BC \\(= v_1\\tau\\) in medium 1, the wavelet from A grows to radius AE \\(= v_2\\tau\\) in medium 2.\n" +
        "- The tangent plane CE from C is the refracted wavefront, at angle r.\n" +
        "- \\(\\sin i = \\dfrac{v_1\\tau}{AC}\\) and \\(\\sin r = \\dfrac{v_2\\tau}{AC}\\), so \\(\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2}\\) (Snell's law), with \\(n = \\dfrac{c}{v}\\).\n" +
        "**What changes:**\n" +
        "- Speed and wavelength change in the same ratio: \\(\\dfrac{\\lambda_1}{\\lambda_2} = \\dfrac{v_1}{v_2}\\). Going into a denser medium both decrease and the wave bends towards the normal.\n" +
        "- **Frequency does not change.** It is set by the source, so \\(\\nu = v/\\lambda\\) is the same in both media.\n" +
        "- In reflection the wave stays in the same medium, so speed, wavelength and frequency all stay the same.",
      formula: {
        label: "Snell's law from the wavelets",
        latex: "\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1}",
      },
      authoredExample: {
        prompt:
          "Light of wavelength 750 nm in air enters a liquid of refractive index 1.25. Find its speed, wavelength and frequency in the liquid. (c = 3 × 10⁸ m/s)",
        steps: [
          "Given: \\(\\lambda_{\\text{air}} = 750\\) nm, \\(n = 1.25\\), \\(c = 3 \\times 10^{8}\\) m/s.",
          "Speed: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^{8}}{1.25} = 2.4 \\times 10^{8}\\) m/s.",
          "Wavelength: \\(\\lambda = \\dfrac{750}{1.25} = 600\\) nm.",
          "Frequency (same as in air): \\(\\nu = \\dfrac{c}{\\lambda_{\\text{air}}} = \\dfrac{3 \\times 10^{8}}{750 \\times 10^{-9}} = 4 \\times 10^{14}\\) Hz.",
        ],
        answer: "2.4 × 10⁸ m/s; 600 nm; 4 × 10¹⁴ Hz",
      },
      selfCheckExample: {
        prompt:
          "A plane wave meets the surface of a medium at an angle of incidence of 30°. In the medium its speed is 0.8 times its speed in air. Find the angle of refraction.",
        steps: [
          "\\(\\sin r = \\sin i \\times \\dfrac{v_2}{v_1} = 0.5 \\times 0.8 = 0.4\\).",
          "\\(r = \\sin^{-1} 0.4 \\approx 23.6^\\circ\\), smaller than i, so the wave bends towards the normal.",
        ],
        answer: "About 23.6°",
      },
      practiceSet: [
        {
          prompt: "Light travels in a medium of refractive index 2. Find its speed there. (c = 3 × 10⁸ m/s)",
          answer: "1.5 × 10⁸ m/s",
        },
        {
          prompt: "Light passes from glass into air. Does its wavelength increase or decrease?",
          answer: "It increases, because its speed increases and its frequency stays the same",
        },
        {
          prompt: "In Huygens' construction for refraction, what is the radius of the wavelet drawn from A in the second medium?",
          answer: "\\(v_2\\tau\\), the distance light covers in the second medium in the time B takes to reach the surface",
        },
      ],
      pyqExampleId: "e5b8f531-e092-4f5e-8f9b-6ecbc5aaa1c7",
      traps: [
        {
          title: "Wavelength stays the same",
          body: "In refraction the WAVELENGTH changes with the speed. Only the frequency is fixed. Write \"frequency\" when a blank asks what stays unchanged.",
        },
        {
          title: "Same radius for both wavelets",
          body: "In the refraction proof the wavelet in medium 2 has radius \\(v_2\\tau\\), not \\(v_1\\tau\\). Equal radii belong to the reflection proof only.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppwo-photons",
      name: "Energy and intensity: wave picture and photon picture",
      intuition:
        "A slower wave is not a weaker wave. A wave's energy sits in how big its swings are, not in how fast it moves. In the photon picture each packet of light carries energy fixed by its frequency, and since refraction does not change the frequency, each photon keeps its energy.",
      definition:
        "- **Why the frequency is unchanged:** atoms of the medium behave like oscillators. The incident light forces them to oscillate at its own frequency, and an oscillating charge gives out light of that same frequency. So reflected and refracted light have the incident frequency.\n" +
        "- **Wave picture:** the energy carried depends on the **amplitude** of the wave, not its speed; intensity \\(\\propto\\) (amplitude)².\n" +
        "- **Photon picture:** each photon has energy \\(E = h\\nu\\). For light of a given frequency, intensity is decided by the **number of photons crossing unit area per unit time**.\n" +
        "- So light slowing down in a denser medium does not mean each photon has less energy.",
      formula: {
        label: "Energy of one photon",
        latex: "E = h\\nu = \\frac{hc}{\\lambda_{\\text{vacuum}}}",
        symbols: [
          { symbol: "\\(h\\)", meaning: "Planck's constant, 6.63 × 10⁻³⁴ J s" },
          { symbol: "\\(\\nu\\)", meaning: "frequency of the light, the same in every medium" },
        ],
      },
      authoredExample: {
        prompt:
          "Light of wavelength 400 nm in air enters glass of refractive index 1.6. Find the energy of one photon in air and in the glass. (h = 6.63 × 10⁻³⁴ J s, c = 3 × 10⁸ m/s)",
        steps: [
          "Frequency: \\(\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^{8}}{400 \\times 10^{-9}} = 7.5 \\times 10^{14}\\) Hz.",
          "In air: \\(E = h\\nu = 6.63 \\times 10^{-34} \\times 7.5 \\times 10^{14} \\approx 4.97 \\times 10^{-19}\\) J.",
          "In glass the wavelength becomes \\(400/1.6 = 250\\) nm, but \\(\\nu\\) is still \\(7.5 \\times 10^{14}\\) Hz.",
          "So \\(E = h\\nu\\) is still \\(4.97 \\times 10^{-19}\\) J.",
        ],
        answer: "About 4.97 × 10⁻¹⁹ J in both",
      },
      selfCheckExample: {
        prompt:
          "The intensity of a beam of green light is doubled without changing its colour. What happens to the energy of each photon and to the number of photons crossing unit area each second?",
        steps: [
          "Same colour means same frequency, so \\(E = h\\nu\\) per photon is unchanged.",
          "Intensity is set by the number of photons per unit area per unit time, so that number doubles.",
        ],
        answer: "Energy per photon unchanged; number of photons doubles",
      },
      practiceSet: [
        { prompt: "The amplitude of a light wave is doubled. By what factor does its intensity change?", answer: "4 times" },
        {
          prompt: "Two beams of the same colour: three times as many photons cross unit area per second in beam X as in beam Y. Find the ratio of their intensities.",
          answer: "3 : 1",
        },
        { prompt: "Which property of light decides the energy of one photon?", answer: "Its frequency, through E = hν" },
      ],
      pyqExampleId: "76e78c72-9a2e-4e98-8308-adce6541188c",
      traps: [
        {
          title: "Slower light has less energy",
          body: "Speed does not decide energy. In the wave picture it is the amplitude; in the photon picture each photon has hν, and ν does not change on refraction.",
        },
        {
          title: "Using the medium's wavelength in hc/λ",
          body: "Inside glass the wavelength is shorter, but the photon's energy is NOT larger. Use the frequency, or the wavelength in vacuum, in \\(E = hc/\\lambda\\).",
        },
      ],
    },
  ],
};
