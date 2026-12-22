import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_MM_SUBSTANCES_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Properties of Materials",
  title: "Magnetic Properties of Materials",
  oneLineDefinition:
    "A material is diamagnetic if its susceptibility χ is negative, paramagnetic if χ is small and positive, and ferromagnetic if χ is large and positive; diamagnets are weakly repelled, paramagnets weakly attracted and ferromagnets strongly attracted by a magnet.",
  whyItMatters:
    "2 questions, both from MP Board papers: a blank asking the name for substances with a negative magnetic susceptibility (2024), and two differences between diamagnetic and paramagnetic substances (2026, a written OR). A difference is marked only when you state both sides of it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppmm-chi-sign",
      name: "Sorting a material by the sign and size of χ",
      intuition:
        "Put a sample in a magnetic field and ask one question: does it make the field inside a little weaker, a little stronger, or very much stronger? The answer is the sign and size of its susceptibility, and that one number names the class.",
      definition:
        "- **Diamagnetic:** χ negative (about \\(-10^{-5}\\)), so \\(0 \\le \\mu_r < 1\\) and \\(\\mu < \\mu_0\\). M points opposite to H.\n" +
        "- **Paramagnetic:** χ small and positive (about \\(+10^{-5}\\)), so μᵣ is just above 1 and \\(\\mu > \\mu_0\\).\n" +
        "- **Ferromagnetic:** χ very large and positive, so \\(\\mu_r \\gg 1\\) (over 1000) and \\(\\mu \\gg \\mu_0\\).\n" +
        "- **Perfect diamagnet:** a superconductor (a metal cooled to very low temperature) has \\(\\chi = -1\\) and \\(\\mu_r = 0\\): it pushes the field lines out completely. This is the **Meissner effect**.\n" +
        "- Diamagnetism is present in all substances, but it is so weak that paramagnetism or ferromagnetism hides it where those are present.",
      formula: {
        label: "Relative permeability from susceptibility",
        latex: "\\mu_r = 1 + \\chi",
      },
      authoredExample: {
        prompt:
          "Three samples have susceptibilities P: −1.6 × 10⁻⁵, Q: +4.0 × 10⁻⁵ and R: 1500. Find the relative permeability of each and name its class.",
        steps: [
          "P: \\(\\mu_r = 1 - 0.000016 = 0.999984\\), less than 1: diamagnetic.",
          "Q: \\(\\mu_r = 1 + 0.00004 = 1.00004\\), just above 1: paramagnetic.",
          "R: \\(\\mu_r = 1 + 1500 = 1501\\), far above 1: ferromagnetic.",
        ],
        answer: "P 0.999984 (diamagnetic); Q 1.00004 (paramagnetic); R 1501 (ferromagnetic)",
      },
      selfCheckExample: {
        prompt: "A superconductor has susceptibility −1. Find its relative permeability and say what happens to magnetic field lines near it.",
        steps: ["\\(\\mu_r = 1 + (-1) = 0\\).", "The field inside is zero: the field lines are pushed out of it completely (the Meissner effect)."],
        answer: "μᵣ = 0; the field lines are expelled",
      },
      practiceSet: [
        { prompt: "Is the permeability μ of a paramagnetic substance greater or less than μ₀?", answer: "Greater, though only slightly." },
        { prompt: "What is the name of the complete expulsion of field lines by a superconductor?", answer: "The Meissner effect." },
        { prompt: "What are the sign and size of the susceptibility of a ferromagnetic substance?", answer: "Positive and very large." },
      ],
      pyqExampleId: "2010e066-362a-4f9e-a7c1-842c2cf429e2",
      traps: [
        {
          title: "Negative μᵣ for a diamagnet",
          body: "Only χ is negative. μᵣ = 1 + χ stays between 0 and 1 for every diamagnet; it never goes below zero.",
        },
        {
          title: "Diamagnetic read as non-magnetic",
          body: "Diamagnetism is present in all substances. A diamagnet is not untouched by a magnet: it is weakly repelled.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppmm-three-classes",
      name: "Diamagnetic, paramagnetic and ferromagnetic substances compared",
      intuition:
        "Electrons going round in an atom act like tiny current loops. In some atoms those loops cancel; in others they leave each atom with a small magnet of its own. What those tiny magnets do in a field, cancel, turn a little, or line up together in large blocks, decides how the material behaves.",
      definition:
        "- **Diamagnetic:** the atom's resultant magnetic moment is zero. A field speeds up some orbiting electrons and slows others (Lenz's law), giving a net moment **opposite** to the field, hence repulsion.\n" +
        "- **Paramagnetic:** each atom has a permanent magnetic moment, but random thermal motion keeps them pointing every way. A strong field at a low temperature lines them up with it. Raising the field or lowering the temperature raises the magnetisation.\n" +
        "- **Ferromagnetic:** the atoms' moments line up by themselves over regions called **domains** (about 1 mm across). A field turns the domains and grows the ones along it. A ferromagnet becomes a paramagnet at a high enough temperature.\n" +
        "- **Hard ferromagnets** (alnico, lodestone) keep their magnetisation and make permanent magnets; **soft ferromagnets** (soft iron) lose it when the field is removed.\n" +
        "- For a \"write two differences\" answer, pick two rows of the table and write each as a pair: what one class does, then what the other does.",
      table: {
        columns: ["Point", "Diamagnetic", "Paramagnetic", "Ferromagnetic"],
        rows: [
          {
            cells: ["Magnetic moment of an atom", "Zero", "Permanent, but randomly pointed", "Permanent, lined up in domains"],
            noteAmber: "Board 2026 asked two differences between diamagnetic and paramagnetic substances.",
          },
          { cells: ["Near a magnet", "Weakly repelled", "Weakly attracted", "Strongly attracted"] },
          { cells: ["In a non-uniform field it moves", "From the stronger to the weaker part", "From the weaker to the stronger part", "Strongly towards the stronger part"] },
          { cells: ["Field inside the sample", "Slightly reduced: lines pushed out", "Slightly increased: lines drawn in", "Greatly increased: lines highly concentrated"] },
          { cells: ["Susceptibility χ", "Small, negative", "Small, positive", "Very large, positive"] },
          { cells: ["Relative permeability μᵣ", "Slightly less than 1", "Slightly more than 1", "Much more than 1"] },
          { cells: ["Examples", "Bismuth, copper, lead, water", "Aluminium, sodium, calcium, oxygen", "Iron, cobalt, nickel, gadolinium"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two diamagnetic substances.", answer: "Any two of bismuth, copper, lead, silicon, water and sodium chloride." },
        { prompt: "What happens to the magnetisation of a paramagnetic sample when it is cooled in the same field?", answer: "It increases, because thermal motion disturbs the lining up of the atomic moments less." },
        { prompt: "What are domains in a ferromagnetic material?", answer: "Small regions in which the atomic magnetic moments are all lined up in one direction." },
      ],
      pyqExampleId: "289f2b77-8b6d-46aa-ae81-178aca8ed1f6",
      traps: [
        {
          title: "A difference with one side only",
          body: "\"Diamagnetic substances are repelled\" is half a difference. Write the pair: diamagnetic are weakly repelled, paramagnetic are weakly attracted.",
        },
        {
          title: "Copper taken as paramagnetic",
          body: "Copper is diamagnetic. It is copper chloride that is paramagnetic, so read the name in an option to the end.",
        },
      ],
    },
  ],
};
