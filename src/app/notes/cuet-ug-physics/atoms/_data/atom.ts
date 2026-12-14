import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_AT_ATOM_NOTE: SubtopicNote = {
  subtopicName: "Rutherford's Model, Bohr's Model and Hydrogen Spectra",
  title: "Rutherford's Model, Bohr's Model and Hydrogen Spectra",
  oneLineDefinition:
    "Rutherford's nuclear atom from alpha scattering, Bohr's quantised orbits with their radius, speed and energy, and the line spectrum of hydrogen.",
  whyItMatters:
    "This page has all 10 of the chapter's questions. Three test Bohr's postulates and how radius, speed and energy depend on n, including a jump of angular momentum after absorbing 12.09 eV. Two compare an electron's kinetic, potential and total energy. Four are on spectra: the number of lines, the series in order and by formula, and an excitation energy. One is on the distance of closest approach.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpat-rutherford",
      name: "Alpha scattering and the nuclear atom",
      intuition:
        "Rutherford fired alpha particles at thin gold foil. Most passed straight through, but a few bounced almost straight back, so the atom's positive charge and nearly all its mass must sit in a tiny nucleus. A head-on alpha particle slows as it climbs the nucleus's repulsion, stops, and turns back.",
      definition:
        "- Most of the atom is empty space; the nucleus is about \\(10^{-15}\\) m across, the atom about \\(10^{-10}\\) m.\n" +
        "- **Distance of closest approach** (head-on): all kinetic energy becomes potential energy, \\(K = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{(2e)(Ze)}{r_0}\\).\n" +
        "- So \\(r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^{2}}{K}\\): proportional to Z, inversely to K, so \\(r_0 \\propto \\dfrac{1}{v^{2}}\\).\n" +
        "- **Impact parameter**: the perpendicular distance of the alpha's path from the nucleus; a smaller one gives a larger scattering angle.",
      formula: {
        label: "Closest approach",
        latex: "r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2Ze^{2}}{K}, \\qquad K = \\tfrac12 mv^{2}",
      },
      authoredExample: {
        prompt: "The kinetic energy of an alpha particle aimed head-on at a nucleus is doubled. What happens to the distance of closest approach?",
        steps: ["\\(r_0 \\propto \\dfrac{1}{K}\\), so it halves."],
        answer: "It halves",
      },
      selfCheckExample: {
        prompt: "What does the bouncing back of a few alpha particles show?",
        steps: ["Only a heavy, concentrated positive charge could turn them right round."],
        answer: "The positive charge and mass are concentrated in a tiny nucleus",
      },
      practiceSet: [
        { prompt: "Why do most alpha particles pass straight through gold foil?", answer: "The atom is mostly empty space" },
        { prompt: "The target is changed to one of twice the atomic number. How does r₀ change at the same energy?", answer: "It doubles" },
        { prompt: "Does a smaller impact parameter give a larger or smaller scattering angle?", answer: "Larger" },
      ],
      pyqExampleId: "921d0f9f-3501-45d3-bedc-a6fbcf298d84",
      traps: [
        {
          title: "Proportional to 1/v², not 1/v",
          body: "\\(r_0 \\propto 1/K\\) and \\(K \\propto v^{2}\\), so \\(r_0 \\propto v^{-2}\\). It GROWS with the nuclear charge Ze.",
        },
        {
          title: "The alpha particle's charge is 2e",
          body: "Leaving out the 2 in the potential energy halves the closest-approach distance.",
        },
        {
          title: "Most alpha particles go straight through",
          body: "Only a very few are turned back. A large share bouncing back would mean a large nucleus, which is what Rutherford ruled out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpat-bohr",
      name: "Bohr's postulates and how orbits depend on n",
      intuition:
        "Bohr kept the electron in circular orbits but allowed only those whose angular momentum is a whole number of h/2π. In those orbits it does not radiate. Outer orbits are larger and slower, and their electrons are less tightly bound.",
      definition:
        "- **Postulates**: stable orbits radiate nothing; angular momentum \\(mvr = n\\dfrac{h}{2\\pi}\\); a jump between orbits emits or absorbs a photon \\(h\\nu = E_i - E_f\\).\n" +
        "- Radius \\(r_n = 0.53\\,n^{2}\\) Å, so \\(r \\propto n^{2}\\).\n" +
        "- Speed \\(v_n \\propto \\dfrac{1}{n}\\) (\\(2.2 \\times 10^{6}/n\\) m/s).\n" +
        "- Energy \\(E_n = -\\dfrac{13.6}{n^{2}}\\) eV, so \\(|E| \\propto \\dfrac{1}{n^{2}}\\).\n" +
        "- Ground state n = 1; first excited n = 2; the k-th excited state is n = k + 1.",
      formula: {
        label: "Bohr orbits",
        latex: "mvr = \\frac{nh}{2\\pi}, \\qquad r_n \\propto n^{2}, \\qquad v_n \\propto \\frac{1}{n}, \\qquad E_n = -\\frac{13.6}{n^{2}}\\ \\text{eV}",
      },
      authoredExample: {
        prompt: "An electron in hydrogen goes from n = 1 to n = 2. By what factor do its orbit radius and speed change?",
        steps: ["\\(r \\propto n^{2}\\): 4 times larger. \\(v \\propto 1/n\\): half as fast."],
        answer: "Radius ×4, speed ×½",
      },
      selfCheckExample: {
        prompt: "How much energy lifts an electron in hydrogen from n = 1 to n = 2?",
        steps: ["\\(E_2 - E_1 = -3.4 - (-13.6) = 10.2\\) eV."],
        answer: "10.2 eV",
      },
      practiceSet: [
        { prompt: "Which quantity is an integer multiple of h/2π in Bohr's model?", answer: "The angular momentum" },
        { prompt: "What is the energy of hydrogen's electron in n = 3?", answer: "−1.51 eV" },
        { prompt: "Which n is the second excited state?", answer: "n = 3" },
        { prompt: "What is the ionisation energy of hydrogen in its ground state?", answer: "13.6 eV" },
      ],
      pyqExampleId: "c7ac8bf7-d9c4-4273-ad7d-02170a1b7dac",
      traps: [
        {
          title: "Radius goes as n², not n",
          body: "\\(r \\propto n^{2}\\) while \\(v \\propto 1/n\\). A statement that r is proportional to n is false.",
        },
        {
          title: "Excited-state numbering starts at n = 2",
          body: "The first excited state is n = 2, the third is n = 4. Off-by-one here changes every later count.",
        },
        {
          title: "Find the new n from the energy first",
          body: "Add the absorbed energy to −13.6 eV and match the result to \\(-13.6/n^{2}\\). Only then count the change in nh/2π.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpat-energy",
      name: "Kinetic, potential and total energy of an orbit",
      intuition:
        "The electron is held by the nucleus's attraction, so its potential energy is negative and its total energy is negative too: it is bound. The kinetic energy is exactly half the size of the potential energy, so the three are tied together.",
      definition:
        "- \\(K = \\dfrac{ke^{2}}{2r}\\), \\(U = -\\dfrac{ke^{2}}{r}\\), \\(E = K + U = -\\dfrac{ke^{2}}{2r}\\).\n" +
        "- So \\(U = -2K\\) and \\(E = -K\\).\n" +
        "- In the ground state of hydrogen: K = 13.6 eV, U = −27.2 eV, E = −13.6 eV.\n" +
        "- Going to a larger orbit: U and E increase (become less negative), K decreases.",
      formula: {
        label: "Orbit energies",
        latex: "U = -2K, \\qquad E = -K",
      },
      authoredExample: {
        prompt: "The total energy of an electron in some orbit is −3.4 eV. Find its kinetic and potential energy.",
        steps: ["\\(K = -E = 3.4\\) eV; \\(U = -2K = -6.8\\) eV."],
        answer: "K = 3.4 eV, U = −6.8 eV",
      },
      selfCheckExample: {
        prompt: "As the electron moves to a larger orbit, does its kinetic energy rise or fall?",
        steps: ["\\(K = ke^{2}/2r\\) falls as r grows."],
        answer: "It falls",
      },
      practiceSet: [
        { prompt: "What is the potential energy of hydrogen's electron in the ground state?", answer: "−27.2 eV" },
        { prompt: "Is the total energy of a bound electron positive or negative?", answer: "Negative" },
        { prompt: "As r increases, does the potential energy increase or decrease?", answer: "It increases (becomes less negative)" },
      ],
      pyqExampleId: "9ac8624a-bbd9-41e2-b2bc-d849e5bed7ac",
      traps: [
        {
          title: "Less negative means larger",
          body: "Going from −27.2 eV to −6.8 eV is an INCREASE in potential energy. Larger orbits have higher U and E.",
        },
        {
          title: "U = −2K, E = −K",
          body: "Potential energy is twice the kinetic energy in size, with a minus sign; total energy is minus the kinetic. Swapping 2 and 1 gives the trap option.",
        },
        {
          title: "Kinetic energy falls as potential energy rises",
          body: "In a bigger orbit K goes down while U and E go up. They do not move together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpat-spectra",
      name: "The hydrogen spectrum and its series",
      intuition:
        "Each line of hydrogen's spectrum is one jump of the electron down from a higher level to a lower one. Grouping the lines by the level they land on gives the series: Lyman for jumps to n = 1, Balmer to n = 2, and so on.",
      definition:
        "- Wave number \\(\\bar\\nu = \\dfrac{1}{\\lambda} = R\\left(\\dfrac{1}{n_1^{2}} - \\dfrac{1}{n_2^{2}}\\right)\\), with \\(n_2 > n_1\\), \\(R = 1.097 \\times 10^{7}\\ \\text{m}^{-1}\\).\n" +
        "- **Series** by the lower level \\(n_1\\): Lyman 1 (ultraviolet), Balmer 2 (visible), Paschen 3, Brackett 4 and Pfund 5 (all infrared).\n" +
        "- Shortest line of a series (\\(n_2 \\to \\infty\\)): \\(\\lambda = \\dfrac{n_1^{2}}{R}\\), longer for a higher \\(n_1\\).\n" +
        "- From level n down to the ground state, the number of possible lines is \\(\\dfrac{n(n - 1)}{2}\\).\n" +
        "- Energy of a line: \\(E = \\dfrac{hc}{\\lambda}\\); \\(E\\ (\\text{eV}) \\approx \\dfrac{12400}{\\lambda\\ (\\text{Å})}\\). The first line of an element gives its first excitation energy.",
      formula: {
        label: "Rydberg formula",
        latex: "\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^{2}} - \\frac{1}{n_2^{2}}\\right), \\qquad N_{\\text{lines}} = \\frac{n(n - 1)}{2}",
      },
      authoredExample: {
        prompt: "Find the wavelength of the first Balmer line (n = 3 to n = 2).",
        steps: [
          "\\(\\dfrac{1}{\\lambda} = R\\left(\\dfrac14 - \\dfrac19\\right) = \\dfrac{5R}{36}\\).",
          "\\(\\lambda = \\dfrac{36}{5 \\times 1.097 \\times 10^{7}} \\approx 6.56 \\times 10^{-7}\\ \\text{m}\\) = 656 nm, red light.",
        ],
        answer: "About 656 nm",
      },
      selfCheckExample: {
        prompt: "An electron falls to the ground state from n = 3. How many different lines can appear?",
        steps: ["\\(\\dfrac{n(n - 1)}{2} = \\dfrac{3 \\times 2}{2} = 3\\)."],
        answer: "3",
      },
      practiceSet: [
        { prompt: "Which series lies in the visible region?", answer: "Balmer" },
        { prompt: "Which series has the shortest wavelengths of all?", answer: "Lyman" },
        { prompt: "Paschen lines end on which level?", answer: "n = 3" },
        { prompt: "A line has wavelength 6200 Å. What photon energy is that?", answer: "About 2 eV" },
      ],
      pyqExampleId: "a09b5061-ae1b-40ee-87fa-ca975e158909",
      traps: [
        {
          title: "Series by the LOWER level",
          body: "Lyman 1, Balmer 2, Paschen 3, Brackett 4, Pfund 5. Mixing Balmer and Paschen in a matching question is the usual slip.",
        },
        {
          title: "Count all pairs, not just steps of one",
          body: "From n = 5 the electron can jump between any two of the five levels: \\(5 \\times 4/2 = 10\\) lines, not 4.",
        },
        {
          title: "Higher n₁, longer shortest line",
          body: "The shortest wavelength of a series is \\(n_1^{2}/R\\), so Pfund's is the longest and Lyman's the shortest.",
        },
      ],
    },
  ],
};
