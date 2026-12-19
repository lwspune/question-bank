import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Flux and Faraday's Law",
  title: "Magnetic Flux and Faraday's Law",
  oneLineDefinition:
    "Magnetic flux φ = BA cos θ counts the field passing through an area and is measured in weber; an emf is induced whenever the flux linked with a circuit changes, e = −dφ/dt (Faraday's law).",
  whyItMatters:
    "6 questions: two each from 2022, 2024 and 2026. Bihar asks the unit of flux (2022 MCQ), its definition and unit (2022 short answer), the flux when the field is perpendicular to the area vector (2024), the effect of a larger area (2026), when a magnet and a coil give a current (2024), and a natural example of induction (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpei-flux",
      name: "Magnetic flux and its unit",
      intuition:
        "Flux is how much field goes through a loop. Turn the loop face-on to the field and the most lines pass through it; turn it edge-on and none do, however strong the field.",
      definition:
        "- **Magnetic flux:** \\(\\phi = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta\\), θ the angle between the field and the **area vector** (the normal to the surface).\n" +
        "- A **scalar**. SI unit **weber** (Wb): 1 Wb = 1 T m². CGS unit: maxwell, \\(1\\text{ Wb} = 10^8\\) maxwell.\n" +
        "- θ = 0° (field along the normal): \\(\\phi = BA\\), the most. θ = 90° (field along the surface): \\(\\phi = 0\\).\n" +
        "- For N turns the **flux linkage** is \\(N\\phi\\).\n" +
        "- Flux grows with B, with A, and with how squarely the loop faces the field.",
      formula: { label: "Magnetic flux", latex: "\\phi = BA\\cos\\theta" },
      authoredExample: {
        prompt: "A loop of area 0.05 m² lies in a field of 0.4 T, its normal at 60° to the field. Find the flux through it.",
        steps: ["\\(\\phi = BA\\cos 60^\\circ = 0.4 \\times 0.05 \\times 0.5 = 0.01\\) Wb."],
        answer: "0.01 Wb",
      },
      selfCheckExample: {
        prompt: "The same loop is turned so that its plane is along the field. What is the flux now?",
        steps: ["The normal is now at 90° to the field, and cos 90° = 0, so the flux is zero."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Is magnetic flux a scalar or a vector?", answer: "A scalar" },
        { prompt: "Express 1 weber in tesla and metre.", answer: "1 Wb = 1 T m²" },
        { prompt: "What is the flux when the field lies in the plane of the loop?", answer: "Zero" },
      ],
      pyqExampleId: "f593931c-f11a-4503-b4e7-9fe5e2e68936",
      traps: [
        {
          title: "θ measured from the surface",
          body: "θ in BA cos θ is the angle between B and the NORMAL to the surface. Field lying flat along the surface means θ = 90° and zero flux.",
        },
        {
          title: "Tesla for flux",
          body: "Tesla is the unit of the field B (flux per unit area). Flux itself is in weber.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpei-faraday",
      name: "Faraday's laws of induction",
      intuition:
        "A coil does not care how strong the field around it is; it cares whether the flux through it is CHANGING. Move a magnet, move the coil, change the current next door, turn the coil: any of these changes the flux and drives a current. Keep everything still, or move both together, and nothing happens.",
      definition:
        "- **First law:** an emf is induced in a circuit whenever the magnetic flux linked with it changes. It lasts only while the flux changes.\n" +
        "- **Second law:** the induced emf equals the rate of change of flux linkage: \\(e = -N\\dfrac{d\\phi}{dt}\\). The minus sign is Lenz's law.\n" +
        "- In a closed circuit of resistance R the induced current is \\(I = \\dfrac{e}{R}\\), and the charge that flows is \\(q = \\dfrac{N\\Delta\\phi}{R}\\), independent of how fast.\n" +
        "- **Ways to change flux:** relative motion of magnet and coil, a changing current in a nearby coil, changing the area, turning the coil.\n" +
        "- **Motional emf:** a rod of length l moving at v at right angles to B has \\(e = Blv\\).\n" +
        "- **In nature:** a lightning stroke's changing current induces emfs in nearby conductors.",
      formula: { label: "Faraday's law", latex: "e = -N\\frac{d\\phi}{dt}" },
      authoredExample: {
        prompt: "The flux through a coil of 200 turns falls steadily from 0.03 Wb to 0.01 Wb in 0.5 s. Find the induced emf.",
        steps: [
          "\\(\\dfrac{d\\phi}{dt} = \\dfrac{0.01 - 0.03}{0.5} = -0.04\\) Wb/s.",
          "\\(e = -N\\dfrac{d\\phi}{dt} = -200 \\times (-0.04) = 8\\) V.",
        ],
        answer: "8 V",
      },
      selfCheckExample: {
        prompt: "A 0.5 m rod moves at 4 m/s at right angles to a field of 0.2 T. Find the emf across its ends.",
        steps: ["\\(e = Blv = 0.2 \\times 0.5 \\times 4 = 0.4\\) V."],
        answer: "0.4 V",
      },
      practiceSet: [
        { prompt: "Is a current induced when a magnet and a coil move together at the same velocity?", answer: "No. There is no relative motion, so the flux does not change." },
        { prompt: "On what does the induced emf depend: the flux or its rate of change?", answer: "The rate of change of flux" },
      ],
      pyqExampleId: "4c8c8de4-9bfa-4cb3-84c3-5016a89697a1",
      traps: [
        {
          title: "A strong steady field gives an emf",
          body: "A steady flux, however large, induces nothing. Only a CHANGE in flux linkage does.",
        },
        {
          title: "Only the magnet must move",
          body: "What matters is RELATIVE motion. Moving the coil past a still magnet works just as well; moving both together does nothing.",
        },
      ],
    },
  ],
};
