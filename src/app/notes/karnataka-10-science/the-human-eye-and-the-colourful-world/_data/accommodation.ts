import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_EY_ACCOMMODATION_NOTE: SubtopicNote = {
  subtopicName: "The Human Eye and Accommodation",
  title: "The Human Eye and Accommodation",
  oneLineDefinition:
    "The eye lens changes its focal length, through the ciliary muscles, so that both near and far objects form a sharp image on the retina; a normal eye sees clearly from 25 cm to infinity.",
  whyItMatters:
    "1 question: in 2024 the paper asked what cataract is and the near point and far point of a normal eye. How the lens accommodates for far and near objects was asked in 2023, filed with the rainbow under dispersion.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsey-eye-focus",
      name: "Parts of the eye, accommodation and its limits",
      intuition:
        "A camera focuses by moving its lens. Your eye cannot move its lens, so it squeezes it instead: a thicker lens for a book in your hand, a thinner lens for a hill far away. Muscles round the lens do this without your thinking about it.",
      definition:
        "- **Cornea:** the thin, transparent bulge at the front of the eyeball; most of the bending of light happens at its outer surface.\n" +
        "- **Iris:** the dark muscular ring just behind the cornea. It widens or narrows the **pupil**, the opening through which light gets in.\n" +
        "- **Eye lens:** forms an inverted, real image on the **retina**, a membrane full of light-sensitive cells. Electrical signals from these cells travel along the **optic nerves** to the brain.\n" +
        "- **Accommodation:** the eye lens adjusting its focal length. Looking far away, the ciliary muscles **relax**, the lens flattens (becomes **thin**) and its focal length grows **longer**. Looking at something near, the muscles **contract**, the lens bulges (becomes **thick**) and its focal length gets **shorter**.\n" +
        "- **Near point:** the closest distance at which the eye sees clearly without strain (the least distance of distinct vision), about **25 cm** for a normal young eye. **Far point:** **infinity** for a normal eye.\n" +
        "- **Cataract:** in old age the crystalline lens may become **milky and cloudy**, causing partial or complete loss of vision. Vision can be restored by **cataract surgery**.",
      table: {
        columns: ["Part or term", "What it is or does"],
        rows: [
          { cells: ["Cornea", "Transparent front bulge; does most of the bending of light"] },
          { cells: ["Iris and pupil", "The iris sets the pupil's size; the pupil lets in light"] },
          { cells: ["Ciliary muscles", "Change the curvature, and so the focal length, of the lens"] },
          { cells: ["Retina", "Screen of light-sensitive cells where the image forms"] },
          { cells: ["Near point", "About 25 cm for a normal young eye"], pyqExampleId: "fb49e3ab-0378-459f-b070-41bb161d2f9a", noteAmber: "Near point, far point and cataract were asked in 2024" },
          { cells: ["Far point", "Infinity for a normal eye"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of the eye controls the size of the pupil?", answer: "The iris" },
        { prompt: "What happens to the eye lens when you look at a distant hill?", answer: "The ciliary muscles relax, the lens becomes thin and its focal length increases" },
        { prompt: "Where does most of the refraction of light entering the eye take place?", answer: "At the outer surface of the cornea" },
      ],
      pyqExampleId: "fb49e3ab-0378-459f-b070-41bb161d2f9a",
      traps: [
        {
          title: "Thick lens for far objects",
          body: "It is the other way round. For FAR objects the muscles relax and the lens is THIN (long focal length). For NEAR objects they contract and the lens is THICK.",
        },
        {
          title: "Cataract corrected with spectacles",
          body: "Cataract is a cloudy lens, not a focusing defect, so spectacles do not cure it. Vision is restored by cataract surgery.",
        },
        {
          title: "A near point with no unit",
          body: "Write \"about 25 cm\" for the near point, not just \"25\". The far point of a normal eye is infinity.",
        },
      ],
    },
  ],
};
