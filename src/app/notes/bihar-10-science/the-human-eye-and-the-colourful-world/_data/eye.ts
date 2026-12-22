import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_EY_EYE_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "Parts of the Eye, the Pupil and Accommodation",
  oneLineDefinition:
    "The eye is a camera made of living parts: the cornea does most of the bending of light, the iris sets the size of the pupil, the convex eye lens fine-tunes the focus, and the retina catches the image from 25 cm out to infinity.",
  whyItMatters:
    "7 questions, the biggest page of this chapter. A 2024 written answer asked how the eye controls the light entering it. The MCQs asked the kind of lens in the eye (2024 and 2026), where most refraction happens (2024), which camera part is like the retina (2025), the near and far points (2025) and the distance from lens to retina (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsey-parts",
      name: "Parts of the eye and what each does",
      intuition:
        "Follow a ray of light into the eye. It bends most as it crosses the clear front window, slips through a hole whose size is adjusted for the light, is focused a little more by a soft lens, and lands on a screen at the back that sends the picture to the brain.",
      definition:
        "- The eyeball is nearly a sphere, about **2.3 cm** across.\n" +
        "- **Cornea:** the thin, clear bulge at the front. Light enters through it, and **most of the refraction** of light entering the eye happens at its **outer surface**.\n" +
        "- **Iris:** a dark muscular diaphragm behind the cornea. It controls the size of the **pupil**, the hole that lets light in.\n" +
        "- **Eye lens:** a **convex** lens of a clear, jelly-like material. It only fine-tunes the focus so that objects at different distances are focused on the retina.\n" +
        "- **Retina:** a delicate screen with light-sensitive cells. The lens forms a **real, inverted image** on it. The cells send electrical signals to the brain along the **optic nerve**, and the brain shows us the object upright.\n" +
        "- The eye works like a camera: the eye lens is the camera lens, the pupil and iris are the aperture, and the retina is the **film**.",
      table: {
        columns: ["Part of the eye", "Job", "Like this part of a camera"],
        rows: [
          {
            cells: ["Cornea", "Does most of the bending of light", "Front glass of the lens"],
            noteAmber: "Board 2024 MCQ: most refraction happens at the outer surface of the cornea.",
            pyqExampleId: "97898b4c-8d87-4826-b468-858ad838d163",
          },
          { cells: ["Iris and pupil", "Control how much light enters", "Aperture"] },
          { cells: ["Eye lens (convex)", "Fine-tunes the focus", "Lens"] },
          {
            cells: ["Retina", "Screen on which the image forms", "Film"],
            noteAmber: "Board 2025 MCQ: the film of a camera acts like the retina.",
            pyqExampleId: "7697d489-2169-43e9-9527-45b97727b914",
          },
          { cells: ["Optic nerve", "Carries signals to the brain", "No camera part"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the eye carries signals from the retina to the brain?", answer: "The optic nerve" },
        { prompt: "What kind of image does the eye lens form on the retina?", answer: "Real and inverted" },
        { prompt: "About how wide is the human eyeball?", answer: "About 2.3 cm" },
      ],
      pyqExampleId: "d563157d-7b14-4155-9bb1-1ac2b9fbac3e",
      traps: [
        {
          title: "The lens credited with most of the bending",
          body: "The eye lens only fine-tunes the focus. Most of the refraction happens at the outer surface of the CORNEA, where light passes from air into the eye.",
        },
        {
          title: "Concave lens chosen for the eye",
          body: "The eye lens forms a real image on the retina, and only a convex lens can do that. A concave lens appears only as a spectacle lens for myopia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btsey-iris-pupil",
      name: "How the eye controls the light that enters",
      intuition:
        "Walk from a sunny road into a dark room and for a moment you see nothing. The pupil was small for the bright sun and needs a little time to open wide for the dark room.",
      definition:
        "- The **pupil** is the opening in the middle of the iris through which light enters the eye.\n" +
        "- The **iris** is a muscular diaphragm. It changes the size of the pupil.\n" +
        "- **In bright light** the iris makes the pupil **smaller**, so less light enters and the retina is not dazzled.\n" +
        "- **In dim light** the iris makes the pupil **larger**, so more light enters.\n" +
        "- The iris also gives the eye its colour.\n" +
        "- A full answer names the part (iris), says what it acts on (the pupil) and gives both cases, bright and dim light.",
      table: {
        columns: ["Light around us", "What the iris does", "Size of the pupil", "Light entering"],
        rows: [
          { cells: ["Bright sunlight", "Contracts the pupil", "Small", "Less"] },
          { cells: ["Dim light or a dark room", "Widens the pupil", "Large", "More"] },
        ],
      },
      practiceSet: [
        { prompt: "What happens to the size of the pupil when you come out of a cinema hall into bright sunlight?", answer: "It becomes smaller" },
        { prompt: "Which part of the eye gives it its colour?", answer: "The iris" },
        { prompt: "Why can you not see clearly for a short time after entering a dark room from bright light?", answer: "The pupil is still small and takes time to widen and let in more light" },
      ],
      pyqExampleId: "3cfb7002-84d3-4b0b-bbed-37a57836b2ef",
      traps: [
        {
          title: "Pupil said to control the light",
          body: "The pupil is only a hole. It is the IRIS that changes the size of the pupil. Name the iris as the part that does the controlling.",
        },
        {
          title: "Only one case given",
          body: "Say what happens in bright light AND in dim light. Writing one case leaves half the answer out.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsey-accommodation",
      name: "Accommodation, near point and far point",
      intuition:
        "The distance from the eye lens to the retina is fixed. To focus a near object and a far one on the same retina, the eye must change the lens itself: thicker for near things, thinner for far things.",
      definition:
        "- **Ciliary muscles** hold the eye lens. When they **relax**, the lens becomes **thin** and its focal length increases: we see distant objects clearly.\n" +
        "- When they **contract**, the lens becomes **thick** and its focal length decreases: we see nearby objects clearly.\n" +
        "- The ability of the eye lens to adjust its focal length is called **accommodation**.\n" +
        "- **Near point** (least distance of distinct vision): the nearest point at which an object is seen clearly without strain. For a young adult with normal vision it is about **25 cm**.\n" +
        "- **Far point:** the farthest point up to which the eye sees clearly. For a normal eye it is **infinity**.\n" +
        "- So a normal eye sees clearly from 25 cm to infinity. The focal length of the eye lens cannot be made smaller than a certain limit, which is why there is a near point at all.",
      formula: {
        label: "Lens formula for the eye (lens to retina distance v is fixed)",
        latex: "\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}",
        symbols: [
          { symbol: "\\(f\\)", meaning: "focal length of the eye lens" },
          { symbol: "\\(v\\)", meaning: "distance from the eye lens to the retina (fixed)" },
          { symbol: "\\(u\\)", meaning: "distance of the object, negative because it is in front of the lens" },
        ],
      },
      authoredExample: {
        prompt: "In a model eye the lens is 2 cm from the retina. Find the focal length of the lens when it looks at a very distant star, and when it reads a book held 30 cm away.",
        steps: [
          "Distant star: \\(u = -\\infty\\), so \\(\\frac{1}{u} = 0\\) and \\(\\frac{1}{f} = \\frac{1}{2}\\). So \\(f = 2\\) cm.",
          "Book: \\(u = -30\\) cm, \\(v = +2\\) cm.",
          "\\(\\frac{1}{f} = \\frac{1}{2} - \\frac{1}{-30} = \\frac{15}{30} + \\frac{1}{30} = \\frac{16}{30}\\).",
          "\\(f = \\frac{30}{16} = 1.875\\) cm, about 1.9 cm.",
          "The focal length is shorter for the near book: the ciliary muscles contract and the lens grows thicker.",
        ],
        answer: "2 cm for the star; about 1.9 cm for the book",
      },
      selfCheckExample: {
        prompt: "The same model eye (lens 2 cm from the retina) looks at a tree 1 m away. What focal length must its lens have?",
        steps: [
          "\\(u = -100\\) cm, \\(v = +2\\) cm.",
          "\\(\\frac{1}{f} = \\frac{1}{2} + \\frac{1}{100} = \\frac{50 + 1}{100} = \\frac{51}{100}\\).",
          "\\(f = \\frac{100}{51} \\approx 1.96\\) cm.",
        ],
        answer: "About 1.96 cm",
      },
      practiceSet: [
        { prompt: "What happens to the eye lens when the ciliary muscles relax?", answer: "It becomes thin and its focal length increases" },
        { prompt: "What is the ability of the eye lens to change its focal length called?", answer: "Accommodation" },
        { prompt: "Which muscles change the thickness of the eye lens?", answer: "The ciliary muscles" },
      ],
      pyqExampleId: "ad2917c0-4fb0-4904-a047-366e9e2cb415",
      traps: [
        {
          title: "Thick lens for far objects",
          body: "A thick lens bends light more, which suits a NEAR object. So the ciliary muscles contract for near things (thick lens) and relax for distant things (thin lens).",
        },
        {
          title: "Near point written without its unit",
          body: "The near point of a normal eye is 25 cm, and the far point is infinity. A bare \"25\" loses the mark, and 25 cm is not the size of the eyeball.",
        },
      ],
    },
  ],
};
