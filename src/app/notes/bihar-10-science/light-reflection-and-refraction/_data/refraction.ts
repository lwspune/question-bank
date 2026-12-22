import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LR_REFRACTION_NOTE: SubtopicNote = {
  subtopicName: "Refraction of Light",
  title: "Refraction of Light, Snell's Law and the Optical Fibre",
  oneLineDefinition:
    "Light bends when it passes at a slant from one transparent medium into another because its speed changes, and the sine of the angle of incidence divided by the sine of the angle of refraction stays constant for a given pair of media.",
  whyItMatters:
    "2 questions, both in 2026: an MCQ on what light undergoes inside an optical fibre, and a written answer asking for Snell's law.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btslr-bending-laws",
      name: "Refraction and its two laws",
      intuition:
        "Push a toy car at a slant from a smooth floor onto a carpet. The wheel that reaches the carpet first slows down first, and the car turns. Light turns in the same way at the edge of glass or water, because it slows down there.",
      definition:
        "- **Refraction:** the change in the direction of light when it passes **at a slant** from one transparent medium into another. It happens because light has **different speeds** in different media.\n" +
        "- Going from a **rarer to a denser** medium (air into glass) light slows down and bends **towards the normal**. Going from **denser to rarer** it speeds up and bends **away from the normal**.\n" +
        "- A ray falling **along the normal** goes straight through without bending.\n" +
        "- **Glass slab:** the emergent ray comes out **parallel** to the incident ray but shifted sideways (lateral displacement).\n" +
        "- **First law:** the incident ray, the refracted ray and the normal at the point of incidence **all lie in the same plane**.\n" +
        "- **Second law (Snell's law):** for light of a given colour and a given pair of media, \\(\\dfrac{\\sin i}{\\sin r}\\) is a **constant**. This constant is the refractive index of the second medium with respect to the first.",
      formula: {
        label: "Snell's law",
        latex: "\\frac{\\sin i}{\\sin r} = n_{21}",
        symbols: [
          { symbol: "\\(i\\)", meaning: "angle of incidence" },
          { symbol: "\\(r\\)", meaning: "angle of refraction" },
          { symbol: "\\(n_{21}\\)", meaning: "refractive index of medium 2 with respect to medium 1" },
        ],
      },
      authoredExample: {
        prompt: "A ray of light goes from air into a transparent plastic. The sine of the angle of incidence is 0.72 and the sine of the angle of refraction is 0.48. Find the refractive index of the plastic with respect to air.",
        steps: [
          "Given: \\(\\sin i = 0.72\\), \\(\\sin r = 0.48\\).",
          "Formula: \\(n_{21} = \\dfrac{\\sin i}{\\sin r}\\).",
          "Substitution: \\(n_{21} = \\dfrac{0.72}{0.48} = 1.5\\).",
          "A refractive index is a ratio, so it has no unit.",
        ],
        answer: "1.5 (no unit)",
      },
      selfCheckExample: {
        prompt: "A ray travelling in water reaches the water surface at a slant and passes into air. Does it bend towards the normal or away from it? Why?",
        steps: [
          "Water is optically denser than air.",
          "Going from denser to rarer, light speeds up.",
          "So it bends away from the normal.",
        ],
        answer: "Away from the normal",
      },
      practiceSet: [
        { prompt: "What happens to a ray of light that falls on a glass slab along the normal?", answer: "It goes straight through without bending" },
        { prompt: "How is the emergent ray from a glass slab related to the incident ray?", answer: "It is parallel to the incident ray, but shifted sideways" },
        { prompt: "Why does a pencil dipped at a slant in water look bent at the surface?", answer: "Light from the dipped part bends as it leaves water and enters air (refraction)" },
      ],
      pyqExampleId: "ab0f2b27-b8fe-4773-8090-517b7fab042e",
      traps: [
        {
          title: "Snell's law without its conditions",
          body: "The ratio is constant only for light of a given colour and a given pair of media. Leave out that condition and the law is incomplete for full marks.",
        },
        {
          title: "Bending at the normal",
          body: "A ray along the normal does not bend at all, even though its speed changes. Bending happens only when light meets the surface at a slant.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btslr-fibre-light",
      name: "Total internal reflection in an optical fibre",
      intuition:
        "Shine a torch upwards from inside a fish tank at a very low slant. Instead of leaving the water, the beam bounces back down from the surface as if it were a mirror. A glass fibre keeps light trapped the same way, bounce after bounce, even round bends.",
      definition:
        "- Bihar Board 2026 asked this in an MCQ, but the present NCERT Class 10 book does not teach it, so give it little time.\n" +
        "- When light goes from a **denser** medium to a **rarer** one, it bends away from the normal. If the angle of incidence is larger than a certain angle (the **critical angle**), no light leaves: **all of it is reflected back** into the denser medium. This is **total internal reflection**.\n" +
        "- **Two conditions:** light must go from a **denser to a rarer** medium, and the angle of incidence must be **greater than the critical angle**.\n" +
        "- An **optical fibre** is a very thin strand of glass or plastic. Light inside it strikes the wall at more than the critical angle, is totally reflected again and again, and comes out at the far end.\n" +
        "- Optical fibres carry telephone and internet signals, and doctors use them in **endoscopes** to see inside the body.",
      authoredExample: {
        prompt: "State the two conditions needed for total internal reflection.",
        steps: [
          "Light must travel from an optically denser medium towards an optically rarer medium.",
          "The angle of incidence must be greater than the critical angle for that pair of media.",
        ],
        answer: "Denser to rarer, and the angle of incidence greater than the critical angle",
      },
      selfCheckExample: {
        prompt: "Can total internal reflection take place when light goes from air into water? Give the reason.",
        steps: [
          "Total internal reflection needs light to go from a denser to a rarer medium.",
          "Air into water is rarer to denser, and the ray bends towards the normal, so it always enters.",
        ],
        answer: "No: light must go from denser to rarer, and air to water is the other way",
      },
      practiceSet: [
        { prompt: "Give one use of optical fibres.", answer: "Carrying telephone and internet signals, or seeing inside the body in an endoscope" },
        { prompt: "What is an optical fibre made of?", answer: "A very thin strand of glass or plastic" },
        { prompt: "In total internal reflection, how much of the light passes into the rarer medium?", answer: "None: all of it is reflected back into the denser medium" },
      ],
      pyqExampleId: "2bbbbb5f-f384-4960-b421-eca82289227a",
      traps: [
        {
          title: "Plain 'reflection' as the answer",
          body: "Light in a fibre is reflected, but the full answer is total internal reflection. When both options are printed, choose the one that names the whole process.",
        },
        {
          title: "Total internal reflection from rarer to denser",
          body: "Light entering a denser medium always gets in. Total internal reflection happens only on the way out, from denser to rarer.",
        },
      ],
    },
  ],
};
