import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_PH_LIGHT_NOTE: SubtopicNote = {
  subtopicName: "Light and Optical Instruments",
  title: "Light and Optical Instruments",
  oneLineDefinition:
    "Refraction and the refractive index, the optical fibre, lenses and spectacles, images between two mirrors, fringe width and timing light to the Moon.",
  whyItMatters:
    "Twelve questions in the bank, seven of them calculations of one or two lines. Learn the five formulas in the tables and each becomes quick marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsphli-refraction",
      name: "Refraction, lenses and the optical fibre",
      intuition:
        "Light slows down in a denser medium and bends; lenses use that bending, and a fibre traps light by bending it back inside.",
      definition:
        "- **Refractive index** (अपवर्तनांक) of medium 2 with respect to medium 1: \\(n_{21} = \\frac{v_1}{v_2}\\).\n" +
        "- An object under water looks **nearer the surface** than it is: apparent depth is less than real depth.\n" +
        "- An **optical fibre** (प्रकाशकीय तंतू) works by **total internal reflection** alone.\n" +
        "- **Lens maker's formula**: \\(\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)\\).\n" +
        "- A long-sighted eye needs a **convex** lens; a lens placed in a medium denser than its glass changes the **sign** of its focal length.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["A pebble in a pool appears", "Nearer the surface than it is"], pyqExampleId: "3f0afb0c-a075-42ac-9b9f-005b98324656" },
          { cells: ["\\(v_1 = 2 \\times 10^8\\), \\(v_2 = 1.25 \\times 10^8\\) m/s: \\(n_{21}\\)", "1.6"], pyqExampleId: "ffb72298-569a-4ae8-b3a6-44afc03924c3" },
          { cells: ["Principle of the optical fibre", "Total internal reflection only"], pyqExampleId: "d8f59f33-4ac1-4ac1-9116-a1098f11defc" },
          { cells: ["Double convex lens, \\(R = 50\\) cm each side, \\(\\mu = 1.5\\)", "\\(f = 50\\) cm"], pyqExampleId: "c1f9a021-6011-45e4-b3bc-529c81c0d9bd" },
          { cells: ["Spectacles for a near point of 50 cm", "50 cm, convex"], pyqExampleId: "87fc1445-cccd-433b-b71a-ef4575834640" },
          { cells: ["Lens in a medium of higher refractive index: focal length", "Negative"], pyqExampleId: "69052593-7716-4d7f-8a12-95be44d1848d" },
          { cells: ["Field lens and eye lens of a telescope together", "Compound eye-piece"], pyqExampleId: "7569d228-fdef-4979-a39b-95fa77044416" },
        ],
      },
      pyqExampleId: "ffb72298-569a-4ae8-b3a6-44afc03924c3",
      selfCheckExample: {
        prompt: "Light travels at \\(3 \\times 10^8\\) m/s in air and \\(2.25 \\times 10^8\\) m/s in water. What is the refractive index of water with respect to air?",
        steps: ["\\(n = \\frac{v_{\\text{air}}}{v_{\\text{water}}} = \\frac{3}{2.25}\\).", "\\(\\frac{3}{2.25} = \\frac{4}{3} \\approx 1.33\\)."],
        answer: "About 1.33.",
      },
      practiceSet: [
        { prompt: "On what principle does an optical fibre carry light?", answer: "Total internal reflection" },
        { prompt: "What kind of lens corrects long sight?", answer: "Convex" },
      ],
      traps: [
        {
          title: "The pool looks shallower",
          body: "Rays bend away from the normal as they leave water, so the pebble seems **raised**. It appears **nearer the surface**, never deeper.",
        },
        {
          title: "A denser medium flips the lens",
          body: "In a medium of higher refractive index than its glass, a convex lens spreads light out. Its focal length turns **negative**, not zero or infinite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsphli-mirrors-fringes",
      name: "Mirrors, fringes and the speed of light",
      intuition:
        "Two mirrors at an angle multiply images, two slits make bright and dark fringes, and a timed beam of light measures distance.",
      definition:
        "- Two plane mirrors at angle \\(\\theta\\): number of images \\(n = \\frac{360^\\circ}{\\theta} - 1\\).\n" +
        "- **Fringe width** in double-slit or biprism interference: \\(\\beta = \\frac{\\lambda D}{d}\\), so \\(\\lambda = \\frac{\\beta d}{D}\\).\n" +
        "- A beam sent to a mirror and back covers the distance **twice**: \\(d = \\frac{ct}{2}\\).",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Images between mirrors at 30°", "11"], pyqExampleId: "27f3fbaf-6255-4440-b57b-f49b086a4ef2" },
          { cells: ["Images between mirrors at 36°", "9"], pyqExampleId: "3f2d497e-35ea-4204-8419-4f4db5b61c46" },
          { cells: ["Fringe width: slits 1 mm apart, screen 1 m, \\(\\lambda = 500\\) nm", "0.5 mm"], pyqExampleId: "d47256b6-b3a9-49f7-8921-e4305851c9bc" },
          { cells: ["In Fresnel's biprism, \\(\\lambda\\) depends on", "Source spacing, fringe width and slit distance: all of them"], pyqExampleId: "0ef397dc-d237-490b-b615-0afed10a3968" },
          { cells: ["Laser to the Moon and back in 2.56 s: radius of the orbit", "\\(3.84 \\times 10^8\\) m"], pyqExampleId: "134ec2a2-7680-457c-a3f0-43c948f13bf0" },
        ],
      },
      pyqExampleId: "27f3fbaf-6255-4440-b57b-f49b086a4ef2",
      selfCheckExample: {
        prompt: "Two plane mirrors meet at 45°. How many images of a coin placed between them are seen?",
        steps: ["\\(n = \\frac{360}{45} - 1\\).", "\\(8 - 1 = 7\\)."],
        answer: "7 images.",
      },
      practiceSet: [
        { prompt: "Write the fringe width formula.", answer: "\\(\\beta = \\frac{\\lambda D}{d}\\)" },
        { prompt: "Two mirrors at 60°: how many images?", answer: "5" },
      ],
      traps: [
        {
          title: "Subtract one",
          body: "\\(\\frac{360}{36} = 10\\), but one of those is the object itself. The answer is **9**, and the 10 among the options is the trap.",
        },
        {
          title: "Halve the round trip",
          body: "The laser goes to the Moon **and back** in 2.56 s. Using the full time gives \\(7.68 \\times 10^8\\) m, double the real distance.",
        },
      ],
    },
  ],
};
