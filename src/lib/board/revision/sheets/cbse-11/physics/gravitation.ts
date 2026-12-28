import type { RevisionSheet } from "@/lib/board/revision/types";

/**
 * CBSE Class 11 Physics, Ch. 7 Gravitation. Checked against the NCERT text
 * (the book's own wording, trimmed). Class 11 has no board papers, so no most
 * asked.
 */
const sheet: RevisionSheet = {
  examSlug: "cbse-11",
  subjectName: "Physics",
  subjectRoute: "physics",
  chapterName: "Gravitation",
  chapterSlug: "gravitation",
  source: "NCERT Physics Part I (CBSE Class 11), Chapter 7",
  keyPoints: [
    {
      term: "Models of the solar system",
      text: "**Ptolemy**: a **geocentric** model. A **heliocentric** model was mentioned by **Aryabhatta** (5th century) and set out by **Copernicus**. **Tycho Brahe** recorded planetary positions with the naked eye; **Kepler** found his three laws in that data.",
    },
    {
      term: "Kepler's laws",
      text: "**Orbits:** all planets move in **ellipses** with the Sun at one focus. **Areas:** the line joining a planet to the Sun sweeps **equal areas in equal times**. **Periods:** **T² ∝ a³**, a the semi-major axis. The nearest point is the **perihelion**, the farthest the **aphelion**.",
    },
    {
      term: "Law of areas and angular momentum",
      text: "Gravity is a **central force**, so it exerts no torque about the Sun and the planet's **angular momentum is conserved**; the law of areas follows. So a planet moves **fastest at perihelion**: rₚvₚ = rₐvₐ.",
    },
    {
      term: "Universal law of gravitation",
      text: "Any two particles attract with **F = G m₁m₂/r²** along the line joining them. **G = 6.67 × 10-11 N m² kg-2**, first measured by **Cavendish**. Knowing G, g and R gave the earth's mass: \"Cavendish weighed the earth\".",
    },
    {
      term: "Spherical shells",
      text: "A uniform **spherical shell** attracts a point **outside** it as if all its mass were at its **centre**, and exerts **zero force** on a point **inside** it. So a uniform sphere acts on an outside body as a point mass at its centre.",
    },
    {
      term: "Acceleration due to gravity",
      text: "At the surface **g = GM/R²** (about 9.8 m s-2). It is independent of the mass of the falling body.",
    },
    {
      term: "g above and below the surface",
      text: "At height h: **g(h) = GM/(R + h)²**, ≈ **g(1 - 2h/R)** for h << R. At depth d: **g(d) = g(1 - d/R)**, since the outer shell exerts no force. g **decreases** both ways and is **zero at the centre**.",
    },
    {
      term: "Gravitational potential energy",
      text: "Gravity is **conservative**, so potential energy can be defined. Taking it zero at infinity, **V = -GMm/r**: always **negative**. Near the surface the change is ≈ mgh. Work done against gravity from r₁ to r₂ = GMm(1/r₁ - 1/r₂).",
    },
    {
      term: "Escape speed",
      text: "The least speed from the surface that takes a body to infinity: **vₑ = √(2GM/R) = √(2gR) ≈ 11.2 km s-1** for the earth. It does **not depend on the mass** of the body or the direction of launch. The moon's is about 2.3 km s-1, which is why it has no atmosphere.",
    },
    {
      term: "Earth satellites",
      text: "For a circular orbit at height h, gravity supplies the centripetal force: **orbital speed v = √(GM/(R + h))**, and **T = 2π√((R + h)³/GM)**, Kepler's law of periods for satellites. The **moon** is the earth's only natural satellite, period about 27.3 days.",
    },
    {
      term: "Energy of a satellite",
      text: "KE = GMm/2r, PE = -GMm/r, so **total E = -GMm/2r**: **negative**, with PE twice the KE in size. A **bound system** always has negative total energy; with zero or positive energy the body escapes.",
    },
    {
      term: "Weightlessness",
      text: "An astronaut in an orbiting satellite feels **weightless** because the astronaut and the satellite are both in **free fall** towards the earth with the same acceleration; nothing pushes back on the astronaut.",
    },
  ],
  formulas: [
    { label: "Universal law", latex: "F = \\frac{Gm_1m_2}{r^2},\\quad G = 6.67 \\times 10^{-11}\\ \\text{N m}^2\\,\\text{kg}^{-2}" },
    { label: "Kepler's third law", latex: "T^2 \\propto a^3" },
    { label: "g at the surface", latex: "g = \\frac{GM_E}{R_E^2}" },
    { label: "g at height h", latex: "g(h) = \\frac{GM_E}{(R_E + h)^2} \\approx g\\left(1 - \\frac{2h}{R_E}\\right)" },
    { label: "g at depth d", latex: "g(d) = g\\left(1 - \\frac{d}{R_E}\\right)" },
    { label: "Gravitational PE", latex: "V = -\\frac{Gm_1m_2}{r}" },
    { label: "Escape speed", latex: "v_e = \\sqrt{\\frac{2GM_E}{R_E}} = \\sqrt{2gR_E} \\approx 11.2\\ \\text{km s}^{-1}" },
    { label: "Orbital speed", latex: "v = \\sqrt{\\frac{GM_E}{R_E + h}}" },
    { label: "Period of a satellite", latex: "T = 2\\pi\\sqrt{\\frac{(R_E + h)^3}{GM_E}}" },
    { label: "Energy of a satellite", latex: "K = \\frac{GMm}{2r},\\quad V = -\\frac{GMm}{r},\\quad E = -\\frac{GMm}{2r}" },
  ],
  derivations: [
    {
      title: "Escape speed",
      steps: [
        "At the surface: \\(E = \\tfrac{1}{2}mv_i^2 - \\frac{GM_Em}{R_E}\\).",
        "To just reach infinity with zero speed, \\(E = 0\\).",
        "\\(v_e = \\sqrt{\\frac{2GM_E}{R_E}}\\); with \\(GM_E = gR_E^2\\), \\(v_e = \\sqrt{2gR_E} \\approx 11.2\\ \\text{km s}^{-1}\\).",
      ],
    },
    {
      title: "g below the surface",
      steps: [
        "At depth \\(d\\), the shell of thickness \\(d\\) outside exerts no force; only the sphere of radius \\(R_E - d\\) acts.",
        "Its mass is \\(M_s = M_E\\frac{(R_E - d)^3}{R_E^3}\\) for uniform density.",
        "\\(g(d) = \\frac{GM_s}{(R_E - d)^2} = \\frac{GM_E}{R_E^3}(R_E - d) = g\\left(1 - \\frac{d}{R_E}\\right)\\).",
      ],
    },
    {
      title: "Period and energy of a satellite",
      steps: [
        "Gravity gives the centripetal force: \\(\\frac{mv^2}{r} = \\frac{GMm}{r^2}\\), so \\(v^2 = GM/r\\).",
        "\\(T = \\frac{2\\pi r}{v} = 2\\pi\\sqrt{\\frac{r^3}{GM}}\\), so \\(T^2 \\propto r^3\\) (Kepler's third law).",
        "\\(K = \\tfrac{1}{2}mv^2 = \\frac{GMm}{2r}\\), \\(V = -\\frac{GMm}{r}\\), total \\(E = -\\frac{GMm}{2r}\\).",
      ],
    },
  ],
  diagrams: [
    {
      title: "Elliptical orbit of a planet",
      labels: ["Sun S at one focus", "perihelion P", "aphelion A", "semi-major axis a"],
    },
    {
      title: "Law of areas",
      labels: ["radius vector from Sun to planet", "equal areas in equal times", "faster near the Sun"],
    },
    {
      title: "Cavendish's experiment",
      labels: ["small spheres on a suspended rod", "large spheres brought near", "rod turns", "twist measured"],
    },
  ],
  mostAsked: [],
  mistakes: [
    {
      title: "g at the centre",
      body: "Below the surface g falls linearly to zero at the centre. Above the surface it falls as 1/r².",
    },
    {
      title: "Sign of potential energy",
      body: "With zero at infinity, gravitational PE is always negative; moving apart makes it less negative (it rises).",
    },
    {
      title: "Escape speed and mass",
      body: "Escape speed does not depend on the mass or direction of the projectile, only on the planet's M and R.",
    },
    {
      title: "Satellite energy",
      body: "Total energy of an orbiting satellite is negative: E = -K. A bigger orbit has less negative (higher) total energy.",
    },
  ],
};

export default sheet;
