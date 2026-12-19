import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_NU_RADIOACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Radioactivity",
  title: "Radioactivity: Alpha, Beta, Gamma and Half-life",
  oneLineDefinition:
    "Unstable nuclei decay by giving out alpha particles (helium nuclei), beta particles (electrons or positrons) or gamma rays (photons); the number left falls as N = N₀e^(−λt), with half-life T½ = 0.693/λ and decay constant λ in s⁻¹.",
  whyItMatters:
    "10 questions, the biggest page of this chapter: four from 2022 and two each from 2024, 2025 and 2026. Short answers ask the properties of alpha rays (2022) and of beta rays (2025), and half-life with its relation to λ (2026). The MCQs ask what an alpha particle is (2022), the correct alpha decay of uranium-238 (2022), T½ and λ (2022 and 2024), the unit of λ (2024), which is not a radioactive decay (2025) and who discovered radioactivity (2026). The present NCERT book only names the three decays; the decay law and half-life were taken out, but Bihar still asks them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpnu-rays",
      name: "Alpha, beta and gamma rays",
      intuition:
        "An unstable nucleus settles down by throwing something out: a heavy clump of four nucleons, a fast electron, or a burst of pure energy. The heavier and more charged the thing thrown, the more it ionises and the less far it gets.",
      definition:
        "- **Discovery:** Henri **Becquerel**, 1896, from uranium salts that fogged a photographic plate.\n" +
        "- **Alpha decay:** A falls by 4, Z by 2: \\({}^{238}_{92}\\text{U} \\rightarrow {}^{234}_{90}\\text{Th} + {}^{4}_{2}\\text{He}\\).\n" +
        "- **Beta (β⁻) decay:** a neutron becomes a proton; Z rises by 1, A unchanged.\n" +
        "- **Gamma decay:** an excited nucleus gives out a photon; A and Z unchanged.\n" +
        "- Muon decay is a particle decay, not one of the three radioactive decays.",
      table: {
        columns: ["Property", "Alpha (α)", "Beta (β)", "Gamma (γ)"],
        rows: [
          { cells: ["Nature", "Helium nuclei", "Fast electrons (or positrons)", "Electromagnetic waves (photons)"] },
          { cells: ["Charge", "+2e", "−e (or +e)", "None"] },
          { cells: ["Ionising power", "Highest", "Medium", "Lowest"] },
          { cells: ["Penetrating power", "Lowest: stopped by paper", "Medium: a few mm of aluminium", "Highest: needs thick lead"] },
          { cells: ["Deflected by fields", "Yes", "Yes, more strongly (lighter)", "No"] },
          { cells: ["Speed", "Up to about 0.1c", "Up to about 0.99c", "c"], noteAmber: "Board 2022 asked properties of alpha rays; 2025 asked properties of beta rays." },
        ],
      },
      practiceSet: [
        { prompt: "Who discovered radioactivity?", answer: "Henri Becquerel" },
        { prompt: "Which radiation has the greatest penetrating power?", answer: "Gamma rays" },
        { prompt: "What happens to A and Z in alpha decay?", answer: "A falls by 4 and Z by 2" },
      ],
      pyqExampleId: "d83e515a-0396-44d4-baad-1afe47ea837d",
      traps: [
        {
          title: "Alpha particle as a hydrogen nucleus",
          body: "An alpha particle is a HELIUM nucleus: 2 protons and 2 neutrons. A hydrogen nucleus is a proton.",
        },
        {
          title: "Element unchanged in alpha decay",
          body: "Z falls by 2, so the product is a DIFFERENT element: U (92) becomes Th (90).",
        },
        {
          title: "Marie Curie discovered radioactivity",
          body: "Becquerel discovered it (1896). The Curies later found polonium and radium.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpnu-decay-law",
      name: "Decay law, half-life and decay constant",
      intuition:
        "Each unstable nucleus has the same fixed chance of decaying every second, regardless of age. So the more there are, the more decay, and the number falls by the same fraction in every equal stretch of time: halving, halving, halving.",
      definition:
        "- **Decay law:** \\(\\dfrac{dN}{dt} = -\\lambda N\\), so \\(N = N_0e^{-\\lambda t}\\).\n" +
        "- **Decay constant λ:** unit s⁻¹ (hertz).\n" +
        "- **Half-life:** the time for half the nuclei to decay. Put \\(N = N_0/2\\): \\(e^{\\lambda T_{1/2}} = 2\\), so \\(T_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda}\\).\n" +
        "- **Mean life** \\(\\tau = \\dfrac{1}{\\lambda}\\), so \\(T_{1/2} = 0.693\\,\\tau\\).\n" +
        "- After n half-lives, \\(N = N_0\\left(\\dfrac{1}{2}\\right)^n\\).\n" +
        "- **Activity** \\(R = \\lambda N\\), in becquerel (1 Bq = 1 decay/s).",
      formula: { label: "Decay law and half-life", latex: "N = N_0 e^{-\\lambda t}, \\qquad T_{1/2} = \\frac{0.693}{\\lambda}" },
      authoredExample: {
        prompt: "A sample has half-life 5 days. What fraction remains after 20 days, and what is its decay constant?",
        steps: [
          "20 days = 4 half-lives, so \\(\\left(\\dfrac{1}{2}\\right)^4 = \\dfrac{1}{16}\\) remains.",
          "\\(\\lambda = \\dfrac{0.693}{5} \\approx 0.139\\) per day.",
        ],
        answer: "1/16; about 0.139 per day",
      },
      selfCheckExample: {
        prompt: "A nucleus has decay constant 0.0693 per year. Find its half-life.",
        steps: ["\\(T_{1/2} = \\dfrac{0.693}{0.0693} = 10\\) years."],
        answer: "10 years",
      },
      practiceSet: [
        { prompt: "What is the SI unit of decay constant?", answer: "s⁻¹ (hertz)" },
        { prompt: "Write the relation between mean life and decay constant.", answer: "τ = 1/λ" },
      ],
      pyqExampleId: "0734f736-b995-45e4-958a-a6caf90a23ae",
      traps: [
        {
          title: "T½ = 0.693λ",
          body: "A larger λ means faster decay and a SHORTER half-life: T½ = 0.693/λ, with λ below.",
        },
        {
          title: "Everything gone after two half-lives",
          body: "Each half-life halves what is LEFT: after two, a quarter remains, not zero.",
        },
        {
          title: "Decay constant in metres",
          body: "λt must have no unit, so λ is per second (hertz).",
        },
      ],
    },
  ],
};
