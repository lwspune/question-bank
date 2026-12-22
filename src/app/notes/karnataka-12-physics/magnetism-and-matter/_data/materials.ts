import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_MM_MATERIALS_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties of Materials",
  title: "Magnetic Properties of Materials",
  oneLineDefinition:
    "A material is diamagnetic if its susceptibility χ is negative, paramagnetic if χ is small and positive, and ferromagnetic if χ is large and positive; diamagnetism is present in every substance but is masked wherever paramagnetism or ferromagnetism is present.",
  whyItMatters:
    "5 questions: the universal magnetic property of all substances, diamagnetism (MCQ, 2024), three properties of paramagnetic materials (3 marks, 2024), water as an example of a diamagnetic material (blank, 2025), and the differences between diamagnetic and ferromagnetic materials (3 marks, asked in both 2026 sittings). A difference earns its mark only when both sides are written.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kapmm-dia-everywhere",
      name: "Sorting materials by χ, and why diamagnetism is universal",
      intuition:
        "Every atom has electrons going round its nucleus, and a field always pushes those tiny current loops to oppose it. So every substance is a little diamagnetic. In most substances this effect is so small that a stronger one, paramagnetism or ferromagnetism, drowns it out. Where nothing drowns it, as in water or bismuth, the substance is called diamagnetic.",
      definition:
        "- **Diamagnetic:** χ negative, \\(-1 \\le \\chi < 0\\), so \\(0 \\le \\mu_r < 1\\) and \\(\\mu < \\mu_0\\). Moves from the stronger to the weaker part of a field: weakly repelled by a magnet.\n" +
        "- **Paramagnetic:** χ small and positive, μᵣ just above 1, \\(\\mu > \\mu_0\\). Weakly attracted.\n" +
        "- **Ferromagnetic:** χ much greater than 1, \\(\\mu_r \\gg 1\\) (over 1000), \\(\\mu \\gg \\mu_0\\). Strongly attracted.\n" +
        "- **Why diamagnetism:** in a diamagnetic atom the resultant magnetic moment is zero. A field slows the electrons whose orbital moment is along it and speeds up those opposite (Lenz's law), so a net moment appears OPPOSITE to the field.\n" +
        "- **Diamagnetism is present in all substances**, but it is weak and is masked by paramagnetism or ferromagnetism where those are present.\n" +
        "- Diamagnetic examples: bismuth, copper, lead, silicon, nitrogen (at STP), water and sodium chloride.\n" +
        "- A superconductor is a perfect diamagnet: χ = −1, μᵣ = 0, field lines completely expelled (the Meissner effect).",
      formula: {
        label: "Relative permeability from susceptibility",
        latex: "\\mu_r = 1 + \\chi",
      },
      authoredExample: {
        prompt:
          "Three samples have susceptibilities X: −0.9 × 10⁻⁵, Y: +2.1 × 10⁻⁵ and Z: 3500. Find the relative permeability of each and name its class.",
        steps: [
          "X: \\(\\mu_r = 1 - 0.000009 = 0.999991\\), less than 1: diamagnetic.",
          "Y: \\(\\mu_r = 1 + 0.000021 = 1.000021\\), just above 1: paramagnetic.",
          "Z: \\(\\mu_r = 1 + 3500 = 3501\\), far above 1: ferromagnetic.",
        ],
        answer: "X 0.999991 (diamagnetic); Y 1.000021 (paramagnetic); Z 3501 (ferromagnetic)",
      },
      selfCheckExample: {
        prompt:
          "A material has permeability 1.26 × 10⁻² T m A⁻¹. Find its relative permeability and name its class (μ₀ = 4π × 10⁻⁷ T m A⁻¹).",
        steps: [
          "\\(\\mu_r = \\dfrac{\\mu}{\\mu_0} = \\dfrac{1.26 \\times 10^{-2}}{1.257 \\times 10^{-6}} \\approx 1.0 \\times 10^{4}\\).",
          "μᵣ is far greater than 1, so the material is ferromagnetic.",
        ],
        answer: "μᵣ ≈ 1.0 × 10⁴; ferromagnetic",
      },
      practiceSet: [
        { prompt: "Name two diamagnetic substances other than water.", answer: "Any two of bismuth, copper, lead, silicon, nitrogen (at STP) and sodium chloride." },
        { prompt: "What is the name of the complete expulsion of magnetic field lines by a superconductor?", answer: "The Meissner effect." },
        { prompt: "Between what limits does the relative permeability of a diamagnetic material lie?", answer: "\\(0 \\le \\mu_r < 1\\)" },
      ],
      pyqExampleId: "589d4c83-4314-4830-a4a5-938d3fda896e",
      traps: [
        {
          title: "Non-magnetism chosen as the universal property",
          body: "No substance is untouched by a field. Every one is at least slightly diamagnetic, so the universal property is DIAMAGNETISM.",
        },
        {
          title: "Water called paramagnetic",
          body: "Water is diamagnetic: it is weakly repelled by a strong magnet. Oxygen (at STP) is the paramagnetic one, so read the name to the end.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapmm-para-traits",
      name: "Properties of paramagnetic materials",
      intuition:
        "Each atom of a paramagnet is a tiny magnet of its own, but heat keeps them tumbling in every direction, so on the whole they cancel. A strong field coaxes some of them to point its way, and the colder the sample, the more of them obey.",
      definition:
        "- The atoms (or ions or molecules) have a **permanent magnetic dipole moment**, but random thermal motion keeps them pointing every way: no net magnetisation without a field.\n" +
        "- In a strong enough field at low temperature the atomic moments line up along the field; the field lines are drawn into the sample.\n" +
        "- Raising the field or lowering the temperature raises the magnetisation, until it reaches **saturation**, when all the dipoles are lined up.\n" +
        "- χ and μᵣ depend on the material and on its temperature (older books state this as Curie's law, \\(\\chi \\propto \\dfrac{1}{T}\\)).\n" +
        "- For a \"three properties\" answer, write three separate rows of the table, each a full sentence.",
      table: {
        columns: ["Property", "Paramagnetic material"],
        rows: [
          {
            cells: ["Behaviour near a magnet", "Weakly magnetised along the field and weakly attracted"],
            noteAmber: "Board 2024 asked three properties of paramagnetic materials (3 marks).",
          },
          { cells: ["In a non-uniform field", "Moves from the weaker part to the stronger part"] },
          { cells: ["Field inside the sample", "Slightly increased, by about one part in 10⁵: lines drawn in"] },
          { cells: ["Susceptibility χ", "Small and positive"] },
          { cells: ["Relative permeability μᵣ", "Slightly greater than 1, so μ is slightly greater than μ₀"] },
          { cells: ["Effect of cooling", "Magnetisation in the same field increases"] },
          { cells: ["Examples", "Aluminium, sodium, calcium, oxygen (at STP), copper chloride"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two paramagnetic substances.", answer: "Any two of aluminium, sodium, calcium, oxygen (at STP) and copper chloride." },
        { prompt: "Why does a paramagnetic sample show no net magnetisation when there is no outside field?", answer: "Random thermal motion keeps its atomic moments pointing in all directions, so they cancel." },
        { prompt: "What is meant by saturation in a paramagnetic sample?", answer: "The state reached in a strong field at low temperature when all the atomic dipoles are lined up with the field, so the magnetisation cannot grow further." },
      ],
      pyqExampleId: "48cd6ca5-8ea1-43c3-a8eb-4ce8d3ffaccd",
      traps: [
        {
          title: "Strongly attracted written for a paramagnet",
          body: "A paramagnet is only WEAKLY attracted and its χ is small. Strong attraction and a very large χ belong to ferromagnets.",
        },
        {
          title: "Heating taken to raise the magnetisation",
          body: "Heat stirs the atomic moments into disorder, so a WARMER paramagnet is magnetised less in the same field. Cooling raises it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapmm-dia-vs-ferro",
      name: "Diamagnetic and ferromagnetic materials compared",
      intuition:
        "These two sit at opposite ends. A diamagnet's atoms carry no moment of their own and only push back weakly against a field. A ferromagnet's atoms not only carry moments, they team up into whole blocks pointing the same way, so a field can line up huge numbers of them at once.",
      definition:
        "- **Ferromagnetic:** the atomic moments line up with one another by themselves over regions called **domains**, about 1 mm across, each holding about 10¹¹ atoms.\n" +
        "- With no field the domains point at random; a field turns them along it and grows the ones already along it.\n" +
        "- **Hard ferromagnets** (alnico, lodestone) keep their magnetisation when the field is removed and make permanent magnets; **soft ferromagnets** (soft iron) lose it.\n" +
        "- At a high enough temperature a ferromagnet becomes a paramagnet, as its domains break up.\n" +
        "- For \"three differences\", take three rows of the table and write each as a pair: what the diamagnet does, then what the ferromagnet does.",
      table: {
        columns: ["Point", "Diamagnetic", "Ferromagnetic"],
        rows: [
          {
            cells: ["Magnetic moment of an atom", "Zero (resultant)", "Permanent, lined up in domains"],
            noteAmber: "Board 2026 asked these differences in both the March and April sittings.",
          },
          { cells: ["Near a magnet", "Weakly repelled", "Strongly attracted"] },
          { cells: ["In a non-uniform field", "Moves from the stronger to the weaker part", "Moves strongly towards the stronger part"] },
          { cells: ["Field lines", "Pushed out: field inside slightly reduced", "Highly concentrated: field inside greatly increased"] },
          { cells: ["Susceptibility χ", "Small and negative", "Large and positive"] },
          { cells: ["Relative permeability μᵣ", "From 0 up to just under 1", "Very large, over 1000"] },
          { cells: ["Domains", "None", "Present"] },
          { cells: ["Examples", "Bismuth, copper, lead, water", "Iron, cobalt, nickel, gadolinium"] },
        ],
      },
      practiceSet: [
        { prompt: "What is a domain in a ferromagnetic material?", answer: "A small region, about 1 mm across, in which all the atomic magnetic moments point in one direction." },
        { prompt: "Name one hard ferromagnetic material and one soft one.", answer: "Hard: alnico (or lodestone). Soft: soft iron." },
        { prompt: "What happens to a ferromagnet when it is heated to a high enough temperature?", answer: "Its domain structure breaks up and it becomes paramagnetic." },
      ],
      pyqExampleId: "e19749f1-6989-4ce1-9777-19149d561200",
      traps: [
        {
          title: "A difference with one side only",
          body: "\"Ferromagnets have domains\" is half a difference. Write the pair: diamagnetic materials have no domains, ferromagnetic materials have domains.",
        },
        {
          title: "μᵣ of a ferromagnet written as slightly more than 1",
          body: "Slightly more than 1 is the paramagnet. A ferromagnet's relative permeability is very large, over 1000.",
        },
      ],
    },
  ],
};
