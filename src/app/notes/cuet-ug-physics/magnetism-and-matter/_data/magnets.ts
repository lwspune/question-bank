import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_MM_MAGNETS_NOTE: SubtopicNote = {
  subtopicName: "Bar Magnets, the Earth's Field and Magnetic Materials",
  title: "Bar Magnets, the Earth's Field and Magnetic Materials",
  oneLineDefinition:
    "A bar magnet as a magnetic dipole, the torque on it in a field, the components of the Earth's field, and how diamagnetic, paramagnetic and ferromagnetic materials respond to a field.",
  whyItMatters:
    "This page has all 9 of the chapter's questions. Three are on a magnet's moment: pole strength from moment, the units of four magnetic quantities, and a magnet bent into a semicircle. One finds the force that holds a magnet against the torque of a field. One adds the Earth's horizontal and vertical components. Four are on materials: the signs of susceptibility, their order, a transformer core and an iron core in a solenoid.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpmm-dipole",
      name: "The bar magnet as a magnetic dipole",
      intuition:
        "A bar magnet behaves like a current loop: it has a north and a south pole a fixed distance apart, and its strength as a magnet is its magnetic moment. Cutting or bending it changes the distance between the poles, and with it the moment.",
      definition:
        "- Magnetic moment \\(M = m \\times 2l\\): pole strength m times the distance 2l between the poles, pointing from S to N.\n" +
        "- Units: M in A m² (or J T⁻¹); pole strength m in A m (or J T⁻¹ m⁻¹); B in tesla = Wb m⁻²; \\(\\mu_0\\) in T m A⁻¹.\n" +
        "- Bent into an arc, the pole strength stays the same but the poles move closer: a semicircle of length L has its poles \\(\\dfrac{2L}{\\pi}\\) apart, so \\(M' = \\dfrac{2M}{\\pi}\\).\n" +
        "- Cut in half along its length: each half has moment M/2 and the same pole strength.\n" +
        "- Field on the axis at distance r (far away): \\(B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2M}{r^{3}}\\); on the equator, half of that and reversed.",
      formula: {
        label: "Magnetic moment",
        latex: "M = m \\times 2l, \\qquad M_{\\text{semicircle}} = \\frac{2M}{\\pi}",
      },
      authoredExample: {
        prompt: "A bar magnet 8 cm long has pole strength 15 A m. Find its magnetic moment.",
        steps: ["\\(M = m \\times 2l = 15 \\times 0.08 = 1.2\\ \\text{A m}^{2}\\)."],
        answer: "1.2 A m²",
      },
      selfCheckExample: {
        prompt: "A magnet of moment M is bent into a quarter circle. Find its new moment.",
        steps: [
          "Length L = (π/2)r, so r = 2L/π. The poles are at the ends of the arc, a chord \\(r\\sqrt{2}\\) apart.",
          "\\(M' = m \\cdot \\dfrac{2\\sqrt{2}L}{\\pi} = \\dfrac{2\\sqrt{2}M}{\\pi}\\).",
        ],
        answer: "\\(\\dfrac{2\\sqrt{2}M}{\\pi}\\)",
      },
      practiceSet: [
        { prompt: "A magnet is cut in half across its length. What is the moment of each piece?", answer: "M/2" },
        { prompt: "What is the SI unit of pole strength?", answer: "A m" },
        { prompt: "Which way does the magnetic moment of a bar magnet point?", answer: "From its south pole to its north pole" },
        { prompt: "How does the field on the axis of a magnet fall with distance, far away?", answer: "As 1/r³" },
      ],
      pyqExampleId: "93c91804-bbc8-41d0-8d76-94daf72f6e67",
      traps: [
        {
          title: "Bending keeps pole strength, not moment",
          body: "The poles are the same; only their separation shrinks. For a semicircle the moment becomes \\(2M/\\pi\\), not M and not M/2.",
        },
        {
          title: "Convert cm to m before dividing",
          body: "Pole strength = M / (distance in metres). Poles 20 cm apart means 0.20 m.",
        },
        {
          title: "Moment is J T⁻¹, pole strength J T⁻¹ m⁻¹",
          body: "Pole strength is moment per unit length, so it carries an extra m⁻¹. Swapping these two is how unit-matching questions catch you.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmm-torque",
      name: "Torque and energy of a magnet in a field",
      intuition:
        "A field turns a magnet the way it turns a compass needle, to line it up with the field. To hold it at some angle, something else must supply an equal and opposite twist.",
      definition:
        "- Torque: \\(\\vec\\tau = \\vec M \\times \\vec B\\), \\(\\tau = MB\\sin\\theta\\).\n" +
        "- Potential energy: \\(U = -MB\\cos\\theta\\); lowest (stable) when aligned, highest when opposite.\n" +
        "- Work to turn from \\(\\theta_1\\) to \\(\\theta_2\\): \\(W = MB(\\cos\\theta_1 - \\cos\\theta_2)\\). From aligned to opposite: 2MB.\n" +
        "- Holding it with a force F at distance d from the pivot, at right angles: \\(Fd = MB\\sin\\theta\\).",
      formula: {
        label: "Magnet in a field",
        latex: "\\tau = MB\\sin\\theta, \\qquad U = -MB\\cos\\theta",
      },
      authoredExample: {
        prompt: "A magnet of moment 2 A m² sits at 60° to a field of 0.4 T. Find the torque on it.",
        steps: ["\\(\\tau = MB\\sin\\theta = 2 \\times 0.4 \\times \\dfrac{\\sqrt3}{2} = 0.69\\ \\text{N m}\\)."],
        answer: "0.69 N m",
      },
      selfCheckExample: {
        prompt: "How much work turns a magnet of moment 2 A m² from along a 0.1 T field to opposite it?",
        steps: ["\\(W = MB(\\cos 0° - \\cos 180°) = 2 \\times 0.1 \\times 2 = 0.4\\ \\text{J}\\)."],
        answer: "0.4 J",
      },
      practiceSet: [
        { prompt: "At what angle to the field is the torque on a magnet largest?", answer: "90°" },
        { prompt: "In which position is a magnet in stable equilibrium?", answer: "Along the field" },
        { prompt: "What is the potential energy of a magnet at right angles to the field?", answer: "Zero" },
      ],
      pyqExampleId: "f0f020d6-b4ff-45fc-ae33-88ee81e8d1a6",
      traps: [
        {
          title: "Torque uses sin, energy uses cos",
          body: "\\(\\tau = MB\\sin\\theta\\) but \\(U = -MB\\cos\\theta\\). At 90° the torque is greatest and the energy zero.",
        },
        {
          title: "Balance torques, not forces",
          body: "A force holding the magnet balances the field's TORQUE: \\(F \\times d = MB\\sin\\theta\\). Divide by the lever arm in metres to get F.",
        },
        {
          title: "Stable is along the field, not across it",
          body: "Energy \\(-MB\\cos\\theta\\) is lowest at θ = 0, so a magnet aligned with the field is stable. At 180° it is in equilibrium but unstable; at 90° there is no equilibrium at all.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmm-earth",
      name: "The Earth's magnetic field",
      intuition:
        "The Earth behaves like a huge magnet whose south pole points roughly to geographic north. At any place its field slants into the ground, so it has a horizontal part along the ground and a vertical part, at right angles to each other.",
      definition:
        "- Total field from its components: \\(B = \\sqrt{B_H^{2} + B_V^{2}}\\).\n" +
        "- **Angle of dip** δ: the angle the field makes with the horizontal, \\(\\tan\\delta = \\dfrac{B_V}{B_H}\\); \\(B_H = B\\cos\\delta\\), \\(B_V = B\\sin\\delta\\).\n" +
        "- At the magnetic equator δ = 0 (field horizontal); at the magnetic poles δ = 90° (field vertical).\n" +
        "- **Declination**: the angle between geographic and magnetic north.",
      formula: {
        label: "Earth's field",
        latex: "B = \\sqrt{B_H^{2} + B_V^{2}}, \\qquad \\tan\\delta = \\frac{B_V}{B_H}",
      },
      authoredExample: {
        prompt: "At a place the horizontal component is 0.3 G and the vertical component 0.4 G. Find the total field and the angle of dip.",
        steps: [
          "\\(B = \\sqrt{0.3^{2} + 0.4^{2}} = 0.5\\ \\text{G}\\).",
          "\\(\\tan\\delta = \\dfrac{0.4}{0.3}\\), so \\(\\delta \\approx 53°\\).",
        ],
        answer: "0.5 G, dip about 53°",
      },
      selfCheckExample: {
        prompt: "What is the angle of dip where the horizontal and vertical components are equal?",
        steps: ["\\(\\tan\\delta = 1\\)."],
        answer: "45°",
      },
      practiceSet: [
        { prompt: "What is the angle of dip at the magnetic equator?", answer: "0°" },
        { prompt: "What is the horizontal component at a magnetic pole?", answer: "Zero" },
        { prompt: "What does declination measure?", answer: "The angle between geographic north and magnetic north" },
      ],
      pyqExampleId: "885d26f3-b19d-4079-b817-127f02b34e96",
      traps: [
        {
          title: "Components add at right angles, not directly",
          body: "The total is \\(\\sqrt{B_H^{2} + B_V^{2}}\\). Equal components give \\(\\sqrt2\\) times one of them, not twice.",
        },
        {
          title: "Dip is measured from the horizontal",
          body: "\\(\\tan\\delta = B_V/B_H\\), vertical over horizontal. Inverting it gives the complement of the right angle.",
        },
        {
          title: "At the poles the compass needle is useless",
          body: "At a magnetic pole the field is vertical, so the horizontal component that turns a compass is zero. At the magnetic equator the field is all horizontal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetpmm-materials",
      name: "Diamagnetic, paramagnetic and ferromagnetic materials",
      intuition:
        "Every material responds to a field, but in one of three ways. Diamagnetic ones weakly push the field out and are repelled. Paramagnetic ones weakly line up with it and are attracted. Ferromagnetic ones line up strongly, in whole domains, so they are pulled hard and can become magnets themselves.",
      definition:
        "- **Susceptibility** χ: how strongly a material is magnetised by a field; **relative permeability** μr = 1 + χ.\n" +
        "- Order of susceptibility: diamagnetic (negative) < paramagnetic (small positive) < ferromagnetic (very large).\n" +
        "- Above its **Curie temperature** a ferromagnet becomes paramagnetic. Paramagnetic χ falls as temperature rises, in inverse proportion to it (**Curie's law**); diamagnetic χ does not depend on temperature.\n" +
        "- Soft iron (high permeability, thin hysteresis loop, low loss) suits transformer cores and electromagnets; steel (high retentivity and coercivity) suits permanent magnets.\n" +
        "- An iron core in a solenoid multiplies its field by μr, hundreds to thousands of times.",
      table: {
        columns: ["Property", "Diamagnetic", "Paramagnetic", "Ferromagnetic"],
        rows: [
          { cells: ["In a magnet's field", "Feebly repelled", "Feebly attracted", "Strongly attracted"] },
          { cells: ["Susceptibility", "Small, negative", "Small, positive", "Very large, positive"] },
          { cells: ["Relative permeability", "Slightly less than 1", "Slightly more than 1", "Very large (hundreds to thousands)"] },
          { cells: ["Effect of temperature", "None", "Falls as 1/T", "Paramagnetic above the Curie point"] },
          { cells: ["Examples", "Bismuth, copper, water, superconductors", "Aluminium, sodium, oxygen", "Iron, cobalt, nickel"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which kind of material moves from the stronger to the weaker part of a non-uniform field?",
        steps: ["It is repelled by the field: diamagnetic."],
        answer: "Diamagnetic",
      },
      practiceSet: [
        { prompt: "What is the sign of the susceptibility of a diamagnetic material?", answer: "Negative" },
        { prompt: "What happens to a ferromagnet above its Curie temperature?", answer: "It becomes paramagnetic" },
        { prompt: "Why is soft iron used for a transformer core?", answer: "High permeability and low hysteresis loss" },
        { prompt: "What kind of material is a superconductor in a magnetic field?", answer: "A perfect diamagnet" },
      ],
      pyqExampleId: "ba753794-b4e9-4de6-be53-eaf3af2a4046",
      traps: [
        {
          title: "Diamagnetic: repelled and negative",
          body: "Both properties go together. An option pairing \"repelled\" with \"small and positive\" is mixing the diamagnetic and paramagnetic rows.",
        },
        {
          title: "Transformer core: low hysteresis loss",
          body: "The core is magnetised back and forth every cycle, so it needs a THIN loop. High permeability with LOW loss; a permanent magnet wants the opposite.",
        },
        {
          title: "Order by sign first",
          body: "Diamagnetic susceptibility is negative, so it is the smallest. The increasing order is diamagnetic, paramagnetic, ferromagnetic.",
        },
      ],
    },
  ],
};
