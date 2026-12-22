import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_MIRROR_NOTE: SubtopicNote = {
  subtopicName: "Reflection by Spherical Mirrors",
  title: "Spherical Mirrors: f = R/2 and the Mirror Equation",
  oneLineDefinition:
    "For a spherical mirror of small aperture the focus lies halfway between the pole and the centre of curvature, f = R/2, and object and image distances obey 1/v + 1/u = 1/f with magnification m = −v/u.",
  whyItMatters:
    "4 questions: two from 2023, one from 2025 and one from 2026. Three are written: derive the mirror equation from a ray diagram (2023), find where a concave mirror forms an image and what kind it is (2025), and prove that the focal length is half the radius of curvature (2026, with a ray diagram). The 2023 one-line answer asked the focal length of a concave mirror from its radius of curvature.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-focal-length",
      name: "Focal length is half the radius of curvature",
      intuition:
        "Think of the mirror as part of a hollow ball whose centre is C. A line from C to any point of the mirror is the normal there. A ray coming in parallel to the axis bounces off at the same angle to that normal, and for a small mirror every such ray crosses the axis at one point, halfway between the mirror and C.",
      definition:
        "**Board proof** (concave mirror, pole P, centre of curvature C, focus F):\n" +
        "- A ray parallel to the principal axis strikes the mirror at M and, after reflection, passes through F. CM is the normal at M.\n" +
        "- Let the angle of incidence be \\(\\theta\\). The incident ray is parallel to CP, so \\(\\angle MCP = \\theta\\) (alternate angles).\n" +
        "- The angle of reflection is also \\(\\theta\\), so \\(\\angle MFP = 2\\theta\\) (exterior angle of triangle MCF).\n" +
        "- Draw MD perpendicular to the axis. Then \\(\\tan\\theta = \\dfrac{MD}{CD}\\) and \\(\\tan 2\\theta = \\dfrac{MD}{FD}\\).\n" +
        "- For a mirror of **small aperture** the angles are small and D lies very close to P, so \\(\\theta \\approx \\dfrac{MD}{CP}\\) and \\(2\\theta \\approx \\dfrac{MD}{FP}\\).\n" +
        "- Dividing: \\(\\dfrac{MD}{FP} = 2\\,\\dfrac{MD}{CP}\\), so \\(FP = \\dfrac{CP}{2}\\), that is \\(f = \\dfrac{R}{2}\\).\n" +
        "- The same steps hold for a convex mirror, with the reflected ray appearing to come from F behind the mirror.",
      formula: {
        label: "Focal length of a spherical mirror",
        latex: "f = \\frac{R}{2}",
        symbols: [
          { symbol: "\\(f\\)", meaning: "focal length, the distance PF" },
          { symbol: "\\(R\\)", meaning: "radius of curvature, the distance PC" },
        ],
      },
      authoredExample: {
        prompt: "A concave mirror forms a sharp image of a distant star 22 cm in front of it. Find the radius of curvature of the mirror.",
        steps: [
          "Given: light from a very distant star arrives parallel, so the image forms at the focus. With the Cartesian sign convention \\(f = -22\\) cm.",
          "Formula: \\(R = 2f\\).",
          "Substitution: \\(R = 2 \\times (-22) = -44\\) cm.",
        ],
        answer: "R = 44 cm (−44 cm with the sign convention); the centre of curvature is 44 cm in front of the mirror",
      },
      selfCheckExample: {
        prompt: "The radius of curvature of a convex mirror is 64 cm. From which point do rays that come in parallel to its axis appear to spread out after reflection?",
        steps: ["They appear to come from the focus: \\(f = \\dfrac{R}{2} = \\dfrac{64}{2} = 32\\) cm behind the mirror (\\(+32\\) cm)."],
        answer: "From the focus, 32 cm behind the mirror",
      },
      practiceSet: [
        { prompt: "Which point lies midway between the pole and the centre of curvature of a spherical mirror?", answer: "The principal focus" },
        { prompt: "Which approximation is used in proving that the focal length of a mirror is half its radius of curvature?", answer: "The mirror has a small aperture (paraxial rays), so the angles are small and tan θ ≈ θ" },
      ],
      pyqExampleId: "e13a4e9f-6c4a-4977-bcce-8d358e3e8d19",
      traps: [
        {
          title: "Half the centre of curvature",
          body: "A centre is a point and has no length. The focal length is half the RADIUS of curvature, PF = PC/2. Write it that way even if a question words it loosely.",
        },
        {
          title: "Proof with no small-aperture step",
          body: "f = R/2 holds only for rays close to the axis. Write the line 'for a mirror of small aperture, θ is small, so tan θ ≈ θ and D lies close to P'; without it the last step has no reason.",
        },
        {
          title: "f = 2R",
          body: "The focus lies between the pole and C, so f is SMALLER than R: f = R/2, never 2R.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpro-mirror-equation",
      name: "The mirror equation and magnification",
      intuition:
        "Draw two easy rays from the top of the object: one parallel to the axis, which bounces through F, and one through C, which comes straight back. Where they cross is the top of the image. Two pairs of similar triangles in that drawing turn into one short equation linking u, v and f.",
      definition:
        "- **Cartesian sign convention:** distances are measured from the pole P; along the incident light positive, against it negative; heights above the axis positive. For a real object in front of a concave mirror, u, v (real image) and f are all negative.\n" +
        "**Board derivation** (object AB beyond C, image A'B', point of incidence M of the parallel ray, MN perpendicular to the axis):\n" +
        "- Triangles A'B'F and MPF are similar (M taken close to P): \\(\\dfrac{B'A'}{PM} = \\dfrac{B'F}{FP}\\), and \\(PM = BA\\).\n" +
        "- Triangles A'B'P and ABP are similar (equal angles of incidence and reflection at P): \\(\\dfrac{B'A'}{BA} = \\dfrac{B'P}{BP}\\).\n" +
        "- So \\(\\dfrac{B'P - FP}{FP} = \\dfrac{B'P}{BP}\\). Put \\(B'P = -v\\), \\(FP = -f\\), \\(BP = -u\\): \\(\\dfrac{-v + f}{-f} = \\dfrac{-v}{-u}\\).\n" +
        "- Rearranging gives \\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\).\n" +
        "- **Magnification** \\(m = \\dfrac{h'}{h} = -\\dfrac{v}{u}\\): negative m, real and inverted; positive m, virtual and erect.",
      formula: {
        label: "Mirror equation",
        latex: "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\qquad m = \\frac{h'}{h} = -\\frac{v}{u}",
        symbols: [
          { symbol: "\\(u\\)", meaning: "object distance from the pole" },
          { symbol: "\\(v\\)", meaning: "image distance from the pole" },
          { symbol: "\\(h, h'\\)", meaning: "heights of the object and the image" },
        ],
      },
      authoredExample: {
        prompt: "A pin 3 cm tall stands 36 cm in front of a concave mirror of focal length 12 cm. Find the position, size and nature of the image.",
        steps: [
          "Given: \\(u = -36\\) cm, \\(f = -12\\) cm, \\(h = +3\\) cm.",
          "Formula: \\(\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u}\\).",
          "Substitution: \\(\\dfrac{1}{v} = -\\dfrac{1}{12} + \\dfrac{1}{36} = \\dfrac{-3 + 1}{36} = -\\dfrac{1}{18}\\), so \\(v = -18\\) cm.",
          "Magnification: \\(m = -\\dfrac{v}{u} = -\\dfrac{-18}{-36} = -0.5\\), so \\(h' = -0.5 \\times 3 = -1.5\\) cm.",
        ],
        answer: "18 cm in front of the mirror; real, inverted, 1.5 cm tall (half the size)",
      },
      selfCheckExample: {
        prompt: "An object is placed 8 cm in front of a concave mirror of focal length 12 cm. Where is the image, and is it real or virtual?",
        steps: [
          "\\(\\dfrac{1}{v} = -\\dfrac{1}{12} + \\dfrac{1}{8} = \\dfrac{-2 + 3}{24} = \\dfrac{1}{24}\\), so \\(v = +24\\) cm.",
          "\\(m = -\\dfrac{24}{-8} = +3\\).",
        ],
        answer: "24 cm behind the mirror; virtual, erect and three times the size",
      },
      practiceSet: [
        { prompt: "A spherical mirror gives a magnification of +4. Is the image real or virtual, erect or inverted?", answer: "Virtual and erect, four times the size of the object" },
        { prompt: "In the Cartesian sign convention, is the object distance of a real object in front of a mirror positive or negative?", answer: "Negative, because it is measured against the direction of the incident light" },
        { prompt: "Write the relation between u, v and f for a spherical mirror.", answer: "\\(\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}\\)" },
      ],
      pyqExampleId: "53d8200b-2a00-4333-9a53-24488a040aac",
      traps: [
        {
          title: "Distances put in without signs",
          body: "For a concave mirror u and f are both negative. Putting them in as positive numbers gives a wrong v and the wrong nature of the image. Write 'Given' with the signs first.",
        },
        {
          title: "Nature not stated",
          body: "A question that asks the 'position and nature' wants both: v with its sign, and real or virtual, erect or inverted, magnified or diminished, read from the sign and size of m.",
        },
        {
          title: "Derivation with no labelled diagram",
          body: "Draw and label P, F, C, the object AB, the image A'B', the point M and the perpendicular. The similar triangles cannot be followed without it, and the diagram carries marks of its own.",
        },
      ],
    },
  ],
};
