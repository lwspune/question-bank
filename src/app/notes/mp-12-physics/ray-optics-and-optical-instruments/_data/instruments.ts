import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Optical Instruments",
  title: "The Simple Microscope and Telescopes",
  oneLineDefinition:
    "A simple microscope is a convex lens of short focal length giving an erect, virtual, magnified image, with magnification 1 + D/f at the near point and D/f at infinity; a telescope pairs a long-focus objective with a short-focus eyepiece (m = fo/fe), and a reflecting telescope uses a concave mirror as its objective.",
  whyItMatters:
    "6 questions: two from 2023, two from 2024, one from 2025 and one from 2026. The written answers ask two differences between refracting and reflecting telescopes (2023), the simple microscope's ray diagram and magnification with the image at infinity and at the near point (2024), and a telescope's magnifying power and length (2026). The objective parts ask how the eyepiece's focal length compares with the objective's (2023), what a reflecting telescope uses a concave mirror as (2024) and what focal length a simple microscope has (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppro-simple-microscope",
      name: "The simple microscope (magnifier)",
      intuition:
        "Your eye cannot focus on anything closer than about 25 cm, so a tiny object held there looks small. A convex lens lets you hold the object much closer while the eye still sees a sharp image, so the object fills a bigger angle and looks bigger.",
      definition:
        "- A **simple microscope** is a converging lens of **small focal length**. The object is placed at the focus or just inside it, and the image is **erect, virtual and magnified**, on the same side as the object.\n" +
        "**Board derivation:**\n" +
        "- **Image at the near point** (\\(v = -D\\), \\(D \\approx 25\\) cm): from \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\), \\(m = \\dfrac{v}{u} = 1 - \\dfrac{v}{f} = 1 + \\dfrac{D}{f}\\).\n" +
        "- **Image at infinity** (object at the focus): the object of height h subtends \\(\\theta_o = \\dfrac{h}{D}\\) at the near point without the lens and \\(\\theta_i = \\dfrac{h}{f}\\) with it, so the angular magnification is \\(m = \\dfrac{\\theta_i}{\\theta_o} = \\dfrac{D}{f}\\), one less than at the near point.\n" +
        "- A shorter focal length gives a larger magnification, but for realistic lenses a simple microscope stays below about 9.",
      formula: {
        label: "Magnification of a simple microscope",
        latex: "m = 1 + \\frac{D}{f}\\ \\text{(near point)}, \\qquad m = \\frac{D}{f}\\ \\text{(infinity)}",
      },
      authoredExample: {
        prompt: "A convex lens of focal length 4 cm is used as a simple microscope. Find its magnification when the image is at the near point (D = 25 cm) and when it is at infinity.",
        steps: [
          "Given: \\(f = 4\\) cm, \\(D = 25\\) cm.",
          "Near point: \\(m = 1 + \\dfrac{D}{f} = 1 + \\dfrac{25}{4} = 7.25\\).",
          "Infinity: \\(m = \\dfrac{D}{f} = \\dfrac{25}{4} = 6.25\\).",
        ],
        answer: "7.25 at the near point; 6.25 at infinity",
      },
      selfCheckExample: {
        prompt: "What focal length must a simple microscope have to give a magnification of 5 with the image at the near point (D = 25 cm)?",
        steps: ["\\(5 = 1 + \\dfrac{25}{f}\\), so \\(f = \\dfrac{25}{4} = 6.25\\) cm."],
        answer: "6.25 cm",
      },
      practiceSet: [
        { prompt: "Where must the object be placed for a simple microscope to form its image at infinity?", answer: "At the focus of the lens" },
        { prompt: "Is the image formed by a simple microscope real or virtual, erect or inverted?", answer: "Virtual and erect (and magnified)" },
      ],
      pyqExampleId: "46a8f2a1-7310-4feb-9fcf-afd9337e5e24",
      traps: [
        {
          title: "1 − D/f",
          body: "With the image at the near point, m = 1 + D/f. With v = −D the minus signs cancel; a magnification below 1 cannot be a magnifier.",
        },
        {
          title: "Long focal length for more magnification",
          body: "m = 1 + D/f grows as f gets SMALLER. The 2025 blank wanted 'short'.",
        },
        {
          title: "Ray diagram missing",
          body: "Draw the object between the lens and F, one ray parallel to the axis bending through F, one through the optical centre, and both produced back to meet at the erect image. The labelled diagram carries marks of its own.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppro-refracting-telescope",
      name: "The refracting (astronomical) telescope",
      intuition:
        "A distant tower looks tiny because the angle it makes at your eye is small. The telescope's long objective makes a small real image of it inside the tube, and the short eyepiece lets you look at that image from very close, so the angle grows.",
      definition:
        "- The **objective** has a large focal length \\(f_o\\) and a large aperture; the **eyepiece** has a small focal length \\(f_e\\).\n" +
        "- The objective forms a real image at its second focal point; the eyepiece magnifies it, and the final image is **inverted**.\n" +
        "- **Magnifying power** = angle subtended at the eye by the final image ÷ angle the object subtends at the eye: \\(m = \\dfrac{f_o}{f_e}\\) (final image at infinity, normal adjustment).\n" +
        "- **Length of the tube** in normal adjustment: \\(L = f_o + f_e\\).\n" +
        "- A larger objective gathers more light, so fainter objects are seen, and gives a better **resolving power**. Terrestrial telescopes add a pair of inverting lenses to make the image erect.",
      formula: {
        label: "Telescope in normal adjustment",
        latex: "m = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e",
      },
      authoredExample: {
        prompt: "A telescope in normal adjustment has a magnifying power of 20 and a tube 105 cm long. Find the focal lengths of its objective and eyepiece.",
        steps: [
          "Given: \\(\\dfrac{f_o}{f_e} = 20\\), \\(f_o + f_e = 105\\) cm.",
          "Substitution: \\(20f_e + f_e = 105\\), so \\(f_e = 5\\) cm.",
          "\\(f_o = 20 \\times 5 = 100\\) cm.",
        ],
        answer: "Objective 100 cm; eyepiece 5 cm",
      },
      selfCheckExample: {
        prompt: "Give two reasons why the objective of an astronomical telescope is made with a large diameter.",
        steps: ["A larger area gathers more light, so fainter objects can be seen; and the resolving power also improves with diameter."],
        answer: "Greater light-gathering power and greater resolving power",
      },
      practiceSet: [
        { prompt: "Is the final image in an astronomical telescope erect or inverted?", answer: "Inverted" },
        { prompt: "What do terrestrial telescopes have in addition, to make the final image erect?", answer: "A pair of inverting lenses" },
      ],
      pyqExampleId: "8b823356-451d-49c2-873b-8ab21b85926d",
      traps: [
        {
          title: "Magnifying power fe/fo",
          body: "The long focal length goes ON TOP: m = fo/fe. Upside down, a telescope would make things look smaller.",
        },
        {
          title: "Tube length fo − fe",
          body: "In normal adjustment the two lenses are fo + fe apart: the image sits at the objective's focus and the eyepiece's focus at once.",
        },
        {
          title: "Eyepiece with the longer focal length",
          body: "The eyepiece has the SHORTER focal length and the objective the longer one, as the 2023 MCQ asked.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppro-reflecting-telescope",
      name: "Refracting and reflecting telescopes compared",
      intuition:
        "To see faint, far objects a telescope needs a very wide objective. A huge glass lens is heavy, sags at its rim and splits colours. A curved mirror does the same focusing job, is lighter, can be held up from behind and splits no colours at all.",
      definition:
        "- A **reflecting telescope** uses a **concave mirror** as its objective.\n" +
        "- The mirror focuses light inside the tube, where an eyepiece and observer would block some light. The **Cassegrain** design solves this with a convex secondary mirror that sends the light through a hole in the primary mirror; it gives a large focal length in a short tube.",
      table: {
        columns: ["Point", "Refracting telescope", "Reflecting telescope"],
        rows: [
          { cells: ["Objective", "A convex lens of long focal length", "A concave mirror"], noteAmber: "Board 2024 asked, as a blank, that the concave mirror is the objective." },
          { cells: ["Chromatic aberration", "A lens objective gives coloured fringes", "None: a mirror has no chromatic aberration"], noteAmber: "Board 2023 asked any two differences between the two telescopes." },
          { cells: ["Weight and support", "A large lens is heavy and can be held only by its rim", "A mirror weighs less and is supported over its whole back"] },
          { cells: ["Largest made", "Lens objective about 1.02 m (40 inch) across, at the Yerkes Observatory", "Mirror about 5.08 m (200 inch) across, at Mt. Palomar"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is there no chromatic aberration in a reflecting telescope?", answer: "Reflection does not depend on wavelength, so a mirror focuses all colours at the same point" },
        { prompt: "In a Cassegrain telescope, what kind of mirror is the secondary mirror?", answer: "A convex mirror" },
      ],
      pyqExampleId: "83303406-c8e4-4b68-bcac-5f8b67565c7e",
      traps: [
        {
          title: "Convex mirror as the objective",
          body: "The objective of a reflecting telescope is a CONCAVE mirror; in a Cassegrain the small convex mirror is only the secondary.",
        },
        {
          title: "One side of the difference",
          body: "A 'difference' point must say both sides: 'a lens has chromatic aberration, a mirror has none', not just 'a mirror has no chromatic aberration'.",
        },
      ],
    },
  ],
};
