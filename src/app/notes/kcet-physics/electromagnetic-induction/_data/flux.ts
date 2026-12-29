import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_EI_FLUX_NOTE: SubtopicNote = {
  subtopicName: "Flux, Faraday's Law and Lenz's Law",
  title: "Flux, Faraday's Law and Lenz's Law",
  oneLineDefinition:
    "How much field passes through a loop, the emf when it changes, and the direction of the current.",
  whyItMatters:
    "7 questions, 3 of them from 2024. No change of flux means no emf.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpei-flux",
      name: "Magnetic flux",
      intuition:
        "Flux counts how many field lines pass through a loop. A loop that faces the field catches many. A loop that is turned edge-on catches none.",
      definition:
        "- \\(\\phi=\\vec B\\cdot\\vec A=BA\\cos\\theta\\), with \\(\\theta\\) between \\(\\vec B\\) and the normal.\n" +
        "- The area vector is at right angles to the loop.\n" +
        "- Loop in the Y-Z plane: \\(\\vec A\\) along \\(\\hat i\\), so only \\(B_x\\) counts.\n" +
        "- Closed surface: total flux is zero.\n" +
        "- Unit: weber, \\(1\\text{ Wb}=1\\ T\\,m^2\\).",
      formula: {
        label: "Flux through a loop",
        latex: "\\phi=BA\\cos\\theta",
      },
      authoredExample: {
        prompt: "A loop of \\(0.5\\ m^2\\) lies in the X-Y plane, in a field \\((6\\hat i-2\\hat j+8\\hat k)\\) T. Find the flux.",
        steps: [
          "The normal is along \\(\\hat k\\): \\(8\\times0.5\\).",
        ],
        answer: "4 Wb",
      },
      selfCheckExample: {
        prompt: "A coil of \\(0.03\\ m^2\\) has its plane at \\(30^\\circ\\) to a field of 2 T. Find the flux.",
        steps: [
          "The normal is at \\(60^\\circ\\): \\(2\\times0.03\\times\\dfrac12\\).",
        ],
        answer: "0.03 Wb",
      },
      practiceSet: [
        { prompt: "Plane of the loop parallel to B: flux?", answer: "Zero" },
        { prompt: "Flux into a closed surface is 5 Wb. Flux out?", answer: "5 Wb" },
        { prompt: "Radius of a loop doubled: flux?", answer: "4 times" },
        { prompt: "Is flux a vector?", answer: "No" },
      ],
      pyqExampleId: "245affcc-a522-4f71-b710-e4cf064b9e0f",
      traps: [
        {
          title: "The plane has the other letters",
          body: "For the Y-Z plane use the X part of the field, 5 T. 3 T and 4 T give 12 and 16 Wb, and both were printed.",
        },
        {
          title: "Not the size of the whole field",
          body: "Do not calculate \\(\\sqrt{25+9+16}\\). Only the part along the normal goes through the loop.",
        },
        {
          title: "In is minus, out is plus",
          body: "In the 2024 figure the field enters the hemisphere and leaves through the cone: \\(-20\\) and \\(+20\\ \\mu Wb\\). KEA gave the mark to all, because the radius was misprinted.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpei-faraday",
      name: "Faraday's law",
      intuition:
        "Push a magnet into a coil and the needle moves. Hold it still and the needle goes back. What counts is not how much flux there is but how fast it changes.",
      definition:
        "- \\(\\varepsilon=-N\\dfrac{\\Delta\\phi}{\\Delta t}\\).\n" +
        "- \\(i=\\dfrac\\varepsilon R\\).\n" +
        "- Charge that flows: \\(q=\\dfrac{N\\Delta\\phi}R\\), whatever the time.\n" +
        "- Relative motion of coil and magnet is needed.\n" +
        "- Turning a coil by \\(180^\\circ\\) changes the flux by \\(2BA\\).",
      formula: {
        label: "Size of the emf",
        latex: "\\varepsilon=N\\dfrac{\\Delta\\phi}{\\Delta t}",
      },
      authoredExample: {
        prompt: "A coil of 50 turns and \\(0.02\\ m^2\\) faces a field of 0.4 T and is turned by \\(180^\\circ\\) in 0.1 s. Find the average emf.",
        steps: [
          "\\(\\Delta\\phi=2\\times0.4\\times0.02=0.016\\) Wb.",
          "\\(\\dfrac{50\\times0.016}{0.1}\\).",
        ],
        answer: "8 V",
      },
      selfCheckExample: {
        prompt: "The flux through one loop of \\(4\\ \\Omega\\) changes by 0.6 Wb. Find the charge that flows.",
        steps: [
          "\\(\\dfrac{0.6}4\\).",
        ],
        answer: "0.15 C",
      },
      practiceSet: [
        { prompt: "Steady flux of 5 Wb: emf?", answer: "Zero" },
        { prompt: "Same change in half the time: emf?", answer: "Doubled" },
        { prompt: "Does the charge depend on the time?", answer: "No" },
        { prompt: "Coil and magnet move together: deflection?", answer: "None" },
      ],
      pyqExampleId: "f04e71a1-4fd9-4d58-9d75-3a7be90f8f72",
      traps: [
        {
          title: "Current to emf first",
          body: "\\(2\\ A\\times10\\ \\Omega=20\\) V. If you leave out the resistance you get \\(0.2\\times10^{-2}\\) Wb, and it was printed.",
        },
        {
          title: "Do not forget the turns",
          body: "80 turns multiply the emf. Without them you get 0.05 V.",
        },
        {
          title: "The question asks for the wrong one",
          body: "(a), (b) and (c) all have relative motion, so the pointer deflects. Only (d) is wrong.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpei-lenz",
      name: "Lenz's law",
      intuition:
        "The loop does not like changes. If more field comes in, it makes a field against it. If field goes away, it tries to replace it. So it always works against what is happening.",
      definition:
        "- The induced current opposes the change of flux.\n" +
        "- Steps: direction of \\(\\vec B\\) in the loop; does the flux grow or fall; choose the field of the loop; right-hand rule.\n" +
        "- Flux out of the page grows: current clockwise.\n" +
        "- Flux into the page grows: current anticlockwise.\n" +
        "- Magnet comes near: repelled. Magnet goes away: attracted.\n" +
        "- It follows from the conservation of energy.",
      formula: {
        label: "Sign in Faraday's law",
        latex: "\\varepsilon=-\\dfrac{d\\phi}{dt}",
      },
      authoredExample: {
        prompt: "A loop lies in a field that points into the page and becomes weaker. Find the direction of the current.",
        steps: [
          "The loop must add field into the page.",
          "Right hand, thumb into the page.",
        ],
        answer: "Clockwise",
      },
      selfCheckExample: {
        prompt: "The north pole of a magnet comes towards a coil. Which pole does the coil show to it?",
        steps: [
          "It must repel.",
        ],
        answer: "North",
      },
      practiceSet: [
        { prompt: "Magnet falls through a metal ring: acceleration?", answer: "Less than g" },
        { prompt: "Ring with a cut: current?", answer: "Zero" },
        { prompt: "Loop moves in a uniform field, fully inside: current?", answer: "Zero" },
        { prompt: "Which law of conservation?", answer: "Energy" },
      ],
      pyqExampleId: "0abef2e7-17e3-4069-b41d-445c18161bf7",
      traps: [
        {
          title: "Field above and below the wire",
          body: "With the current to the right, the field above the wire comes out of the page. The ring is above, so begin with \"out\". Below the wire all would be reversed.",
        },
        {
          title: "Moving inside the field still counts",
          body: "The ring does not leave the field, but the field near the wire is stronger. So the flux grows, and the current is not zero.",
        },
        {
          title: "Back the other way",
          body: "If the magnet is pulled away, the change is reversed, and so is the pointer: from X to \\(X^1\\).",
        },
      ],
    },
  ],
};
