import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_WO_HUYGENS_NOTE: SubtopicNote = {
  subtopicName: "Huygens Principle",
  title: "Wavefronts and Huygens' Principle",
  oneLineDefinition:
    "A wavefront is a surface of points vibrating in the same phase; Huygens' principle says every point on it sends out secondary wavelets whose forward envelope is the next wavefront.",
  whyItMatters:
    "3 questions, from 2023 and 2024: Huygens' principle with its success and failure, and the wavefront leaving a convex lens with a point source at its focus (2023); how a ray is related to a wavefront and what a wavefront is (both 2024). The principle is also the starting step of every reflection and refraction proof on the next page, so learn its two statements word for word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uppwo-wavefront",
      name: "Wavefronts and rays",
      intuition:
        "Drop a stone in a pond: the rings are wavefronts, each ring a set of points that rose at the same moment. Light has the same rings, only invisible. A ray is simply the direction in which those rings move, so it always cuts them at a right angle.",
      definition:
        "A **wavefront** is the locus of all points of a medium that vibrate in the same phase. A **ray** is a line along which the energy travels; it is always **normal to the wavefront** at each point. The shape of the wavefront depends on the source and on its distance, as the table shows.",
      table: {
        columns: ["Source or situation", "Wavefront", "Rays"],
        rows: [
          { cells: ["Point source, nearby", "Spherical (diverging)", "Diverging from the source"], pyqExampleId: "149aefd2-848d-4aac-9793-2c16d29cac1b" },
          { cells: ["Line source (a slit)", "Cylindrical", "Spread out in a plane"] },
          { cells: ["Source very far (the Sun)", "Plane", "Parallel"] },
          { cells: ["Point source at the focus of a convex lens", "Plane after the lens", "Parallel to the principal axis"] },
          { cells: ["Parallel light through a convex lens", "Spherical, converging to the focus", "Converging"] },
        ],
      },
      practiceSet: [
        { prompt: "What shape of wavefront comes from a star?", answer: "Plane, because the star is very far away" },
        { prompt: "What angle does a ray make with its wavefront?", answer: "90°" },
      ],
      pyqExampleId: "cecc663e-1ba0-4034-b10a-649b3e0b1c47",
      traps: [
        {
          title: "Wavefront along the ray",
          body: "A wavefront is never along the ray. It is a surface across the ray, at right angles to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uppwo-huygens-principle",
      name: "Huygens' principle: statement, success and failure",
      intuition:
        "Huygens gave a way to draw where a wave will be next. Treat each point of the present wavefront as a tiny new source, let each send out a small sphere, and draw the surface touching all the spheres in front. That surface is where the wave has reached.",
      definition:
        "**Huygens' principle** has two parts:\n" +
        "- Every point on a wavefront acts as a source of **secondary wavelets**, which spread in all directions with the speed of the wave in that medium.\n" +
        "- The **forward envelope** (common tangent surface) of these wavelets at any later instant is the new wavefront.\n" +
        "Only the forward envelope is taken; the backward wave is ignored, which the principle cannot justify.",
      table: {
        columns: ["Point", "What the principle does"],
        rows: [
          { cells: ["Success", "Explains rectilinear propagation and the laws of reflection and refraction"], pyqExampleId: "8bc70bb3-8dd3-462c-88d1-230b0d3b93aa" },
          { cells: ["Success", "Predicts that light is slower in a denser medium, as experiment confirms"] },
          { cells: ["Success", "With superposition, explains interference and diffraction"] },
          { cells: ["Failure", "Cannot explain why there is no backward wave"] },
          { cells: ["Failure", "Cannot explain the photoelectric effect, emission or absorption of light"] },
          { cells: ["Failure", "Assumed an ether to carry the wave, which was later found not to exist"] },
        ],
      },
      practiceSet: [
        { prompt: "State Huygens' principle in two lines.", answer: "Every point on a wavefront is a source of secondary wavelets; their forward envelope gives the new wavefront" },
      ],
      pyqExampleId: "8bc70bb3-8dd3-462c-88d1-230b0d3b93aa",
      traps: [
        {
          title: "Wavelets at the speed of light in air",
          body: "The wavelets travel at the speed of the wave in the medium they are in. That difference is what bends a refracted wavefront.",
        },
      ],
    },
  ],
};
