import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EI_INDUCTANCE_NOTE: SubtopicNote = {
  subtopicName: "Inductance",
  title: "Inductance",
  oneLineDefinition:
    "Self-inductance L links a coil's own flux to its current (Nφ = LI, e = −L dI/dt) and mutual inductance M links one coil's flux to another's current; both are in henry, and a solenoid's L = μ₀n²Al stores energy ½LI² at density B²/2μ₀.",
  whyItMatters:
    "9 questions, the biggest page of this chapter: four from 2024, two from 2025 and three from 2026. Two are long answers: the self-inductance of a solenoid (2024) and the mutual inductance of two coaxial solenoids (2025). The MCQs ask the henry (2024), what a solenoid's L depends on (2025), the unit of L/R (2026), the choke coil (2026), the induction coil (2024), and the magnetic energy density, directly (2024) and by dimensions (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpei-self",
      name: "Self-inductance, the henry and the solenoid",
      intuition:
        "A coil resists changes in its own current the way a heavy wheel resists changes in its speed. Start a current and the coil's own changing flux pushes back; stop it and the coil tries to keep it going. Inductance is how much it resists.",
      definition:
        "- **Self-inductance:** the flux linked with a coil is proportional to its current, \\(N\\phi = LI\\); a changing current induces \\(e = -L\\dfrac{dI}{dt}\\) in the same coil.\n" +
        "- L is the emf induced when the current changes at 1 A/s. Unit **henry**: 1 H = 1 V s A⁻¹ = 1 Wb A⁻¹ = 1 Ω s.\n" +
        "- **Long solenoid** (board long answer): \\(B = \\mu_0 nI\\), \\(n = N/l\\); flux per turn \\(\\phi = BA = \\mu_0 nIA\\); linkage \\(N\\phi = nl \\cdot \\mu_0 nIA\\); so \\(L = \\mu_0 n^2 Al = \\dfrac{\\mu_0 N^2 \\pi r^2}{l}\\).\n" +
        "- L depends on the turns, area, length and core (\\(\\mu_r\\) multiplies it), **not on the current**.\n" +
        "- **Time constant** of an LR circuit: \\(\\tau = L/R\\), in seconds.\n" +
        "- **Choke coil:** large L, small R; limits ac by self induction with little energy loss.",
      formula: { label: "Self-inductance of a long solenoid", latex: "L = \\mu_0 n^2 A l = \\frac{\\mu_0 N^2 \\pi r^2}{l}" },
      authoredExample: {
        prompt: "A solenoid 0.5 m long has 1000 turns and cross-section \\(4 \\times 10^{-4}\\) m². Find its self-inductance.",
        steps: [
          "\\(L = \\dfrac{\\mu_0 N^2 A}{l} = \\dfrac{4\\pi \\times 10^{-7} \\times 10^6 \\times 4 \\times 10^{-4}}{0.5}\\).",
          "\\(= \\dfrac{16\\pi \\times 10^{-5}}{0.5} = 1.0 \\times 10^{-3}\\) H.",
        ],
        answer: "About 1 mH",
      },
      selfCheckExample: {
        prompt: "The current in a 0.2 H coil rises at 50 A/s. Find the self-induced emf.",
        steps: ["\\(|e| = L\\dfrac{dI}{dt} = 0.2 \\times 50 = 10\\) V."],
        answer: "10 V",
      },
      practiceSet: [
        { prompt: "Does the self-inductance of a coil depend on the current through it?", answer: "No" },
        { prompt: "What happens to a solenoid's L if its turns are doubled, length unchanged?", answer: "It becomes four times (L ∝ N²)" },
        { prompt: "On what principle does a choke coil work?", answer: "Self induction" },
      ],
      pyqExampleId: "8b2068e4-73ef-4469-939b-c12a5a323985",
      traps: [
        {
          title: "L grows with the current",
          body: "L is fixed by the coil's geometry and core. The induced emf depends on how fast the current changes, but L itself does not.",
        },
        {
          title: "L/R in ohm",
          body: "Henry ÷ ohm = (Ω s) ÷ Ω = second. L/R is the time constant of the circuit.",
        },
        {
          title: "L proportional to N",
          body: "Both the field and the number of turns linked grow with N, so L ∝ N² (or n² per unit length).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpei-mutual",
      name: "Mutual inductance and coaxial solenoids",
      intuition:
        "Wind two coils close together. A changing current in one sends changing flux through the other and drives an emf there, without any wire between them. Mutual inductance says how well the two are coupled.",
      definition:
        "- **Mutual inductance:** \\(N_2\\phi_2 = MI_1\\), and \\(e_2 = -M\\dfrac{dI_1}{dt}\\). Unit henry. \\(M_{12} = M_{21}\\).\n" +
        "- **Two coaxial solenoids** (board long answer): inner radius \\(r_1\\), turns per length \\(n_1\\); outer \\(n_2\\); common length l. Current \\(I_2\\) in the outer gives \\(B = \\mu_0 n_2 I_2\\) inside it.\n" +
        "- Flux through each inner turn \\(= \\mu_0 n_2 I_2 \\pi r_1^2\\); linkage of the inner coil \\(= n_1 l \\cdot \\mu_0 n_2 I_2 \\pi r_1^2\\).\n" +
        "- So \\(M = \\mu_0 n_1 n_2 \\pi r_1^2 l\\). With a core, multiply by \\(\\mu_r\\).\n" +
        "- **Induction coil:** works by mutual induction; few primary turns, very many secondary turns and a rapidly broken current give a **high voltage**.",
      formula: { label: "Mutual inductance of coaxial solenoids", latex: "M = \\mu_0 n_1 n_2 \\pi r_1^2 l" },
      authoredExample: {
        prompt: "Two coils have M = 0.5 H. The current in the first falls from 6 A to 0 in 0.02 s. Find the emf induced in the second.",
        steps: ["\\(|e_2| = M\\dfrac{\\Delta I_1}{\\Delta t} = 0.5 \\times \\dfrac{6}{0.02} = 150\\) V."],
        answer: "150 V",
      },
      selfCheckExample: {
        prompt: "In the coaxial-solenoid result, whose radius appears: the inner or the outer?",
        steps: ["Only the area common to both is linked: the inner solenoid's \\(\\pi r_1^2\\)."],
        answer: "The inner radius",
      },
      practiceSet: [
        { prompt: "What does an induction coil produce?", answer: "A high voltage" },
        { prompt: "Write the SI unit of mutual inductance.", answer: "Henry" },
      ],
      pyqExampleId: "875fb432-658b-469d-8301-293ad1cf3fe0",
      traps: [
        {
          title: "The outer radius in M",
          body: "The outer coil's field fills only the inner coil's area where the turns are linked, so M uses \\(\\pi r_1^2\\), the INNER radius.",
        },
        {
          title: "Induction coil for high current",
          body: "Its secondary has very many turns, so it steps the emf UP: high voltage, small current.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpei-energy",
      name: "Energy stored in an inductor",
      intuition:
        "Building up a current in a coil takes work against its back-emf. That work is not lost: it sits in the magnetic field, and comes back when the current falls.",
      definition:
        "- **Energy in an inductor:** \\(U = \\dfrac{1}{2}LI^2\\) (work done against the back-emf, \\(\\int LI\\,dI\\)).\n" +
        "- In a solenoid: \\(L = \\mu_0 n^2 Al\\) and \\(B = \\mu_0 nI\\), so \\(U = \\dfrac{B^2}{2\\mu_0} Al\\).\n" +
        "- **Energy density** (per unit volume): \\(u = \\dfrac{B^2}{2\\mu_0}\\), in J m⁻³. So \\(B^2/\\mu_0\\) has the dimensions of energy density.\n" +
        "- Compare the electric field: \\(u = \\dfrac{1}{2}\\varepsilon_0 E^2\\).",
      formula: { label: "Energy and energy density", latex: "U = \\frac{1}{2}LI^2, \\qquad u = \\frac{B^2}{2\\mu_0}" },
      authoredExample: {
        prompt: "A 40 mH coil carries 5 A. Find the energy stored in it.",
        steps: ["\\(U = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2} \\times 0.04 \\times 25 = 0.5\\) J."],
        answer: "0.5 J",
      },
      selfCheckExample: {
        prompt: "The current in an inductor is tripled. By what factor does its stored energy change?",
        steps: ["\\(U \\propto I^2\\), so it becomes 9 times."],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Write the energy density of a magnetic field B.", answer: "B²/2μ₀" },
        { prompt: "What is the SI unit of energy density?", answer: "J m⁻³" },
      ],
      pyqExampleId: "c1342c1a-92b4-4b93-94bf-d3bd18269380",
      traps: [
        {
          title: "Dropping the half",
          body: "u = B²/2μ₀, with the 2 below. B²/μ₀ alone has the right DIMENSIONS but twice the value.",
        },
        {
          title: "Energy density taken as energy",
          body: "B²/2μ₀ is energy per unit VOLUME (J m⁻³). Multiply by the volume to get joules.",
        },
      ],
    },
  ],
};
