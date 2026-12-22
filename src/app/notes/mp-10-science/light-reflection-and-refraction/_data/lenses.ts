import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LR_LENSES_NOTE: SubtopicNote = {
  subtopicName: "Spherical Lenses and Image Formation",
  title: "Spherical Lenses: Kinds, Parts and Images",
  oneLineDefinition:
    "A lens is a transparent material bound by two surfaces, at least one of them spherical; a convex lens converges light and a concave lens diverges it.",
  whyItMatters:
    "2 questions. A 2-mark Q11 in 2023 asked what a biconvex lens is called, and a 2026 MCQ asked which material cannot be used to make a lens. The image rules below have not been asked in these papers yet, but they are in the book and a lens ray diagram can come in any year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslr-lens-kinds",
      name: "Convex and concave lenses, and their parts",
      intuition:
        "A lens works by refraction, so light must pass through it. That is why a lens is always made of something transparent, like glass, plastic or water in a curved container. Its shape decides whether it pulls rays together or spreads them apart.",
      definition:
        "- **Lens:** a piece of **transparent** material bound by two surfaces, of which one or both are spherical. An opaque material cannot be a lens, because light cannot pass through it.\n" +
        "- **Convex lens:** two spherical surfaces **bulging outwards**, also called a **double convex** or **biconvex** lens. It is **thicker at the middle** than at the edges and **converges** light, so it is a **converging lens**.\n" +
        "- **Concave lens:** two spherical surfaces **curved inwards**. It is **thicker at the edges** than at the middle and **diverges** light, so it is a **diverging lens**.\n" +
        "- **Optical centre (O):** the central point of a lens. A ray through it passes **without deviation**.\n" +
        "- **Principal axis:** the line through the two centres of curvature of the lens.\n" +
        "- A lens has **two principal foci**, \\(F_1\\) and \\(F_2\\), one on each side. **Focal length (f):** the distance from the optical centre to a principal focus.\n" +
        "- **Sign:** a convex lens has **f positive**; a concave lens has **f negative**.",
      formula: {
        label: "Sign of the focal length of a lens",
        latex: "\\text{Convex: } f > 0 \\qquad \\text{Concave: } f < 0",
      },
      authoredExample: {
        prompt: "A lens is thinner at the middle than at its edges. Name the lens and say what it does to a beam of rays parallel to its principal axis.",
        steps: [
          "Thinner at the middle and thicker at the edges is the shape of a concave lens.",
          "A concave lens spreads light out.",
          "The parallel rays come out spreading, as if they came from the focus \\(F_1\\) on the same side as the light.",
        ],
        answer: "A concave (diverging) lens; the rays spread out as if from its focus",
      },
      selfCheckExample: {
        prompt: "Can a polished sheet of aluminium, curved like a lens, be used as a lens? Give a reason.",
        steps: [
          "A lens forms images by refraction, which needs light to pass through it.",
          "Aluminium is opaque: light does not pass through it.",
        ],
        answer: "No; it is opaque, so light cannot pass through it and be refracted",
      },
      practiceSet: [
        { prompt: "Which lens is called a converging lens?", answer: "A convex lens" },
        { prompt: "What happens to a ray that passes through the optical centre of a lens?", answer: "It goes straight on, without deviation" },
        { prompt: "A lens has focal length -15 cm. Is it convex or concave?", answer: "Concave" },
      ],
      pyqExampleId: "f66f920d-12fc-464e-a431-06541dbb043d",
      traps: [
        {
          title: "Shape and action swapped",
          body: "Thick in the middle is convex and converging. Thick at the edges is concave and diverging. Say both the name and what the lens does to light.",
        },
        {
          title: "Picking a material that only looks solid",
          body: "Water, glass and plastic can all make lenses because they are transparent. A material that light cannot pass through can never be a lens, however it is shaped.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtslr-lens-images",
      name: "Images by convex and concave lenses",
      intuition:
        "A convex lens behaves like a see-through concave mirror. Far objects give small real images on the other side; bring the object closer and the image grows, until inside the focus it turns into a big upright image on the object's own side. A concave lens only ever gives a small upright image.",
      definition:
        "- **Ray rules:** a ray parallel to the axis passes through \\(F_2\\) after a convex lens, or seems to come from \\(F_1\\) after a concave lens. A ray through \\(F_1\\) of a convex lens comes out parallel to the axis. A ray through O goes straight on.\n" +
        "- **Convex lens**, object at infinity: image at \\(F_2\\), point-sized, real and inverted.\n" +
        "- Object beyond \\(2F_1\\): image between \\(F_2\\) and \\(2F_2\\), diminished, real and inverted.\n" +
        "- Object at \\(2F_1\\): image at \\(2F_2\\), **same size**, real and inverted.\n" +
        "- Object between \\(F_1\\) and \\(2F_1\\): image beyond \\(2F_2\\), enlarged, real and inverted.\n" +
        "- Object at \\(F_1\\): image at infinity, highly enlarged, real and inverted.\n" +
        "- Object closer than \\(F_1\\) (between O and \\(F_1\\)): the image forms on the object's **own side**, **virtual, erect and enlarged** (a magnifying glass).\n" +
        "- **Concave lens**, any object: image between \\(F_1\\) and O on the object's side, **virtual, erect and diminished**.",
      authoredExample: {
        prompt: "An object is placed 24 cm from a convex lens of focal length 12 cm. Where is the image, and what is it like?",
        steps: [
          "Twice the focal length is \\(2 \\times 12 = 24\\) cm, so the object is at \\(2F_1\\).",
          "For an object at \\(2F_1\\), the image forms at \\(2F_2\\), on the other side.",
          "That image is real, inverted and the same size as the object.",
        ],
        answer: "At 2F2, 24 cm on the other side; real, inverted and the same size",
      },
      selfCheckExample: {
        prompt: "You want an erect, enlarged image of small letters from a convex lens. Where should the letters be?",
        steps: [
          "A convex lens gives a virtual, erect, enlarged image only for one position.",
          "That is with the object between the optical centre and the focus.",
        ],
        answer: "Between the optical centre O and the focus F1",
      },
      practiceSet: [
        { prompt: "Can a concave lens form a real image of a real object?", answer: "No, its image is always virtual, erect and diminished" },
        { prompt: "Where does a convex lens form the image of an object kept at its focus?", answer: "At infinity" },
        { prompt: "Which lens is used as a magnifying glass?", answer: "A convex lens, with the object inside its focus" },
      ],
      traps: [
        {
          title: "Every convex-lens image is real",
          body: "An object placed inside the focus (between O and F1) is the one exception: it gives an upright, magnified, virtual image on the object's side.",
        },
        {
          title: "Solid lines for virtual rays",
          body: "In a concave-lens diagram the refracted rays only seem to come from F1. Draw those backward lines dotted, with arrows on the real rays, or the diagram loses marks.",
        },
      ],
    },
  ],
};
