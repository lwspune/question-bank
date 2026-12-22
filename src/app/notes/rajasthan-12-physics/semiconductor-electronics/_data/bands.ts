import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_SE_BANDS_NOTE: SubtopicNote = {
  subtopicName: "Classification of Metals, Conductors and Semiconductors",
  title: "Metals, Semiconductors and Insulators: Resistivity and Band Gap",
  oneLineDefinition:
    "Solids are sorted two ways: by resistivity (metals about 10⁻⁸ to 10⁻² Ω m, semiconductors 10⁻⁵ to 10⁶ Ω m, insulators 10¹¹ to 10¹⁹ Ω m) and by the energy gap Eg between the valence and conduction bands (none in a metal, under 3 eV in a semiconductor, over 3 eV in an insulator).",
  whyItMatters:
    "3 questions, all from the 2025 and 2026 papers. 2025 set a blank on the resistivity range of semiconductors and a short answer that explains insulators and semiconductors through energy bands. 2026 set an MCQ that orders the band gaps of carbon, silicon and germanium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjpse-resistivity",
      name: "Sorting solids by resistivity",
      intuition:
        "Resistivity tells you how hard a material fights the flow of charge, whatever its length or thickness. Line every solid up by that number and three groups appear: metals that hardly resist, insulators that almost refuse, and semiconductors sitting in the middle.",
      definition:
        "- **Resistivity** \\(\\rho\\) is measured in \\(\\Omega\\) m; **conductivity** is its reciprocal, \\(\\sigma = \\dfrac{1}{\\rho}\\), measured in S m\\(^{-1}\\).\n" +
        "- **Metals:** very low resistivity, \\(\\rho \\sim 10^{-2}\\) to \\(10^{-8}\\ \\Omega\\) m.\n" +
        "- **Semiconductors:** in between, \\(\\rho \\sim 10^{-5}\\) to \\(10^{6}\\ \\Omega\\) m, so \\(\\sigma \\sim 10^{5}\\) to \\(10^{-6}\\) S m\\(^{-1}\\).\n" +
        "- **Insulators:** very high resistivity, \\(\\rho \\sim 10^{11}\\) to \\(10^{19}\\ \\Omega\\) m.\n" +
        "- The book gives these ranges as rough guides to the size of the numbers; some materials fall outside them.\n" +
        "- **Kinds of semiconductor:** elemental (Si, Ge); compound inorganic (CdS, GaAs, CdSe, InP); organic (anthracene, doped phthalocyanines); organic polymers (polypyrrole, polyaniline, polythiophene).",
      table: {
        columns: ["Class of solid", "Resistivity in Ω m", "Conductivity in S per m", "Examples"],
        rows: [
          { cells: ["Metal", "\\(10^{-2}\\) to \\(10^{-8}\\)", "\\(10^{2}\\) to \\(10^{8}\\)", "Copper, aluminium"] },
          {
            cells: ["Semiconductor", "\\(10^{-5}\\) to \\(10^{6}\\)", "\\(10^{5}\\) to \\(10^{-6}\\)", "Si, Ge, GaAs, CdS"],
            noteAmber: "Board 2025 asked this as a blank: from 10⁻⁵ Ω m to 10⁶ Ω m.",
          },
          { cells: ["Insulator", "\\(10^{11}\\) to \\(10^{19}\\)", "\\(10^{-11}\\) to \\(10^{-19}\\)", "Diamond, glass"] },
        ],
      },
      practiceSet: [
        { prompt: "A wire has a resistivity of \\(3 \\times 10^{-7}\\ \\Omega\\) m. Is it a metal, a semiconductor or an insulator?", answer: "A metal (below \\(10^{-5}\\ \\Omega\\) m, so it lies only in the metal range)" },
        { prompt: "A sample has a conductivity of 50 S m\\(^{-1}\\). Find its resistivity and name its class.", answer: "\\(\\rho = \\dfrac{1}{50} = 0.02\\ \\Omega\\) m, a semiconductor" },
        { prompt: "A plastic rod has a resistivity of \\(2 \\times 10^{14}\\ \\Omega\\) m. Which class does it belong to?", answer: "An insulator" },
        { prompt: "Name one organic polymer that is a semiconductor.", answer: "Polyaniline (or polypyrrole, polythiophene)" },
      ],
      pyqExampleId: "8c75defa-b83c-474e-8a80-3084c7fd16ad",
      traps: [
        {
          title: "Losing the minus sign in the range",
          body: "The semiconductor range starts at \\(10^{-5}\\) (a small number) and ends at \\(10^{6}\\) (a large one). Writing \\(10^{5}\\) to \\(10^{-6}\\) in the resistivity blank gives the conductivity range instead, and the mark is lost.",
        },
        {
          title: "Mixing up resistivity and conductivity",
          body: "A blank that says \\(\\Omega\\) m wants resistivity. Conductivity is \\(\\dfrac{1}{\\rho}\\) and its unit is S m\\(^{-1}\\), so its powers have the opposite signs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjpse-bandgap",
      name: "Valence band, conduction band and the band gap",
      intuition:
        "Think of a full bookshelf below an empty one. Books on the packed lower shelf cannot be moved around; a book can only be shifted once it is lifted to the empty shelf above. Electrons are the books, the lower shelf is the valence band, the upper shelf is the conduction band, and the height between the shelves is the energy gap.",
      definition:
        "- **Valence band:** the band of energy states filled by the valence electrons. A completely filled band cannot carry current.\n" +
        "- **Conduction band:** the band above it. An electron that reaches it moves freely and conducts.\n" +
        "- **Energy gap** \\(E_g\\): the gap between the top of the valence band and the bottom of the conduction band. No electron state exists inside it.\n" +
        "- **Metal:** the conduction band is partly filled, or the two bands overlap, so \\(E_g = 0\\) and plenty of electrons conduct.\n" +
        "- **Insulator:** \\(E_g > 3\\) eV. Thermal energy at room temperature cannot lift electrons across, so the conduction band stays empty.\n" +
        "- **Semiconductor:** \\(E_g < 3\\) eV. At room temperature a few electrons cross into the conduction band and leave holes behind, so it conducts a little. At 0 K it behaves as an insulator.\n" +
        "- **C, Si and Ge:** gaps of 5.4 eV, 1.1 eV and 0.7 eV. Their four bonding electrons lie in the second, third and fourth orbit, so they are held less and less tightly going down the group. Tin is also in group IV but has a gap of 0 eV, so it is a metal.",
      table: {
        columns: ["Solid", "Band picture", "Energy gap", "At room temperature"],
        rows: [
          { cells: ["Metal", "Bands overlap, or the conduction band is partly filled", "Zero", "Many free electrons, conducts well"] },
          {
            cells: ["Semiconductor", "Full valence band, nearly empty conduction band, small gap", "Under 3 eV: Si 1.1 eV, Ge 0.7 eV", "Some electrons cross the gap, conducts a little"],
            noteAmber: "Board 2025 asked you to explain insulators and semiconductors on the basis of energy bands.",
          },
          {
            cells: ["Insulator", "Full valence band, empty conduction band, wide gap", "Over 3 eV: diamond 5.4 eV", "No electron crosses, does not conduct"],
            noteAmber: "Board 2026 MCQ: the gaps of C, Si and Ge are in the order C greater than Si greater than Ge.",
          },
        ],
      },
      practiceSet: [
        { prompt: "A crystal has a band gap of 2.4 eV. Which class of solid is it, and why?", answer: "A semiconductor, because its gap is under 3 eV" },
        { prompt: "How many electrons sit in the conduction band of pure silicon at 0 K?", answer: "None" },
        { prompt: "In which orbit are the four bonding electrons of germanium?", answer: "The fourth orbit" },
        { prompt: "Why does tin conduct like a metal though it is in group IV?", answer: "Its energy gap is 0 eV" },
      ],
      pyqExampleId: "0c2b407f-fe18-4f69-85be-98f444067827",
      traps: [
        {
          title: "The gap order turned upside down",
          body: "Going down group IV the gap SHRINKS: diamond 5.4 eV, silicon 1.1 eV, germanium 0.7 eV. Carbon has the largest gap, germanium the smallest.",
        },
        {
          title: "Saying an insulator has no conduction band",
          body: "An insulator does have a conduction band. It is empty and too far above the valence band for electrons to reach. Write \"large gap\", not \"no band\".",
        },
        {
          title: "Leaving out the temperature",
          body: "A semiconductor conducts only because heat lifts some electrons across the gap. At 0 K it is an insulator. An energy band answer that never mentions temperature is incomplete.",
        },
      ],
    },
  ],
};
