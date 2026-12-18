import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Optical Instruments",
  title: "Optical Instruments",
  oneLineDefinition:
    "A compound microscope magnifies a near object in two stages, (L/fₒ)(D/fₑ); an astronomical telescope enlarges the angle of a far object by fₒ/fₑ; a reflecting telescope uses a mirror for its objective.",
  whyItMatters:
    "19 questions, from every year from 2023 to 2026, eight of them in 2023. The compound microscope with its ray diagram and magnifying power was asked in 2023 (three times), 2024 and twice in 2026. The astronomical telescope's ray diagram and magnifying power came in 2023, twice in 2025 and in 2026, with sums on its focal lengths and length in 2023 (twice), 2024 and 2025. The reflecting telescope, its diagram and why it beats a refracting one, was asked in 2023, 2024 and 2025, and the telescope compared with the microscope in 2023 and 2024.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppro-compound-microscope",
      name: "The compound microscope",
      intuition:
        "One lens alone can only enlarge so much. The microscope does it twice: a short-focus objective makes a large real image of a tiny object close to it, and the eyepiece then acts as a magnifying glass on that image. The two enlargements multiply.",
      definition:
        "- **Construction:** two convex lenses of short focal length; the objective (fₒ smaller) near the object, the eyepiece (fₑ) near the eye.\n" +
        "- **Image:** the object just beyond Fₒ gives a real, inverted, magnified image inside the eyepiece's focus; the eyepiece gives a virtual, magnified final image, inverted with respect to the object.\n" +
        "- **Magnifying power:** \\(m = m_o \\times m_e\\).\n" +
        "- Final image at the near point D: \\(m = \\dfrac{v_o}{u_o}\\left(1 + \\dfrac{D}{f_e}\\right) \\approx \\dfrac{L}{f_o}\\left(1 + \\dfrac{D}{f_e}\\right)\\).\n" +
        "- Final image at infinity (normal adjustment): \\(m \\approx \\dfrac{L}{f_o} \\cdot \\dfrac{D}{f_e}\\), L the tube length.\n" +
        "- **Depends on:** short fₒ and fₑ and a long tube give large magnification.",
      formula: {
        label: "Compound microscope",
        latex: "m = m_o m_e, \\qquad m_{\\infty} \\approx \\frac{L}{f_o}\\cdot\\frac{D}{f_e}, \\qquad m_D \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)",
      },
      authoredExample: {
        prompt: "A microscope has fₒ = 1 cm, fₑ = 5 cm and tube length 20 cm, with the final image at infinity. Find its magnifying power (D = 25 cm).",
        steps: ["\\(m \\approx \\dfrac{20}{1} \\times \\dfrac{25}{5} = 20 \\times 5 = 100\\)."],
        answer: "About 100",
      },
      selfCheckExample: {
        prompt: "The objective of a microscope magnifies m₁ times and the eyepiece m₂ times. Write the magnifying power.",
        steps: ["The second lens enlarges the first lens's image."],
        answer: "m₁ × m₂",
      },
      practiceSet: [
        { prompt: "Name two factors that increase a microscope's magnifying power.", answer: "Shorter focal lengths of the lenses and a longer tube" },
      ],
      pyqExampleId: "ebab5966-f480-4517-af53-042ae7d458a2",
      traps: [
        {
          title: "Telescope formula for a microscope",
          body: "fₒ/fₑ is the TELESCOPE. A microscope needs both focal lengths short and has the tube length in its formula.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppro-telescope",
      name: "The astronomical telescope",
      intuition:
        "A star or a distant building is not small, it is far, so it looks tiny because it fills a small angle. A long-focus objective forms its image near the eye, and a short-focus eyepiece views that image close up, so the angle it fills becomes many times larger.",
      definition:
        "- **Construction:** objective of long focal length and large aperture; eyepiece of short focal length.\n" +
        "- **Normal adjustment** (final image at infinity): the objective's image lies at the eyepiece's focus. \\(M = \\dfrac{f_o}{f_e}\\), length \\(L = f_o + f_e\\).\n" +
        "- **Final image at the near point:** \\(M = \\dfrac{f_o}{f_e}\\left(1 + \\dfrac{f_e}{D}\\right)\\).\n" +
        "- **Nearby object** (not at infinity): first find the objective's image with the lens formula, then L = vₒ + fₑ for normal adjustment.\n" +
        "- The final image is inverted, which does not matter for stars.\n" +
        "- Angular size of the objective's image of a far object: height = fₒ × angle subtended.",
      formula: {
        label: "Astronomical telescope",
        latex: "M = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e, \\qquad M_D = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)",
      },
      authoredExample: {
        prompt: "A telescope has fₒ = 100 cm and fₑ = 5 cm. Find its magnifying power and length in normal adjustment, and its magnifying power with the final image at 25 cm.",
        steps: [
          "\\(M = \\dfrac{100}{5} = 20\\); \\(L = 105\\) cm.",
          "\\(M_D = 20\\left(1 + \\dfrac{5}{25}\\right) = 24\\).",
        ],
        answer: "20 and 105 cm; 24",
      },
      selfCheckExample: {
        prompt: "In an astronomical telescope, which lens has the longer focal length?",
        steps: ["M = fₒ/fₑ is large only if fₒ is large."],
        answer: "The objective",
      },
      practiceSet: [
        { prompt: "A telescope of magnifying power 5 is 36 cm long in normal adjustment. Find fₒ and fₑ.", answer: "30 cm and 6 cm" },
      ],
      pyqExampleId: "96b37813-7a6d-41d0-8063-08066d0cbe13",
      traps: [
        {
          title: "fₒ + fₑ for a near object",
          body: "L = fₒ + fₑ holds only for an object at infinity. For a building or tree at a finite distance, find vₒ first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppro-reflecting-telescope",
      name: "The reflecting telescope",
      intuition:
        "Big lenses are heavy, sag under their own weight and split white light into colours. A curved mirror has none of these troubles: it reflects every colour the same way and can be held from behind. So the largest telescopes are all reflectors.",
      definition:
        "**Cassegrain reflecting telescope:** a large concave (paraboloidal) primary mirror collects parallel light from a distant object. Before the rays reach its focus, a small convex secondary mirror sends them back through a hole in the centre of the primary, where they form a real image that is viewed through the eyepiece. The comparison below is what boards ask.",
      table: {
        columns: ["Point", "Reflecting telescope", "Refracting telescope"],
        rows: [
          { cells: ["Objective", "Concave mirror", "Convex lens"], pyqExampleId: "ac64bf57-fa04-42d9-a2d6-6ae7d4ad9788" },
          { cells: ["Chromatic aberration", "None: a mirror reflects all colours alike", "Present: a lens disperses white light"] },
          { cells: ["Spherical aberration", "Removed by a paraboloidal mirror", "Present"] },
          { cells: ["Size and support", "Can be made very large and supported from the back", "Large lenses are heavy and sag"] },
          { cells: ["Brightness and resolution", "Larger aperture: brighter image, finer detail", "Limited by the size of lens that can be made"] },
          { cells: ["Cost", "A mirror has one surface to grind", "A lens has two surfaces and needs flawless glass"] },
        ],
      },
      practiceSet: [
        { prompt: "Why are reflecting telescopes better than refracting telescopes?", answer: "No chromatic aberration, less spherical aberration, larger aperture possible, easier to support and cheaper" },
      ],
      pyqExampleId: "ac64bf57-fa04-42d9-a2d6-6ae7d4ad9788",
      traps: [
        {
          title: "Convex primary",
          body: "The large primary mirror is CONCAVE; only the small secondary in a Cassegrain is convex.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppro-compare",
      name: "Telescope and microscope compared",
      intuition:
        "Both use two convex lenses, an objective and an eyepiece, yet they are built for opposite jobs: one to see small things close by, the other to see large things far away. That is why one cannot be turned into the other.",
      definition:
        "A telescope cannot work as a microscope, nor a microscope as a telescope: the lenses' focal lengths and apertures are chosen for opposite tasks, as the table shows.",
      table: {
        columns: ["Point", "Astronomical telescope", "Compound microscope"],
        rows: [
          { cells: ["Used for", "Distant objects", "Tiny nearby objects"], pyqExampleId: "8cc8db7d-1e75-4926-9e41-bc53f2af6d88" },
          { cells: ["Objective", "Long focal length, large aperture", "Very short focal length, small aperture"] },
          { cells: ["Eyepiece", "Short focal length", "Short focal length (longer than the objective's)"] },
          { cells: ["Magnifying power", "fₒ/fₑ: fₒ large, fₑ small", "(L/fₒ)(D/fₑ): both small"] },
          { cells: ["Length", "fₒ + fₑ in normal adjustment", "Fixed tube length"] },
        ],
      },
      practiceSet: [
        { prompt: "Can a telescope be used as a microscope? Why?", answer: "No: its objective has a long focal length and cannot form a large real image of a nearby object" },
      ],
      pyqExampleId: "8cc8db7d-1e75-4926-9e41-bc53f2af6d88",
      traps: [
        {
          title: "Reversing a telescope makes a microscope",
          body: "Turning a telescope round gives a reduced image, not a microscope. The focal lengths are wrong for close work.",
        },
      ],
    },
  ],
};
