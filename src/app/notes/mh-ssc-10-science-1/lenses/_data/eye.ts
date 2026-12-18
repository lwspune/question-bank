import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_LN_EYE_NOTE: SubtopicNote = {
  subtopicName: "Human Eye and Defects of Vision",
  title: "The Human Eye, Accommodation and Defects of Vision",
  oneLineDefinition:
    "The eye lens forms a real, inverted image on the retina and changes its focal length to see near and far (power of accommodation); when it cannot, the eye suffers nearsightedness, farsightedness or presbyopia, corrected with concave, convex or bifocal lenses.",
  whyItMatters:
    "27 questions, twenty-two of them from board papers, the most of any page in this chapter. The board asked the labelled diagram of the eye (2018, 2020, 2025), the near point of 25 cm (2020, 2025, 2026), a defect from a figure with its reasons and correction (2016, 2023, 2026), the defect and lens from the power of spectacles (2018, 2019), the two defects side by side (2024) and a match or an odd one out (2024, 2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ln-eyeparts",
      name: "Parts of the human eye and their work",
      intuition:
        "The eye works like a camera: a clear window lets light in, a hole of changing size controls how much, a lens focuses it, and a light-sensitive screen at the back records the picture for the brain.",
      definition:
        "- The eyeball is nearly spherical, about **2.4 cm** across. In a relaxed state the focal length of a healthy eye is **2 cm**; its other focus is on the retina.\n" +
        "- Light enters through the **cornea**. The **maximum** amount of incident light is refracted at the **outer surface of the cornea**.\n" +
        "- The **crystalline lens** is **double convex** and transparent. It makes small adjustments of focal length and forms a **real and inverted** image on the **retina**.\n" +
        "- Retina cells get excited by light and make electric signals, which the **optic nerve** carries to the **brain**. The brain lets us see objects as they actually are.\n" +
        "- **Rod-like cells** respond to the intensity of light, even faint light. **Conical cells** respond to colour, but not in faint light, so we see colours only in **bright light**. People lacking some conical cells are **colour blind**.\n" +
        "- **Persistence of vision:** the image stays on the retina for **1/16th of a second** after the object is removed.",
      table: {
        columns: ["Part", "What it is", "Its work"],
        rows: [
          {
            cells: ["Cornea", "Thin transparent membrane at the front", "Lets light in; most refraction happens at its outer surface"],
            noteAmber: "Board 2020 asked the screen at which the most light is refracted: the cornea.",
            pyqExampleId: "0fe552e4-0431-4020-98b9-483a94530c66",
          },
          { cells: ["Iris", "Dark, fleshy screen behind the cornea; its colour differs from person to person", "Changes the size of the pupil"] },
          {
            cells: ["Pupil", "Small hole of changing diameter at the centre of the iris", "Controls the light entering: contracts in bright light, widens in dim light"],
            pyqExampleId: "fa541889-cd51-429a-b7df-3d1906ab44a0",
          },
          { cells: ["Eye lens with its muscles", "Double convex, transparent crystalline lens", "Changes focal length to focus the image on the retina"] },
          {
            cells: ["Retina", "Screen of light-sensitive rod and cone cells", "Forms electric signals from the image"],
            pyqExampleId: "96af7cc5-4a65-4703-84b5-02bafa03e2b7",
          },
          { cells: ["Optic nerve", "Nerve from the retina to the brain", "Carries the signals to the brain"] },
        ],
      },
      selfCheckExample: {
        prompt: "You walk out of a dark room into bright sunlight. What happens to your pupil, and why?",
        steps: [
          "The pupil controls the amount of light entering the eye.",
          "In bright light it contracts, so less light reaches the retina.",
        ],
        answer: "The pupil contracts to let in less light",
      },
      practiceSet: [
        { prompt: "What is the nature of the image formed on the retina?", answer: "Real and inverted" },
        { prompt: "Which cells of the retina give information about colour?", answer: "The conical (cone) cells" },
        { prompt: "For how long does an image stay on the retina after the object is removed?", answer: "For 1/16th of a second (persistence of vision)" },
        { prompt: "Name the nerve that carries signals from the retina to the brain.", answer: "The optic nerve" },
      ],
      pyqExampleId: "0fe552e4-0431-4020-98b9-483a94530c66",
      traps: [
        {
          title: "An eye diagram with missing labels",
          body: "The diagram earns marks only when labelled: cornea, iris, pupil, eye lens, ciliary muscles, retina and optic nerve at least. An unlabelled sketch gets little.",
        },
        {
          title: "Most refraction at the eye lens",
          body: "The most light is refracted at the outer surface of the cornea. The lens only fine-tunes the focus.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ln-accommodation",
      name: "Power of accommodation, near point and far point",
      intuition:
        "Look at the far horizon and then at your palm: the scene stays sharp because the eye lens quietly changes shape. It can do this only so far, which is why a book pressed to your nose goes blurred.",
      definition:
        "- Seeing a **distant** object, the eye lens becomes **flat** and its focal length **increases**. Seeing a **nearby** object, it becomes **more rounded** and its focal length **decreases**.\n" +
        "- **Power of accommodation:** the capacity of the lens to change its focal length as per need. The lens cannot change it beyond a limit.\n" +
        "- **Minimum distance of distinct vision:** the least distance at which an object is clearly visible without stress on the eye. The object's position there is the **near point**, at **25 cm** for a normal eye.\n" +
        "- **Farthest distance of distinct vision:** the position there is the **far point**, at **infinity** for a normal eye.\n" +
        "- **Reason, board style:** an object closer than 25 cm needs the lens to shorten its focal length further, but it cannot go beyond its limit. So the image is not formed on the retina and the object looks blurred.",
      table: {
        columns: ["Term", "Meaning", "Normal eye"],
        rows: [
          { cells: ["Power of accommodation", "Capacity of the eye lens to change its focal length as per need", "Works between the near point and the far point"] },
          {
            cells: ["Near point", "Position of an object at the minimum distance of distinct vision", "25 cm"],
            noteAmber: "Board 2020 and 2026 asked it as an MCQ, and board 2025 asked the reason.",
            pyqExampleId: "c8b4dc43-20c8-4757-aba2-15e51484d5b8",
          },
          { cells: ["Far point", "Position of an object at the farthest distance of distinct vision", "Infinity"] },
          { cells: ["Lens for a distant object", "Flat, focal length longer", "Relaxed focal length 2 cm"] },
          { cells: ["Lens for a nearby object", "More rounded, focal length shorter", "Limit reached at 25 cm"] },
        ],
      },
      selfCheckExample: {
        prompt: "While you look at a distant hill, is your eye lens flat or rounded, and is its focal length longer or shorter?",
        steps: [
          "For distant objects the lens relaxes and becomes flat.",
          "A flatter lens has a longer focal length.",
        ],
        answer: "Flat, with a longer focal length",
      },
      practiceSet: [
        { prompt: "Where is the far point of a normal eye?", answer: "At infinity" },
        { prompt: "Define the power of accommodation.", answer: "The capacity of the eye lens to change its focal length as per need" },
        { prompt: "What happens to the shape of the eye lens while reading a book?", answer: "It becomes more rounded and its focal length decreases" },
      ],
      pyqExampleId: "af6594e9-5ff8-49c9-9e75-47ec045c86c9",
      traps: [
        {
          title: "A reason without the limit",
          body: "Saying 'the object is too close' is the fact, not the reason. Add the principle: the lens cannot decrease its focal length beyond a limit, so the image does not fall on the retina.",
        },
        {
          title: "Mixing near point and far point",
          body: "Near point 25 cm, far point infinity for a normal eye. Accommodation without 'as per need' is an incomplete definition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ln-defects",
      name: "Nearsightedness, farsightedness and presbyopia",
      intuition:
        "Each defect is a focus in the wrong place. Too strong an eye focuses in front of the retina, too weak an eye behind it, and a spectacle lens moves the focus back onto the retina.",
      definition:
        "- **Nearsightedness (myopia):** nearby objects are clear, distant ones indistinct. The **far point** shifts closer than infinity; the image of a distant object forms **in front of** the retina. **Corrected by a concave lens** (negative power), which diverges the rays so the eye lens can focus them on the retina.\n" +
        "- **Farsightedness (hypermetropia):** distant objects are clear, nearby ones indistinct. The **near point** shifts farther than 25 cm; images of nearby objects form **behind** the retina. **Corrected by a convex lens** (positive power), which converges the rays before they reach the eye lens.\n" +
        "- **Presbyopia:** the focusing power of the eye lens decreases with age. The muscles near the lens lose their ability to change its focal length, the near point shifts farther away, and old people cannot see nearby objects clearly.\n" +
        "- **Bifocal lens:** for a person with both nearsightedness and farsightedness. The upper part is concave (for nearsightedness) and the lower part convex (for farsightedness). The exercise matches presbyopia, the problem of old age, with the bifocal lens.\n" +
        "- A **correction diagram** shows the spectacle lens in front of the eye and the rays meeting exactly on the retina.",
      table: {
        columns: ["Point", "Nearsightedness (myopia)", "Farsightedness (hypermetropia)"],
        rows: [
          {
            cells: ["Seen clearly", "Nearby objects", "Faraway objects"],
            noteAmber: "Board 2025 matched farsightedness with 'faraway object can be seen clearly'.",
            pyqExampleId: "4e4031b4-199e-4bdd-90fd-53e75e9f9ee5",
          },
          { cells: ["Point that shifts", "Far point comes closer than infinity", "Near point moves farther than 25 cm"] },
          {
            cells: ["Where the image forms", "In front of the retina", "Behind the retina"],
            noteAmber: "Board 2024 gave both ray diagrams and asked the defect, image position and lens for each.",
            pyqExampleId: "a682985e-cf29-4005-8e4c-1c2967ef7bfe",
          },
          { cells: ["Reason 1", "Curvature of cornea and eye lens increases; muscles near the lens cannot relax, so converging power stays large", "Curvature of cornea and eye lens decreases, so converging power becomes less"] },
          { cells: ["Reason 2", "Eyeball elongates, so the distance between lens and retina increases", "Eyeball flattens, so the distance between lens and retina decreases"] },
          { cells: ["Correcting lens", "Concave lens, negative power", "Convex lens, positive power"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student reads his book easily but cannot read the blackboard from the last bench. Name the defect and the lens that corrects it.",
        steps: [
          "Nearby objects are clear and distant ones are not.",
          "That is nearsightedness, where the image of a distant object forms in front of the retina.",
          "A concave lens diverges the rays so that the image moves back onto the retina.",
        ],
        answer: "Nearsightedness (myopia); a concave lens",
      },
      practiceSet: [
        { prompt: "Which defect of vision comes with old age?", answer: "Presbyopia" },
        { prompt: "In which defect does the image of a nearby object form behind the retina?", answer: "Farsightedness (hypermetropia)" },
        { prompt: "What does each part of a bifocal lens correct?", answer: "The upper concave part corrects nearsightedness, the lower convex part farsightedness" },
        { prompt: "Give the two reasons for nearsightedness.", answer: "The curvature of the cornea and eye lens increases, and the eyeball elongates" },
      ],
      pyqExampleId: "4e4031b4-199e-4bdd-90fd-53e75e9f9ee5",
      traps: [
        {
          title: "Reading the name backwards",
          body: "A farsighted person sees FAR objects clearly and cannot see near ones. A nearsighted person sees NEAR objects clearly.",
        },
        {
          title: "Swapping the reasons",
          body: "Myopia: curvature increases and the eyeball elongates. Hypermetropia: curvature decreases and the eyeball flattens. Board 2023 and 2026 asked these.",
        },
        {
          title: "A correction diagram without the lens",
          body: "Draw the concave or convex lens in front of the eye and the rays meeting ON the retina, and label both. Showing only the defective eye loses the marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1-ln-spectacles",
      name: "Reading the power of spectacles",
      intuition:
        "The sign on a spectacle prescription tells the whole story. Plus means a convex lens for a farsighted eye, minus means a concave lens for a nearsighted eye, and one over the number gives the focal length in metres.",
      definition:
        "- **Positive power:** convex lens (positive focal length), worn for **farsightedness**.\n" +
        "- **Negative power:** concave lens (negative focal length), worn for **nearsightedness**.\n" +
        "- **Focal length:** \\(f = \\dfrac{1}{P}\\) in metre, with the same sign as P.\n" +
        "- The power differs from eye to eye, depending on how large the defect is.\n" +
        "- Board sets give one power and ask three things: the lens, the defect and the focal length. Answer each part separately.",
      formula: {
        label: "Focal length from the power",
        latex: "f = \\frac{1}{P} \\quad (f \\text{ in m}, P \\text{ in D})",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power of the spectacle lens in dioptre" },
          { symbol: "\\(f\\)", meaning: "focal length in metre" },
        ],
      },
      authoredExample: {
        prompt: "The power of the lenses in Ravi's spectacles is −1.25 D. Name the lens, the defect, and find the focal length.",
        steps: [
          "The power is negative, so the lens is concave.",
          "A concave lens corrects nearsightedness.",
          "Given: \\(P = -1.25\\) D. Formula: \\(f = \\dfrac{1}{P}\\).",
          "\\(f = \\dfrac{1}{-1.25} = -0.8\\) m \\(= -80\\) cm.",
        ],
        answer: "Concave lens; nearsightedness; f = −0.8 m = −80 cm",
      },
      selfCheckExample: {
        prompt: "A doctor prescribes spectacles of power +4 D. Name the lens and the defect, and find the focal length.",
        steps: [
          "Positive power means a convex lens, used for farsightedness.",
          "\\(f = \\dfrac{1}{4} = +0.25\\) m \\(= 25\\) cm.",
        ],
        answer: "Convex lens; farsightedness; f = +0.25 m",
      },
      practiceSet: [
        { prompt: "Spectacles have a power of −3 D. Which defect do they correct?", answer: "Nearsightedness (myopia), with a concave lens" },
        { prompt: "A lens of power +0.8 D is prescribed. Find its focal length.", answer: "+1.25 m, a convex lens" },
        { prompt: "Why does a lens for farsightedness have positive power?", answer: "It is a convex lens, whose focal length is positive" },
      ],
      pyqExampleId: "7cd18554-ee34-4edb-8930-d8feefb8efae",
      traps: [
        {
          title: "Reading negative power as weak power",
          body: "The minus sign names the lens, not its strength: negative power means a concave lens for nearsightedness.",
        },
        {
          title: "Focal length without its sign or unit",
          body: "Write \\(f = -0.8\\) m, not 0.8. The sign shows a concave lens and the unit is metre because P is in dioptre.",
        },
      ],
    },
  ],
};
