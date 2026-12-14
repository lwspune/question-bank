import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_CH_EVERYDAY_NOTE: SubtopicNote = {
  subtopicName: "Chemistry in Everyday Life",
  title: "Chemistry in Everyday Life",
  oneLineDefinition:
    "Fuels and wood spirit, natural and synthetic drugs, fire extinguishers, packing gas, DDT, dyes, plastics and fibres, natural rubber, terpenoids and green chemistry.",
  whyItMatters:
    "Fourteen questions in the bank, the biggest Chemistry page, and each one asks which substance does one everyday job.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscschev-fuels-drugs",
      name: "Fuels, drugs and household gases",
      intuition: "Each fuel, medicine and gas in these questions is matched to one job; learn the pairs.",
      definition:
        "- Coal burns cleaner when turned into **gas**. Natural gas is mainly **methane**.\n" +
        "- **Wood spirit** (wood grain alcohol) is **methanol**.\n" +
        "- **Morphine** is a natural drug from the poppy. **Paracetamol** is both analgesic (वेदनाशामक) and antipyretic.\n" +
        "- Fire extinguishers: \\(\\mathrm{CO_2}\\), BCF, chlorobromomethane, carbon tetrachloride.\n" +
        "- Chip bags are filled with **nitrogen** to stop oxidation.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Coal is made cleaner by converting it into", "Gaseous form"], pyqExampleId: "34961b9a-8efd-4723-a2ed-15328bfd055e" },
          { cells: ["Natural gas mainly consists of", "Methane"], pyqExampleId: "390acfd2-5ac5-43bf-8aef-1695f2819638" },
          { cells: ["Wood grain alcohol is", "Methanol"], pyqExampleId: "27210013-0ea8-420e-9619-15069872cd6f" },
          { cells: ["A natural drug", "Morphine"], pyqExampleId: "3a848612-de7b-421f-a5ab-d7ec2fda32c4" },
          { cells: ["Both analgesic and antipyretic", "Paracetamol only"], pyqExampleId: "775cff18-b997-457e-b0a2-203479e95ca4" },
          { cells: ["\\(\\mathrm{CO_2}\\) and BCF; CB and CTC: fire extinguishers?", "Both pairs"], pyqExampleId: "7a194fc1-d1e8-4081-a662-054c8b3280d8" },
          { cells: ["Gas flushed into bags of chips", "Nitrogen"], pyqExampleId: "b8224b82-c4f6-40af-a4d8-ab6691773efe" },
        ],
      },
      pyqExampleId: "775cff18-b997-457e-b0a2-203479e95ca4",
      selfCheckExample: {
        prompt: "Aspirin relieves headache and lowers fever. Into which two classes does it fall?",
        steps: ["A pain reliever is an analgesic.", "A fever reducer is an antipyretic."],
        answer: "Analgesic and antipyretic.",
      },
      practiceSet: [
        { prompt: "What is the main gas in natural gas?", answer: "Methane" },
        { prompt: "Which gas keeps chips from going stale in the packet?", answer: "Nitrogen" },
      ],
      traps: [
        {
          title: "Wood spirit is methanol",
          body: "Ethanol is grain or drinking alcohol. Alcohol from wood is **methanol**, which is poisonous.",
        },
        {
          title: "Penicillin does not lower fever",
          body: "Veronal is a sedative, Benadryl an antihistamine, penicillin an antibiotic. Only **paracetamol** is analgesic and antipyretic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscschev-materials",
      name: "Polymers, dyes and pesticides",
      intuition: "Many everyday materials are long chains of one small unit; the question names one and asks for the other.",
      definition:
        "- **Polyethylene** is the cheapest common food-packing film. Natural rubber is a polymer of **isoprene**.\n" +
        "- **Polyacrylonitrile** (acrylic) is the substitute for wool.\n" +
        "- **Indigo** and **alizarin** are both natural dyes.\n" +
        "- **DDT** kills mosquitoes and lice, is highly toxic to fish and is hard for animals to break down.\n" +
        "- Menthol and vitamin A are **terpenoids**.\n" +
        "- **Green chemistry** (हरित रसायन) uses non-toxic reagents and solvents to make environment-friendly products.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Most common and cheapest packing film", "Polyethylene"], pyqExampleId: "c1cd9ae0-cac5-41eb-846e-bc17d775932a" },
          { cells: ["Natural rubber is a polymer of", "Isoprene"], pyqExampleId: "658507a5-3b99-4edf-bcac-c1bda25c3256" },
          { cells: ["Substitute for wool in fibres", "Polyacrylonitrile"], pyqExampleId: "4c6b6225-23a2-49cd-96e4-c50089d0eb3a" },
          { cells: ["Indigo natural; alizarin synthetic", "(a) true, (b) false"], pyqExampleId: "2437b1dc-f850-455a-8058-d4b228f13720" },
          { cells: ["DDT against malaria and typhus, toxic to fish, not metabolised", "All four correct"], pyqExampleId: "beef8ebf-726a-410f-944e-2b4bad49ab70" },
          { cells: ["Terpenoids among menthol and vitamin A", "Both"], pyqExampleId: "51c4331e-8ade-4bb2-b55a-c2d1eb1b317a" },
          { cells: ["Green chemistry means", "Non-toxic reagents and solvents for eco-friendly products"], pyqExampleId: "2e5d41d0-95cc-4c43-9ab2-f176c1be7277" },
        ],
      },
      pyqExampleId: "658507a5-3b99-4edf-bcac-c1bda25c3256",
      selfCheckExample: {
        prompt: "What monomer is PVC made from?",
        steps: ["PVC is poly(vinyl chloride).", "Its repeating unit comes from one small molecule."],
        answer: "Vinyl chloride.",
      },
      practiceSet: [
        { prompt: "Which synthetic fibre replaces wool?", answer: "Polyacrylonitrile (acrylic)" },
        { prompt: "Is alizarin natural or synthetic?", answer: "Natural, from madder roots" },
      ],
      traps: [
        {
          title: "Alizarin is natural too",
          body: "Alizarin comes from the roots of madder. The statement calling it synthetic is false, so only (a) is true.",
        },
        {
          title: "Green chemistry is not about plants",
          body: "It does not mean using green plants or greenhouse gases. It means **non-toxic** reagents and solvents.",
        },
      ],
    },
  ],
};
