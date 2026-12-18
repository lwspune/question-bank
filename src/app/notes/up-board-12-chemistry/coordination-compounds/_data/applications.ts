import type { SubtopicNote } from "@/app/notes/_types";

export const UP_CH_CC_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Importance and Applications of Coordination Compounds",
  title: "Uses of Coordination Compounds: Analysis, Metallurgy, Biology, Industry and Medicine",
  oneLineDefinition:
    "Where coordination compounds matter: detecting and estimating metal ions, the hardness of water, extracting and purifying metals, molecules of living things, catalysts, electroplating, photography and medicine.",
  whyItMatters:
    "3 questions, all from UP Board papers: the importance of coordination compounds as a 5-mark OR question (2024), their use in qualitative analysis with examples (2024), and why copper(II) hydroxide dissolves in ammonium hydroxide but not in sodium hydroxide (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upccc-uses",
      name: "Importance of coordination compounds, field by field",
      intuition:
        "Complexes are not only a topic in a textbook. The green of leaves, the red of blood and a vitamin that prevents anaemia each have a metal held by ligands at their heart, and industry uses complexes to win gold, refine nickel, plate silver and cure poisoning.",
      definition:
        "- **Analysis:** colour reactions of metal ions with ligands, especially chelating ones, are used to detect and estimate them. Reagents include EDTA, DMG (dimethylglyoxime), α-nitroso-β-naphthol and cupron.\n" +
        "- **Hardness of water** is estimated by titration with \\(\\text{Na}_2\\text{EDTA}\\): \\(\\text{Ca}^{2+}\\) and \\(\\text{Mg}^{2+}\\) form stable complexes with EDTA.\n" +
        "- **Metallurgy:** gold combines with cyanide in the presence of oxygen and water to give \\([\\text{Au}(\\text{CN})_2]^{-}\\); zinc then sets the gold free. Impure nickel is turned into \\([\\text{Ni}(\\text{CO})_4]\\), which is decomposed to give pure nickel.\n" +
        "- **Biology:** chlorophyll is a complex of magnesium, haemoglobin of iron and vitamin \\(\\text{B}_{12}\\) (cyanocobalamine) of cobalt. Enzymes such as carboxypeptidase A and carbonic anhydrase also hold metal ions.\n" +
        "- **Industry:** Wilkinson's catalyst \\([(\\text{Ph}_3\\text{P})_3\\text{RhCl}]\\) is used to hydrogenate alkenes.\n" +
        "- **Electroplating and photography:** silver and gold plate more smoothly from \\([\\text{Ag}(\\text{CN})_2]^{-}\\) and \\([\\text{Au}(\\text{CN})_2]^{-}\\); hypo fixes a film by dissolving the unchanged AgBr as \\([\\text{Ag}(\\text{S}_2\\text{O}_3)_2]^{3-}\\).\n" +
        "- **Medicine:** chelate therapy removes toxic metals: EDTA for lead poisoning, D-penicillamine for excess copper, desferrioxime B for excess iron. cis-platin and related complexes slow the growth of tumours.",
      table: {
        columns: ["Field", "Use", "Complex or reagent"],
        rows: [
          { cells: ["Analysis", "Detecting and estimating metal ions", "EDTA, DMG, α-nitroso-β-naphthol, cupron"] },
          { cells: ["Hardness of water", "Titration of Ca²⁺ and Mg²⁺", "Na₂EDTA"] },
          { cells: ["Metallurgy", "Extracting gold and silver", "[Au(CN)₂]⁻, gold set free by zinc"] },
          { cells: ["Purifying metals", "Refining nickel", "[Ni(CO)₄], formed and then decomposed"] },
          { cells: ["Biology", "Photosynthesis, carrying oxygen, preventing pernicious anaemia", "Chlorophyll (Mg), haemoglobin (Fe), vitamin B₁₂ (Co)"] },
          { cells: ["Industry", "Hydrogenation of alkenes", "Wilkinson's catalyst [(Ph₃P)₃RhCl]"] },
          { cells: ["Electroplating", "Smooth, even coats of silver and gold", "[Ag(CN)₂]⁻, [Au(CN)₂]⁻"] },
          { cells: ["Photography", "Fixing the film", "[Ag(S₂O₃)₂]³⁻ formed by hypo"] },
          { cells: ["Medicine", "Removing toxic metals; treating cancer", "EDTA (lead), D-penicillamine (copper), desferrioxime B (iron); cis-platin"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the metal present in chlorophyll, in haemoglobin and in vitamin \\(\\text{B}_{12}\\).",
        steps: ["Chlorophyll, the pigment of photosynthesis: magnesium.", "Haemoglobin, the oxygen carrier of blood: iron.", "Vitamin \\(\\text{B}_{12}\\), cyanocobalamine: cobalt."],
        answer: "Magnesium, iron and cobalt",
      },
      practiceSet: [
        { prompt: "Which complex ion forms when hypo fixes a photographic film?", answer: "\\([\\text{Ag}(\\text{S}_2\\text{O}_3)_2]^{3-}\\)" },
        { prompt: "How is nickel purified with the help of a coordination compound?", answer: "Impure nickel is converted to \\([\\text{Ni}(\\text{CO})_4]\\), which is then decomposed to give pure nickel" },
        { prompt: "Which reagent is used to estimate the hardness of water?", answer: "\\(\\text{Na}_2\\text{EDTA}\\), which forms stable complexes with \\(\\text{Ca}^{2+}\\) and \\(\\text{Mg}^{2+}\\)" },
      ],
      pyqExampleId: "204e4655-68df-4220-9aba-3100be433f94",
      traps: [
        {
          title: "Mixing up the metals of biology",
          body: "Chlorophyll holds magnesium, haemoglobin iron and vitamin \\(\\text{B}_{12}\\) cobalt. Iron in chlorophyll is a common slip.",
        },
        {
          title: "A list with no examples",
          body: "A 5-mark 'importance' answer needs several fields, each with a named complex or reagent. Give five fields with one example each rather than ten bare headings.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upccc-analysis",
      name: "Complexes in qualitative analysis",
      intuition:
        "Many metal ions look alike in solution. Add the right ligand and each forms a complex with its own colour or solubility, which works like a fingerprint. A complex can also pull an insoluble solid into solution, because the metal ion is locked away in a soluble complex ion.",
      definition:
        "- Complex formation gives **colour reactions and precipitates** that identify metal ions.\n" +
        "- **A precipitate can dissolve by complex formation:** a ligand that binds the metal ion strongly draws it out of the solid into a soluble complex. Ammonia does this to \\(\\text{Cu}(\\text{OH})_2\\), giving the deep blue \\([\\text{Cu}(\\text{NH}_3)_4]^{2+}\\), and to AgCl, giving \\([\\text{Ag}(\\text{NH}_3)_2]^{+}\\).\n" +
        "- \\(\\text{OH}^{-}\\) from sodium hydroxide gives no soluble complex with \\(\\text{Cu}^{2+}\\), so \\(\\text{Cu}(\\text{OH})_2\\) stays undissolved in NaOH; the extra \\(\\text{OH}^{-}\\) only holds it back further.\n" +
        "- In a 'with suitable example' answer write the reaction and say what is seen.",
      table: {
        columns: ["Ion", "Reagent", "Complex formed", "What is seen"],
        rows: [
          {
            cells: ["Cu²⁺", "Excess ammonia", "[Cu(NH₃)₄]²⁺", "Deep blue solution"],
            noteAmber: "Board 2024 asked the use of complexes in qualitative analysis with examples (Q4).",
            pyqExampleId: "be1608cd-6da0-4f8b-b5f5-4b3022967961",
          },
          { cells: ["Ni²⁺", "Dimethylglyoxime in ammoniacal solution", "Nickel dimethylglyoximate", "Red precipitate"] },
          { cells: ["Fe³⁺", "Potassium hexacyanidoferrate(II)", "Fe₄[Fe(CN)₆]₃, Prussian blue", "Deep blue colour"] },
          { cells: ["Ag⁺ as AgCl", "Ammonia solution", "[Ag(NH₃)₂]⁺", "The white precipitate dissolves"] },
          { cells: ["Ca²⁺ and Mg²⁺", "Na₂EDTA", "Ca and Mg complexes of EDTA", "Their amount, by titration"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which complex ion gives the deep blue colour when excess ammonia is added to copper sulphate solution? Give its IUPAC name.",
        steps: [
          "Ammonia molecules act as ligands and replace water round \\(\\text{Cu}^{2+}\\).",
          "Four of them bind copper(II): \\(\\text{Cu}^{2+} + 4\\text{NH}_3 \\rightarrow [\\text{Cu}(\\text{NH}_3)_4]^{2+}\\).",
        ],
        answer: "\\([\\text{Cu}(\\text{NH}_3)_4]^{2+}\\), the tetraamminecopper(II) ion",
      },
      practiceSet: [
        { prompt: "Name the reagent and the result of the test for \\(\\text{Ni}^{2+}\\) that uses a complex.", answer: "Dimethylglyoxime in ammoniacal solution: a red precipitate" },
        { prompt: "Which ions does \\(\\text{Na}_2\\text{EDTA}\\) estimate in hard water?", answer: "\\(\\text{Ca}^{2+}\\) and \\(\\text{Mg}^{2+}\\)" },
        { prompt: "Write the formula of Prussian blue.", answer: "\\(\\text{Fe}_4[\\text{Fe}(\\text{CN})_6]_3\\)" },
      ],
      pyqExampleId: "807e7cd7-b377-4b37-8e0e-b53bd88a1eef",
      traps: [
        {
          title: "Solubility with no reason",
          body: "Say why the solid dissolves: the ligand forms a soluble complex ion. 'Ammonia dissolves it' without naming the complex is not an explanation.",
        },
        {
          title: "Writing the wrong ligand",
          body: "In ammonium hydroxide the ligand is the ammonia molecule, \\(\\text{NH}_3\\), not \\(\\text{NH}_4^{+}\\) or \\(\\text{OH}^{-}\\). The complex is \\([\\text{Cu}(\\text{NH}_3)_4]^{2+}\\).",
        },
      ],
    },
  ],
};
