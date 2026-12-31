import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_WO_WAVES_NOTE: SubtopicNote = {
  subtopicName: "Interference, Diffraction and Polarisation",
  title: "Interference, Diffraction and Polarisation",
  oneLineDefinition:
    "Fringes, intensity, path difference added by a sheet, and polarisation by reflection.",
  whyItMatters:
    "7 questions, 4 of them EASY. Turn every condition into a path difference first.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpwo-width",
      name: "Fringe width and fringe positions",
      intuition:
        "Bright bands come wherever the two paths differ by a whole number of wavelengths. On a distant screen these bands are equally spaced.",
      definition:
        "- Fringe width \\(\\beta=\\dfrac{\\lambda D}{d}\\).\n" +
        "- \\(n\\)th bright fringe at \\(n\\beta\\).\n" +
        "- \\(n\\)th dark fringe at \\((n-\\dfrac12)\\beta\\).\n" +
        "- Neighbouring bright fringes are one \\(\\beta\\) apart.\n" +
        "- In a medium of index \\(\\mu\\), \\(\\lambda\\) becomes \\(\\lambda/\\mu\\).",
      visualizationSlug: "cet-ydse-fringe-width",
      formula: {
        label: "Wavelength from the fringes",
        latex: "\\lambda=\\dfrac{\\beta d}{D}",
      },
      authoredExample: {
        prompt: "With \\(d=0.5\\) mm and \\(D=1.5\\) m, the fringe width is \\(1.8\\) mm. Find \\(\\lambda\\).",
        steps: [
          "\\(\\lambda=\\dfrac{1.8\\times10^{-3}\\times0.5\\times10^{-3}}{1.5}\\).",
        ],
        answer: "\\(6\\times10^{-7}\\) m",
      },
      selfCheckExample: {
        prompt: "\\(d=1\\) mm, \\(D=1\\) m. The distance between the second bright and fourth dark fringes on the same side is \\(0.75\\) mm. Find \\(\\lambda\\).",
        steps: [
          "Positions: \\(2\\beta\\) and \\(3.5\\beta\\), gap \\(1.5\\beta\\).",
          "\\(\\beta=0.5\\) mm.",
        ],
        answer: "\\(500\\) nm",
      },
      practiceSet: [
        { prompt: "\\(\\beta=2\\) mm. Position of the third bright fringe?", answer: "\\(6\\) mm" },
        { prompt: "Position of the first dark fringe?", answer: "\\(\\beta/2\\)" },
        { prompt: "\\(D\\) doubled. \\(\\beta\\)?", answer: "Doubles" },
        { prompt: "Set-up dipped in water. \\(\\beta\\)?", answer: "Decreases" },
      ],
      pyqExampleId: "f994aee8-e9aa-4732-8508-0671cf8ca0e6",
      traps: [
        {
          title: "Dark fringe off by one",
          body: "The third dark fringe is at \\(2.5\\beta\\), not \\(3\\beta\\) or \\(3.5\\beta\\). Count from the central bright fringe.",
        },
        {
          title: "Units of mm and m",
          body: "Put every length in metres before dividing. A mixed unit gives a wavelength wrong by a thousand.",
        },
        {
          title: "Orders next to each other",
          body: "Between the first and second bright fringes there is exactly one \\(\\beta\\), not two.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwo-intensity",
      name: "Intensity, phase and slit width",
      intuition:
        "Amplitudes add with their phase, and intensity is the square of amplitude. A wider slit lets in more light and so gives a bigger intensity.",
      definition:
        "- Phase difference \\(\\phi=\\dfrac{2\\pi}{\\lambda}\\times\\) path difference.\n" +
        "- Equal slits: \\(I=I_{max}\\cos^2\\dfrac\\phi2\\).\n" +
        "- \\(\\dfrac{I_{max}}{I_{min}}=\\left(\\dfrac{a_1+a_2}{a_1-a_2}\\right)^2\\).\n" +
        "- Slit width \\(\\propto\\) intensity \\(\\propto a^2\\).\n" +
        "- Turn a given ratio into amplitudes by taking the square root first.",
      formula: {
        label: "Intensity at phase difference",
        latex: "I=I_{max}\\cos^2\\dfrac{\\phi}{2}",
      },
      authoredExample: {
        prompt: "\\(I_{max}:I_{min}=9:1\\). Find the ratio of slit widths.",
        steps: [
          "\\(\\dfrac{a_1+a_2}{a_1-a_2}=3\\), so \\(a_1:a_2=2:1\\).",
          "Widths go as \\(a^2\\).",
        ],
        answer: "\\(4:1\\)",
      },
      selfCheckExample: {
        prompt: "Slit widths are in the ratio \\(9:1\\). Find \\(I_{max}:I_{min}\\).",
        steps: [
          "\\(a_1:a_2=3:1\\).",
          "\\(\\dfrac{(3+1)^2}{(3-1)^2}\\).",
        ],
        answer: "\\(4:1\\)",
      },
      practiceSet: [
        { prompt: "Path difference \\(\\lambda/3\\). Phase?", answer: "\\(2\\pi/3\\)" },
        { prompt: "Intensity at that point (equal slits)?", answer: "\\(I_{max}/4\\)" },
        { prompt: "Phase \\(\\pi\\). Intensity (equal slits)?", answer: "Zero" },
        { prompt: "Intensity ratio \\(4:1\\). Amplitude ratio?", answer: "\\(2:1\\)" },
      ],
      pyqExampleId: "3bc46519-c158-4340-a642-950acc9c14db",
      traps: [
        {
          title: "Ratio of intensity is not of amplitude",
          body: "Take the square root of \\(I_{max}:I_{min}\\) before solving for the amplitudes, and square again for the widths.",
        },
        {
          title: "Half angle",
          body: "The formula uses \\(\\phi/2\\). Putting \\(\\phi\\) inside \\(\\cos^2\\) gives a wrong fraction.",
        },
        {
          title: "Path is not phase",
          body: "A path difference must be turned into an angle before you use cosine.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwo-shift",
      name: "A thin sheet in front of a slit",
      intuition:
        "A sheet slows the light, which is like adding extra path. The central fringe moves to the place where the other path makes up for it, on the side of the sheet.",
      definition:
        "- Extra path from one sheet: \\((\\mu-1)t\\).\n" +
        "- Two sheets of equal thickness: \\((\\mu_2-\\mu_1)t\\).\n" +
        "- Shift by \\(n\\) fringes: path \\(=n\\lambda\\).\n" +
        "- New centre: \\(d\\sin\\theta=(\\mu-1)t\\).\n" +
        "- On the screen: \\(y=\\dfrac{D(\\mu-1)t}{d}\\). Fringe width does not change.",
      formula: {
        label: "Sheet shifts the pattern by n fringes",
        latex: "(\\mu-1)\\,t=n\\lambda",
      },
      authoredExample: {
        prompt: "A sheet of \\(\\mu=1.5\\) shifts the centre to the fourth bright fringe. \\(\\lambda=5000\\) Å. Find \\(t\\).",
        steps: [
          "\\(0.5t=4\\times5000\\) Å.",
        ],
        answer: "\\(4\\,\\mu\\)m",
      },
      selfCheckExample: {
        prompt: "Plates of index \\(1.4\\) and \\(1.6\\), each \\(12\\,\\mu\\)m thick, cover the two slits. \\(\\lambda=6000\\) Å. By how many fringes does the centre shift?",
        steps: [
          "Path \\(=0.2\\times12=2.4\\,\\mu\\)m.",
          "Divide by \\(0.6\\,\\mu\\)m.",
        ],
        answer: "\\(4\\) fringes",
      },
      practiceSet: [
        { prompt: "\\(\\mu=1.5\\), \\(t=2\\,\\mu\\)m. Extra path?", answer: "\\(1\\,\\mu\\)m" },
        { prompt: "Does \\(\\beta\\) change with a sheet?", answer: "No" },
        { prompt: "Which side does the centre move to?", answer: "The covered slit's side" },
        { prompt: "Path \\(2\\lambda\\). Fringes shifted?", answer: "\\(2\\)" },
      ],
      pyqExampleId: "4cf7cadb-2608-4508-b764-5c6b8b396c59",
      traps: [
        {
          title: "Using mu instead of mu minus one",
          body: "The sheet replaces an equal thickness of air, so only the extra \\((\\mu-1)t\\) counts.",
        },
        {
          title: "Two plates",
          body: "With plates on both slits, use the difference of the indices, not their sum.",
        },
        {
          title: "Angstrom units",
          body: "\\(1\\) Å \\(=10^{-10}\\) m and \\(1\\,\\mu\\)m \\(=10^{4}\\) Å.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwo-brewster",
      name: "Brewster's angle",
      intuition:
        "At one special angle the reflected light is fully polarised. At that angle the reflected and refracted rays are at right angles.",
      definition:
        "- \\(\\tan i_B=\\dfrac{\\mu_2}{\\mu_1}\\), from medium 1 to medium 2.\n" +
        "- \\(i_B+r=90^\\circ\\).\n" +
        "- In air: \\(\\tan i_B=\\mu\\).\n" +
        "- The reflected light vibrates parallel to the surface.\n" +
        "- The refracted light is only partly polarised.",
      visualizationSlug: "neet-brewster-angle",
      formula: {
        label: "Brewster's law",
        latex: "\\tan i_B=\\dfrac{\\mu_2}{\\mu_1}",
      },
      authoredExample: {
        prompt: "Light inside a medium of index \\(\\sqrt3\\) meets air. Find the polarising angle.",
        steps: [
          "\\(\\tan i_B=\\dfrac{1}{\\sqrt3}\\).",
        ],
        answer: "\\(30^\\circ\\)",
      },
      selfCheckExample: {
        prompt: "Light goes from air into a medium with \\(\\tan i_B=\\dfrac43\\). Given \\(\\tan53^\\circ=\\dfrac43\\), find the angle of refraction at this incidence.",
        steps: [
          "\\(i_B=53^\\circ\\).",
          "\\(r=90^\\circ-53^\\circ\\).",
        ],
        answer: "\\(37^\\circ\\)",
      },
      practiceSet: [
        { prompt: "Angle between reflected and refracted rays at \\(i_B\\)?", answer: "\\(90^\\circ\\)" },
        { prompt: "\\(i_B=45^\\circ\\). \\(\\mu_2/\\mu_1\\)?", answer: "\\(1\\)" },
        { prompt: "State of the reflected light at \\(i_B\\)?", answer: "Plane polarised" },
        { prompt: "Larger \\(\\mu_2\\) makes \\(i_B\\)?", answer: "Larger" },
      ],
      pyqExampleId: "d8a6cc9b-4ffe-4d65-a8c5-ecac457ef0f4",
      traps: [
        {
          title: "Relative index",
          body: "If light starts in a liquid, divide by the liquid's index. Using the glass index alone assumes air.",
        },
        {
          title: "Sine instead of tangent",
          body: "\\(\\sin i_c=\\mu_2/\\mu_1\\) is the critical angle. Polarisation uses the tangent.",
        },
        {
          title: "Which medium on top",
          body: "The medium the light enters goes on top of the fraction.",
        },
      ],
    },
  ],
};
