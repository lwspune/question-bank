import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_RO_INSTRUMENTS_NOTE: SubtopicNote = {
  subtopicName: "Optical Instruments",
  title: "The Eye, Microscopes and Telescopes",
  oneLineDefinition:
    "The eye forms a real inverted image on the retina and changes its focal length to focus (accommodation); its defects are corrected with lenses, and microscopes and telescopes raise the angle an object subtends at the eye, with magnifying powers 1 + D/f, (L/f_o)(D/f_e) and −f_o/f_e.",
  whyItMatters:
    "12 questions, tied for the biggest page: three from 2022, three from 2024, two from 2025 and four from 2026. Short answers ask the defects of vision and their cures (2026), the power of accommodation (2025) and magnification against magnifying power (2026). The MCQs ask the image on the retina (2022 and 2024), the lens for hypermetropia (2024, 2025, 2026), the simple microscope's magnifying power (2022), the compound microscope's image (2024) and tube length (2026), and the astronomical telescope (2022).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpro-eye",
      name: "The human eye and defects of vision",
      intuition:
        "The eye is a camera with a lens that can change shape. Muscles squeeze it fatter for near objects and relax it for far ones. When the eyeball is the wrong length, or the lens cannot change enough, the image falls off the retina and a spectacle lens puts it back.",
      definition:
        "- The eye lens forms a **real, inverted** image on the retina; the brain reads it as erect.\n" +
        "- **Power of accommodation:** the eye's ability to change the focal length of its lens (by the ciliary muscles) to focus objects from the near point (about 25 cm) to infinity. It falls with age.\n" +
        "- Positive power = convex lens; negative power = concave lens.",
      table: {
        columns: ["Defect", "What is seen badly", "Cause", "Correcting lens"],
        rows: [
          { cells: ["Myopia (short sight)", "Distant objects", "Image forms in front of the retina: eyeball too long or lens too strong", "Concave"] },
          { cells: ["Hypermetropia (long sight)", "Near objects", "Image forms behind the retina: eyeball too short or lens too weak", "Convex"], noteAmber: "Board 2024, 2025 and 2026 all asked: hypermetropia (+ power) needs a convex lens." },
          { cells: ["Presbyopia", "Near objects, with age", "Ciliary muscles weaken, lens stiffens", "Convex (bifocal if myopic too)"] },
          { cells: ["Astigmatism", "Lines in one direction", "Cornea not equally curved in all directions", "Cylindrical"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of image forms on the retina?", answer: "Real and inverted" },
        { prompt: "Which lens corrects myopia?", answer: "Concave" },
        { prompt: "A person wears +2 D spectacles. What is the defect?", answer: "Hypermetropia" },
      ],
      pyqExampleId: "0c396343-b47e-4f3d-a322-95ca6d84eafa",
      traps: [
        {
          title: "Image on the retina is virtual",
          body: "The eye lens converges light onto the retina, so the image is REAL (and inverted).",
        },
        {
          title: "Concave lens for long sight",
          body: "Long sight (hypermetropia) needs the extra convergence of a CONVEX lens. Concave lenses correct short sight.",
        },
        {
          title: "Cylindrical lens for presbyopia",
          body: "Cylindrical lenses correct astigmatism. Presbyopia, like hypermetropia, is corrected with convex lenses.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-microscope",
      name: "Simple and compound microscopes",
      intuition:
        "You cannot bring an object closer than about 25 cm and still see it sharply. A convex lens lets you bring it much closer, so it fills a bigger angle at your eye. A compound microscope does this twice: the objective makes an enlarged real image, and the eyepiece magnifies that again.",
      definition:
        "- **Magnification** \\(m = \\dfrac{h'}{h}\\) compares sizes. **Magnifying power** \\(M = \\dfrac{\\beta}{\\alpha}\\) compares the angle subtended by the image with that subtended by the object seen directly.\n" +
        "- **Simple microscope:** \\(M = 1 + \\dfrac{D}{f}\\) (image at D = 25 cm); \\(M = \\dfrac{D}{f}\\) (image at infinity).\n" +
        "- **Compound microscope:** objective gives a real, inverted, magnified image; the eyepiece makes it virtual. Final image **virtual and inverted**. \\(M \\approx \\dfrac{L}{f_o} \\cdot \\dfrac{D}{f_e}\\), so a longer tube L gives more magnifying power.",
      formula: { label: "Magnifying power of microscopes", latex: "M_{simple} = 1 + \\frac{D}{f}, \\qquad M_{compound} \\approx \\frac{L}{f_o}\\cdot\\frac{D}{f_e}" },
      authoredExample: {
        prompt: "A compound microscope has an objective of focal length 1 cm, an eyepiece of 5 cm and tube length 16 cm. Find its magnifying power (D = 25 cm).",
        steps: ["\\(M \\approx \\dfrac{16}{1} \\times \\dfrac{25}{5} = 16 \\times 5 = 80\\)."],
        answer: "About 80",
      },
      selfCheckExample: {
        prompt: "A simple microscope has f = 5 cm. Find its magnifying power with the image at the near point.",
        steps: ["\\(M = 1 + \\dfrac{25}{5} = 6\\)."],
        answer: "6",
      },
      practiceSet: [
        { prompt: "What is the nature of the final image in a compound microscope?", answer: "Virtual and inverted" },
        { prompt: "What happens to the magnifying power if the tube length is increased?", answer: "It increases" },
      ],
      pyqExampleId: "80273351-41e4-4e2b-83fe-705a6e7af9a9",
      traps: [
        {
          title: "1 − D/f",
          body: "The simple microscope's magnifying power with the image at the near point is 1 + D/f, always more than 1.",
        },
        {
          title: "Magnification and magnifying power taken as one",
          body: "Magnification compares SIZES (h'/h); magnifying power compares ANGLES at the eye (β/α).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpro-telescope",
      name: "The astronomical telescope",
      intuition:
        "A star is far away, so its angle at the eye is tiny. A telescope's long-focus objective gathers its light into a real image near the eye, and a short-focus eyepiece looks at that image up close, widening the angle.",
      definition:
        "- Objective: large aperture, **long** focal length \\(f_o\\). Eyepiece: **short** focal length \\(f_e\\).\n" +
        "- **Normal adjustment** (final image at infinity): \\(M = -\\dfrac{f_o}{f_e}\\); length of tube \\(= f_o + f_e\\).\n" +
        "- The minus sign shows the final image is **inverted**.\n" +
        "- Image at the near point: \\(M = -\\dfrac{f_o}{f_e}\\left(1 + \\dfrac{f_e}{D}\\right)\\).",
      formula: { label: "Telescope in normal adjustment", latex: "M = -\\frac{f_o}{f_e}, \\qquad L = f_o + f_e" },
      authoredExample: {
        prompt: "A telescope has an objective of focal length 150 cm and an eyepiece of 5 cm. Find its magnifying power and length in normal adjustment.",
        steps: [
          "\\(M = -\\dfrac{150}{5} = -30\\).",
          "\\(L = 150 + 5 = 155\\) cm.",
        ],
        answer: "−30 (inverted); 155 cm",
      },
      selfCheckExample: {
        prompt: "To get a large magnifying power, should the eyepiece of a telescope have a long or short focal length?",
        steps: ["\\(|M| = f_o/f_e\\), so a SHORT eyepiece focal length."],
        answer: "Short",
      },
      practiceSet: [
        { prompt: "Is the final image of an astronomical telescope erect or inverted?", answer: "Inverted" },
        { prompt: "What is the tube length of a telescope in normal adjustment?", answer: "f_o + f_e" },
      ],
      pyqExampleId: "b9d64762-52a6-499f-8c2e-44ae48461306",
      traps: [
        {
          title: "f_e/f_o",
          body: "Magnifying power is f_o/f_e: the long objective focal length on TOP.",
        },
        {
          title: "Dropping the minus sign",
          body: "M = −f_o/f_e. The sign records that the image is inverted; the 2022 MCQ keeps it.",
        },
      ],
    },
  ],
};
