import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_GR_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Potential Energy, Escape and Orbital Speed",
  title: "Potential Energy, Escape and Orbital Speed",
  oneLineDefinition:
    "Negative potential energy, the speed to leave a planet, and the energy of a satellite.",
  whyItMatters:
    "19 questions: 5 from KEAM Pharmacy and 14 from KEAM Engineering (8 from 2025). Write each result with GM or with g, then take the ratio.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepgr-potential",
      name: "Gravitational potential energy",
      intuition:
        "The zero is taken at infinity. A body that has fallen from there has less than zero, so the energy is negative.",
      definition:
        "- \\(U=-\\dfrac{GMm}{r}\\), with \\(r\\) from the centre.\n" +
        "- On the surface \\(U=-\\dfrac{GMm}{R}=-mgR\\).\n" +
        "- \\(|U|\\propto\\dfrac1r\\), not \\(\\dfrac{1}{r^2}\\).\n" +
        "- Raising a body from the surface to height \\(h\\) needs \\(\\dfrac{mgh}{1+\\dfrac hR}\\).",
      formula: {
        label: "Potential energy",
        latex: "U=-\\dfrac{GMm}{r}",
      },
      authoredExample: {
        prompt: "At a distance \\(2R\\) from the centre a body has \\(U=-30\\) MJ. Find \\(U\\) at \\(3R\\).",
        steps: [
          "\\(|U|\\propto\\dfrac1r\\): \\(30\\times\\dfrac23\\).",
        ],
        answer: "\\(-20\\) MJ",
      },
      selfCheckExample: {
        prompt: "Find the work to lift a mass \\(m\\) from the surface to a height \\(R\\).",
        steps: [
          "\\(\\dfrac{mgR}{1+1}\\).",
        ],
        answer: "\\(\\dfrac{mgR}{2}\\)",
      },
      practiceSet: [
        { prompt: "\\(U\\) of 2 kg and 3 kg, 1 m apart?", answer: "\\(-6G\\)" },
        { prompt: "U at infinity?", answer: "zero" },
        { prompt: "Distance doubled: size of U?", answer: "halved" },
        { prompt: "Surface \\(U\\) for twice the mass and twice the radius of a planet?", answer: "the same" },
      ],
      pyqExampleId: "71e3b45f-fa07-42f5-b2a5-58cb11102b6b",
      traps: [
        {
          title: "Add the radius",
          body: "The height alone is not the distance. For heights \\(3.6\\) and \\(5.6\\), add \\(6.4\\) (all in \\(10^6\\) m) to both before the ratio.",
        },
        {
          title: "Two forms of one value",
          body: "\\(-\\dfrac{GMm}{R}\\) and \\(-mgR\\) are equal. If both are printed, the form asked with \\(G\\) and \\(M\\) is intended.",
        },
        {
          title: "The minus sign",
          body: "The potential energy of two masses is negative. The same number without the sign is also an option.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepgr-escape",
      name: "Escape speed",
      intuition:
        "To escape, the kinetic energy must cancel the negative potential energy. The mass of the escaping body cancels.",
      definition:
        "- \\(v_e=\\sqrt{\\dfrac{2GM}{R}}=\\sqrt{2gR}=R\\sqrt{\\dfrac{8\\pi G\\rho}{3}}\\).\n" +
        "- It does not depend on the mass of the body or the angle of throwing.\n" +
        "- Ratio form: \\(\\dfrac{v_1}{v_2}=\\sqrt{\\dfrac{g_1R_1}{g_2R_2}}\\).\n" +
        "- Earth 11.2 km/s, moon about 2.4 km/s.",
      formula: {
        label: "Escape speed",
        latex: "v_e=\\sqrt{2gR}",
      },
      authoredExample: {
        prompt: "Two planets have escape speeds in the ratio \\(1:2\\) and radii in the ratio \\(2:5\\). Find the ratio of their surface gravities.",
        steps: [
          "\\(g\\propto\\dfrac{v^2}{R}\\).",
          "\\(\\dfrac14\\times\\dfrac52\\).",
        ],
        answer: "\\(5:8\\)",
      },
      selfCheckExample: {
        prompt: "A planet has 4 times the mass and the same radius as the earth. Find its escape speed.",
        steps: [
          "\\(v\\propto\\sqrt M\\): \\(2\\times11.2\\).",
        ],
        answer: "22.4 km/s",
      },
      practiceSet: [
        { prompt: "Same density, radius doubled: escape speed?", answer: "doubled" },
        { prompt: "g and R both made 3 times: escape speed?", answer: "3 times" },
        { prompt: "Body twice as heavy: escape speed?", answer: "unchanged" },
        { prompt: "Mass and radius both doubled: escape speed?", answer: "unchanged" },
      ],
      pyqExampleId: "c6d1375c-614d-4e09-9f20-9b028297f3b9",
      traps: [
        {
          title: "Square before you divide",
          body: "From \\(v_e=\\sqrt{2gR}\\), \\(g=\\dfrac{v_e^2}{2R}\\). The speeds are squared, but the radii are not.",
        },
        {
          title: "Factor of 2",
          body: "\\(\\sqrt{gr}\\) is the orbital speed near the surface. Escape needs \\(\\sqrt{2gr}\\).",
        },
        {
          title: "What it depends on",
          body: "Mass of the body, direction and angle do not matter. The planet's own mass alone is not enough either, since its radius counts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepgr-orbit",
      name: "Orbital speed and energy of a satellite",
      intuition:
        "Gravity is the centripetal force, and this fixes the speed for each radius. The kinetic energy is always half the size of the potential energy.",
      definition:
        "- \\(v_o=\\sqrt{\\dfrac{GM}{r}}\\), near the surface \\(\\sqrt{gR}\\).\n" +
        "- \\(v_e=\\sqrt2\\,v_o\\) at the same distance.\n" +
        "- \\(K=\\dfrac{GMm}{2r}\\), \\(U=-2K\\), \\(E=-K\\).\n" +
        "- A satellite that also spins has rotational energy, but no energy of vibration.\n" +
        "- Weightless in a satellite: the astronaut and the satellite fall towards the earth together.\n" +
        "- Geostationary satellite: \\(T=24\\) h, so \\(\\omega=\\dfrac{2\\pi}{24}=\\dfrac{\\pi}{12}\\) rad/h.",
      formula: {
        label: "Energies in orbit",
        latex: "E=-K=\\dfrac U2=-\\dfrac{GMm}{2r}",
      },
      authoredExample: {
        prompt: "Express the orbital speed at a height \\(3R\\) in terms of the escape speed \\(v_e\\) from the surface.",
        steps: [
          "\\(r=4R\\), so \\(v_o=\\sqrt{\\dfrac{GM}{4R}}\\).",
          "\\(v_e=\\sqrt{\\dfrac{2GM}{R}}\\), ratio \\(\\sqrt{\\dfrac18}\\).",
        ],
        answer: "\\(\\dfrac{v_e}{2\\sqrt2}\\)",
      },
      selfCheckExample: {
        prompt: "The total energy of a satellite is \\(-5\\) GJ. Find \\(K\\) and \\(U\\).",
        steps: [
          "\\(K=-E\\) and \\(U=2E\\).",
        ],
        answer: "5 GJ and −10 GJ",
      },
      practiceSet: [
        { prompt: "Radius made 4 times: orbital speed?", answer: "halved" },
        { prompt: "\\(|U|:|E|\\)?", answer: "\\(2:1\\)" },
        { prompt: "Extra energy for a satellite with kinetic energy K to escape?", answer: "\\(K\\)" },
        { prompt: "Higher orbit: faster or slower?", answer: "slower" },
      ],
      pyqExampleId: "dcb175ae-9bdc-42e8-b70e-a9d0862816dd",
      traps: [
        {
          title: "Height R is distance 2R",
          body: "Putting \\(r=R\\) gives \\(\\dfrac{v_e}{\\sqrt2}\\), and this is printed as an option.",
        },
        {
          title: "Ratio of the energies",
          body: "\\(|U|:K=2:1\\). The sizes of \\(K\\) and \\(E\\) are equal.",
        },
      ],
    },
  ],
};
