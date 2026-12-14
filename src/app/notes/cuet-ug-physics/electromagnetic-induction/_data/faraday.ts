import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EI_FARADAY_NOTE: SubtopicNote = {
  subtopicName: "Faraday's Law, Lenz's Law and Motional EMF",
  title: "Faraday's Law, Lenz's Law and Motional EMF",
  oneLineDefinition:
    "Magnetic flux, Faraday's law that a changing flux induces an emf, Lenz's law for its direction, and the emf of a conductor moving through a field.",
  whyItMatters:
    "This page has 10 questions, two or three every year. Four test the law itself: statements about Faraday's law, a magnet spun about its own axis, a coil with three times the turns, and the electric field round a ring in a changing field. Three are numericals: a coil turned through 180°, the charge driven through a coil, and a number of turns. Two ask the direction of the induced current, and one the emf of a sliding rod.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpei-faraday",
      name: "Magnetic flux and Faraday's law",
      intuition:
        "Magnetic flux counts how much field passes through a loop. A steady flux does nothing, however large; only a CHANGE of flux drives a current, and the faster it changes, the bigger the emf. The flux can change because the field changes, the area changes, or the loop turns.",
      definition:
        "- Flux through one turn: \\(\\Phi = BA\\cos\\theta\\), θ between B and the normal to the loop; unit weber (Wb = T m²).\n" +
        "- **Flux linkage** of N turns: \\(N\\Phi\\); tripling N triples the linkage, while the flux through each turn stays the same.\n" +
        "- **Faraday's law**: \\(\\varepsilon = -N\\dfrac{d\\Phi}{dt}\\). The emf equals the RATE of change of flux, not the change itself.\n" +
        "- A changing field induces an electric field even with no wire: round a circle of radius r inside a field changing at rate dB/dt, \\(E \\cdot 2\\pi r = \\pi r^{2}\\dfrac{dB}{dt}\\), so \\(E = \\dfrac{r}{2}\\dfrac{dB}{dt}\\).\n" +
        "- A magnet spun about its own axis does not change the flux through a coil on that axis, so it induces nothing.",
      formula: {
        label: "Faraday's law",
        latex: "\\Phi = BA\\cos\\theta, \\qquad \\varepsilon = -N\\frac{d\\Phi}{dt}",
      },
      authoredExample: {
        prompt: "The flux through a single loop rises steadily from 0.02 Wb to 0.08 Wb in 0.3 s. Find the emf.",
        steps: ["\\(\\varepsilon = \\dfrac{\\Delta\\Phi}{\\Delta t} = \\dfrac{0.06}{0.3} = 0.2\\ \\text{V}\\)."],
        answer: "0.2 V",
      },
      selfCheckExample: {
        prompt: "A coil lies in a strong field that does not change, and the coil does not move. What emf is induced?",
        steps: ["The flux is large but constant, so \\(d\\Phi/dt = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What is the SI unit of magnetic flux?", answer: "The weber (T m²)" },
        { prompt: "A loop's plane is parallel to the field. What flux passes through it?", answer: "Zero" },
        { prompt: "The same change of flux happens in half the time. What happens to the emf?", answer: "It doubles" },
        { prompt: "Name three ways the flux through a loop can be changed.", answer: "Change B, change the area, or turn the loop" },
      ],
      pyqExampleId: "d7ce80f2-9c1c-4dc8-9c26-0d450c6e7358",
      traps: [
        {
          title: "Rate of change, not the change",
          body: "The emf is \\(d\\Phi/dt\\). A statement that the emf equals the total change of flux is the wrong one.",
        },
        {
          title: "Large flux is not an emf",
          body: "No change, no emf. A magnet rotated about its own axis, or held still, keeps the flux the same and induces nothing, though the flux itself is not zero.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpei-emf-calc",
      name: "Induced emf, current and charge in a coil",
      intuition:
        "For numericals, find how much the flux linkage changes and how long it takes. Divide one by the other for the emf, and the emf by the resistance for the current. The charge that flows depends only on the change in linkage and the resistance, not on how fast it happens.",
      definition:
        "- Average emf: \\(\\varepsilon = \\dfrac{N\\Delta\\Phi}{\\Delta t}\\); current \\(I = \\dfrac{\\varepsilon}{R}\\).\n" +
        "- Charge through the coil: \\(q = I\\Delta t = \\dfrac{N\\Delta\\Phi}{R}\\), independent of the time taken.\n" +
        "- Turning a coil through 180° from facing the field REVERSES its flux: \\(\\Delta\\Phi = 2BA\\). Through 90°: \\(\\Delta\\Phi = BA\\).\n" +
        "- Pulling a coil out of a field, or switching the field off: \\(\\Delta\\Phi = BA\\).\n" +
        "- A coil inside a solenoid sees \\(B = \\mu_0 nI\\) over its OWN area, not the solenoid's.",
      formula: {
        label: "Numericals",
        latex: "\\varepsilon = \\frac{N\\Delta\\Phi}{\\Delta t}, \\qquad I = \\frac{\\varepsilon}{R}, \\qquad q = \\frac{N\\Delta\\Phi}{R}",
      },
      authoredExample: {
        prompt: "A coil of 200 turns and area 0.05 m² faces a field of 0.4 T. It is pulled out of the field in 0.5 s. Its resistance is 8 Ω. Find the average emf, the current and the charge that flows.",
        steps: [
          "\\(N\\Delta\\Phi = 200 \\times 0.4 \\times 0.05 = 4\\ \\text{Wb}\\).",
          "\\(\\varepsilon = \\dfrac{4}{0.5} = 8\\ \\text{V}\\); \\(I = \\dfrac{8}{8} = 1\\ \\text{A}\\).",
          "\\(q = \\dfrac{N\\Delta\\Phi}{R} = \\dfrac{4}{8} = 0.5\\ \\text{C}\\).",
        ],
        answer: "8 V, 1 A, 0.5 C",
      },
      selfCheckExample: {
        prompt: "The same coil is pulled out twice as fast. Which of emf, current and charge change?",
        steps: ["emf and current double; the charge, \\(N\\Delta\\Phi/R\\), does not depend on time."],
        answer: "emf and current double; charge stays the same",
      },
      practiceSet: [
        { prompt: "A coil facing a field is turned through 180°. What is the change in flux through one turn?", answer: "2BA" },
        { prompt: "A coil facing a field is turned through 90°. What is the change in flux through one turn?", answer: "BA" },
        { prompt: "A 50-turn coil's flux per turn falls by 0.01 Wb in 0.1 s. Find the emf.", answer: "5 V" },
      ],
      pyqExampleId: "cd30943a-5ce8-41ea-818a-802cbc27aab7",
      traps: [
        {
          title: "Half a turn reverses the flux",
          body: "Turning a coil through 180° changes its flux from +BA to −BA, a change of 2BA. Using BA halves the answer.",
        },
        {
          title: "Charge does not depend on time",
          body: "\\(q = N\\Delta\\Phi/R\\). A time given in the question is there to tempt you to compute a current first; it cancels.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpei-lenz",
      name: "Lenz's law and the direction of induced current",
      intuition:
        "The induced current always flows so as to fight the change that caused it. Push a north pole in, and the coil's near face becomes a north pole to push back. If the flux is falling, the current tries to keep it up. Without this, a little push would make energy from nothing.",
      definition:
        "- **Lenz's law**: the induced current opposes the CHANGE in flux (the minus sign in Faraday's law). It follows from conservation of energy.\n" +
        "- Flux rising: the induced field points OPPOSITE the applied field. Flux falling: the induced field points the SAME way.\n" +
        "- Looking at the loop: a field out of the page comes from an anticlockwise current, into the page from a clockwise one.\n" +
        "- Magnet approaching a coil: the near face takes the SAME pole and repels it. Magnet moving away: the near face takes the opposite pole and attracts it.\n" +
        "- A faster change gives a bigger emf and a bigger galvanometer deflection.",
      formula: {
        label: "Lenz's law",
        latex: "\\varepsilon = -\\frac{d\\Phi}{dt}",
      },
      authoredExample: {
        prompt: "A loop lies in a field pointing into the page, and the field is getting weaker. Which way does the induced current flow?",
        steps: [
          "The flux into the page is falling, so the induced field must point INTO the page to keep it up.",
          "A field into the page comes from a clockwise current.",
        ],
        answer: "Clockwise",
      },
      selfCheckExample: {
        prompt: "The south pole of a magnet is pulled away from a coil. What pole forms on the coil's near face?",
        steps: ["Moving away, the coil attracts it, so the near face is the opposite pole."],
        answer: "A north pole",
      },
      practiceSet: [
        { prompt: "Which conservation law does Lenz's law follow from?", answer: "Conservation of energy" },
        { prompt: "A north pole approaches a coil. Does the coil attract or repel it?", answer: "Repel" },
        { prompt: "A loop in a field out of the page is shrinking. Which way does the current flow?", answer: "Anticlockwise" },
      ],
      pyqExampleId: "e075b2e0-3b25-4d51-a02b-a27c9bcca633",
      traps: [
        {
          title: "Opposes the change, not the field",
          body: "When the flux is FALLING the induced field points the same way as the applied one. Always oppose the change, never just the field.",
        },
        {
          title: "Faster motion, bigger deflection",
          body: "A faster push changes the flux faster, so the emf and the meter's deflection grow. A statement saying the deflection gets smaller is false.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpei-motional",
      name: "Motional emf",
      intuition:
        "A rod sliding across a field sweeps out area, so the flux through the circuit it completes keeps changing. Equivalently, the field pushes the free charges in the moving rod along its length, which is an emf.",
      definition:
        "- Rod of length l moving at speed v across a field B (all three at right angles): \\(\\varepsilon = Blv\\).\n" +
        "- On rails, with the rod a distance x from the end: \\(\\Phi = Blx\\) and \\(\\varepsilon = Bl\\dfrac{dx}{dt} = Blv\\).\n" +
        "- Current \\(I = \\dfrac{Blv}{R}\\); the force needed to keep the rod moving is \\(F = BIl = \\dfrac{B^{2}l^{2}v}{R}\\); the power \\(Fv\\) appears as heat.\n" +
        "- A rod of length l spinning about one end at angular speed ω: \\(\\varepsilon = \\dfrac{1}{2}B\\omega l^{2}\\).",
      formula: {
        label: "Motional emf",
        latex: "\\varepsilon = Blv, \\qquad \\varepsilon_{\\text{rotating rod}} = \\frac{1}{2}B\\omega l^{2}",
      },
      authoredExample: {
        prompt: "A 0.5 m rod slides at 4 m/s on rails across a field of 0.2 T. The circuit's resistance is 2 Ω. Find the emf and the current.",
        steps: ["\\(\\varepsilon = Blv = 0.2 \\times 0.5 \\times 4 = 0.4\\ \\text{V}\\); \\(I = \\dfrac{0.4}{2} = 0.2\\ \\text{A}\\)."],
        answer: "0.4 V, 0.2 A",
      },
      selfCheckExample: {
        prompt: "A rod moves along its own length through a field. What emf appears across it?",
        steps: ["Its motion sweeps no area across the field, so \\(\\varepsilon = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "The speed of a sliding rod is doubled. What happens to the emf?", answer: "It doubles" },
        { prompt: "Where does the work done to keep the rod moving go?", answer: "Into heat in the circuit's resistance" },
        { prompt: "What is the emf of a rod of length l spinning about one end?", answer: "½Bωl²" },
      ],
      pyqExampleId: "f95f724f-3c5b-42e9-8ae3-32412841354a",
      traps: [
        {
          title: "Flux grows with x, emf with v",
          body: "On rails the flux is \\(Blx\\) and the emf \\(Blv\\). An option giving the emf as \\(Blx\\), or dividing by a time, mixes them up.",
        },
      ],
    },
  ],
};
