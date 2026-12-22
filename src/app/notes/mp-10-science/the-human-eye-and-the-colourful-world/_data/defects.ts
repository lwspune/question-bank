import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_EY_DEFECTS_NOTE: SubtopicNote = {
  subtopicName: "Defects of Vision and their Correction",
  title: "Myopia, Hypermetropia and Presbyopia: Causes and Lenses",
  oneLineDefinition:
    "A myopic eye cannot see far and needs a concave lens, a hypermetropic eye cannot see near and needs a convex lens, and presbyopia is the loss of focusing power that comes with age.",
  whyItMatters:
    "2 questions. A 2025 true or false said myopia is corrected by a convex lens (it is false). A 2026 written answer asked for the main causes of presbyopia.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsey-myopia-hypermetropia",
      name: "Myopia and hypermetropia and the lens for each",
      intuition:
        "Think of where the rays meet. In a short-sighted eye they meet too early, before the retina, so the eye needs a lens that spreads them out a little: concave. In a long-sighted eye they would meet too late, behind the retina, so the eye needs a lens that pulls them in: convex.",
      definition:
        "- **Myopia (near-sightedness):** near things are clear, **far things are blurred**. The far point is nearer than infinity.\n" +
        "- In myopia the image of a far object forms **in front of the retina**.\n" +
        "- **Causes of myopia:** (1) too much curvature of the eye lens; (2) the eyeball is too long.\n" +
        "- **Correction:** a **concave lens** of suitable power. Its power is **negative**.\n" +
        "- **Hypermetropia (far-sightedness):** far things are clear, **near things are blurred**. The near point is farther than 25 cm.\n" +
        "- In hypermetropia the light from a near object would focus **behind the retina**.\n" +
        "- **Causes of hypermetropia:** (1) the focal length of the eye lens is too long; (2) the eyeball has become too small.\n" +
        "- **Correction:** a **convex lens** of suitable power. Its power is **positive**.",
      formula: {
        label: "Lens formula and power (focal length in metres for power in dioptres)",
        latex: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}, \\qquad P = \\frac{1}{f}",
      },
      authoredExample: {
        prompt: "A short-sighted student can see clearly only up to 80 cm. What lens, and of what power, does she need to see the blackboard from the back of the class?",
        steps: [
          "The lens must make an image of a far object at her far point: \\(u = -\\infty\\), \\(v = -80\\) cm.",
          "\\(\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u} = -\\frac{1}{80} - 0\\), so \\(f = -80\\) cm \\(= -0.8\\) m.",
          "\\(P = \\frac{1}{f} = \\frac{1}{-0.8} = -1.25\\) D.",
        ],
        answer: "A concave lens of power \\(-1.25\\) D (focal length 80 cm)",
      },
      selfCheckExample: {
        prompt: "The near point of a long-sighted man is 50 cm. Find the power of the lens he needs to read a newspaper held at 25 cm.",
        steps: [
          "The lens must make an image of the paper (\\(u = -25\\) cm) at his near point (\\(v = -50\\) cm).",
          "\\(\\frac{1}{f} = -\\frac{1}{50} + \\frac{1}{25} = \\frac{-1 + 2}{50} = \\frac{1}{50}\\), so \\(f = +50\\) cm \\(= +0.5\\) m.",
          "\\(P = \\frac{1}{0.5} = +2\\) D.",
        ],
        answer: "A convex lens of power +2 D",
      },
      practiceSet: [
        { prompt: "Where does the image of a distant object form in a short-sighted eye?", answer: "In front of the retina" },
        { prompt: "Name the two causes of hypermetropia.", answer: "The focal length of the eye lens is too long; the eyeball is too small" },
        { prompt: "Is the power of a lens that corrects far-sightedness positive or negative?", answer: "Positive (it is a convex lens)" },
      ],
      pyqExampleId: "be042b66-f544-47ca-8509-f408d4c12ad8",
      traps: [
        {
          title: "Near-sighted, so a lens for near work",
          body: "A near-sighted person already sees near things. The trouble is far things, and the fix is a concave lens. A statement pairing myopia with a convex lens is false.",
        },
        {
          title: "Long eyeball for hypermetropia",
          body: "A long eyeball causes myopia. Hypermetropia comes from an eyeball that is too small, or a lens whose focal length is too long.",
        },
        {
          title: "Power from centimetres",
          body: "Power in dioptres needs the focal length in metres. A focal length of 80 cm is 0.8 m, giving 1.25 D, not 0.0125 D.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsey-presbyopia",
      name: "Presbyopia and the defects side by side",
      intuition:
        "Grandparents often hold the newspaper at arm's length. With age the muscles that squeeze the eye lens grow weak and the lens itself grows stiff, so it cannot be made thick enough for close print.",
      definition:
        "- **Presbyopia:** with age the **power of accommodation of the eye decreases**. The near point moves farther away, so near objects look blurred without glasses.\n" +
        "- **Causes:** (1) the **ciliary muscles gradually become weak**; (2) the **eye lens loses its flexibility**.\n" +
        "- **Correction:** a **convex lens** of suitable power.\n" +
        "- Some people have **both myopia and hypermetropia**. They often need **bifocal lenses**: the upper part is concave, for far vision; the lower part is convex, for reading.\n" +
        "- Myopia, hypermetropia and presbyopia are the **three common refractive defects** of vision.\n" +
        "- **Cataract** is different: the lens of an old person turns milky and cloudy. Vision can be restored by **surgery**.",
      table: {
        columns: ["Defect", "What looks blurred", "Main cause", "Lens that corrects it"],
        rows: [
          { cells: ["Myopia", "Far objects", "Lens too curved or eyeball too long", "Concave"] },
          { cells: ["Hypermetropia", "Near objects", "Focal length too long or eyeball too small", "Convex"] },
          {
            cells: ["Presbyopia", "Near objects, in old age", "Weak ciliary muscles and a stiff eye lens", "Convex (bifocal if both defects)"],
            pyqExampleId: "564fb867-8f01-4382-a30a-ffec95674d60",
            noteAmber: "Board 2026 asked for the main causes of presbyopia.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Which part of a bifocal lens is concave, and what is it for?", answer: "The upper part; it is for seeing distant objects" },
        { prompt: "Which lens corrects presbyopia?", answer: "A convex lens of suitable power" },
        { prompt: "Name the three common refractive defects of vision.", answer: "Myopia, hypermetropia and presbyopia" },
      ],
      pyqExampleId: "564fb867-8f01-4382-a30a-ffec95674d60",
      traps: [
        {
          title: "One cause where two are asked",
          body: "Presbyopia has two causes, and a written answer names both: the ciliary muscles weaken and the eye lens loses flexibility. Writing only one loses half the marks.",
        },
        {
          title: "Presbyopia taken as cataract",
          body: "Presbyopia is a weaker focusing power, fixed with a convex lens. Cataract is a cloudy lens, fixed by surgery. Keep the two apart.",
        },
        {
          title: "Bifocal with convex on top",
          body: "In a bifocal the concave part is at the top, for looking far, and the convex part is at the bottom, for reading.",
        },
      ],
    },
  ],
};
