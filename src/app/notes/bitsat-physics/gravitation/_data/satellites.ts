import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_GR_SATELLITES_NOTE: SubtopicNote = {
  subtopicName: "Planets and Satellites",
  title: "Planets and Satellites",
  oneLineDefinition:
    "Energy of orbits, launch speeds and the force between two masses.",
  whyItMatters:
    "3 questions, 1 of them EASY. Write the total energy at the start and the end.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpgr-orbit",
      name: "Total energy of a satellite",
      intuition:
        "A satellite has positive kinetic energy and a larger negative potential energy. A bigger orbit is less tightly bound, so it takes energy to move outwards.",
      definition:
        "- Orbital speed \\(v^2=\\dfrac{GM}{r}\\).\n" +
        "- \\(K=\\dfrac{GMm}{2r}\\), \\(U=-\\dfrac{GMm}{r}\\).\n" +
        "- Total \\(E=-\\dfrac{GMm}{2r}\\).\n" +
        "- Energy to shift orbit \\(=E_2-E_1\\).\n" +
        "- A body at rest on the surface has only \\(U=-\\dfrac{GMm}{R}\\).",
      visualizationSlug: "grav-kepler-orbit",
      formula: {
        label: "Total energy in a circular orbit",
        latex: "E=-\\dfrac{GMm}{2r}",
      },
      authoredExample: {
        prompt: "Find the energy to move a satellite from radius \\(2R\\) to radius \\(4R\\).",
        steps: [
          "\\(E_1=-\\dfrac{GMm}{4R}\\), \\(E_2=-\\dfrac{GMm}{8R}\\).",
          "\\(E_2-E_1\\).",
        ],
        answer: "\\(\\dfrac{GMm}{8R}\\)",
      },
      selfCheckExample: {
        prompt: "Find the energy to take a satellite from rest on the surface into a circular orbit of radius \\(2R\\) (ignore rotation).",
        steps: [
          "Start: \\(-\\dfrac{GMm}{R}\\).",
          "End: \\(-\\dfrac{GMm}{4R}\\).",
        ],
        answer: "\\(\\dfrac{3GMm}{4R}\\)",
      },
      practiceSet: [
        { prompt: "Radius doubled. Orbital speed?", answer: "\\(\\div\\sqrt2\\)" },
        { prompt: "\\(K=5\\) J in orbit. Total energy?", answer: "\\(-5\\) J" },
        { prompt: "Same orbit, \\(U\\)?", answer: "\\(-10\\) J" },
        { prompt: "Unit of \\(\\dfrac{GMm}{r}\\)?", answer: "joule" },
      ],
      pyqExampleId: "fbbab8f0-812e-4690-9478-d5e970fb3acb",
      traps: [
        {
          title: "Potential energy only",
          body: "Using \\(-\\dfrac{GMm}{r}\\) for an orbit leaves out the kinetic energy and doubles the change.",
        },
        {
          title: "Radius from the centre",
          body: "Orbit radius is measured from the centre of the planet, not from the ground.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpgr-escape",
      name: "Projection speed and maximum height",
      intuition:
        "Escape speed is what it takes to reach infinity. A smaller speed takes the body up to a finite height where all the kinetic energy has turned into potential energy.",
      definition:
        "- \\(v_e=\\sqrt{2gR}\\).\n" +
        "- Energy: \\(\\dfrac12v^2=\\dfrac{gRh}{R+h}\\).\n" +
        "- So \\(\\dfrac{v^2}{v_e^2}=\\dfrac{h}{R+h}\\).\n" +
        "- \\(R\\approx6400\\) km.",
      formula: {
        label: "Maximum height from launch speed",
        latex: "\\dfrac{h}{R+h}=\\left(\\dfrac{v}{v_e}\\right)^2",
      },
      authoredExample: {
        prompt: "A body is fired up with half the escape speed. Find the maximum height.",
        steps: [
          "\\(\\dfrac{h}{R+h}=\\dfrac14\\).",
          "\\(4h=R+h\\).",
        ],
        answer: "\\(R/3\\)",
      },
      selfCheckExample: {
        prompt: "A body is fired with \\(\\dfrac35\\) of escape speed. Find the height for \\(R=6400\\) km.",
        steps: [
          "\\(\\dfrac{h}{R+h}=\\dfrac9{25}\\).",
          "\\(16h=9R\\).",
        ],
        answer: "\\(3600\\) km",
      },
      practiceSet: [
        { prompt: "Speed \\(v_e\\). Maximum height?", answer: "Infinite" },
        { prompt: "\\(v_e\\) on a planet with \\(g=10\\), \\(R=8\\times10^6\\) m?", answer: "about \\(12.6\\) km/s" },
        { prompt: "Does escape speed depend on the mass of the body?", answer: "No" },
        { prompt: "Fraction \\(\\dfrac{h}{R+h}\\) for \\(h=R\\)?", answer: "\\(\\dfrac12\\)" },
      ],
      pyqExampleId: "9b0ecfc1-8b89-4848-a75e-bffc72ce2800",
      traps: [
        {
          title: "Using v squared over 2g",
          body: "\\(h=\\dfrac{v^2}{2g}\\) assumes constant gravity and gives a smaller height.",
        },
        {
          title: "Ratio of speeds is squared",
          body: "The height depends on \\((v/v_e)^2\\). Forgetting the square gives a much larger height.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpgr-force",
      name: "Force between two parts of a mass",
      intuition:
        "With the total mass fixed, a bigger share for one part means a smaller share for the other. The force follows the product of the two shares.",
      definition:
        "- \\(F=\\dfrac{Gm_1m_2}{r^2}\\).\n" +
        "- With \\(m_1=x\\): \\(m_2=M-x\\).\n" +
        "- \\(F\\propto x(M-x)\\).\n" +
        "- Find the largest value by setting the derivative with respect to \\(x\\) to zero.",
      formula: {
        label: "Force between the two parts",
        latex: "F=\\dfrac{G\\,x\\,(M-x)}{r^2}",
      },
      authoredExample: {
        prompt: "A mass \\(M\\) is split as \\(\\dfrac M5\\) and \\(\\dfrac{4M}5\\). Find the force at distance \\(r\\).",
        steps: [
          "\\(m_1m_2=\\dfrac{4M^2}{25}\\).",
        ],
        answer: "\\(\\dfrac{4GM^2}{25r^2}\\)",
      },
      selfCheckExample: {
        prompt: "A \\(10\\) kg mass is split into \\(3\\) kg and \\(7\\) kg placed \\(1\\) m apart. Find the force in terms of \\(G\\).",
        steps: [
          "\\(G\\times3\\times7/1\\).",
        ],
        answer: "\\(21G\\) newton",
      },
      practiceSet: [
        { prompt: "Distance doubled. Force?", answer: "\\(F/4\\)" },
        { prompt: "\\(m_1m_2\\) when one part is zero?", answer: "Zero" },
        { prompt: "\\(\\dfrac{d}{dx}(Mx-x^2)\\)?", answer: "\\(M-2x\\)" },
        { prompt: "Unit of \\(G\\)?", answer: "N m\\(^2\\)/kg\\(^2\\)" },
      ],
      pyqExampleId: "29a019cb-e12a-415c-82c9-cd60ec8b174e",
      traps: [
        {
          title: "Sum versus product",
          body: "The sum \\(m_1+m_2\\) is always \\(M\\), so it cannot decide anything. The force depends on the product.",
        },
        {
          title: "Unequal is stronger",
          body: "A large piece next to a tiny one feels a weak force, because the product is small.",
        },
      ],
    },
  ],
};
