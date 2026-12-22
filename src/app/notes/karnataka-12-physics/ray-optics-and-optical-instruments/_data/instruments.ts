import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Optical Instruments",
  title: "The Compound Microscope and Telescopes",
  oneLineDefinition:
    "In a compound microscope the objective forms a real, inverted, magnified image that the eyepiece magnifies again, so the final image is virtual and inverted with m = (L/fo)(D/fe); a telescope pairs a long-focus, wide objective with a short-focus eyepiece, with m = fo/fe and tube length fo + fe, and modern telescopes use a concave mirror as the objective.",
  whyItMatters:
    "4 questions, three of them MCQs: why reflecting telescopes use a concave mirror (2024), the nature of a compound microscope's final image (2025), and how a telescope's objective compares with its eyepiece (April 2026). The March 2026 paper asked, for 3 marks, a telescope's magnification from the focal length of its objective and the length of its tube.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapro-compound-microscope",
      name: "The compound microscope",
      intuition:
        "One magnifying glass can make a tiny object look at most about nine times bigger. A compound microscope uses two lenses one after the other: the first makes an enlarged real picture of the object inside the tube, and the second acts as a magnifying glass on that picture. The two enlargements multiply.",
      definition:
        "- **Objective:** a convex lens of short focal length \\(f_o\\) near the object. It forms a **real, inverted, magnified** first image near the focus of the eyepiece.\n" +
        "- **Eyepiece:** a convex lens that works as a simple microscope on that first image and forms the **final image**, which is **virtual and magnified**.\n" +
        "- The eyepiece does not turn the first image over again, so the final image stays **inverted with respect to the object**.\n" +
        "- **Tube length L:** the distance between the second focal point of the objective and the first focal point of the eyepiece.\n" +
        "- **Magnification of the objective:** \\(m_o = \\dfrac{L}{f_o}\\). **Of the eyepiece:** \\(m_e = \\dfrac{D}{f_e}\\) (final image at infinity) or \\(1 + \\dfrac{D}{f_e}\\) (final image at the near point, \\(D = 25\\) cm).\n" +
        "- **Total magnification** is the product: \\(m = m_o m_e = \\dfrac{L}{f_o} \\times \\dfrac{D}{f_e}\\) for the final image at infinity.",
      formula: {
        label: "Magnification of a compound microscope (image at infinity)",
        latex: "m = m_o m_e = \\frac{L}{f_o} \\times \\frac{D}{f_e}",
        symbols: [
          { symbol: "\\(L\\)", meaning: "tube length" },
          { symbol: "\\(f_o\\)", meaning: "focal length of the objective" },
          { symbol: "\\(f_e\\)", meaning: "focal length of the eyepiece" },
          { symbol: "\\(D\\)", meaning: "least distance of distinct vision, about 25 cm" },
        ],
      },
      authoredExample: {
        prompt: "A compound microscope has an objective of focal length 1.5 cm, an eyepiece of focal length 5 cm and a tube length of 15 cm. Find its magnification when the final image is at infinity (D = 25 cm).",
        steps: [
          "Given: \\(f_o = 1.5\\) cm, \\(f_e = 5\\) cm, \\(L = 15\\) cm, \\(D = 25\\) cm.",
          "Objective: \\(m_o = \\dfrac{L}{f_o} = \\dfrac{15}{1.5} = 10\\).",
          "Eyepiece: \\(m_e = \\dfrac{D}{f_e} = \\dfrac{25}{5} = 5\\).",
          "Total: \\(m = m_o m_e = 10 \\times 5 = 50\\).",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "A compound microscope has an objective of focal length 1.2 cm, an eyepiece of focal length 2.5 cm and a tube length of 12 cm. Find its magnification when the final image is at the near point (D = 25 cm).",
        steps: [
          "\\(m_o = \\dfrac{12}{1.2} = 10\\); \\(m_e = 1 + \\dfrac{25}{2.5} = 11\\).",
          "\\(m = 10 \\times 11 = 110\\).",
        ],
        answer: "110",
      },
      practiceSet: [
        { prompt: "Is the first image formed by the objective of a compound microscope real or virtual, erect or inverted?", answer: "Real, inverted and magnified" },
        { prompt: "Define the tube length of a compound microscope.", answer: "The distance between the second focal point of the objective and the first focal point of the eyepiece" },
      ],
      pyqExampleId: "df4418b2-ff2a-4eb9-9618-91e6bd78a3e5",
      traps: [
        {
          title: "Final image erect",
          body: "The objective turns the image upside down and the eyepiece does not turn it back, so the final image is INVERTED with respect to the object. 'Virtual, erect and magnified' describes a simple microscope, not a compound one.",
        },
        {
          title: "Final image real",
          body: "Only the FIRST image, made by the objective, is real. The final image seen through the eyepiece is virtual.",
        },
        {
          title: "Magnifications added",
          body: "The total magnification is the PRODUCT mₒ × mₑ, not the sum.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kapro-refracting-telescope",
      name: "The refracting telescope",
      intuition:
        "A far mountain looks small because it fills only a tiny angle at your eye. The long objective forms a small real image of it inside the tube, and the short eyepiece lets you view that image from very close, so it fills a much bigger angle. The longer the objective's focus compared with the eyepiece's, the bigger the gain.",
      definition:
        "- The **objective** has a **large focal length** \\(f_o\\) and a **large aperture**; the **eyepiece** has a small focal length \\(f_e\\).\n" +
        "- Light from a distant object forms a real image at the second focal point of the objective; the eyepiece magnifies it, and the final image is **inverted**.\n" +
        "- **Magnifying power** (final image at infinity, normal adjustment): \\(m = \\dfrac{f_o}{f_e}\\).\n" +
        "- **Length of the tube** in normal adjustment: \\(L = f_o + f_e\\).\n" +
        "- A large objective gives a high **light-gathering power** (fainter objects are seen) and a high **resolving power** (two objects in nearly the same direction are seen apart).\n" +
        "- A **terrestrial** telescope adds a pair of inverting lenses to make the final image erect.",
      formula: {
        label: "Telescope in normal adjustment",
        latex: "m = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e",
        symbols: [
          { symbol: "\\(f_o\\)", meaning: "focal length of the objective" },
          { symbol: "\\(f_e\\)", meaning: "focal length of the eyepiece" },
          { symbol: "\\(L\\)", meaning: "length of the tube" },
        ],
      },
      authoredExample: {
        prompt: "A telescope in normal adjustment has an objective of focal length 90 cm and an eyepiece of focal length 3 cm. Find its magnifying power and the length of its tube.",
        steps: [
          "Given: \\(f_o = 90\\) cm, \\(f_e = 3\\) cm.",
          "Magnifying power: \\(m = \\dfrac{f_o}{f_e} = \\dfrac{90}{3} = 30\\).",
          "Tube length: \\(L = f_o + f_e = 90 + 3 = 93\\) cm.",
        ],
        answer: "Magnifying power 30; tube length 93 cm",
      },
      selfCheckExample: {
        prompt: "A telescope in normal adjustment has a magnifying power of 15 and an eyepiece of focal length 4 cm. Find the focal length of the objective and the length of the tube.",
        steps: [
          "\\(f_o = m f_e = 15 \\times 4 = 60\\) cm.",
          "\\(L = 60 + 4 = 64\\) cm.",
        ],
        answer: "60 cm; 64 cm",
      },
      practiceSet: [
        { prompt: "Is the final image seen through an astronomical telescope erect or inverted?", answer: "Inverted" },
        { prompt: "What is added to a terrestrial telescope to make its final image erect?", answer: "A pair of inverting lenses" },
        { prompt: "On what does the resolving power of a telescope depend?", answer: "On the diameter of the objective: a wider objective resolves better" },
      ],
      pyqExampleId: "606d2380-b048-48bc-88a2-5511a8805ec2",
      traps: [
        {
          title: "Magnifying power fe/fo",
          body: "The objective's long focal length goes on top: m = fo/fe. Turned over, the telescope would make things look smaller.",
        },
        {
          title: "Tube length fo − fe",
          body: "In normal adjustment the lenses are fo + fe apart, because the first image sits at the focus of both lenses. When the tube length is given, fe = L − fo.",
        },
        {
          title: "Small aperture for the objective",
          body: "The objective needs a large focal length AND a large aperture: the focal length for magnification, the aperture for light and resolving power. An option pairing a large focal length with a small aperture is the slip.",
        },
        {
          title: "Eyepiece with the longer focus",
          body: "The eyepiece has the SHORTER focal length. A telescope with the two lenses swapped would not magnify.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapro-mirror-objective",
      name: "Why modern telescopes use a concave mirror",
      intuition:
        "To see faint, far objects a telescope needs a very wide objective. A glass lens that wide is heavy, can be held only at its edge, and splits white light into colours. A curved mirror does the same focusing job, weighs less, can be propped up from behind and splits no colours at all.",
      definition:
        "- A telescope whose objective is a **concave mirror** is a **reflecting telescope**.\n" +
        "- **Reason 1:** a mirror has **no chromatic aberration**, since reflection treats every colour alike.\n" +
        "- **Reason 2:** **mechanical support** is easier: a mirror weighs much less than a lens of the same optical quality and can be supported over its whole back, not just its rim.\n" +
        "- **Its problem:** the mirror focuses light inside the tube, where an eyepiece and observer would block some light. The **Cassegrain** telescope uses a **convex secondary mirror** to send the light through a hole in the primary mirror; it gives a large focal length in a short tube.",
      table: {
        columns: ["Point", "Lens objective (refracting)", "Mirror objective (reflecting)"],
        rows: [
          { cells: ["Objective", "A convex lens of large focal length", "A concave mirror"] },
          {
            cells: ["Chromatic aberration", "Present: a lens brings different colours to different foci", "None: a mirror reflects all colours alike"],
            noteAmber: "Board 2024 asked why reflecting telescopes use a concave mirror; both reasons in that MCQ were true.",
          },
          { cells: ["Weight and support", "Heavy when large, held only by its edge", "Lighter, supported over its whole back surface"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of mirror is the secondary mirror of a Cassegrain telescope?", answer: "A convex mirror" },
        { prompt: "Why does a reflecting telescope need a design such as the Cassegrain?", answer: "Its mirror focuses light inside the tube, where an observer would block light; the secondary mirror sends the light out through a hole in the primary" },
      ],
      pyqExampleId: "7f0f3852-58b0-4315-b283-b7a8b0b3fff0",
      traps: [
        {
          title: "Only one reason true",
          body: "Both reasons are true: a mirror has no chromatic aberration, AND it is easier to support. An option that keeps only one of them is wrong.",
        },
        {
          title: "Convex mirror as the objective",
          body: "The objective is a CONCAVE mirror. In a Cassegrain the small convex mirror is only the secondary.",
        },
      ],
    },
  ],
};
