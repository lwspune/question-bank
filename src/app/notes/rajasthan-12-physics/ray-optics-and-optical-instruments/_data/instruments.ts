import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Optical Instruments",
  title: "Microscopes and Telescopes",
  oneLineDefinition:
    "A simple microscope magnifies 1 + D/f with the image at the near point; a compound microscope multiplies the objective's L/fo by the eyepiece's magnification; a telescope in normal adjustment magnifies fo/fe, and a reflecting telescope uses a concave mirror as its objective.",
  whyItMatters:
    "3 questions: one each from 2020, 2025 and 2026, all long answers that need a ray diagram. 2026 (an OR) asked to define magnifying power and derive it for a simple microscope with the image at D. 2025 (an OR) asked the power of a lens and the compound microscope's magnification. 2020, on the old syllabus, asked presbyopia with the construction and working of a reflecting telescope.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-simple-microscope",
      name: "Magnifying power of a simple microscope",
      intuition:
        "Things look bigger when they fill a bigger angle at the eye, but the eye cannot focus closer than about 25 cm. A convex lens lets you bring a small object much nearer while the eye still sees it sharp, so it fills a bigger angle.",
      definition:
        "- A **simple microscope** is a convex lens of short focal length. The object is placed between the lens and its focus; the image is **virtual, erect and magnified**, on the same side as the object.\n" +
        "- **Magnifying power:** the ratio of the angle subtended at the eye by the image to the angle subtended by the object when it is placed at the least distance of distinct vision D (about 25 cm): \\(m = \\dfrac{\\beta}{\\alpha}\\).\n" +
        "**Board derivation** (image at D):\n" +
        "- With the eye close to the lens, \\(\\beta = \\dfrac{h'}{D}\\) and \\(\\alpha = \\dfrac{h}{D}\\), so \\(m = \\dfrac{h'}{h} = \\dfrac{v}{u}\\).\n" +
        "- Lens formula \\(\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}\\); multiply by v: \\(\\dfrac{v}{u} = 1 - \\dfrac{v}{f}\\).\n" +
        "- The image is at the near point, \\(v = -D\\): \\(m = 1 + \\dfrac{D}{f}\\).\n" +
        "- With the image at infinity (object at F), \\(m = \\dfrac{D}{f}\\), one less.",
      formula: {
        label: "Simple microscope",
        latex: "m = 1 + \\frac{D}{f}\\ \\ \\text{(image at D)}, \\qquad m = \\frac{D}{f}\\ \\ \\text{(image at infinity)}",
        symbols: [
          { symbol: "\\(D\\)", meaning: "least distance of distinct vision, about 25 cm" },
          { symbol: "\\(f\\)", meaning: "focal length of the lens" },
        ],
      },
      authoredExample: {
        prompt: "A reading lens of focal length 10 cm is used as a magnifier. Find its magnifying power when the image is at the least distance of distinct vision (25 cm) and when it is at infinity.",
        steps: [
          "Given: \\(f = 10\\) cm, \\(D = 25\\) cm.",
          "Image at D: \\(m = 1 + \\dfrac{D}{f} = 1 + \\dfrac{25}{10} = 3.5\\).",
          "Image at infinity: \\(m = \\dfrac{D}{f} = 2.5\\).",
        ],
        answer: "3.5 with the image at 25 cm; 2.5 with the image at infinity",
      },
      selfCheckExample: {
        prompt: "A simple microscope gives a magnifying power of 11 with the image at 25 cm. Find its focal length.",
        steps: ["\\(11 = 1 + \\dfrac{25}{f}\\), so \\(\\dfrac{25}{f} = 10\\) and \\(f = 2.5\\) cm."],
        answer: "2.5 cm",
      },
      practiceSet: [
        { prompt: "Where is the object placed in a simple microscope when the final image is formed at infinity?", answer: "At the focus of the lens" },
        { prompt: "Is the image in a simple microscope real or virtual, erect or inverted?", answer: "Virtual and erect, and magnified" },
      ],
      pyqExampleId: "bbc9715f-14ac-4ff7-abe5-22647d0c16d5",
      traps: [
        {
          title: "m = 1 − D/f",
          body: "Put v = −D with its sign: the minus signs cancel and m = 1 + D/f. A magnifier with m below 1 would make things look smaller.",
        },
        {
          title: "Object beyond F",
          body: "For a virtual, erect, magnified image the object must be INSIDE the focal length. Draw it between the lens and F, one ray parallel to the axis bending through F and one through the optical centre, both produced back to meet.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-compound-microscope",
      name: "The compound microscope",
      intuition:
        "A compound microscope magnifies in two stages. A tiny, strong objective makes a large real image of the specimen inside the tube; the eyepiece then works as a simple microscope on that image and enlarges it again. The two magnifications multiply.",
      definition:
        "- **Objective:** a convex lens of very short focal length \\(f_o\\). The object sits just beyond its focus, and it forms a **real, inverted, magnified** image inside the focal length of the eyepiece.\n" +
        "- **Eyepiece:** a convex lens of short focal length \\(f_e\\), acting as a simple microscope; the final image is virtual and inverted with respect to the object.\n" +
        "- **Tube length L:** the distance between the second focal point of the objective and the first focal point of the eyepiece.\n" +
        "**Board derivation:**\n" +
        "- From similar triangles, the objective magnifies \\(m_o = \\dfrac{h'}{h} = \\dfrac{L}{f_o}\\).\n" +
        "- The eyepiece magnifies \\(m_e = 1 + \\dfrac{D}{f_e}\\) (final image at D) or \\(\\dfrac{D}{f_e}\\) (at infinity).\n" +
        "- Total: \\(m = m_o m_e = \\dfrac{L}{f_o}\\left(1 + \\dfrac{D}{f_e}\\right)\\), or \\(\\dfrac{L}{f_o}\\cdot\\dfrac{D}{f_e}\\) at infinity.\n" +
        "- Both focal lengths are kept short to get a large magnification.",
      formula: {
        label: "Compound microscope",
        latex: "m = \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)\\ \\ \\text{(image at D)}, \\qquad m = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}\\ \\ \\text{(image at infinity)}",
        symbols: [
          { symbol: "\\(L\\)", meaning: "tube length" },
          { symbol: "\\(f_o, f_e\\)", meaning: "focal lengths of the objective and the eyepiece" },
        ],
      },
      authoredExample: {
        prompt: "A compound microscope has an objective of focal length 1.5 cm, an eyepiece of focal length 5 cm and a tube length of 15 cm. Find its magnification with the final image at 25 cm, and at infinity.",
        steps: [
          "Given: \\(f_o = 1.5\\) cm, \\(f_e = 5\\) cm, \\(L = 15\\) cm, \\(D = 25\\) cm.",
          "Objective: \\(m_o = \\dfrac{L}{f_o} = \\dfrac{15}{1.5} = 10\\).",
          "Final image at D: \\(m_e = 1 + \\dfrac{25}{5} = 6\\), so \\(m = 10 \\times 6 = 60\\).",
          "Final image at infinity: \\(m_e = \\dfrac{25}{5} = 5\\), so \\(m = 50\\).",
        ],
        answer: "60 with the image at 25 cm; 50 at infinity",
      },
      selfCheckExample: {
        prompt: "In a compound microscope the objective magnifies 25 times and the eyepiece 8 times. What is the total magnification?",
        steps: ["\\(m = m_o \\times m_e = 25 \\times 8 = 200\\)."],
        answer: "200",
      },
      practiceSet: [
        { prompt: "Define the tube length of a compound microscope.", answer: "The distance between the second focal point of the objective and the first focal point of the eyepiece" },
        { prompt: "Is the image formed by the objective of a compound microscope real or virtual?", answer: "Real, inverted and magnified" },
      ],
      pyqExampleId: "edd735cc-4af7-4578-95d6-77d356e06838",
      traps: [
        {
          title: "Magnifications added",
          body: "The total magnification is the PRODUCT m₀ × mₑ, not the sum: the eyepiece enlarges an image that is already enlarged.",
        },
        {
          title: "Objective with the longer focal length",
          body: "In a microscope the objective has the SHORTER focal length (the opposite of a telescope). Mixing the two up flips the formula.",
        },
        {
          title: "Diagram without the first image",
          body: "Show the object just beyond Fo, the real image A'B' inside the eyepiece's focal length, and the final virtual image A''B''. Leaving out the intermediate image loses the diagram's marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-telescope",
      name: "Telescopes, refracting and reflecting",
      intuition:
        "A far tower looks small because it makes a tiny angle at your eye. A telescope's objective forms a small real image of it inside the tube, and the eyepiece lets you view that image from very close, so the angle grows. For big telescopes a curved mirror does the objective's job better than a lens.",
      definition:
        "- **Refracting telescope:** an objective lens of **long** focal length \\(f_o\\) and an eyepiece of **short** focal length \\(f_e\\). In normal adjustment (final image at infinity) \\(m = \\dfrac{f_o}{f_e}\\) and the lenses are \\(f_o + f_e\\) apart. The final image is inverted.\n" +
        "- **Reflecting telescope (Cassegrain):** the objective is a large **concave mirror**. Parallel rays from a distant object reflect towards its focus; a small **convex secondary mirror** sends them back through a **hole at the centre** of the primary to the eyepiece, which gives a magnified final image. \\(m = \\dfrac{f_o}{f_e}\\), with \\(f_o = \\dfrac{R}{2}\\) of the primary mirror.\n" +
        "- **Why mirrors:** a mirror has no chromatic aberration, weighs less than a lens of the same size, and can be supported over its whole back, while a big lens can be held only by its rim.\n" +
        "- **Presbyopia** (asked in 2020, on the old syllabus; the present NCERT book has no section on the eye): with age the ciliary muscles weaken and the eye lens loses flexibility, so the near point moves away and near objects look blurred. It is corrected with a **convex lens**, or bifocal lenses if far vision is also weak.",
      formula: {
        label: "Telescope in normal adjustment",
        latex: "m = \\frac{f_o}{f_e}, \\qquad L = f_o + f_e\\ \\ \\text{(refracting)}",
        symbols: [
          { symbol: "\\(f_o\\)", meaning: "focal length of the objective lens or mirror" },
          { symbol: "\\(f_e\\)", meaning: "focal length of the eyepiece" },
        ],
      },
      authoredExample: {
        prompt: "A reflecting telescope has a concave primary mirror of radius of curvature 4 m and an eyepiece of focal length 4 cm. Find its magnifying power in normal adjustment.",
        steps: [
          "Given: \\(R = 4\\) m, so \\(f_o = \\dfrac{R}{2} = 2\\) m \\(= 200\\) cm; \\(f_e = 4\\) cm.",
          "Formula: \\(m = \\dfrac{f_o}{f_e}\\).",
          "Substitution: \\(m = \\dfrac{200}{4} = 50\\).",
        ],
        answer: "50",
      },
      selfCheckExample: {
        prompt: "A refracting telescope has an objective of focal length 90 cm and an eyepiece of focal length 6 cm. Find its magnifying power and the distance between the lenses in normal adjustment.",
        steps: [
          "\\(m = \\dfrac{90}{6} = 15\\).",
          "\\(L = 90 + 6 = 96\\) cm.",
        ],
        answer: "15; 96 cm",
      },
      practiceSet: [
        { prompt: "Give two advantages of a reflecting telescope over a refracting one.", answer: "A mirror has no chromatic aberration, and it is lighter and can be supported over its whole back" },
        { prompt: "What kind of lens corrects presbyopia?", answer: "A convex lens (bifocals when far vision is also weak)" },
      ],
      pyqExampleId: "b904feaf-aa58-424d-976f-1794e74c8da5",
      traps: [
        {
          title: "Convex mirror as the objective",
          body: "The objective of a reflecting telescope is a CONCAVE mirror. The small convex mirror is only the secondary that sends light back through the hole.",
        },
        {
          title: "m = fe/fo",
          body: "The long focal length goes on top: m = fo/fe. Turned upside down, the telescope would make distant things look smaller.",
        },
        {
          title: "Presbyopia called hypermetropia",
          body: "Both blur near objects and both use a convex lens, but presbyopia comes with AGE (weak ciliary muscles, a stiff lens). Give that cause, not an eyeball that is too short.",
        },
      ],
    },
  ],
};
