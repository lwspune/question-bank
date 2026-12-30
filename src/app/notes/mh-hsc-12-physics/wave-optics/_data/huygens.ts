import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Nature of Light and Huygens' Principle",
  title: "Nature of Light, Wavefronts and Huygens' Principle",
  oneLineDefinition:
    "Light as a transverse electromagnetic wave, primary and secondary sources, what a wavefront is and its three shapes, how Huygens' principle finds the next wavefront from the present one, and the red shift in the Doppler effect of light.",
  whyItMatters:
    "5 questions. Three were set in board papers: a multiple choice question on the red shift (2017), the construction of a spherical wavefront by Huygens' principle (2024) and the definition of a wavefront (2026). The textbook adds primary and secondary sources, and how a wavefront is related to rays.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscpwo-wavefront",
      name: "Sources of light and wavefronts",
      intuition:
        "Drop a stone in still water and ripples spread out in circles. Every point on one circle moves up and down in step with every other point on it. Light spreading from a source is the same in three dimensions: join all the points that are in the same phase at one instant and you get a surface, the wavefront. The rays are just arrows drawn at right angles to it, showing which way the wave is moving.",
      definition:
        "- **Nature of light:** Newton took light to be a stream of particles (corpuscles); Huygens took it to be a wave. Interference, diffraction and polarization can be explained only by the wave theory. Today light is known to have a **dual nature**: it can behave as a wave or as particles (photons).\n" +
        "- Light is an **electromagnetic wave**. It is **transverse**: the electric and magnetic fields are perpendicular to each other and to the direction of propagation. It needs no material medium. In a medium of refractive index n its speed is \\(v = c/n\\).\n" +
        "- **Wavefront:** the locus of all points having the same phase at a given instant of time.\n" +
        "- A **ray** shows the direction of propagation and is always **perpendicular** to the wavefront.\n" +
        "- A point source gives **spherical** wavefronts, a linear source gives **cylindrical** wavefronts, and far from the source a small part of a spherical wavefront is a **plane** wavefront with parallel rays.",
      table: {
        columns: ["Term", "Meaning", "Example or shape"],
        rows: [
          {
            cells: ["Wavefront", "Locus of all points having the same phase at a given instant", "Rays are normal to it"],
            pyqExampleId: "6dff5f2c-e648-41c1-8fe2-e1fe2d17bd67",
            noteAmber: "Board 2026 asked you to define a wavefront, for one mark.",
          },
          { cells: ["Spherical wavefront", "Wavefront from a point source", "Concentric spheres; rays diverge as radii"] },
          { cells: ["Cylindrical wavefront", "Wavefront from a linear source", "Coaxial cylinders round the line source"] },
          { cells: ["Plane wavefront", "A small part of a spherical wavefront far from the source", "Parallel planes; rays parallel to each other"] },
          { cells: ["Primary source", "Emits light of its own: high temperature, an electric current, or a chemical or nuclear reaction", "The Sun, stars, a flame, a tube light, firecrackers"] },
          { cells: ["Secondary source", "Gives no light of its own; reflects or scatters light received from another source", "The Moon, the planets, people, plants"] },
        ],
      },
      practiceSet: [
        { prompt: "Light from a distant star reaches the Earth. What is the shape of its wavefront here?", answer: "Plane, with parallel rays" },
        { prompt: "A long narrow tube light acts as a linear source. What shape are the wavefronts near it?", answer: "Cylindrical" },
        { prompt: "What is the angle between a ray of light and the wavefront it crosses?", answer: "90°: a ray is always normal to the wavefront" },
        { prompt: "Is the Moon a primary or a secondary source of light?", answer: "Secondary. It only reflects sunlight" },
      ],
      traps: [
        {
          title: "Leaving 'same phase' out of the definition",
          body: "A wavefront is the locus of points having the **same phase at a given instant**. 'A surface where the wave is' gets no mark; the two key words are phase and instant.",
        },
        {
          title: "Calling a ray parallel to the wavefront",
          body: "Rays are perpendicular to wavefronts. For a plane wavefront the rays are parallel to each other, not to the wavefront.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscpwo-huygens-principle",
      name: "Huygens' principle and the construction of a wavefront",
      intuition:
        "Huygens gave a rule to find where a wavefront will be a little later. Treat every point on the present wavefront as a tiny new source. Each sends out a small spherical wavelet at the speed of light in that medium. After a time t every wavelet has a radius vt. The surface that touches all of them on the forward side is the new wavefront. In a uniform medium a plane wavefront stays plane and a spherical one stays spherical, only bigger.",
      definition:
        "- **Huygens' principle:** each point on a wavefront acts as a secondary source of light, emitting secondary waves called **wavelets** in all directions, which travel with the speed of light in the medium. The new wavefront is the **envelope** of the secondary wavelets travelling in the **forward** direction. The wavelets travelling backward are ineffective.\n" +
        "- **Construction of a plane wavefront** (parallel rays; see the diagram):\n" +
        "- Step 1: draw a straight line AB, the section of the plane wavefront at t = 0. The rays are perpendicular to it.\n" +
        "- Step 2: take points 1, 2, 3, ... on AB. By Huygens' principle each is a secondary source.\n" +
        "- Step 3: with each point as centre, draw a hemisphere of radius \\(vT\\) on the forward side. Here v is the speed of light in the medium.\n" +
        "- Step 4: draw the common tangent A'B' to all the hemispheres. All the radii are equal, so A'B' is a plane parallel to AB, a distance \\(vT\\) ahead. This is the new wavefront at time T.\n" +
        "- **Construction of a spherical wavefront** (point source O): the steps are the same, but AB is an arc of a sphere centred on O. The common tangent A'B' is then a sphere centred on O, with radius larger by \\(vT\\).",
      formula: {
        label: "Radius of a secondary wavelet",
        latex: "r = vT, \\qquad v = \\frac{c}{n}",
        symbols: [
          { symbol: "\\(r\\)", meaning: "radius of each wavelet after time T" },
          { symbol: "\\(v\\)", meaning: "speed of light in the medium" },
          { symbol: "\\(n\\)", meaning: "refractive index of the medium" },
        ],
      },
      visualizationSlug: "huygens-plane-wavefront" as const,
      authoredExample: {
        prompt:
          "A plane wavefront travels through glass in which the speed of light is \\(2 \\times 10^{8}\\) m/s. Using Huygens' construction, find how far ahead of the old wavefront the new wavefront lies after \\(5 \\times 10^{-10}\\) s, and state its shape.",
        steps: [
          "Given: \\(v = 2 \\times 10^{8}\\) m/s, \\(T = 5 \\times 10^{-10}\\) s.",
          "Formula: each wavelet has radius \\(r = vT\\).",
          "Substitution: \\(r = (2 \\times 10^{8})(5 \\times 10^{-10}) = 0.1\\) m.",
          "The envelope of equal hemispheres drawn from a plane is a plane parallel to the old one.",
        ],
        answer: "0.1 m (10 cm) ahead; the new wavefront is a plane parallel to the old one",
      },
      selfCheckExample: {
        prompt:
          "A point source in air sends out a spherical wavefront which, at some instant, has a radius of 30 cm. Taking \\(c = 3 \\times 10^{8}\\) m/s, what is its radius 1 ns later?",
        steps: ["Each wavelet grows by \\(cT = (3 \\times 10^{8})(10^{-9}) = 0.3\\) m = 30 cm.", "New radius \\(= 30 + 30 = 60\\) cm."],
        answer: "60 cm",
      },
      practiceSet: [
        { prompt: "In Huygens' construction, why is no backward wavefront drawn?", answer: "By Huygens' principle the wavelets travelling backward are ineffective" },
        { prompt: "Light travels through water of refractive index 4/3. At what speed do Huygens' wavelets spread there? (c = 3 × 10⁸ m/s)", answer: "\\(2.25 \\times 10^{8}\\) m/s" },
        { prompt: "What surface gives the new wavefront in Huygens' construction?", answer: "The envelope (common tangent) of the forward secondary wavelets" },
      ],
      pyqExampleId: "83b963d9-bd8a-4d1d-a6df-98acfc486b6d",
      traps: [
        {
          title: "Drawing full circles round each point",
          body: "Draw only the forward hemispheres and only the forward envelope. A diagram showing a backward wavefront loses the diagram mark.",
        },
        {
          title: "Using c for the wavelet speed in a medium",
          body: "The wavelets travel with the speed of light **in that medium**, \\(v = c/n\\). Using c inside glass or water gives the wrong radius.",
        },
        {
          title: "An unlabelled construction",
          body: "Label the old wavefront, the secondary sources, the wavelets of radius \\(vT\\) and the new wavefront. The board gives the diagram marks for these labels.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscpwo-doppler",
      name: "Doppler effect of light and the red shift",
      intuition:
        "The horn of a passing train sounds higher as it comes towards you and lower as it goes away. Light does the same. If a star moves away from us, each wave has a little farther to travel than the one before, so the waves reach us less often and more spread out. The colour we receive moves a little towards the red end of the spectrum. If the star moves towards us, the waves are packed closer and the colour moves towards the blue end.",
      definition:
        "- **Doppler effect of light:** the change in the observed frequency of light when the source and the observer move towards or away from each other.\n" +
        "- **Red shift:** source and observer move **apart**. The observed frequency decreases, so the observed wavelength increases. Spectral lines move towards the red end.\n" +
        "- **Blue shift:** source and observer move **closer**. The observed frequency increases, so the observed wavelength decreases. Spectral lines move towards the blue end.\n" +
        "- The speed of light in vacuum does not change, so \\(c = \\nu\\lambda\\) holds throughout: when \\(\\nu\\) falls, \\(\\lambda\\) must rise.\n" +
        "- **Use:** the red shift in the light of distant galaxies shows that they are moving away from us, and gives their speed.\n" +
        "- The board asked about the red shift in 2017, before the present textbook. The present book's Wave Optics chapter does not teach the Doppler effect of light, so learn the two shifts and give this concept less time than Huygens' construction.",
      formula: {
        label: "Doppler shift for a source much slower than light",
        latex: "\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v}{c}, \\qquad \\frac{\\Delta\\nu}{\\nu} = \\frac{v}{c}",
        symbols: [
          { symbol: "\\(\\Delta\\lambda, \\Delta\\nu\\)", meaning: "size of the change in wavelength and in frequency" },
          { symbol: "\\(\\lambda, \\nu\\)", meaning: "wavelength and frequency sent out by the source" },
          { symbol: "\\(v\\)", meaning: "speed of the source towards or away from the observer, much less than c" },
          { symbol: "\\(c\\)", meaning: "speed of light in vacuum" },
        ],
      },
      authoredExample: {
        prompt:
          "A galaxy moves away from the Earth at \\(1.5 \\times 10^{6}\\) m/s and sends out light of wavelength 600 nm. Find the wavelength received on the Earth. (\\(c = 3 \\times 10^{8}\\) m/s)",
        steps: [
          "Given: \\(v = 1.5 \\times 10^{6}\\) m/s, \\(\\lambda = 600\\) nm, \\(c = 3 \\times 10^{8}\\) m/s.",
          "Formula: \\(\\dfrac{\\Delta\\lambda}{\\lambda} = \\dfrac{v}{c}\\), so \\(\\Delta\\lambda = \\lambda\\,\\dfrac{v}{c}\\).",
          "Substitution: \\(\\Delta\\lambda = 600 \\times \\dfrac{1.5 \\times 10^{6}}{3 \\times 10^{8}} = 600 \\times 0.005 = 3\\) nm.",
          "The galaxy is moving away, so the wavelength increases: \\(600 + 3 = 603\\) nm.",
        ],
        answer: "603 nm, a red shift of 3 nm",
      },
      selfCheckExample: {
        prompt:
          "A spectral line of wavelength 500 nm is received from a star at 499 nm. Is the star moving towards the Earth or away from it, and at what speed? (\\(c = 3 \\times 10^{8}\\) m/s)",
        steps: [
          "The wavelength has decreased, so this is a blue shift: the star is moving towards the Earth.",
          "\\(\\Delta\\lambda = 500 - 499 = 1\\) nm.",
          "\\(v = c\\,\\dfrac{\\Delta\\lambda}{\\lambda} = 3 \\times 10^{8} \\times \\dfrac{1}{500} = 6 \\times 10^{5}\\) m/s.",
        ],
        answer: "Moving towards the Earth at \\(6 \\times 10^{5}\\) m/s",
      },
      practiceSet: [
        { prompt: "A star moves towards the Earth. Do its spectral lines move to the red end or the blue end?", answer: "The blue end" },
        { prompt: "The lines from a galaxy are received at longer wavelengths than in the laboratory. Which way is the galaxy moving?", answer: "Away from us" },
        { prompt: "A source moves away from an observer at one hundredth of the speed of light. By what percentage does the wavelength increase?", answer: "1%" },
      ],
      pyqExampleId: "540af022-e1f1-4442-8708-bf929cf534ac",
      traps: [
        {
          title: "Making frequency and wavelength change the same way",
          body: "\\(c = \\nu\\lambda\\) is constant, so one rises when the other falls. An option that says both increase is always wrong.",
        },
        {
          title: "Thinking red shift means the light turns red",
          body: "It means every line moves **towards** the red end, to a longer wavelength. Blue light that is slightly red-shifted is still blue.",
        },
      ],
    },
  ],
};
