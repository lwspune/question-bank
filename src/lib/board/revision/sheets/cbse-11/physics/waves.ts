import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 14 Waves. Checked against the NCERT text (the
 * book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Waves",
  chapterSlug: "waves",
  source: "NCERT Physics Part II (CBSE Class 11), Chapter 14",
  keyPoints: [
    {
      term: "Mechanical waves",
      text: "Mechanical waves need a material medium and cannot travel through vacuum; they depend on the elastic properties of the medium. Electromagnetic waves can travel through vacuum. The medium as a whole does not move.",
    },
    {
      term: "Transverse waves",
      text: "The constituents of the medium oscillate **perpendicular** to the direction of propagation, e.g. a wave on a stretched string. Each element undergoes a shearing strain, so transverse waves need a medium that can sustain shear.",
    },
    {
      term: "Longitudinal waves",
      text: "The constituents oscillate **along** the direction of propagation, e.g. sound: condensations and rarefactions. Fluids and solids sustain compressive strain, so longitudinal waves travel in all elastic media. Steel carries both kinds; air only longitudinal.",
    },
    {
      term: "Wavelength and wave number",
      text: "The **wavelength** λ is the minimum distance between two points with the same phase, e.g. two consecutive crests. The angular wave number k = 2π/λ, in rad m⁻¹. Crest: maximum positive displacement; trough: maximum negative.",
    },
    {
      term: "Wave speed",
      text: "In the time of one full oscillation, the wave pattern travels one wavelength: v = λ/T = νλ. The speed is fixed by the **medium** (its inertial and elastic properties), not by the wavelength or frequency.",
    },
    {
      term: "Speed on a string",
      text: "v = √(T/μ), where T is the tension and μ is the linear mass density (mass divided by length). It depends only on the properties of the string.",
    },
    {
      term: "Speed of sound",
      text: "v = √(B/ρ) in a fluid and √(Y/ρ) in a solid bar. **Newton** took the changes as isothermal (B = P), giving 280 m s⁻¹ for air at STP, about 15% low. **Laplace**: the changes are so fast they are adiabatic, B = γP, giving 331 m s⁻¹.",
    },
    {
      term: "Superposition",
      text: "When pulses overlap, the resultant displacement is the **algebraic sum** of the displacements due to each. It is the basis of interference: amplitudes add (constructive) or subtract (destructive).",
    },
    {
      term: "Reflection",
      text: "At a **rigid boundary** a wave suffers a phase change of π (180°); an echo is an example. At an **open boundary**, such as the open end of an organ pipe, there is no phase change.",
    },
    {
      term: "Standing waves",
      text: "Two identical waves travelling in opposite directions give a standing wave. **Nodes** (zero amplitude) stay fixed; **antinodes** have the largest amplitude. Successive nodes, or antinodes, are λ/2 apart. Boundary conditions allow only certain natural frequencies (normal modes).",
    },
    {
      term: "Harmonics",
      text: "String fixed at both ends and pipe open at both ends: ν = nv/2L, **all harmonics**. Pipe closed at one end: ν = (n + ½)v/2L, fundamental v/4L and only **odd harmonics**. The lowest natural frequency is the fundamental mode, or first harmonic.",
    },
    {
      term: "Beats",
      text: "Two sound waves of close but unequal frequencies heard together give a waxing and waning of intensity, at a frequency equal to the **difference** of the two. Musicians tune until they hear no beats.",
    },
  ],
  formulas: [
    {
      label: "Travelling wave",
      latex: "y(x,t) = a\\sin(kx - \\omega t + \\phi)",
      symbols: [
        { symbol: "a", meaning: "amplitude" },
        { symbol: "k", meaning: "angular wave number" },
        { symbol: "\\omega", meaning: "angular frequency" },
      ],
    },
    { label: "Wave number and angular frequency", latex: "k = \\frac{2\\pi}{\\lambda}, \\quad \\omega = \\frac{2\\pi}{T} = 2\\pi\\nu" },
    { label: "Wave speed", latex: "v = \\frac{\\omega}{k} = \\frac{\\lambda}{T} = \\nu\\lambda" },
    {
      label: "Speed on a string",
      latex: "v = \\sqrt{\\frac{T}{\\mu}}",
      symbols: [
        { symbol: "T", meaning: "tension in the string" },
        { symbol: "\\mu", meaning: "mass per unit length" },
      ],
    },
    { label: "Longitudinal wave in a fluid", latex: "v = \\sqrt{\\frac{B}{\\rho}}" },
    { label: "Longitudinal wave in a solid bar", latex: "v = \\sqrt{\\frac{Y}{\\rho}}" },
    { label: "Newton's formula", latex: "v = \\sqrt{\\frac{P}{\\rho}}" },
    {
      label: "Laplace correction",
      latex: "v = \\sqrt{\\frac{\\gamma P}{\\rho}}",
      symbols: [{ symbol: "\\gamma", meaning: "ratio of specific heats Cp/Cv" }],
    },
    { label: "Standing wave", latex: "y(x,t) = 2a\\sin kx\\,\\cos\\omega t" },
    { label: "String or open pipe", latex: "\\nu_n = \\frac{n v}{2L}, \\quad n = 1, 2, 3, \\ldots" },
    { label: "Pipe closed at one end", latex: "\\nu_n = \\left(n + \\tfrac{1}{2}\\right)\\frac{v}{2L}, \\quad n = 0, 1, 2, \\ldots" },
    { label: "Beat frequency", latex: "\\nu_{beat} = \\nu_1 - \\nu_2" },
  ],
  derivations: [
    {
      title: "Speed of a travelling wave",
      steps: [
        "A point of fixed phase moves so that kx − ωt = constant.",
        "After a small time Δt: k(x + Δx) − ω(t + Δt) = kx − ωt, so kΔx = ωΔt.",
        "v = dx/dt = ω/k = (2π/T)/(2π/λ) = λ/T = νλ.",
      ],
    },
    {
      title: "Laplace correction to Newton's formula",
      steps: [
        "Newton: isothermal changes, PV = constant, so the bulk modulus B = P and v = √(P/ρ) = 280 m s⁻¹ for air.",
        "Laplace: the changes are too fast for heat to flow, so they are adiabatic: PV^γ = constant.",
        "Then the adiabatic bulk modulus is γP and v = √(γP/ρ), about 331 m s⁻¹ for air at STP.",
      ],
    },
    {
      title: "Normal modes of a string fixed at both ends",
      steps: [
        "Two waves a sin(kx − ωt) and a sin(kx + ωt) add to y = 2a sin kx cos ωt.",
        "Nodes are at sin kx = 0. The ends x = 0 and x = L must be nodes, so kL = nπ.",
        "Hence λ = 2L/n and ν = v/λ = nv/2L, n = 1, 2, 3, ...",
      ],
    },
  ],
  diagrams: [
    {
      title: "Transverse and longitudinal waves",
      labels: [
        "String elements move up and down as a pulse moves along x",
        "Piston in an air-filled pipe pushed and pulled",
        "Condensations (denser) and rarefactions (less dense)",
      ],
    },
    {
      title: "Reflection at a rigid boundary",
      labels: [
        "Incident pulse on a string fixed to a wall",
        "Reflected pulse inverted, phase change π",
        "Resultant displacement zero at the wall",
      ],
    },
    {
      title: "Harmonics of a stretched string",
      labels: [
        "Nodes at both fixed ends",
        "First harmonic (fundamental): L = λ/2",
        "n-th harmonic: L = nλ/2",
      ],
    },
    {
      title: "Air columns",
      labels: [
        "Closed end: node; open end: antinode",
        "Closed pipe: fundamental L = λ/4, odd harmonics only",
        "Open pipe: antinodes at both ends, all harmonics",
      ],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "Speed depends on frequency",
      body: "Wave speed is set by the **medium**. Changing the frequency changes the wavelength, through v = νλ, not the speed.",
    },
    {
      title: "Using B = P for sound",
      body: "Sound in a gas is adiabatic: use **γP**, not P (Newton's isothermal value is about 15% too low).",
    },
    {
      title: "Closed-pipe harmonics",
      body: "A pipe closed at one end has fundamental **v/4L** and only **odd** harmonics. The open pipe (v/2L) and string have all harmonics.",
    },
    {
      title: "Node spacing",
      body: "Successive nodes (or antinodes) are **λ/2** apart, not λ.",
    },
    {
      title: "Wind and sound",
      body: "A sound wave is a travelling disturbance in pressure and density; the air as a whole does not move, unlike in a wind.",
    },
  ],
};

export default sheet;
