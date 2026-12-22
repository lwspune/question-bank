import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PG_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Growth Hormones",
  title: "Growth Hormones: Auxin, Gibberellin, Cytokinin, Ethylene, ABA",
  oneLineDefinition:
    "The five plant hormones of the book: who found each, what it is made from, and the effects and farm uses the CET turns into one-line MCQs and matches.",
  whyItMatters:
    "20 questions: two from 2025 and eighteen from 2026, the biggest page of the chapter. Auxin and gibberellin effects carry six each (2,4-D as herbicide, IAA and parthenocarpy, bolting in cabbage, dwarf to tall); ethylene and ABA bring three (epinasty, abscission, dormancy); three are matches of hormone to scientist, effect or precursor; two are on cytokinin. Learn one effects list per hormone and most of these are single-line answers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpg-auxin",
      name: "Auxins",
      intuition:
        "Auxin (from auxein, to grow) is made at growing tips and moves down the stem. It makes cells longer, keeps side buds asleep while the top bud grows, makes cuttings root, and at high doses the synthetic 2,4-D kills broad-leaved weeds. CET questions come from this effects list.",
      definition:
        "- **Discovery:** Darwin (1886) saw canary grass coleoptiles bend to one-sided light; Boysen-Jensen (1910) and Paal (1919) showed a stimulus from the tip; **Went (1928)** collected it from **Avena** coleoptile tips in agar blocks and named it auxin. **Kogl and Smit (1931)** isolated it from the urine of a pellagra patient.\n" +
        "- **IAA (indole-3-acetic acid)** is the commonest natural auxin; its precursor is **tryptophan**. It is the first plant hormone discovered and shows **polar, basipetal** transport in the stem.\n" +
        "- The book names IBA, **NAA** and **2,4-D** as synthetic auxins.\n" +
        "- **Effects:** cell enlargement; **apical dominance**; callus in tissue culture; **lateral and adventitious roots** (rooting of cuttings); early differentiation of **xylem and phloem** and cambium division; **parthenocarpy** (orange, lemon, grapes, banana); prevents premature fruit drop (apple, pear, orange); NAA and 2,4-D sprays bring flowering in litchi and pineapple; breaks seed dormancy.\n" +
        "- **2,4-D** is a **herbicide**: it kills dicot weeds and spares monocot crops. **Agent orange** was 2,4-D mixed with 2,4,5-T.",
      table: {
        columns: ["Effect or use", "Detail"],
        rows: [
          {
            cells: ["Herbicide", "2,4-D kills dicot weeds without harming monocot crops"],
            noteAmber: "10 May 2026 Shift I: 2,4-dichlorophenoxy acetic acid is used as a synthetic herbicide.",
            pyqExampleId: "08688671-122b-4cec-8499-7786cc1bb5c5",
          },
          {
            cells: ["Parthenocarpy", "IAA from the placental tissue of an unfertilised ovary makes it grow into a seedless fruit"],
            noteAmber: "21 April 2026 Shift I and II, 22 April 2026 Shift II: IAA and the placental tissue of the unfertilised ovary.",
            pyqExampleId: "a9ff2bbc-c40d-495b-bf50-6a3d76fe262d",
          },
          { cells: ["Rooting", "Stimulates lateral and adventitious roots, so cuttings root early"] },
          {
            cells: ["Vascular tissue", "Basipetal transport in the stem; early differentiation of xylem and phloem"],
            noteAmber: "10 May 2026 Shift I: both statements (basipetal transport, early xylem and phloem differentiation) are true.",
            pyqExampleId: "efbdac43-d3e4-400a-aba5-faf85e15441b",
          },
          { cells: ["Apical dominance", "The growing apical bud keeps the lateral buds from growing"] },
        ],
      },
      pyqExampleId: "7e4565d3-b67a-4782-ba91-14eef64fbf3e",
      selfCheckExample: {
        prompt: "A gardener pinches off the top bud of a tulsi plant, and in two weeks it grows many side branches. Explain this using auxin.",
        steps: [
          "Auxin from the growing apical bud keeps the lateral buds from growing: apical dominance.",
          "Removing the top bud removes that source of auxin.",
          "The lateral buds are freed and grow into branches.",
        ],
        answer: "Pinching ends apical dominance by auxin, so the lateral buds grow out.",
      },
      practiceSet: [
        { prompt: "Which amino acid is the precursor of IAA?", answer: "Tryptophan" },
        { prompt: "From which plant's coleoptile tips did Went collect auxin?", answer: "Avena (oat)" },
        { prompt: "Why does 2,4-D not harm a wheat field while killing its weeds?", answer: "It kills dicot weeds but does not affect monocot crops such as wheat" },
        { prompt: "Name the two herbicides mixed in agent orange.", answer: "2,4-D and 2,4,5-T" },
      ],
      traps: [
        {
          title: "2,4-D is a herbicide, not a pesticide or fungicide",
          body: "All four options sound like farm chemicals. **2,4-D** is a synthetic **auxin** sold as a **herbicide**: it kills weeds.",
        },
        {
          title: "Natural auxin of the ovary is IAA",
          body: "When a stem says **natural** auxin from the **placental tissue**, the answer is **IAA**. NAA and 2,4-D are synthetic, so they cannot be what the ovary makes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-gibberellin",
      name: "Gibberellins",
      intuition:
        "Rice plants infected by a fungus grew so tall and thin that they fell over: the foolish seedling disease. The fungus was making gibberellin. Its big effect is a long stem: dwarf plants grow tall and cabbages shoot up a stalk before they flower.",
      definition:
        "- **Discovery:** **Kurosawa (1926)** saw **bakanae** (foolish seedling) disease of rice caused by the fungus **Gibberella fujikuroi**; **Yabuta and Sumiki (1938)** isolated crystalline gibberellin from the fungus culture.\n" +
        "- Made in young leaves, seeds, roots and stem tips, **from mevalonic acid**; abundant in root tips and developing seeds. More than 150 types; **GA₃ (gibberellic acid)** is the commonest and most active. Chemically a **gibbane ring**, a cyclic **diterpene** of four isoprene units. Transport is **non-polar**, through vascular tissue.\n" +
        "- **Most striking effect:** stem elongation, turning a **genotypic dwarf into a phenotypic tall** plant (dwarf maize grows to normal height).\n" +
        "- **Other effects:** breaks bud and seed dormancy; **seed germination in cereals** (barley, wheat) by making the enzyme **amylase**; **bolting** of rosette plants (beet, cabbage); parthenocarpy in tomato, apple and pear; **flowering in long day plants**; larger grapes and longer bunches; **replaces the need for vernalization**; delays senescence and prevents abscission; inhibits root growth; male flowers on female plants.",
      table: {
        columns: ["Effect", "Example in the book"],
        rows: [
          {
            cells: ["Bolting before flowering", "Rosette plants: beet, cabbage"],
            noteAmber: "24 April 2026 Shift I: gibberellins promote bolting in cabbage.",
            pyqExampleId: "a20f85b3-1eb8-461e-ac7f-7552b0148ac5",
          },
          {
            cells: ["Seed germination", "Cereals such as barley and wheat, through amylase (a hydrolytic enzyme)"],
            noteAmber: "24 April 2026 Shift II: the hormone behind synthesis of hydrolytic enzymes in germination is gibberellin.",
            pyqExampleId: "047c5666-7c58-4176-8456-dbad8e817e6b",
          },
          {
            cells: ["Flowering", "Long day plants, such as radish"],
            noteAmber: "25 April 2026 Shift II: gibberellins promote flowering in radish (dahlia, aster and tobacco are short day plants).",
            pyqExampleId: "1d238fc6-558d-4631-b51a-4d70f25da0cb",
          },
          {
            cells: ["In place of cold", "Overcomes the requirement of vernalization"],
            noteAmber: "25 April 2026 Shift I: the hormone that overcomes the need for vernalization is gibberellin.",
            pyqExampleId: "24485e3a-c8de-45ce-b0e0-c5da71b9fdcb",
          },
          { cells: ["Fruit", "Bigger grapes and longer bunches; parthenocarpy in tomato, apple, pear"] },
        ],
      },
      pyqExampleId: "5b12a033-924f-4774-a55a-edf2f158b6d7",
      selfCheckExample: {
        prompt: "A grape grower sprays a hormone on the vines and gets bigger berries on longer bunches. The same hormone also makes female plants bear male flowers. Name it.",
        steps: [
          "Larger grapes and longer bunches are a listed use of gibberellins.",
          "Male flowers on female plants is another gibberellin effect, which confirms it.",
        ],
        answer: "Gibberellin.",
      },
      practiceSet: [
        { prompt: "Name the fungus behind the bakanae disease of rice.", answer: "Gibberella fujikuroi" },
        { prompt: "Which is the commonest and most active gibberellin?", answer: "GA₃, gibberellic acid" },
        { prompt: "What is bolting?", answer: "Sudden elongation of the internodes just before flowering in rosette plants" },
        { prompt: "Does gibberellin hasten or delay senescence?", answer: "It delays senescence" },
      ],
      traps: [
        {
          title: "Epinasty is ethylene, not gibberellin",
          body: "In an 'incorrect statement about gibberellins' question, the odd one out is often **epinasty** (drooping of leaves and flowers). That is **ethylene**. Bolting, dormancy breaking and cereal germination are all gibberellin.",
        },
        {
          title: "Gibberellin flowers long day plants",
          body: "Dahlia, aster and tobacco are **short day** plants. Gibberellin promotes flowering in **long day** plants such as **radish**, so pick the long day plant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-cytokinin",
      name: "Cytokinins",
      intuition:
        "Cytokinin is the cell division hormone. Skoog and Miller found that tobacco callus would only multiply when coconut milk or old herring sperm DNA was added: the active substance was kinetin. Cytokinin also keeps leaves green and young, which is the opposite of ethylene and ABA.",
      definition:
        "- **Letham** coined the term. **Skoog and Miller (1954)** found the first cytokinin while studying the nutrition of **callus culture of Nicotiana tabacum** (tobacco): the callus grew when coconut milk and degraded herring sperm DNA were added. They named it **kinetin** (6-furfuryl amino purine).\n" +
        "- **Zeatin**, the first natural cytokinin, came from **unripe maize grains** (Letham). **6-benzyl adenine** is synthetic. Cytokinins are also found in banana flowers, apple and tomato fruits and coconut milk.\n" +
        "- **Effects:** cell division and **cell enlargement**; a **high cytokinin to auxin ratio** gives buds and shoots, a **low ratio** gives roots; growth of **lateral buds** (it reverses apical dominance); **delays senescence and abscission** (the **Richmond and Lang** effect, 1957); **RNA synthesis** and **interfascicular cambium**; breaks dormancy and promotes germination.",
      table: {
        columns: ["Topic", "Cytokinin fact"],
        rows: [
          {
            cells: ["First found by", "Skoog and Miller, in tobacco (Nicotiana tabacum) callus"],
            noteAmber: "23 April 2026 Shift II: Skoog and Miller, callus culture of Nicotiana tabacum.",
            pyqExampleId: "a2ddd640-acf0-4cb6-9d9f-773725d16b20",
          },
          { cells: ["First natural cytokinin", "Zeatin, from unripe maize grains"] },
          { cells: ["Ratio with auxin", "High gives shoots; low gives roots"] },
          { cells: ["Ageing", "Delays senescence (Richmond and Lang effect)"] },
        ],
      },
      pyqExampleId: "1cc5b829-c615-4d86-bdac-2a9a1892a81b",
      selfCheckExample: {
        prompt: "In a tissue culture, a callus forms many shoots but no roots. Was the cytokinin to auxin ratio in the medium high or low?",
        steps: [
          "A high cytokinin to auxin ratio makes buds and shoots develop.",
          "A low ratio would have given roots.",
        ],
        answer: "High.",
      },
      practiceSet: [
        { prompt: "What is the chemical name of kinetin?", answer: "6-furfuryl amino purine" },
        { prompt: "Name a synthetic cytokinin.", answer: "6-benzyl adenine" },
        { prompt: "Who reported that cytokinins delay senescence?", answer: "Richmond and Lang (1957)" },
        { prompt: "Does cytokinin promote or reverse apical dominance?", answer: "It reverses it, by making lateral buds grow" },
      ],
      traps: [
        {
          title: "Cytokinin delays ageing",
          body: "An option saying cytokinin **hastens senescence and abscission** is the wrong one. Cytokinin **delays** both; **ethylene and ABA** hasten them.",
        },
        {
          title: "Kinetin came from DNA, zeatin from maize",
          body: "**Kinetin** was found with degraded **herring sperm DNA** in tobacco callus; **zeatin** is the first **natural** cytokinin, from unripe **maize** grains. Do not swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-inhibitors",
      name: "Ethylene and abscisic acid",
      intuition:
        "Ethylene and ABA are the brakes. Ethylene is a gas that ripens fruit, droops leaves and makes leaves and fruit fall. ABA closes stomata, sends seeds and buds to sleep and helps the plant survive stress. If a stem asks what does NOT delay leaf fall or does NOT break dormancy, look to these two.",
      definition:
        "**Ethylene**, the only **gaseous** growth regulator:\n" +
        "- Denny (1924) found it ripens fruit; Crocker (1930) proposed it as the ripening hormone; Gane (1934) showed plants make it. Made in roots, shoot apex and ripening fruits; **ethephon** releases it in water.\n" +
        "- **Effects:** ripens banana, apple, mango; **epinasty** (drooping) of leaves and flowers; **accelerates abscission** of leaves, flowers and fruits; hastens senescence; inhibits lateral buds; retards flowering except in pineapple; degreening of banana and citrus (chlorophyllase); starts lateral roots; breaks bud and seed dormancy.\n\n" +
        "**Abscisic acid (ABA)**, a natural growth inhibitor:\n" +
        "- Carns and Addicott named abscisin from cotton bolls; Wareing named dormin from Acer buds; the two proved identical. A 15-carbon **sesquiterpenoid** made **from mevalonic acid**.\n" +
        "- **Effects:** promotes abscission; **induces dormancy** of buds and seeds; hastens senescence; inhibits cell division and elongation; makes K⁺ leave guard cells so stomata close (**antitranspirant**); a **stress hormone**; inhibits flowering in long day plants, stimulates it in short day plants.",
      table: {
        columns: ["Question asks", "Ethylene", "ABA"],
        rows: [
          {
            cells: ["Epinasty", "Causes it", "Does not cause it"],
            noteAmber: "9 April 2025 Shift II: the phytohormone causing epinasty is ethylene.",
            pyqExampleId: "3e931e0c-15c1-4f8b-9b87-62ead7346d40",
          },
          {
            cells: ["Abscission", "Promotes it", "Promotes it"],
            noteAmber: "9 April 2025 Shift I: ethylene is the hormone that does NOT prevent abscission.",
            pyqExampleId: "578893a5-b5a1-4975-a961-94d788cb7255",
          },
          { cells: ["Dormancy", "Breaks bud and seed dormancy", "Induces dormancy"] },
          { cells: ["Ageing", "Hastens senescence", "Hastens senescence"] },
          { cells: ["Stomata", "Not its job", "Closes them (antitranspirant)"] },
        ],
      },
      pyqExampleId: "0a147090-0b1d-48e8-845b-7e97bc09ea03",
      selfCheckExample: {
        prompt: "During a drought, the stomata of a maize plant close and its buds stay dormant. Which hormone is acting, and how does it close the stomata?",
        steps: [
          "Closing stomata and holding buds dormant under stress are ABA's effects.",
          "ABA makes K⁺ ions leave the guard cells, so they lose turgor and the pore shuts.",
        ],
        answer: "Abscisic acid; it causes efflux of K⁺ from the guard cells.",
      },
      practiceSet: [
        { prompt: "Which is the only gaseous plant growth regulator?", answer: "Ethylene" },
        { prompt: "Why is ABA called a stress hormone?", answer: "It helps the plant bear adverse conditions (it closes stomata, induces dormancy)" },
        { prompt: "Which compound is sprayed to release ethylene?", answer: "Ethephon (ethrel)" },
        { prompt: "From which plant's buds did Wareing isolate dormin?", answer: "Acer" },
      ],
      traps: [
        {
          title: "Auxin, gibberellin and cytokinin all delay abscission",
          body: "In 'which does NOT prevent abscission', three promoters sit in the options. The answer is **ethylene** (or ABA if it is listed alone): both **promote** abscission.",
        },
        {
          title: "Only ABA holds dormancy",
          body: "Auxins, gibberellins and cytokinins (and even ethylene) **break** dormancy. **ABA induces** it, so it is the one that does NOT help break dormancy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpg-hormone-match",
      name: "Matching hormones: scientists, precursors, effects",
      intuition:
        "Many CET hormone questions are four-pair matches. If you hold one line per hormone (who isolated it, what it is made from, its signature effect) you can match without reading every option.",
      definition:
        "One line per hormone:\n\n" +
        "- **Auxin:** isolated by **Kogl and Smit**; from tryptophan; signature effect **apical dominance**; bioassay Avena curvature test.\n" +
        "- **Gibberellin:** isolated by **Yabuta and Sumiki**; from **mevalonic acid** (a diterpene); signature effect **bolting**; bioassay alpha amylase test.\n" +
        "- **Cytokinin:** **Skoog and Miller**; an adenine derivative (purine); signature effect cell division and delayed senescence; bioassay chlorophyll retention test.\n" +
        "- **Ethylene:** **Denny, Gane and Crocker**; a gas; signature effect **epinasty** and ripening; bioassay triple pea test.\n" +
        "- **ABA:** **Carns and Addicott, Wareing**; from **mevalonic acid** (a sesquiterpenoid); signature effect **antitranspirant**; bioassay inhibition of alpha amylase.",
      table: {
        columns: ["Hormone", "Isolated or named by", "Chemical nature", "Signature effect"],
        rows: [
          { cells: ["Auxin", "Kogl and Smit", "Indole compound, from tryptophan", "Apical dominance"] },
          {
            cells: ["Gibberellin", "Yabuta and Sumiki", "Diterpene, from mevalonic acid", "Bolting"],
            noteAmber: "21 April 2026 Shift II: gibberellin and abscisic acid share mevalonic acid as precursor.",
            pyqExampleId: "422ad614-d4bd-47ee-8303-77b3261daf7b",
          },
          { cells: ["Cytokinin", "Skoog and Miller", "Adenine (purine) derivative", "Cell division"] },
          { cells: ["Ethylene", "Denny, Gane and Crocker", "Simple gaseous hydrocarbon", "Epinasty, ripening"] },
          {
            cells: ["Abscisic acid", "Carns and Addicott; Wareing", "Sesquiterpenoid, from mevalonic acid", "Antitranspirant"],
            noteAmber: "22 April 2026 Shift II: auxin to apical dominance, gibberellin to bolting, ethylene to epinasty, ABA to antitranspirant.",
            pyqExampleId: "3c6fd586-e22a-45d2-ba4c-75354de70127",
          },
        ],
      },
      pyqExampleId: "693cd112-ae07-4931-84eb-3e1e125844dc",
      selfCheckExample: {
        prompt: "Match each bioassay to its hormone: triple pea test, chlorophyll retention test, Avena curvature test.",
        steps: [
          "The triple pea test is for ethylene.",
          "Chlorophyll retention shows delayed senescence, so it is for cytokinin.",
          "Avena curvature is the classic auxin test.",
        ],
        answer: "Triple pea: ethylene; chlorophyll retention: cytokinin; Avena curvature: auxin.",
      },
      practiceSet: [
        { prompt: "Which hormone is tested by the alpha amylase bioassay?", answer: "Gibberellin" },
        { prompt: "Name the two hormones made from mevalonic acid.", answer: "Gibberellin and abscisic acid" },
        { prompt: "Which hormone's bioassay is the inhibition of alpha amylase test?", answer: "Abscisic acid" },
        { prompt: "Which hormone is matched with antitranspirant?", answer: "Abscisic acid" },
      ],
      traps: [
        {
          title: "Mevalonic acid pairs GA with ABA, not with auxin",
          body: "Auxin comes from **tryptophan** and cytokinin is an **adenine** derivative. The two terpenoid hormones, **gibberellin and ABA**, share **mevalonic acid**.",
        },
        {
          title: "Skoog and Miller found cytokinin, not gibberellin",
          body: "Matches swap the scientists. **Yabuta and Sumiki: gibberellin. Skoog and Miller: cytokinin. Kogl and Smit: auxin.** Denny, Gane and Crocker all worked on **ethylene**.",
        },
      ],
    },
  ],
};
