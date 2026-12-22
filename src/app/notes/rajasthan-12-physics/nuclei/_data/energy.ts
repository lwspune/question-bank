import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_NU_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Energy",
  title: "Nuclear Fusion, Fission and the Reactor",
  oneLineDefinition:
    "Nuclear energy is set free when nuclei become more tightly bound: a heavy nucleus such as uranium-235 splits in fission (about 200 MeV each), and light nuclei join in fusion, which needs temperatures of the order of 10⁸ K and powers the sun and the stars.",
  whyItMatters:
    "3 questions: a 2020 written question on the job of the coolant in a nuclear reactor, a 2025 very short answer on what nuclear fusion is, and a 2026 MCQ on the temperature thermonuclear fusion needs. The 2020 paper was set on the old RBSE syllabus, and the present NCERT book no longer describes the parts of a reactor. Fusion is the part to learn well: a definition, one balanced equation with its energy, and why it needs heat.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpnu-fusion-fission",
      name: "Fusion and fission: where the energy comes from",
      intuition:
        "Middle-sized nuclei are the most firmly bound. So a nucleus can move towards that middle from either side and give out energy: a very heavy one by breaking into two, a very light pair by joining into one. In both, a little mass goes missing, and that mass is the energy released.",
      definition:
        "- **Nuclear fusion:** two light nuclei join to form a heavier nucleus, and energy is released because the product has a higher binding energy per nucleon. NCERT's example: \\({}^{2}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + \\text{n} + 3.27\\) MeV.\n" +
        "- Both nuclei are positive, so they repel. Only nuclei moving very fast can get close enough for the nuclear force to act, so fusion needs a very high temperature: **thermonuclear fusion**. Controlled fusion reactors aim to heat the fuel to about \\(10^{8}\\) K, where it is a plasma of positive ions and electrons.\n" +
        "- Fusion of hydrogen into helium is the source of energy of the sun (interior about \\(1.5 \\times 10^{7}\\) K) and the stars.\n" +
        "- **Nuclear fission:** a heavy nucleus such as \\({}^{235}\\text{U}\\), struck by a slow neutron, splits into two nuclei of middle mass, with two or three neutrons and about **200 MeV** of energy. NCERT's example: \\({}^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\rightarrow {}^{144}_{56}\\text{Ba} + {}^{89}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}\\).\n" +
        "- Controlled fission runs a nuclear reactor; uncontrolled fission is the atom bomb.\n" +
        "- In every nuclear equation the mass numbers add up the same on both sides, and so do the atomic numbers.",
      formula: {
        label: "Energy released, Q",
        latex: "Q = (\\text{mass of reactants} - \\text{mass of products}) \\times 931.5\\ \\text{MeV per u}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "energy released in MeV; positive when the products are lighter" },
        ],
      },
      authoredExample: {
        prompt:
          "Find the energy released in the fusion \\({}^{2}_{1}\\text{H} + {}^{3}_{1}\\text{H} \\rightarrow {}^{4}_{2}\\text{He} + {}^{1}_{0}\\text{n}\\). Masses: deuterium 2.014102 u, tritium 3.016049 u, helium-4 4.002603 u, neutron 1.008665 u.",
        steps: [
          "Given: the four masses above.",
          "Mass of reactants \\(= 2.014102 + 3.016049 = 5.030151\\) u.",
          "Mass of products \\(= 4.002603 + 1.008665 = 5.011268\\) u.",
          "Mass lost \\(= 5.030151 - 5.011268 = 0.018883\\) u.",
          "Formula: \\(Q = 0.018883 \\times 931.5\\) MeV.",
          "Answer: \\(Q \\approx 17.59\\) MeV released.",
        ],
        answer: "About 17.59 MeV",
      },
      selfCheckExample: {
        prompt: "Find X in \\({}^{6}_{3}\\text{Li} + {}^{2}_{1}\\text{H} \\rightarrow 2\\,\\text{X}\\).",
        steps: [
          "Mass numbers: \\(6 + 2 = 8\\), so each X has A = 4.",
          "Atomic numbers: \\(3 + 1 = 4\\), so each X has Z = 2.",
        ],
        answer: "X is \\({}^{4}_{2}\\text{He}\\), an alpha particle",
      },
      practiceSet: [
        { prompt: "About how much energy does one fission of uranium-235 give out?", answer: "About 200 MeV" },
        { prompt: "Which process gives the energy of an atom bomb?", answer: "Uncontrolled nuclear fission" },
        { prompt: "Why must light nuclei be very hot before they can fuse?", answer: "Both are positive and repel; only very fast nuclei come close enough for the short-range nuclear force to pull them together" },
        { prompt: "What is the temperature of the interior of the sun?", answer: "About \\(1.5 \\times 10^{7}\\) K" },
      ],
      pyqExampleId: "aa756fb1-b773-4b6d-8e80-9f1f1e0f2bbd",
      traps: [
        {
          title: "Fusion defined without the energy",
          body: "\"Two nuclei join\" is not enough. Write that two LIGHT nuclei join into a heavier one AND that energy is released; add one equation if the question allows.",
        },
        {
          title: "The sun running on fission",
          body: "The sun and the stars run on FUSION of hydrogen into helium. A reactor on Earth runs on fission.",
        },
        {
          title: "A cold or room temperature picked",
          body: "In the MCQ, 273 K, 0 K and \\(10^{-5}\\) K are all far too cold: fusing nuclei must beat their Coulomb repulsion, which needs a temperature of the order of \\(10^{8}\\) K.",
        },
        {
          title: "200 MeV per nucleon",
          body: "About 200 MeV comes from each fissioning NUCLEUS, not from each nucleon. Per nucleon the gain is under 1 MeV.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpnu-reactor",
      name: "Parts of a nuclear reactor",
      intuition:
        "A reactor is a fission fire kept under control. The neutrons from one fission must be slowed so they cause the next, counted so the fire does not run away, and the heat must be carried out to boil water for the turbines.",
      definition:
        "- A nuclear reactor works on a **controlled chain reaction** of fission: each fission gives two or three neutrons, and on average one of them goes on to cause the next fission.\n" +
        "- **Fuel:** uranium enriched in \\({}^{235}\\text{U}\\).\n" +
        "- **Moderator:** heavy water or graphite; it slows the fast neutrons, because slow neutrons cause fission of \\({}^{235}\\text{U}\\) far more readily.\n" +
        "- **Control rods:** cadmium or boron; they absorb neutrons, and pushing them in or pulling them out sets the rate of fission.\n" +
        "- **Coolant:** water, heavy water or liquid sodium; it carries away the heat made in the core, keeps the core at a safe temperature, and gives the heat up to make steam for the turbines.\n" +
        "- **Shielding:** thick concrete walls that stop the radiation from getting out.\n" +
        "- **Not in the present NCERT book:** these parts were taught in the older book; the 2020 paper (old RBSE syllabus) asked the coolant.",
      table: {
        columns: ["Part", "Material", "Its job"],
        rows: [
          { cells: ["Fuel", "Uranium enriched in uranium-235", "Undergoes fission and gives the heat"] },
          { cells: ["Moderator", "Heavy water or graphite", "Slows fast neutrons so they cause more fission"] },
          { cells: ["Control rods", "Cadmium or boron", "Absorb neutrons to control the rate of fission"] },
          {
            cells: ["Coolant", "Water, heavy water or liquid sodium", "Carries heat out of the core and passes it on to make steam"],
            noteAmber: "Board 2020 (old RBSE syllabus) asked the job of the coolant.",
          },
          { cells: ["Shielding", "Thick concrete", "Stops radiation leaking out"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is cadmium used for the control rods of a reactor?",
        steps: ["Cadmium absorbs neutrons strongly, so moving the rods in or out changes how many neutrons are left to cause fission."],
        answer: "It absorbs neutrons, so it controls the rate of the chain reaction",
      },
      practiceSet: [
        { prompt: "What does the moderator of a reactor do?", answer: "It slows down the fast neutrons from fission" },
        { prompt: "Name two materials used as moderators.", answer: "Heavy water and graphite" },
        { prompt: "On what does a nuclear reactor work?", answer: "A controlled chain reaction of nuclear fission" },
      ],
      pyqExampleId: "e6a35275-9cc9-428f-bad6-50848bb9fa45",
      traps: [
        {
          title: "Coolant and moderator swapped",
          body: "The moderator slows NEUTRONS; the coolant carries HEAT. Heavy water can do both jobs, which is why they get mixed up.",
        },
        {
          title: "Control rods that slow neutrons",
          body: "Control rods ABSORB neutrons. Slowing them is the moderator's job.",
        },
        {
          title: "The coolant only cools",
          body: "The coolant does keep the core safe, but say also that it carries the heat out to make steam. The heat is the reactor's output, not waste.",
        },
      ],
    },
  ],
};
