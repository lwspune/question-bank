import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AT_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model of the Hydrogen Atom",
  title: "Bohr Model of the Hydrogen Atom",
  oneLineDefinition:
    "Bohr's electron moves without radiating only in stable orbits where mvr = nh/2π; in hydrogen the radii are r_n = n²r₀ (r₀ = 0.53 Å), the energies E_n = −13.6/n² eV, K = −U/2, and an electron jumping between orbits emits or absorbs hν = E_i − E_f.",
  whyItMatters:
    "4 questions: one from 2025 and three from 2026. Short answers ask Bohr's stable orbits (2025) and the ionisation energy of hydrogen (2026). The MCQs ask the radius of the second orbit (2026) and how kinetic and potential energy compare in an orbit (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpat-postulates",
      name: "Bohr's postulates and stable orbits",
      intuition:
        "By old physics a circling electron should radiate, spiral in and crash into the nucleus. Bohr simply declared that some orbits are allowed and quiet, picked out by a rule on angular momentum, and that light comes only when the electron jumps between them.",
      definition:
        "- **Stable (stationary) orbits:** the electron revolves in certain orbits without radiating energy.\n" +
        "- **Quantum condition:** in these orbits the angular momentum is a whole multiple of \\(h/2\\pi\\): \\(mvr = \\dfrac{nh}{2\\pi}\\), n = 1, 2, 3, ...\n" +
        "- **Frequency condition:** a jump from energy \\(E_i\\) to \\(E_f\\) emits (or absorbs) one photon with \\(h\\nu = E_i - E_f\\).\n" +
        "- The centripetal force is the Coulomb attraction: \\(\\dfrac{mv^2}{r} = \\dfrac{ke^2}{r^2}\\).",
      formula: { label: "Bohr's quantum condition", latex: "mvr = \\frac{nh}{2\\pi}" },
      authoredExample: {
        prompt: "Find the angular momentum of an electron in the third Bohr orbit (h = 6.63 × 10⁻³⁴ J s).",
        steps: ["\\(L = \\dfrac{3h}{2\\pi} = \\dfrac{3 \\times 6.63 \\times 10^{-34}}{6.28} \\approx 3.17 \\times 10^{-34}\\) J s."],
        answer: "About 3.17 × 10⁻³⁴ J s",
      },
      selfCheckExample: {
        prompt: "An electron jumps from a level of −1.51 eV to one of −3.4 eV. Find the energy of the photon emitted.",
        steps: ["\\(h\\nu = -1.51 - (-3.4) = 1.89\\) eV."],
        answer: "1.89 eV",
      },
      practiceSet: [
        { prompt: "Does an electron radiate energy while in a stable orbit?", answer: "No" },
        { prompt: "State Bohr's quantum condition.", answer: "mvr = nh/2π" },
      ],
      pyqExampleId: "ee34bbed-f080-4d36-a07f-65231a1ea565",
      traps: [
        {
          title: "Angular momentum nh",
          body: "The allowed angular momenta are n × h/2π, not n × h.",
        },
        {
          title: "Radiation in a stable orbit",
          body: "Light is emitted only during a JUMP between orbits, never while the electron stays in one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpat-orbit-results",
      name: "Radius, energy and ionisation energy",
      intuition:
        "Outer orbits are much larger and much less tightly bound. The energies are negative because the electron is trapped; pulling it out to the edge, where energy is zero, takes 13.6 eV from the ground state.",
      definition:
        "- **Radius:** \\(r_n = n^2 r_0\\), \\(r_0 = 0.53\\) Å (Bohr radius). Second orbit \\(4r_0\\), third \\(9r_0\\).\n" +
        "- **Energy:** \\(E_n = -\\dfrac{13.6}{n^2}\\) eV: −13.6, −3.4, −1.51 eV for n = 1, 2, 3.\n" +
        "- **Energies in an orbit:** \\(K = \\dfrac{ke^2}{2r}\\), \\(U = -\\dfrac{ke^2}{r}\\), \\(E = -\\dfrac{ke^2}{2r}\\). So \\(K = -\\dfrac{U}{2}\\) and \\(E = -K = \\dfrac{U}{2}\\).\n" +
        "- **Ionisation energy:** the least energy to remove an electron from the ground state to n = ∞: **13.6 eV** for hydrogen. Ionisation potential 13.6 V.\n" +
        "- Speed \\(v_n \\propto \\dfrac{1}{n}\\).",
      formula: { label: "Bohr orbit radius and energy", latex: "r_n = n^2 r_0, \\qquad E_n = -\\frac{13.6}{n^2}\\ \\text{eV}" },
      authoredExample: {
        prompt: "Find the radius and the energy of the third orbit of hydrogen, and the energy needed to ionise an atom from that orbit.",
        steps: [
          "\\(r_3 = 9 \\times 0.53 = 4.77\\) Å.",
          "\\(E_3 = -\\dfrac{13.6}{9} \\approx -1.51\\) eV, so 1.51 eV ionises it from there.",
        ],
        answer: "4.77 Å; −1.51 eV; 1.51 eV",
      },
      selfCheckExample: {
        prompt: "In a Bohr orbit the kinetic energy is 3.4 eV. Find the potential and total energies.",
        steps: ["\\(U = -2K = -6.8\\) eV; \\(E = -K = -3.4\\) eV."],
        answer: "U = −6.8 eV; E = −3.4 eV",
      },
      practiceSet: [
        { prompt: "What is the ionisation energy of hydrogen?", answer: "13.6 eV" },
        { prompt: "What is the radius of the second orbit in terms of the first, r₀?", answer: "4r₀" },
      ],
      pyqExampleId: "59728672-04b6-4673-98ba-ea17c722c8bd",
      traps: [
        {
          title: "Radius proportional to n",
          body: "r ∝ n²: the second orbit is four times the first, not twice.",
        },
        {
          title: "Sign of K and U",
          body: "K is positive and U negative, with K = −U/2. The total energy is negative and equals −K.",
        },
        {
          title: "Ionisation energy as −13.6 eV",
          body: "The ground-state ENERGY is −13.6 eV; the ionisation ENERGY needed is +13.6 eV.",
        },
      ],
    },
  ],
};
