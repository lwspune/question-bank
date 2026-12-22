import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_DN_MATTER_NOTE: SubtopicNote = {
  subtopicName: "Wave Nature of Matter",
  title: "Matter Waves: de Broglie Wavelength and Accelerated Electrons",
  oneLineDefinition:
    "A moving particle of momentum p has a matter wave of wavelength λ = h/p = h/mv; for an electron accelerated through V volt this becomes about 1.227/√V nm, and for everyday objects λ is far too small to measure.",
  whyItMatters:
    "4 questions: two from 2020, one from 2023 and one from 2026. The objective parts were numericals: the de Broglie wavelength of an electron accelerated through 100 V (2023, an MCQ) and of a 0.10 kg body moving at 10 m/s (2026, a blank). The 2020 paper, set on the old syllabus, asked the aim of the Davisson and Germer experiment and a statement of Heisenberg's uncertainty principle; the present NCERT book teaches neither.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpdn-matter-wavelength",
      name: "The de Broglie relation",
      intuition:
        "If light, a wave, can behave like a stream of particles, perhaps particles can behave like waves. De Broglie said yes in 1924 and gave the size of the wave: Planck's constant divided by the momentum. Planck's constant is so tiny that only very light particles, like electrons, get a wavelength big enough to notice.",
      definition:
        "- **Matter wave (de Broglie wave):** the wave that goes with a moving material particle such as an electron or a proton.\n" +
        "- **de Broglie relation:** \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv}\\), where m is the mass and v the speed of the particle.\n" +
        "- λ is a wave quantity and p a particle quantity, so the relation itself shows the dual nature of matter.\n" +
        "- A heavier or faster particle has a SHORTER wavelength: \\(\\lambda \\propto \\dfrac{1}{p}\\).\n" +
        "- For a photon, \\(p = h\\nu/c\\), so \\(h/p = c/\\nu\\): its de Broglie wavelength equals the wavelength of the light.\n" +
        "- For a ball or a car, λ is around \\(10^{-34}\\) m, far beyond any measurement, so everyday objects show no wave behaviour. For electrons it is comparable with X-ray wavelengths.",
      formula: {
        label: "de Broglie wavelength",
        latex: "\\lambda = \\frac{h}{p} = \\frac{h}{mv}",
        symbols: [
          { symbol: "\\(\\lambda\\)", meaning: "de Broglie wavelength, in metre" },
          { symbol: "\\(p\\)", meaning: "momentum of the particle, in kg m/s" },
          { symbol: "\\(m\\)", meaning: "mass of the particle, in kg" },
          { symbol: "\\(v\\)", meaning: "speed of the particle, in m/s" },
        ],
      },
      authoredExample: {
        prompt: "An electron has a de Broglie wavelength of 0.20 nm. Find its momentum and its speed. (\\(h = 6.63 \\times 10^{-34}\\) J s, \\(m = 9.1 \\times 10^{-31}\\) kg)",
        steps: [
          "Given: \\(\\lambda = 0.20\\) nm \\(= 2.0 \\times 10^{-10}\\) m.",
          "Formula: \\(p = \\dfrac{h}{\\lambda}\\) and \\(v = \\dfrac{p}{m}\\).",
          "Substitution: \\(p = \\dfrac{6.63 \\times 10^{-34}}{2.0 \\times 10^{-10}} \\approx 3.32 \\times 10^{-24}\\) kg m/s.",
          "\\(v = \\dfrac{3.32 \\times 10^{-24}}{9.1 \\times 10^{-31}} \\approx 3.6 \\times 10^{6}\\) m/s.",
        ],
        answer: "p ≈ 3.32 × 10⁻²⁴ kg m/s; v ≈ 3.6 × 10⁶ m/s",
      },
      selfCheckExample: {
        prompt: "An electron and an alpha particle have the same momentum. Compare their de Broglie wavelengths. Then the speed of the electron is tripled: what happens to its wavelength?",
        steps: [
          "\\(\\lambda = h/p\\) depends only on momentum, so equal momenta give equal wavelengths.",
          "Tripling the speed triples the momentum, so the wavelength becomes one third.",
        ],
        answer: "Equal wavelengths; the electron's wavelength becomes one third",
      },
      practiceSet: [
        { prompt: "The momentum of a particle is doubled. What happens to its de Broglie wavelength?", answer: "It is halved." },
        { prompt: "Why does a moving car show no wave behaviour?", answer: "Its de Broglie wavelength is so small that it cannot be measured." },
        { prompt: "A photon and an electron have the same de Broglie wavelength. Which has the larger momentum?", answer: "Neither: equal wavelengths mean equal momenta, since p = h/λ." },
        { prompt: "Who proposed matter waves, and in which year?", answer: "Louis de Broglie, in 1924" },
      ],
      pyqExampleId: "774f5552-2554-4d2b-815a-39b458ffe020",
      traps: [
        {
          title: "Mass left in gram",
          body: "Put the mass in kilogram: a 150 g ball is 0.150 kg. A mass in gram makes the wavelength 1000 times too small.",
        },
        {
          title: "Relation turned upside down",
          body: "λ = h/p, not p/h. A larger momentum gives a SHORTER wavelength.",
        },
        {
          title: "Matter waves taken as electromagnetic",
          body: "A matter wave goes with any moving particle, charged or neutral, and λ = h/mv has no charge in it. It is not a wave of electric and magnetic fields.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpdn-electron-through-v",
      name: "Electron accelerated through a potential difference",
      intuition:
        "Accelerating an electron through V volt hands it a kinetic energy of eV. More voltage means more momentum and a shorter wave, but the wavelength shrinks only with the square root, so four times the voltage only halves it.",
      definition:
        "- 2023 asked this as an MCQ. The present NCERT book does not print the shortcut \\(1.227/\\sqrt{V}\\); it follows from \\(\\lambda = h/p\\) in four lines:\n" +
        "- A charge e accelerated through V gains kinetic energy \\(K = eV\\).\n" +
        "- \\(K = \\dfrac{p^2}{2m}\\), so \\(p = \\sqrt{2mK} = \\sqrt{2meV}\\).\n" +
        "- \\(\\lambda = \\dfrac{h}{p} = \\dfrac{h}{\\sqrt{2meV}}\\).\n" +
        "- Putting in h, m and e for an electron gives \\(\\lambda = \\dfrac{1.227}{\\sqrt{V}}\\) nm, with V in volt.\n" +
        "- So \\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\). The shortcut is for ELECTRONS only; for a proton use \\(h/\\sqrt{2mqV}\\) with its own mass and charge.",
      formula: {
        label: "Wavelength of an electron accelerated through V",
        latex: "\\lambda = \\frac{h}{\\sqrt{2meV}} \\approx \\frac{1.227}{\\sqrt{V}}\\ \\text{nm}",
        symbols: [
          { symbol: "\\(V\\)", meaning: "accelerating potential difference, in volt" },
          { symbol: "\\(m\\)", meaning: "mass of the electron" },
          { symbol: "\\(e\\)", meaning: "charge of the electron" },
        ],
      },
      authoredExample: {
        prompt: "Find the de Broglie wavelength of an electron accelerated from rest through 625 V.",
        steps: [
          "Given: \\(V = 625\\) V.",
          "Formula: \\(\\lambda = \\dfrac{1.227}{\\sqrt{V}}\\) nm.",
          "Substitution: \\(\\lambda = \\dfrac{1.227}{\\sqrt{625}} = \\dfrac{1.227}{25}\\) nm.",
          "Answer: \\(\\lambda \\approx 0.049\\) nm \\(= 4.9 \\times 10^{-11}\\) m.",
        ],
        answer: "About 0.049 nm",
      },
      selfCheckExample: {
        prompt: "The accelerating voltage on an electron is raised from 50 V to 200 V. By what factor does its de Broglie wavelength change?",
        steps: [
          "\\(\\lambda \\propto \\dfrac{1}{\\sqrt{V}}\\), and the voltage becomes 4 times as large.",
          "\\(\\sqrt{4} = 2\\), so the wavelength becomes half.",
        ],
        answer: "It is halved",
      },
      practiceSet: [
        { prompt: "Find the de Broglie wavelength of an electron accelerated through 36 V.", answer: "λ = 1.227/√36 = 1.227/6 ≈ 0.205 nm" },
        { prompt: "What accelerating potential gives an electron a de Broglie wavelength of 0.0409 nm?", answer: "√V = 1.227/0.0409 = 30, so V = 900 V" },
        { prompt: "An electron and a proton are accelerated through the same potential difference. Which has the shorter de Broglie wavelength?", answer: "The proton: same charge, so same kinetic energy, but its larger mass gives it a larger momentum." },
      ],
      pyqExampleId: "5b3dc695-3c7b-4c84-b579-c42e087fb64f",
      traps: [
        {
          title: "Square root forgotten",
          body: "λ goes as \\(1/\\sqrt{V}\\), not \\(1/V\\). Four times the voltage halves the wavelength; it does not make it a quarter.",
        },
        {
          title: "The 1.227 shortcut used for a proton",
          body: "1.227/√V nm holds only for an electron. For any other particle use \\(\\lambda = h/\\sqrt{2mqV}\\).",
        },
        {
          title: "Unit of the answer",
          body: "1.227/√V gives nanometre. In an MCQ, options often differ by a factor of ten, so check the decimal point before you tick.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpdn-old-syllabus",
      name: "Davisson and Germer, and the uncertainty principle",
      intuition:
        "The 2020 paper was set on the old RBSE syllabus, which still had two topics the present NCERT book has dropped. Give them a short, clean answer if they come, but spend your main time on the rest of the chapter.",
      definition:
        "- **Davisson and Germer experiment (1927):** a beam of electrons was directed at a nickel crystal, and the scattered electrons showed a diffraction pattern, which only a wave can give. The measured wavelength agreed with the de Broglie wavelength \\(\\lambda = h/p\\), so the experiment verified the wave nature of electrons.\n" +
        "- **Heisenberg's uncertainty principle:** the position and the momentum of a particle cannot both be measured at the same time with unlimited accuracy. The product of the two uncertainties is at least of the order of Planck's constant: \\(\\Delta x\\,\\Delta p \\ge \\dfrac{h}{4\\pi}\\).\n" +
        "- Both came only in the 2020 paper here; the present NCERT book teaches neither.",
      table: {
        columns: ["Topic", "What a full answer says"],
        rows: [
          { cells: ["Aim of Davisson and Germer", "To verify experimentally that electrons have a wave nature (matter waves)"] },
          { cells: ["What they did", "Fired electrons at a nickel crystal and measured the scattered electrons at different angles"] },
          { cells: ["What they found", "A diffraction pattern, with a wavelength agreeing with λ = h/p"] },
          {
            cells: ["Heisenberg's uncertainty principle", "Position and momentum cannot both be known exactly at once; Δx Δp ≥ h/4π"],
            pyqExampleId: "aafe2fc1-6b3c-4936-95ac-fbc7e8ecf9d0",
            noteAmber: "Board 2020 asked for a statement of the principle.",
          },
        ],
        caption: "Both topics came from the 2020 paper on the old syllabus.",
      },
      selfCheckExample: {
        prompt: "Electrons fired at a crystal give a diffraction pattern on a screen. What does this show about electrons?",
        steps: ["Diffraction is a property of waves, so the pattern shows that moving electrons behave as waves."],
        answer: "Electrons have a wave nature",
      },
      practiceSet: [
        { prompt: "If the position of an electron could be known exactly, what would follow for its momentum?", answer: "Its momentum would be completely uncertain." },
        { prompt: "Which crystal did Davisson and Germer use?", answer: "A nickel crystal" },
      ],
      pyqExampleId: "985c8ae0-4aa5-47d0-8f7c-eee1e9d888b0",
      traps: [
        {
          title: "Aim written as the result",
          body: "\"What was the aim\" wants the purpose: to verify the wave nature of electrons. Describing the apparatus alone does not answer it.",
        },
      ],
    },
  ],
};
