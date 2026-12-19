import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_NU_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Energy",
  title: "Nuclear Fission and Fusion",
  oneLineDefinition:
    "In fission a heavy nucleus such as uranium-235 splits into two middle-sized nuclei when struck by a neutron, giving about 200 MeV and a chain reaction; in fusion light nuclei join at about 10⁷ K, which powers the sun; both release energy because the products are more tightly bound.",
  whyItMatters:
    "2 questions, both short answers asking the same thing: the differences between nuclear fission and fusion (2024 and 2025). Learn three or four clean differences with an example of each.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpnu-fission-fusion",
      name: "Fission against fusion",
      intuition:
        "Nuclei in the middle of the table are the most tightly bound. So you can gain energy from either end: break a very heavy nucleus into middle-sized pieces, or squeeze very light ones together.",
      definition:
        "- **Fission:** \\({}^{235}_{92}\\text{U} + {}^{1}_{0}n \\rightarrow {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}n\\) + about 200 MeV. The extra neutrons can split more nuclei: a **chain reaction**, controlled in a reactor (moderator, control rods) and uncontrolled in an atom bomb.\n" +
        "- **Fusion:** for example \\({}^{2}_{1}\\text{H} + {}^{2}_{1}\\text{H} \\rightarrow {}^{3}_{2}\\text{He} + {}^{1}_{0}n\\). Needs about \\(10^7\\) K so the nuclei can overcome their repulsion (thermonuclear). Source of the energy of the sun and stars, and of the hydrogen bomb.\n" +
        "- Fusion gives more energy per unit mass of fuel than fission.",
      table: {
        columns: ["Nuclear fission", "Nuclear fusion"],
        rows: [
          { cells: ["A heavy nucleus splits into two lighter nuclei", "Two light nuclei join into a heavier one"] },
          { cells: ["Starts at ordinary temperature when a neutron strikes", "Needs about 10⁷ K and great pressure"] },
          { cells: ["Chain reaction, controlled in reactors", "Hard to control on earth"] },
          { cells: ["Leaves radioactive waste", "Products mostly not radioactive"] },
          { cells: ["Nuclear reactors, atom bomb", "Sun and stars, hydrogen bomb"], noteAmber: "Board 2024 and 2025 both asked the differences between fission and fusion." },
        ],
      },
      practiceSet: [
        { prompt: "What is the source of the sun's energy?", answer: "Nuclear fusion of hydrogen into helium" },
        { prompt: "About how much energy does one uranium-235 fission release?", answer: "About 200 MeV" },
        { prompt: "Why does fusion need a very high temperature?", answer: "So the positively charged nuclei move fast enough to overcome their repulsion" },
      ],
      pyqExampleId: "21491fac-9a82-477b-9b26-30c75437a93a",
      traps: [
        {
          title: "Fission powers the sun",
          body: "The sun runs on FUSION of hydrogen. Fission powers reactors and the atom bomb.",
        },
        {
          title: "Fusion at ordinary temperature",
          body: "Fusion needs millions of kelvin to push like charges together; fission is what starts with a slow neutron at ordinary temperature.",
        },
      ],
    },
  ],
};
