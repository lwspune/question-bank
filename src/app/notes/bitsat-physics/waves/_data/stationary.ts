import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_WA_STATIONARY_NOTE: SubtopicNote = {
  subtopicName: "Strings, Pipes and Beats",
  title: "Strings, Pipes and Beats",
  oneLineDefinition:
    "Which frequencies fit a pipe or a string, and what happens when two close frequencies add.",
  whyItMatters:
    "7 questions, 4 of them EASY. The boundary at each end decides the pattern.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpwa-pipes",
      name: "Organ pipes and the resonance tube",
      intuition:
        "A closed end cannot move, so it is a node; an open end moves freely, so it is an antinode. Only wavelengths that obey both ends can stand in the tube.",
      definition:
        "- **Open pipe**: \\(f_n=\\dfrac{nv}{2L}\\), all harmonics \\(n=1,2,3\\).\n" +
        "- **Closed pipe**: \\(f=\\dfrac{(2n-1)v}{4L}\\), odd harmonics only.\n" +
        "- **First overtone**: the next frequency above the fundamental (\\(2f_0\\) open, \\(3f_0\\) closed).\n" +
        "- **Resonance tube**: successive resonances are \\(\\dfrac\\lambda2\\) apart.\n" +
        "- With end correction \\(e\\): \\(\\dfrac\\lambda4=l_1+e\\).",
      visualizationSlug: "cet-pipe-modes",
      formula: {
        label: "Closed pipe frequencies",
        latex: "f=\\dfrac{(2n-1)\\,v}{4L},\\quad n=1,2,3",
      },
      authoredExample: {
        prompt: "A closed pipe's first overtone equals the first overtone of an open pipe whose fundamental is 400 Hz. Speed of sound 320 m/s. Find the closed length.",
        steps: [
          "Open first overtone: \\(800\\) Hz.",
          "\\(\\dfrac{3\\times320}{4L}=800\\).",
        ],
        answer: "\\(L=0.3\\) m",
      },
      selfCheckExample: {
        prompt: "A resonance column resonates at 16 cm and 52 cm. Where is the third resonance?",
        steps: [
          "\\(\\dfrac\\lambda2=36\\) cm.",
          "Add to 52 cm.",
        ],
        answer: "\\(88\\) cm",
      },
      practiceSet: [
        { prompt: "Closed pipe 1 m, \\(v=340\\) m/s. Fundamental?", answer: "\\(85\\) Hz" },
        { prompt: "Open pipe 0.5 m, \\(v=340\\) m/s. Fundamental?", answer: "\\(340\\) Hz" },
        { prompt: "Harmonics in a closed pipe?", answer: "Odd only" },
        { prompt: "Resonances 30 cm apart. \\(\\lambda\\)?", answer: "\\(60\\) cm" },
      ],
      pyqExampleId: "aac0bf55-2543-464e-8c52-c62a84286304",
      traps: [
        {
          title: "Second harmonic is not the first overtone of a closed pipe",
          body: "A closed pipe has no second harmonic. Its first overtone is three times the fundamental.",
        },
        {
          title: "Using the wrong formula for the ends",
          body: "Open pipe uses \\(2L\\) and closed pipe uses \\(4L\\). Swapping them inverts the ratio of lengths.",
        },
        {
          title: "Resonance spacing",
          body: "Resonances differ by \\(\\dfrac\\lambda2\\), not \\(\\lambda\\) and not the first depth.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwa-strings",
      name: "Standing waves on strings",
      intuition:
        "A stationary wave has a fixed shape whose size changes with time. The amplitude at \\(x\\) is set by the sine term, and it is zero at the nodes.",
      definition:
        "- \\(y=A\\sin kx\\cos\\omega t\\): amplitude at \\(x\\) is \\(A|\\sin kx|\\).\n" +
        "- \\(k=\\dfrac{2\\pi}{\\lambda}\\); nodes are \\(\\dfrac\\lambda2\\) apart.\n" +
        "- Fixed ends: \\(f=\\dfrac{n\\,}{2L}\\sqrt{\\dfrac{T}{\\mu}}\\).\n" +
        "- Same \\(T\\) and \\(\\mu\\): fundamental \\(\\propto\\dfrac1L\\).",
      visualizationSlug: "cet-standing-wave-modes",
      formula: {
        label: "Amplitude along a stationary wave",
        latex: "a(x)=A\\,|\\sin kx|",
      },
      authoredExample: {
        prompt: "\\(y=A\\sin(5\\pi x)\\cos(200\\pi t)\\) in metres. Find the distance between the two points with amplitude \\(\\dfrac{A}{\\sqrt2}\\) on either side of the node at \\(x=0\\).",
        steps: [
          "\\(\\sin(5\\pi x)=\\pm\\dfrac1{\\sqrt2}\\) gives \\(x=\\pm\\dfrac1{20}\\) m.",
        ],
        answer: "\\(0.1\\) m",
      },
      selfCheckExample: {
        prompt: "A string is cut into two parts with fundamentals 150 Hz and 300 Hz. Find the fundamental of the whole string.",
        steps: [
          "Lengths add: \\(\\dfrac1f=\\dfrac1{150}+\\dfrac1{300}\\).",
        ],
        answer: "\\(100\\) Hz",
      },
      practiceSet: [
        { prompt: "Node spacing for \\(\\lambda=0.8\\) m?", answer: "\\(0.4\\) m" },
        { prompt: "\\(k=4\\pi\\) rad/m. \\(\\lambda\\)?", answer: "\\(0.5\\) m" },
        { prompt: "Amplitude at an antinode of \\(y=3\\sin kx\\cos\\omega t\\)?", answer: "\\(3\\)" },
        { prompt: "String length halved. Fundamental?", answer: "Doubles" },
      ],
      pyqExampleId: "816e5506-ff0a-46b9-8081-f5abe0f4de18",
      traps: [
        {
          title: "Measuring from one side only",
          body: "Points on both sides of a node have the same amplitude. Add both distances when the question says across a node.",
        },
        {
          title: "Adding frequencies for segments",
          body: "Lengths add, and length goes as \\(\\dfrac1f\\). So reciprocals of the frequencies add.",
        },
        {
          title: "Amplitude confused with displacement",
          body: "The time factor changes the displacement, not the amplitude at that place.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwa-beats",
      name: "Beats and the speed of sound",
      intuition:
        "Two close frequencies drift in and out of step, so the loudness rises and falls. The number of rises per second is the difference of the frequencies.",
      definition:
        "- Beat frequency \\(=|f_1-f_2|\\).\n" +
        "- \\(f=\\dfrac v\\lambda\\), with \\(\\lambda\\) in metres.\n" +
        "- \\(v_t=v_0\\sqrt{\\dfrac{273+t}{273}}\\), about \\(v_0+0.6\\,t\\).\n" +
        "- Temperature changes \\(v\\), not the wavelength given in the question.",
      visualizationSlug: "cet-beats-envelope",
      formula: {
        label: "Speed of sound at t degrees",
        latex: "v_t=v_0\\sqrt{\\dfrac{273+t}{273}}",
      },
      authoredExample: {
        prompt: "Waves of wavelength 1.00 m and 1.20 m travel where the speed of sound is 348 m/s. Find the beat frequency.",
        steps: [
          "\\(f_1=348\\) Hz, \\(f_2=290\\) Hz.",
        ],
        answer: "\\(58\\) per second",
      },
      selfCheckExample: {
        prompt: "Estimate the speed of sound at \\(27^\\circ\\)C if it is 331 m/s at \\(0^\\circ\\)C.",
        steps: [
          "\\(331+0.6\\times27\\approx347\\) m/s.",
        ],
        answer: "About \\(347\\) m/s",
      },
      practiceSet: [
        { prompt: "Beats of 256 Hz and 261 Hz?", answer: "\\(5\\) per second" },
        { prompt: "\\(v=300\\), \\(\\lambda=1.5\\) m. \\(f\\)?", answer: "\\(200\\) Hz" },
        { prompt: "\\(500\\) Hz gives 4 beats with \\(f\\). Possible \\(f\\)?", answer: "\\(496\\) or \\(504\\) Hz" },
        { prompt: "Speed of sound rises or falls with temperature?", answer: "Rises" },
      ],
      pyqExampleId: "5a0d549c-983d-4762-b8ad-4b7910855117",
      traps: [
        {
          title: "Using the speed at 0 degrees",
          body: "The frequencies must be found with the speed at the room temperature.",
        },
        {
          title: "Picking the nearest option",
          body: "If your value matches no number offered, check the arithmetic; the answer may really be that none fits.",
        },
      ],
    },
  ],
};
