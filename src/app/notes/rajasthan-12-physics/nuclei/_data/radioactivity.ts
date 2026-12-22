import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_NU_RADIOACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Radioactivity",
  title: "Radioactive Decay and Half-Life",
  oneLineDefinition:
    "Radioactivity, found by Becquerel in 1896, is the spontaneous decay of unstable nuclei by alpha, beta or gamma emission; each decay changes A and Z in a fixed way, and the number of nuclei left falls exponentially, halving every half-life.",
  whyItMatters:
    "2 questions. The 2020 paper traced a nucleus through alpha, beta, alpha and gamma decays and asked for the final atomic number and mass number. The 2023 paper asked for the law of radioactive decay and a half-life from a given decay constant. The 2020 paper was set on the old RBSE syllabus, and the present NCERT book now keeps only the discovery and the three kinds of decay; the decay law and half-life are gone from its text. Learn the two rules below, but give this page less time than binding energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpnu-decay-changes",
      name: "What alpha, beta and gamma decay do to A and Z",
      intuition:
        "Keep two running totals, the mass number and the atomic number, and change them at each step. An alpha particle carries away 4 nucleons, 2 of them protons. A beta-minus decay turns a neutron into a proton, so the charge goes up by one and the mass number stays. A gamma ray is only energy, so nothing changes.",
      definition:
        "- **Discovery:** A. H. Becquerel, 1896, by accident: uranium salts blackened a wrapped photographic plate.\n" +
        "- Radioactivity is a **nuclear** event: an unstable nucleus decays on its own.\n" +
        "- **Alpha decay:** a helium nucleus \\({}^{4}_{2}\\text{He}\\) leaves, so A falls by 4 and Z falls by 2.\n" +
        "- **Beta-minus decay:** an electron leaves (with an antineutrino), so Z rises by 1 and A stays the same.\n" +
        "- **Beta-plus decay:** a positron leaves (with a neutrino), so Z falls by 1 and A stays the same.\n" +
        "- **Gamma decay:** a high-energy photon (hundreds of keV or more) leaves, so A and Z do not change.\n" +
        "- Work a decay chain one step at a time, writing A and Z after each step.\n" +
        "- **Not in the present NCERT text:** the changes in A and Z for each decay; the 2020 paper (old RBSE syllabus) asked them.",
      formula: {
        label: "Changes in mass number and atomic number",
        latex:
          "{}^{A}_{Z}X \\xrightarrow{\\alpha} {}^{A-4}_{Z-2}Y, \\qquad {}^{A}_{Z}X \\xrightarrow{\\beta^-} {}^{A}_{Z+1}Y, \\qquad {}^{A}_{Z}X \\xrightarrow{\\beta^+} {}^{A}_{Z-1}Y, \\qquad {}^{A}_{Z}X \\xrightarrow{\\gamma} {}^{A}_{Z}X",
        symbols: [
          { symbol: "\\(A\\)", meaning: "mass number" },
          { symbol: "\\(Z\\)", meaning: "atomic number" },
        ],
      },
      authoredExample: {
        prompt:
          "\\({}^{232}_{90}\\text{Th}\\) decays by alpha, then beta-minus, then beta-minus, then alpha. Find the mass number and atomic number of the final nucleus.",
        steps: [
          "Start: A = 232, Z = 90.",
          "Alpha: A = 228, Z = 88.",
          "Beta-minus: A = 228, Z = 89.",
          "Beta-minus: A = 228, Z = 90.",
          "Alpha: A = 224, Z = 88.",
          "Answer: mass number 224, atomic number 88 (a radium nucleus).",
        ],
        answer: "A = 224, Z = 88",
      },
      selfCheckExample: {
        prompt: "How many alpha and how many beta-minus decays turn \\({}^{238}_{92}\\text{U}\\) into \\({}^{206}_{82}\\text{Pb}\\)?",
        steps: [
          "Only alpha decay changes A: \\(\\dfrac{238 - 206}{4} = 8\\) alpha decays.",
          "Eight alpha decays lower Z by 16, to 76. To reach 82, Z must rise by 6, so 6 beta-minus decays.",
        ],
        answer: "8 alpha and 6 beta-minus decays",
      },
      practiceSet: [
        { prompt: "\\({}^{210}_{84}\\text{Po}\\) gives out an alpha particle. Find A and Z of the new nucleus.", answer: "A = 206, Z = 82 (lead)" },
        { prompt: "A nucleus gives out a gamma ray. How do A and Z change?", answer: "They do not change; only energy leaves" },
        { prompt: "By how much does Z change in a beta-plus decay?", answer: "It falls by 1; A stays the same" },
        { prompt: "Who discovered radioactivity, and in which year?", answer: "A. H. Becquerel, in 1896" },
      ],
      pyqExampleId: "a1a88b53-29ce-42b9-bc06-3466f60d501f",
      traps: [
        {
          title: "Beta decay changing the mass number",
          body: "An electron has almost no mass and a mass number of zero, so beta decay leaves A unchanged. Only Z moves, by one.",
        },
        {
          title: "Gamma decay changing the element",
          body: "A gamma ray has no charge and no mass number. After a gamma step write the same A and Z again; the last step of a chain is often a gamma one, put there to test this.",
        },
        {
          title: "Several steps done in your head",
          body: "Write A and Z after every step. Doing the whole chain at once is where a 2 or a 4 gets lost, and the working carries marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpnu-decay-law",
      name: "The law of radioactive decay and half-life",
      intuition:
        "Each unstable nucleus has the same small chance of decaying in the next second, whatever happened before. So the more nuclei there are, the more decay each second, and the sample shrinks fast at first and slowly later. After one half-life half is left, after two a quarter, and so on.",
      definition:
        "- **Law of radioactive decay:** the rate of decay is proportional to the number of undecayed nuclei present, \\(\\dfrac{dN}{dt} = -\\lambda N\\). The minus sign shows N falls.\n" +
        "- Solving it: \\(N = N_0 e^{-\\lambda t}\\), where \\(N_0\\) is the number at \\(t = 0\\).\n" +
        "- **Decay constant \\(\\lambda\\):** the chance of decay per unit time, unit \\(\\text{s}^{-1}\\) (or per minute, per day).\n" +
        "- **Half-life:** the time in which half the nuclei decay, \\(T_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda}\\).\n" +
        "- **Mean life:** \\(\\tau = \\dfrac{1}{\\lambda}\\), so \\(T_{1/2} = \\tau \\ln 2\\).\n" +
        "- After n half-lives the number left is \\(\\dfrac{N_0}{2^n}\\).\n" +
        "- **Activity:** \\(R = \\lambda N\\), unit the becquerel (1 Bq = 1 decay per second).\n" +
        "- **Not in the present NCERT text:** the book's table of quantities still lists decay constant, half-life and mean life, but the law itself is no longer taught. The 2023 Rajasthan paper asked it.",
      formula: {
        label: "Decay law and half-life",
        latex: "N = N_0 e^{-\\lambda t}, \\qquad T_{1/2} = \\frac{0.693}{\\lambda}, \\qquad \\tau = \\frac{1}{\\lambda}",
        symbols: [
          { symbol: "\\(N_0\\)", meaning: "number of nuclei at the start" },
          { symbol: "\\(N\\)", meaning: "number left undecayed after time t" },
          { symbol: "\\(\\lambda\\)", meaning: "decay constant" },
          { symbol: "\\(T_{1/2}\\)", meaning: "half-life" },
          { symbol: "\\(\\tau\\)", meaning: "mean life" },
        ],
      },
      authoredExample: {
        prompt:
          "Iodine-131 has a half-life of 8 days. A hospital receives 80 mg of it. How much is left after 24 days, and what is its decay constant?",
        steps: [
          "Given: \\(T_{1/2} = 8\\) days, \\(t = 24\\) days, starting mass 80 mg.",
          "Number of half-lives: \\(n = \\dfrac{24}{8} = 3\\).",
          "Mass left \\(= \\dfrac{80}{2^3} = \\dfrac{80}{8} = 10\\) mg.",
          "Decay constant: \\(\\lambda = \\dfrac{\\ln 2}{T_{1/2}} = \\dfrac{\\ln 2}{8} = 0.0866\\) per day.",
          "Answer: 10 mg is left; \\(\\lambda \\approx 0.0866\\) per day.",
        ],
        answer: "10 mg left; λ ≈ 0.0866 per day",
      },
      selfCheckExample: {
        prompt: "A radioactive nucleus has a decay constant of 0.05 per second. Find its mean life.",
        steps: ["\\(\\tau = \\dfrac{1}{\\lambda} = \\dfrac{1}{0.05} = 20\\) s."],
        answer: "20 s",
      },
      practiceSet: [
        { prompt: "What fraction of a radioactive sample is left after 4 half-lives?", answer: "\\(\\dfrac{1}{2^4} = \\dfrac{1}{16}\\)" },
        { prompt: "After how many half-lives is one thirty-second of a sample left?", answer: "5, since \\(2^5 = 32\\)" },
        { prompt: "What is the SI unit of activity?", answer: "The becquerel (Bq), one decay per second" },
        { prompt: "Write the relation between half-life and mean life.", answer: "\\(T_{1/2} = \\tau \\ln 2\\)" },
      ],
      pyqExampleId: "6c7eeb8b-d78c-4109-9da2-dba497e08392",
      traps: [
        {
          title: "Rate tied to time, not to the nuclei",
          body: "The law says the rate of decay is proportional to the number of UNDECAYED NUCLEI present. A statement about time or about the original amount does not earn the mark.",
        },
        {
          title: "Half-life taken as half the mean life",
          body: "\\(T_{1/2} = \\tau \\ln 2\\), which is about 0.69 times the mean life, not half of it.",
        },
        {
          title: "The unit of the decay constant dropped",
          body: "\\(\\lambda\\) is per unit time. If \\(\\lambda\\) is given per minute, the half-life comes out in minutes: write the unit with the answer.",
        },
      ],
    },
  ],
};
