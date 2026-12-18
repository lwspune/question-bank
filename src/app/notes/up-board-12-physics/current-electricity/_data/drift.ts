import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_CE_DRIFT_NOTE: SubtopicNote = {
  subtopicName: "Drift of Electrons and Resistivity",
  title: "Drift of Electrons and Resistivity",
  oneLineDefinition:
    "Free electrons drift slowly against the field, giving I = neAv_d and Ohm's law; mobility, current density and conductivity follow, and R = ρl/A tells how a wire's resistance changes when it is stretched or melted.",
  whyItMatters:
    "31 questions, from every paper from 2023 to 2026: the biggest page of the chapter. Eleven are on drift velocity: I = neAv_d with the time to cross a wire (2024), drift velocity with relaxation time (2026), Ohm's law deduced from drift (2026, twice), and what happens to v_d when the radius or current changes (2023, 2026). Nine ask definitions and units: mobility, current density with J = σE, conductivity and specific resistance. Eleven change a wire: stretched n times, melted and redrawn, cubes of side l and 3l, or wires of the same mass.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppce-drift",
      name: "Drift velocity, relaxation time and Ohm's law",
      intuition:
        "Free electrons in a metal race about at random, so on average they go nowhere. A field gives each a small push against the field between collisions, and that tiny steady drift, millimetres per second, is the current.",
      definition:
        "- **Drift velocity** \\(v_d\\): the average velocity with which free electrons move opposite to the field in a conductor.\n" +
        "- **Relaxation time** τ: the average time between two collisions of an electron.\n" +
        "- Acceleration \\(a = \\dfrac{eE}{m}\\), so \\(v_d = \\dfrac{eE}{m}\\tau = \\dfrac{eV}{ml}\\tau\\).\n" +
        "- **Current:** in time t the electrons in a length \\(v_dt\\) pass a section, so \\(I = neAv_d\\), with n the number of free electrons per m³.\n" +
        "- **Ohm's law from drift:** \\(I = neA\\dfrac{eV\\tau}{ml}\\), so \\(\\dfrac{V}{I} = \\dfrac{ml}{ne^2\\tau A} = R\\), a constant at a fixed temperature. Hence \\(\\rho = \\dfrac{m}{ne^2\\tau}\\).\n" +
        "- In the same wire, \\(v_d = \\dfrac{I}{neA}\\): doubling the radius makes A four times, so \\(v_d\\) falls to a quarter for the same current.",
      formula: {
        label: "Drift velocity and current",
        latex: "v_d = \\frac{eE\\tau}{m}, \\qquad I = neAv_d, \\qquad \\rho = \\frac{m}{ne^{2}\\tau}",
      },
      authoredExample: {
        prompt:
          "A copper wire of cross-section \\(1.0 \\times 10^{-6}\\) m² carries 1.6 A. Copper has \\(10^{29}\\) free electrons per m³. Find the drift velocity, and the time an electron takes to drift 2 m.",
        steps: [
          "\\(v_d = \\dfrac{I}{neA} = \\dfrac{1.6}{10^{29} \\times 1.6 \\times 10^{-19} \\times 10^{-6}} = 10^{-4}\\) m/s.",
          "\\(t = \\dfrac{l}{v_d} = \\dfrac{2}{10^{-4}} = 2 \\times 10^4\\) s (about 5.6 hours).",
        ],
        answer: "10⁻⁴ m/s; 2 × 10⁴ s",
      },
      selfCheckExample: {
        prompt: "The current in a wire is doubled and its radius is also doubled. How does the drift velocity change?",
        steps: ["\\(v_d \\propto \\dfrac{I}{r^2} = \\dfrac{2}{4}\\)."],
        answer: "It halves",
      },
      practiceSet: [
        { prompt: "What is relaxation time?", answer: "The average time between two successive collisions of a free electron" },
        { prompt: "Which way do electrons drift in a field?", answer: "Opposite to the field" },
        { prompt: "How does v_d depend on E if Ohm's law holds?", answer: "v_d ∝ E" },
      ],
      pyqExampleId: "47a01115-30d7-4a20-b86b-2a8ffa09051f",
      traps: [
        {
          title: "Radius doubled, drift halved",
          body: "A ∝ r². Doubling the radius makes A four times larger, so for the same current v_d falls to ONE QUARTER, not one half.",
        },
        {
          title: "Drift speed and the speed of the signal",
          body: "Electrons drift at about 10⁻⁴ m/s, yet a bulb lights at once: the field is set up along the whole wire almost instantly, and all the electrons start drifting together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-mobility",
      name: "Mobility, current density and conductivity",
      intuition:
        "Mobility tells how readily a charge carrier drifts in a field: drift speed per unit field. Current density is current per unit area, the local version of current, and conductivity links it to the field at each point: J = σE is Ohm's law written for a point.",
      definition:
        "- **Mobility:** \\(\\mu = \\dfrac{v_d}{E} = \\dfrac{e\\tau}{m}\\). Unit m² V⁻¹ s⁻¹.\n" +
        "- **Current density:** \\(J = \\dfrac{I}{A}\\), current per unit area normal to the flow. A vector along the current. Unit A m⁻².\n" +
        "- **Conductivity** (specific conductance): \\(\\sigma = \\dfrac{1}{\\rho}\\). Unit S m⁻¹ (Ω⁻¹ m⁻¹). Dimensions [M⁻¹ L⁻³ T³ A²]. Conductance is \\(G = \\dfrac{1}{R}\\), unit siemens.\n" +
        "- **Resistivity** (specific resistance) ρ: unit Ω m.\n" +
        "- **Proof of J = σE:** \\(J = \\dfrac{I}{A} = nev_d = ne\\dfrac{eE\\tau}{m} = \\dfrac{ne^2\\tau}{m}E = \\sigma E\\).\n" +
        "- Also \\(\\sigma = ne\\mu\\) and \\(J = nev_d\\).",
      formula: {
        label: "Mobility and current density",
        latex: "\\mu = \\frac{v_d}{E}, \\qquad J = \\frac{I}{A} = nev_d = \\sigma E, \\qquad \\sigma = \\frac{ne^{2}\\tau}{m}",
      },
      authoredExample: {
        prompt: "A wire of cross-section 2 mm² carries 3 A, and the field in it is 0.03 V/m. Find the current density and the conductivity of the wire.",
        steps: [
          "\\(J = \\dfrac{I}{A} = \\dfrac{3}{2 \\times 10^{-6}} = 1.5 \\times 10^6\\) A m⁻².",
          "\\(\\sigma = \\dfrac{J}{E} = \\dfrac{1.5 \\times 10^6}{0.03} = 5 \\times 10^7\\) S m⁻¹.",
        ],
        answer: "J = 1.5 × 10⁶ A m⁻²; σ = 5 × 10⁷ S m⁻¹",
      },
      selfCheckExample: {
        prompt: "Electrons drift at \\(6 \\times 10^{-4}\\) m/s in a field of 2 V/m. Find their mobility.",
        steps: ["\\(\\mu = \\dfrac{v_d}{E} = \\dfrac{6 \\times 10^{-4}}{2} = 3 \\times 10^{-4}\\) m² V⁻¹ s⁻¹."],
        answer: "3 × 10⁻⁴ m² V⁻¹ s⁻¹",
      },
      practiceSet: [
        { prompt: "What is the unit of specific resistance?", answer: "Ohm metre (Ω m)" },
        { prompt: "Is current density a scalar or a vector?", answer: "A vector" },
        { prompt: "Write the relation between conductivity and drift velocity.", answer: "σ = nev_d/E" },
      ],
      pyqExampleId: "960d30df-587a-4f53-8bb2-4a502194270e",
      traps: [
        {
          title: "Mobility the wrong way up",
          body: "μ = v_d/E: drift speed per unit field. E/v_d is not mobility.",
        },
        {
          title: "Conductance and conductivity mixed up",
          body: "Conductance G = 1/R (siemens) belongs to one object. Conductivity σ = 1/ρ (S/m) belongs to the material.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppce-resistivity",
      name: "Resistivity, and stretching or melting a wire",
      intuition:
        "Resistance grows with length and falls with thickness, and the material fixes the rest through its resistivity. Stretching a wire does both at once: it gets longer AND thinner, because its volume stays the same. So the resistance grows as the square of the stretch.",
      definition:
        "- \\(R = \\dfrac{\\rho l}{A}\\). Resistivity ρ depends only on the material and its temperature, not on the length or thickness.\n" +
        "- **Same volume** (stretching, melting and redrawing): \\(Al\\) is constant, so if l becomes nl, A becomes A/n and \\(R' = n^2R\\).\n" +
        "- In terms of radius at constant volume: \\(R \\propto \\dfrac{1}{r^4}\\). Radius halved means R becomes 16 times.\n" +
        "- **Same length:** \\(R \\propto \\dfrac{1}{A} \\propto \\dfrac{1}{d^2}\\).\n" +
        "- **Same mass and material:** volume is the same, so \\(R \\propto l^2 \\propto \\dfrac{1}{A^2}\\). For different lengths and masses, \\(R \\propto \\dfrac{l^2}{m}\\).\n" +
        "- **A cube of side a:** \\(R = \\dfrac{\\rho a}{a^2} = \\dfrac{\\rho}{a}\\).",
      formula: {
        label: "Resistance of a wire, and a wire stretched n times",
        latex: "R = \\frac{\\rho l}{A}, \\qquad R' = n^{2}R, \\qquad R \\propto \\frac{l^{2}}{m}",
      },
      authoredExample: {
        prompt: "A wire of 5 Ω is stretched until its length is three times the original. Find the new resistance and the new resistivity.",
        steps: [
          "Volume is constant, so A becomes A/3 while l becomes 3l.",
          "\\(R' = \\dfrac{\\rho(3l)}{A/3} = 9\\dfrac{\\rho l}{A} = 9 \\times 5 = 45\\ \\Omega\\).",
          "Resistivity depends only on the material, so it does not change.",
        ],
        answer: "45 Ω; resistivity unchanged",
      },
      selfCheckExample: {
        prompt: "Two copper wires of the same length have diameters in the ratio 3 : 1. Compare their resistances.",
        steps: ["\\(R \\propto \\dfrac{1}{d^2}\\): \\(\\dfrac{R_1}{R_2} = \\dfrac{1}{9}\\)."],
        answer: "1 : 9",
      },
      practiceSet: [
        { prompt: "On what does resistivity depend?", answer: "The material and the temperature" },
        { prompt: "A wire's radius is halved by stretching. By what factor does its resistance change?", answer: "16 times" },
        { prompt: "What is the ratio of the resistances of two cubes of the same metal with sides 2 cm and 6 cm?", answer: "3 : 1" },
      ],
      pyqExampleId: "3e151a9f-a117-44ec-a0d5-43b5f1e31cb7",
      traps: [
        {
          title: "Stretching changes only the length",
          body: "The area falls as the length grows, because the volume is fixed. Stretched to twice the length, R becomes FOUR times, not two.",
        },
        {
          title: "Resistivity changing with shape",
          body: "Stretching changes R, never ρ. The options often put \"4 times\" against resistivity: the answer is \"unchanged\".",
        },
      ],
    },
  ],
};
