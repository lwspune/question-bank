import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_RO_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction and Total Internal Reflection",
  title: "Refraction, Apparent Depth and Total Internal Reflection",
  oneLineDefinition:
    "Light slows down in a denser medium, so it bends at the boundary by Snell's law, its frequency staying fixed; this makes a tank look shallower (n = real depth / apparent depth), and light going from denser to rarer beyond the critical angle C, with sin C = 1/n, is totally reflected.",
  whyItMatters:
    "6 questions: one from 2023, two from 2024, two from 2025 and one from 2026. The written answers are total internal reflection with a labelled ray diagram, its definition and a use (2024), what happens to the speed and frequency of light entering a denser medium (2024), the relation between real depth, apparent depth and refractive index (2025), and the critical angle with its relation to refractive index and the conditions for total internal reflection (2026). Two blanks ask how the speed changes from a rarer to a denser medium (2023) and the angle of refraction at the critical angle (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppro-snell-speed",
      name: "Snell's law, refractive index and the speed of light",
      intuition:
        "Think of a marching band walking from a road onto sand. The side that reaches the sand first slows down, so the whole line swings round. Light does the same: it slows in glass or water and its direction turns. The drummer still beats at the same rate, so the frequency does not change; the steps simply get shorter.",
      definition:
        "- **Snell's law:** \\(\\dfrac{\\sin i}{\\sin r} = n_{21}\\), the refractive index of medium 2 with respect to medium 1. The incident ray, refracted ray and normal lie in one plane.\n" +
        "- If \\(n_{21} > 1\\), the ray bends **towards** the normal and medium 2 is optically **denser**; going from denser to rarer it bends **away** from the normal.\n" +
        "- **Speed:** \\(n_{21} = \\dfrac{v_1}{v_2}\\), and the absolute index is \\(n = \\dfrac{c}{v}\\). A denser medium has a larger n, so light is **slower** in it.\n" +
        "- **Frequency** is fixed by the source and does **not** change on refraction; the **wavelength** falls in the same ratio as the speed, \\(\\lambda_2 = \\dfrac{\\lambda_1}{n_{21}}\\).\n" +
        "- \\(n_{12} = \\dfrac{1}{n_{21}}\\). Optical density is not mass density: a medium can be optically denser yet lighter.",
      formula: {
        label: "Snell's law and refractive index",
        latex: "n_{21} = \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2}, \\qquad n = \\frac{c}{v}",
      },
      authoredExample: {
        prompt: "Light of wavelength 600 nm in air enters glass of refractive index 1.5. Find its speed, frequency and wavelength in the glass. (\\(c = 3 \\times 10^8\\) m/s)",
        steps: [
          "Given: \\(\\lambda = 600\\) nm \\(= 6 \\times 10^{-7}\\) m, \\(n = 1.5\\).",
          "Speed: \\(v = \\dfrac{c}{n} = \\dfrac{3 \\times 10^8}{1.5} = 2 \\times 10^8\\) m/s.",
          "Frequency (same as in air): \\(\\nu = \\dfrac{c}{\\lambda} = \\dfrac{3 \\times 10^8}{6 \\times 10^{-7}} = 5 \\times 10^{14}\\) Hz.",
          "Wavelength: \\(\\lambda_g = \\dfrac{\\lambda}{n} = \\dfrac{600}{1.5} = 400\\) nm.",
        ],
        answer: "2 × 10⁸ m/s; 5 × 10¹⁴ Hz (unchanged); 400 nm",
      },
      selfCheckExample: {
        prompt: "Light travels at \\(2.25 \\times 10^8\\) m/s in water. Find the refractive index of water.",
        steps: ["\\(n = \\dfrac{c}{v} = \\dfrac{3 \\times 10^8}{2.25 \\times 10^8} = 1.33\\)."],
        answer: "1.33 (that is, 4/3)",
      },
      practiceSet: [
        { prompt: "The refractive index of water with respect to air is 4/3. What is the refractive index of air with respect to water?", answer: "3/4" },
        { prompt: "A ray goes from glass into air. Does it bend towards or away from the normal?", answer: "Away from the normal" },
        { prompt: "Does refractive index have a unit?", answer: "No, it is a ratio" },
      ],
      pyqExampleId: "ad05a404-0b5a-437d-9677-2170d51dc632",
      traps: [
        {
          title: "Frequency changes too",
          body: "On refraction the speed and the wavelength change; the frequency does NOT. It is set by the source.",
        },
        {
          title: "Light speeds up in a denser medium",
          body: "n = c/v, and a denser medium has a larger n, so the speed DECREASES from rarer to denser. The blank in 2023 wanted the word 'decreases'.",
        },
        {
          title: "Denser means heavier",
          body: "Optical density is about the speed of light, not mass per volume. Write 'optically denser' in answers.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppro-real-apparent",
      name: "Real depth and apparent depth",
      intuition:
        "A coin at the bottom of a bucket looks closer than it is. Rays from the coin bend away from the normal as they leave the water, and your eye traces them back in straight lines to a point higher up.",
      definition:
        "**Board derivation** (object O at the bottom of a denser medium of index n, surface point A above it, viewed near the normal):\n" +
        "- A ray OA along the normal goes straight out. A nearby ray OB meets the surface at B at angle of incidence \\(i\\) and leaves at angle \\(r\\), bending away from the normal.\n" +
        "- Produced backwards, the refracted ray meets the normal at I, the image. OA is the real depth, IA the apparent depth.\n" +
        "- Snell's law from the denser medium to air: \\(n = \\dfrac{\\sin r}{\\sin i}\\).\n" +
        "- For rays near the normal the angles are small: \\(\\sin i \\approx \\tan i = \\dfrac{AB}{OA}\\) and \\(\\sin r \\approx \\tan r = \\dfrac{AB}{IA}\\).\n" +
        "- So \\(n = \\dfrac{OA}{IA} = \\dfrac{\\text{real depth}}{\\text{apparent depth}}\\). As \\(n > 1\\), the object appears **raised** by \\(OA - IA\\).",
      formula: {
        label: "Real and apparent depth",
        latex: "n = \\frac{\\text{real depth}}{\\text{apparent depth}}",
      },
      authoredExample: {
        prompt: "A coin lies at the bottom of a tank filled with water to a depth of 20 cm. The refractive index of water is 4/3. Seen from directly above, how deep does the coin appear, and by how much is it raised?",
        steps: [
          "Given: real depth 20 cm, \\(n = \\dfrac{4}{3}\\).",
          "Formula: apparent depth \\(= \\dfrac{\\text{real depth}}{n}\\).",
          "Substitution: apparent depth \\(= \\dfrac{20}{4/3} = 15\\) cm.",
          "Raised by \\(20 - 15 = 5\\) cm.",
        ],
        answer: "15 cm deep; raised by 5 cm",
      },
      selfCheckExample: {
        prompt: "A mark on paper is seen through a glass slab 6 cm thick of refractive index 1.5. How far below the top of the slab does the mark appear?",
        steps: ["Apparent depth \\(= \\dfrac{6}{1.5} = 4\\) cm."],
        answer: "4 cm (raised by 2 cm)",
      },
      practiceSet: [
        { prompt: "A liquid has a real depth of 10 cm and an apparent depth of 8 cm. Find its refractive index.", answer: "1.25" },
        { prompt: "Why does a pool of clear water look shallower than it really is?", answer: "Light from the bottom bends away from the normal on leaving the water, so it seems to come from a point higher up" },
      ],
      pyqExampleId: "e2e4bdef-1518-4a7d-be6e-791620bff403",
      traps: [
        {
          title: "Apparent depth = real depth × n",
          body: "The object looks SHALLOWER, so apparent depth is real depth DIVIDED by n.",
        },
        {
          title: "Leaving out the small-angle step",
          body: "The derivation needs rays close to the normal, so that sin i ≈ tan i. State it; without it the result does not follow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppro-critical-tir",
      name: "Critical angle and total internal reflection",
      intuition:
        "Shine a torch upward from under water at a steeper and steeper slant. The ray leaving the surface leans further and further from the normal until it skims along the surface. Slant it any more and no light gets out: the surface acts as a perfect mirror.",
      definition:
        "- **Critical angle \\(i_c\\):** the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is **90°**.\n" +
        "- **Relation** (denser medium of index n to air): Snell's law gives \\(n \\sin i_c = 1 \\times \\sin 90^\\circ = 1\\), so \\(\\sin i_c = \\dfrac{1}{n}\\).\n" +
        "- **Total internal reflection:** when the angle of incidence in the denser medium exceeds \\(i_c\\), all the light is reflected back into the denser medium.\n" +
        "- **Conditions:** (1) light goes from an optically denser to a rarer medium; (2) the angle of incidence is greater than the critical angle.\n" +
        "- **Critical angles with air:** water 48.75°, crown glass 41.14°, dense flint glass 37.31°, diamond 24.41°.\n" +
        "- **Uses:** prisms that bend light by 90° or 180° or invert an image (their critical angle must be below 45°), and **optical fibres**, whose core has a higher refractive index than the cladding, so light is guided by repeated total internal reflection.",
      formula: { label: "Critical angle", latex: "\\sin i_c = \\frac{1}{n}" },
      authoredExample: {
        prompt: "A transparent medium has refractive index 2. Find its critical angle with air. A ray inside the medium meets the surface at 40°. Does it come out?",
        steps: [
          "Given: \\(n = 2\\).",
          "Formula: \\(\\sin i_c = \\dfrac{1}{n} = \\dfrac{1}{2}\\), so \\(i_c = 30^\\circ\\).",
          "The angle of incidence 40° is greater than 30°, and the light goes from denser to rarer.",
        ],
        answer: "30°; no, the ray is totally reflected inside",
      },
      selfCheckExample: {
        prompt: "The critical angle of a medium with respect to air is 60°. Find its refractive index.",
        steps: ["\\(n = \\dfrac{1}{\\sin 60^\\circ} = \\dfrac{2}{\\sqrt{3}} \\approx 1.155\\)."],
        answer: "About 1.155",
      },
      practiceSet: [
        { prompt: "Name the device that carries audio and video signals over long distances using total internal reflection.", answer: "Optical fibre" },
        { prompt: "In an optical fibre, which has the higher refractive index: the core or the cladding?", answer: "The core" },
        { prompt: "Why must a prism that turns light through 90° have a critical angle below 45°?", answer: "The ray meets its long face at 45°, and that must be more than the critical angle for total internal reflection" },
      ],
      pyqExampleId: "ee358f10-3d4d-4160-aab9-11269ce42ffa",
      traps: [
        {
          title: "Rarer to denser",
          body: "Total internal reflection happens only for light going from a DENSER to a RARER medium. From air into glass it never happens.",
        },
        {
          title: "Refraction angle 0° at the critical angle",
          body: "At the critical angle the refracted ray grazes the surface, so the angle of refraction is 90°, not 0°.",
        },
        {
          title: "Denser medium, larger critical angle",
          body: "sin i_c = 1/n: a LARGER n gives a SMALLER critical angle. Diamond (n = 2.42) has the smallest of the common ones, about 24°.",
        },
        {
          title: "Ray diagram without three rays",
          body: "The diagram carries marks. Draw three rays from the denser side: one below the critical angle (refracted away from the normal), one at it (grazing), one beyond it (reflected back), and label i_c.",
        },
      ],
    },
  ],
};
