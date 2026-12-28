import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Chemistry, Ch. 2 Structure of Atom. Checked against the
 * NCERT text (the book's own wording, trimmed). Class 11 has no board papers,
 * so no most asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Chemistry",
  subjectRoute: "chemistry",
  chapterName: "Structure of Atom",
  chapterSlug: "structure-of-atom",
  source: "NCERT Chemistry Part I (CBSE Class 11), Chapter 2",
  keyPoints: [
    {
      term: "Electron",
      text: "**Cathode rays** travel from cathode to anode, behave as **negatively charged** particles (electrons) and do not depend on the electrode material or the gas. **Thomson** measured **e/me = 1.758820 × 10¹¹ C kg-1**. **Millikan's oil drop** experiment gave the charge: **-1.602176 × 10-19 C**; electron mass 9.1094 × 10-31 kg.",
    },
    {
      term: "Proton and neutron",
      text: "**Canal rays** carry positive particles whose mass depends on the gas; the smallest, from hydrogen, is the **proton**. **Chadwick** (1932) found the **neutron** by bombarding beryllium with α-particles: neutral, mass slightly more than a proton.",
    },
    {
      term: "Thomson and Rutherford models",
      text: "**Thomson** (1898): a sphere of uniform positive charge with electrons embedded (**plum pudding**). **Rutherford's α-scattering** on gold foil: most passed straight, a few deflected, very few bounced back. So most of the atom is **empty**, and positive charge and most mass sit in a tiny **nucleus** (atom ~10-10 m, nucleus ~10-15 m), with electrons in orbits.",
    },
    {
      term: "Atomic number, isotopes and isobars",
      text: "**Atomic number Z** = protons = electrons in a neutral atom. **Mass number A** = protons + neutrons (**nucleons**). **Isotopes:** same Z, different A (differ in neutrons; similar chemistry). **Isobars:** same A, different Z (e.g. 14C and 14N).",
    },
    {
      term: "Drawbacks of Rutherford model",
      text: "A revolving electron is accelerating, so by electromagnetic theory it should **radiate energy** and spiral into the nucleus (in about 10-8 s); the model cannot explain the **stability** of the atom. It also says nothing about the distribution and energies of electrons.",
    },
    {
      term: "Electromagnetic radiation",
      text: "Wave nature: **c = νλ**, wavenumber ν̄ = 1/λ. Not explained by the wave picture: **black body radiation** and the **photoelectric effect**. **Planck** (1900): energy is emitted or absorbed in discrete **quanta**, **E = hν** (h = 6.626 × 10-34 J s). A black body emits and absorbs all frequencies; its radiation depends only on temperature.",
    },
    {
      term: "Photoelectric effect",
      text: "Electrons are ejected **instantly** when light above a **threshold frequency ν0** strikes a metal. The **number** of electrons depends on **intensity**; their **kinetic energy** depends on **frequency**, not brightness. **Einstein** (1905): hν = hν0 + ½mev², where hν0 is the **work function W0**.",
    },
    {
      term: "Atomic spectra",
      text: "Each element has a unique **line emission spectrum** (atomic fingerprint); an absorption spectrum is its photographic negative. Hydrogen series: **Lyman** (n1 = 1, ultraviolet), **Balmer** (n1 = 2, the only **visible** series), Paschen (3), Brackett (4), Pfund (5) (infrared). **Rydberg constant** for hydrogen = **109,677 cm-1**.",
    },
    {
      term: "Bohr's model",
      text: "Electrons move in fixed circular **stationary states** of fixed energy. Energy is absorbed or emitted only on **transition**: ΔE = hν. **Angular momentum is quantised:** mevr = nh/2π. Radius **rn = 52.9 n² pm** (first Bohr orbit 52.9 pm); energy **En = -2.18 × 10-18 (1/n²) J**. Negative energy means the bound electron is more stable than a free one.",
    },
    {
      term: "Limits of Bohr's model",
      text: "Fails for spectra of multi-electron atoms, the fine splitting of lines, and the Zeeman and Stark effects; cannot explain molecule formation. It **ignores the dual behaviour** of matter and **contradicts the uncertainty principle**, since it gives definite paths.",
    },
    {
      term: "Dual behaviour and uncertainty",
      text: "**de Broglie** (1924): matter has a wave nature, **λ = h/mv = h/p**; confirmed when electron beams were **diffracted**. Every moving object has a wave, but it is noticeable only for microscopic particles. **Heisenberg** (1927): it is **impossible to determine simultaneously** the exact position and momentum of an electron, so electrons have **no definite paths**.",
    },
    {
      term: "Quantum mechanical model",
      text: "Solving the **Schrödinger equation** gives allowed energy levels and **wave functions ψ** (orbitals). ψ has no physical meaning; **|ψ|²** is the **probability density**. For hydrogen, energy depends only on **n**; in multi-electron atoms on **n and l**. **Nodes:** total n - 1; radial n - l - 1; angular l.",
    },
    {
      term: "Quantum numbers",
      text: "**n** (principal: shell, size, energy). **l** (azimuthal: 0 to n - 1; s, p, d, f; shape). **ml** (magnetic: -l to +l, **2l + 1** values = orbitals per subshell; orientation). **ms** (spin, Uhlenbeck and Goudsmit: +½ or -½). A shell has **n²** orbitals and holds **2n²** electrons.",
    },
    {
      term: "Filling of orbitals",
      text: "**Aufbau:** fill in order of increasing energy; **lower (n + l)** means lower energy; for equal (n + l), lower n first. **Pauli:** no two electrons have the same four quantum numbers (two per orbital, opposite spins). **Hund:** pairing in degenerate orbitals starts only after each has one electron. Half-filled and full subshells are extra stable (symmetry, **exchange energy**): **Cr 3d⁵4s¹, Cu 3d¹⁰4s¹**.",
    },
  ],
  formulas: [
    { label: "Wave relations", latex: "c = \\nu\\lambda \\qquad \\bar{\\nu} = \\dfrac{1}{\\lambda}" },
    { label: "Planck's quantum", latex: "E = h\\nu = \\dfrac{hc}{\\lambda}", symbols: [{ symbol: "h", meaning: "Planck's constant, 6.626 × 10-34 J s" }] },
    { label: "Photoelectric equation", latex: "h\\nu = h\\nu_0 + \\tfrac{1}{2}m_ev^2", symbols: [{ symbol: "hν0", meaning: "work function W0" }] },
    { label: "Rydberg formula (hydrogen)", latex: "\\bar{\\nu} = 109677\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)\\ \\text{cm}^{-1}" },
    { label: "Bohr: quantised angular momentum", latex: "m_evr = \\dfrac{nh}{2\\pi}" },
    { label: "Bohr: radius and energy", latex: "r_n = \\dfrac{52.9\\,n^2}{Z}\\ \\text{pm} \\qquad E_n = -2.18\\times10^{-18}\\left(\\dfrac{Z^2}{n^2}\\right)\\ \\text{J}" },
    { label: "Energy of a transition", latex: "\\Delta E = 2.18\\times10^{-18}\\left(\\dfrac{1}{n_i^2} - \\dfrac{1}{n_f^2}\\right)\\ \\text{J}" },
    { label: "de Broglie wavelength", latex: "\\lambda = \\dfrac{h}{mv} = \\dfrac{h}{p}" },
    { label: "Heisenberg uncertainty", latex: "\\Delta x \\times \\Delta p_x \\ge \\dfrac{h}{4\\pi} \\qquad \\Delta x \\times \\Delta v_x \\ge \\dfrac{h}{4\\pi m}" },
    { label: "Nodes", latex: "\\text{radial} = n - l - 1 \\qquad \\text{angular} = l \\qquad \\text{total} = n - 1" },
  ],
  derivations: [
    {
      title: "Wavelength of the photon emitted when a hydrogen electron falls from n = 5 to n = 2",
      steps: [
        "\\(\\Delta E = 2.18\\times10^{-18}\\left(\\frac{1}{5^2} - \\frac{1}{2^2}\\right) = -4.58\\times10^{-19}\\) J (negative: energy emitted).",
        "\\(\\nu = \\frac{|\\Delta E|}{h} = \\frac{4.58\\times10^{-19}}{6.626\\times10^{-34}} = 6.91\\times10^{14}\\) Hz.",
        "\\(\\lambda = \\frac{c}{\\nu} = \\frac{3.0\\times10^{8}}{6.91\\times10^{14}} = 434\\) nm: a **Balmer** (visible) line.",
      ],
    },
  ],
  diagrams: [
    {
      title: "Cathode ray discharge tube with perforated anode (Fig. 2.1)",
      labels: ["cathode", "anode with hole", "cathode rays", "zinc sulphide coating (bright spot)", "high voltage, vacuum pump"],
    },
    {
      title: "Transitions of the electron in the hydrogen atom (Fig. 2.11)",
      labels: ["n = 1, 2, 3, 4, 5 levels", "Lyman series (to n = 1)", "Balmer series (to n = 2)", "Paschen series (to n = 3)"],
    },
    {
      title: "Boundary surface diagrams of the 2p orbitals (Fig. 2.14)",
      labels: ["2px, 2py, 2pz lobes", "nodal plane through the nucleus", "x, y, z axes"],
    },
    {
      title: "Order of filling of orbitals (Fig. 2.17)",
      labels: ["1s 2s 2p 3s 3p", "4s before 3d", "5s before 4d", "diagonal arrows"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Intensity raises the kinetic energy of photoelectrons",
      body: "Intensity raises the **number** of electrons; their **kinetic energy** depends only on **frequency**.",
    },
    {
      title: "Isotopes and isobars swapped",
      body: "**Isotopes:** same Z, different A. **Isobars:** same A, different Z.",
    },
    {
      title: "Sign of Bohr orbit energy",
      body: "En is **negative**: the bound electron has lower energy than a free one (zero at n = ∞).",
    },
    {
      title: "Number of radial nodes",
      body: "Radial nodes = **n - l - 1** (3s has 2, 3p has 1); angular nodes = **l**.",
    },
    {
      title: "Configurations of Cr and Cu",
      body: "**Cr: 3d⁵ 4s¹** and **Cu: 3d¹⁰ 4s¹**, not 3d⁴4s² and 3d⁹4s².",
    },
  ],
};

export default sheet;
