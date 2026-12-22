import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CAT_ATOMS_NOTE: SubtopicNote = {
  subtopicName: "Atoms and the Periodic Table",
  title: "Atoms and the Periodic Table: From Dalton to Group Families",
  oneLineDefinition:
    "How the idea of the atom grew from Dalton's solid ball to a nucleus with electrons in shells, who found each part and by which experiment, and how the periodic table sorts elements into families.",
  whyItMatters:
    "Eight questions in the bank, all marked easy: two on Dalton's atomic theory, four on the experiments that opened up the atom, and two on the group families of the periodic table. Each is one pairing of a scientist with a discovery, or an element with its group, so a clean table of pairs wins them in seconds.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcatat-dalton",
      name: "Dalton's atomic theory and what overturned it",
      intuition:
        "John Dalton pictured every atom as a tiny solid ball that could not be cut, with each element's balls all alike. Some of his ideas still stand, because chemistry still balances atoms in reactions. Others fell once scientists looked inside the atom and found smaller particles, and atoms of one element with different weights.",
      definition:
        "- **Dalton** published his atomic theory in **1808**. He also gave the idea of **atomic mass**: each element's atoms have their own relative mass, and he drew up the **first table of relative atomic masses**.\n" +
        "- **Postulates that still hold**: atoms are neither created nor destroyed in a chemical reaction (they keep their identity, which is the law of conservation of mass), and atoms join in **small whole-number ratios** to make compounds.\n" +
        "- **Postulates that fell**: atoms are **indivisible** (wrong, because the electron, proton and neutron were found inside them) and all atoms of one element have the **same mass** (wrong, because of **isotopes**, such as chlorine atoms of mass 35 and 37 units).\n" +
        "- **Isobars** show a third crack: atoms of **different** elements can share a mass, as argon and calcium atoms of mass 40 units do.\n" +
        "- **Speed move**: in a \"which postulate was proven wrong\" question, look for the word indivisible or identical. An option that states a modern fact, such as isotopes having different masses, is not a Dalton postulate at all.",
      table: {
        columns: ["Dalton's idea", "Verdict today", "What settled it"],
        rows: [
          { cells: ["All matter is made of indivisible atoms", "Wrong", "Electrons, protons and neutrons were found inside the atom"], pyqExampleId: "00011de9-15c2-4685-9764-726056fa5a5e" },
          { cells: ["Atoms of one element are identical in mass", "Wrong", "Isotopes: atoms of one element with different masses"] },
          { cells: ["Atoms of different elements have different masses", "Not always true", "Isobars: argon and calcium atoms can both weigh 40 units"] },
          { cells: ["Atoms are neither created nor destroyed in a reaction", "Still holds", "It is the law of conservation of mass"] },
          { cells: ["Atoms combine in small whole-number ratios", "Still holds", "Water always has two hydrogen atoms to one oxygen atom"] },
          { cells: ["Each element's atoms have their own relative mass", "Still used", "Dalton made the first table of relative atomic masses"], pyqExampleId: "432d5e88-36dd-4226-81b3-310138cb777a" },
        ],
      },
      pyqExampleId: "00011de9-15c2-4685-9764-726056fa5a5e",
      selfCheckExample: {
        prompt: "A sample of chlorine holds some atoms of mass 35 units and some of mass 37 units. Which postulate of Dalton's atomic theory does this break?",
        steps: [
          "Both kinds of atom are chlorine, so they belong to the same element.",
          "Dalton said all atoms of one element have the same mass. Two masses for one element are isotopes, which break that postulate.",
        ],
        answer: "The postulate that all atoms of an element are identical in mass.",
      },
      practiceSet: [
        { prompt: "Which postulate of Dalton's atomic theory is the same as the law of conservation of mass?", answer: "Atoms are neither created nor destroyed in a chemical reaction" },
        { prompt: "What are atoms of the same element that have different masses called?", answer: "Isotopes" },
        { prompt: "Which scientist drew up the first table of relative atomic masses?", answer: "John Dalton" },
        { prompt: "In which year did John Dalton publish his atomic theory?", answer: "1808" },
        { prompt: "What are atoms of different elements that have the same mass, such as argon and calcium atoms of mass 40 units, called?", answer: "Isobars" },
      ],
      traps: [
        {
          title: "Isotopes broke Dalton's theory; they are not part of it",
          body: "Dalton said every atom of an element has the **same** mass. \"Isotopes of an element have different masses\" is a **later** discovery that proved him wrong, so it can never be the answer to \"which Dalton postulate\".",
        },
        {
          title: "Whole-number ratios survived",
          body: "The idea that atoms combine in **small whole-number ratios** still holds. The postulate that fell first was that atoms are **indivisible**.",
        },
        {
          title: "Dalton gave atomic mass, not atomic number",
          body: "Dalton's table listed **relative atomic masses**. The **atomic number**, the count of protons, came long after his death, once the nucleus and the proton had been found.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcatat-inside",
      name: "Thomson, Rutherford, Bohr and the particles of the atom",
      intuition:
        "Each famous experiment of this story cracked open one more layer of the atom. Cathode rays showed a light negative particle. Gold foil showed that nearly all the mass sits in a tiny centre. Bohr then put the electrons on fixed tracks around that centre, and Chadwick found the last, chargeless particle hiding in it.",
      definition:
        "- **Electron**: found by **J.J. Thomson** in **1897** with **cathode rays** bent by electric and magnetic fields. He measured its **charge-to-mass ratio (e/m)**. **R.A. Millikan**'s **oil drop experiment** (1909) later measured its **charge**. Charge \\(-1\\), mass about \\(\\tfrac{1}{1836}\\) of a proton.\n" +
        "- **Thomson's model**: a ball of positive charge with electrons dotted through it, like raisins in a pudding (the plum pudding model).\n" +
        "- **Proton**: **E. Goldstein** saw **canal rays** (positive rays) in a discharge tube in 1886, which led to the proton. Charge \\(+1\\).\n" +
        "- **Nucleus**: **Ernest Rutherford** fired **alpha particles at thin gold foil** (the gold foil or alpha-scattering experiment). Most went straight through, some turned aside, and about one in 12,000 bounced back. So the atom is mostly **empty space**, with its positive charge and nearly all its mass in a tiny **nucleus**. This is his **nuclear model** (1911).\n" +
        "- **Bohr's model** (1913): **Niels Bohr** put the electrons in **fixed orbits (shells)** K, L, M, N, each of fixed energy, in which they give out no energy.\n" +
        "- **Neutron**: found by **James Chadwick** in **1932**. No charge, mass nearly that of a proton. Protons and neutrons together sit in the nucleus, and their total is the **mass number**; isotopes differ only in their number of neutrons.\n" +
        "- **Speed move**: match the experiment to its find. Cathode rays to the electron, oil drop to the electron's charge, canal rays to the proton, gold foil to the nucleus, Chadwick to the neutron.",
      table: {
        columns: ["Scientist", "Year", "Experiment or idea", "What it showed"],
        rows: [
          { cells: ["J.J. Thomson", "1897", "Cathode rays bent by electric and magnetic fields", "The electron, and its charge-to-mass ratio e/m"], pyqExampleId: "781fcb79-640c-43ce-9cda-6dc5f79daf6d" },
          { cells: ["E. Goldstein", "1886", "Canal rays in a discharge tube", "Positive particles, which led to the proton"] },
          { cells: ["R.A. Millikan", "1909", "Oil drop experiment", "The charge of one electron"] },
          { cells: ["Ernest Rutherford", "1911", "Alpha particles fired at thin gold foil", "A tiny, dense, positive nucleus in a mostly empty atom"], pyqExampleId: "e472e06f-24aa-4295-9fbf-e0d744fd6819" },
          { cells: ["Niels Bohr", "1913", "Fixed orbits of fixed energy", "Electrons move in shells without losing energy"] },
          { cells: ["James Chadwick", "1932", "Alpha particles striking beryllium", "The neutron, a particle with no charge"] },
        ],
      },
      pyqExampleId: "b6a75c64-afdf-47f7-862b-60beea07d863",
      selfCheckExample: {
        prompt: "One particle of the atom has almost the same mass as a proton but carries no charge. Name the particle, the scientist who found it and the year.",
        steps: [
          "The electron is negative and very light, and the proton is positive, so neither fits.",
          "The neutral particle with about a proton's mass is the neutron, found by James Chadwick in 1932.",
        ],
        answer: "The neutron, found by James Chadwick in 1932.",
      },
      practiceSet: [
        { prompt: "Which experiment measured the charge of a single electron?", answer: "Millikan's oil drop experiment" },
        { prompt: "Which rays, seen in a discharge tube, led to the discovery of the proton?", answer: "Canal rays" },
        { prompt: "Which model of the atom showed electrons dotted through a ball of positive charge?", answer: "Thomson's plum pudding model" },
        { prompt: "Which scientist said electrons move around the nucleus in fixed shells of fixed energy?", answer: "Niels Bohr" },
        { prompt: "What charge does the nucleus of an atom carry?", answer: "Positive" },
      ],
      traps: [
        {
          title: "Cathode rays found the electron, gold foil the nucleus",
          body: "**Thomson's cathode rays** gave the **electron**. **Rutherford's gold foil** gave the **nucleus**. Options often pair each scientist with the other's experiment.",
        },
        {
          title: "Thomson measured e/m; Millikan measured e",
          body: "The **ratio** of charge to mass came from **Thomson** in 1897. The **charge** alone came from **Millikan's oil drop** experiment.",
        },
        {
          title: "The nuclear model is Rutherford's, not Bohr's",
          body: "**Rutherford** proposed the nucleus with electrons around it. **Bohr** kept that nucleus and added **fixed shells** for the electrons.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcatat-groups",
      name: "Group families of the periodic table",
      intuition:
        "The modern periodic table lines up the elements by atomic number, and every column is a family. Elements in one column have the same number of electrons in their outer shell, so they behave alike. Learn the family names and a few members, and most group questions answer themselves.",
      definition:
        "- The modern periodic table has **18 groups** (columns) and **7 periods** (rows), arranged by **atomic number**.\n" +
        "- Elements in one **group** have the same number of **outer (valence) electrons**, so they react in similar ways.\n" +
        "- **Group 17, the halogens**: fluorine, chlorine, bromine, iodine, astatine. At room temperature **fluorine and chlorine are gases**, **bromine is a liquid** (the only non-metal liquid) and **iodine and astatine are solids**.\n" +
        "- **Group 18, the noble gases**: helium, neon, argon, krypton, xenon, radon. Their outer shell is full (two electrons in helium, eight in the rest), so they hardly react. All are gases.\n" +
        "- **Group 16** holds oxygen and sulphur: oxygen is a gas but a reactive one, not a noble gas.\n" +
        "- **Speed move**: name the group first, then check the state. Five of the six noble gases end in \"-on\" (helium does not), but so do boron, carbon and silicon, which are not gases at all. Use the ending only to shortlist, then check the list.",
      table: {
        columns: ["Group", "Family name", "Members", "Remember"],
        rows: [
          { cells: ["1", "Alkali metals", "Lithium, sodium, potassium, rubidium, caesium, francium", "Soft, very reactive metals; hydrogen sits above them but is not one"] },
          { cells: ["2", "Alkaline earth metals", "Beryllium, magnesium, calcium, strontium, barium, radium", "Two outer electrons"] },
          { cells: ["15", "Nitrogen family", "Nitrogen, phosphorus, arsenic, antimony, bismuth", "Five outer electrons"] },
          { cells: ["16", "Oxygen family (chalcogens)", "Oxygen, sulphur, selenium, tellurium, polonium", "Six outer electrons; oxygen is a reactive gas"] },
          { cells: ["17", "Halogens", "Fluorine, chlorine, bromine, iodine, astatine", "Fluorine and chlorine gases, bromine liquid, iodine and astatine solid"] },
          { cells: ["18", "Noble gases", "Helium, neon, argon, krypton, xenon, radon", "Full outer shell; all gases that hardly react"], pyqExampleId: "f45af38c-aa45-4e68-932a-b49383255530" },
        ],
      },
      pyqExampleId: "c317ecf3-8c14-4e61-ae85-6ad372c097b1",
      selfCheckExample: {
        prompt: "An element has eight electrons in its outer shell and almost never takes part in chemical reactions. To which group and family of the periodic table does it belong?",
        steps: [
          "Eight outer electrons make a full outer shell, which is why the element does not react.",
          "Full outer shells belong to Group 18, the noble gases.",
        ],
        answer: "Group 18, the noble gases.",
      },
      practiceSet: [
        { prompt: "Name the only non-metal element that is a liquid under ordinary conditions.", answer: "Bromine" },
        { prompt: "What is the family name of Group 1 elements such as sodium and potassium?", answer: "Alkali metals" },
        { prompt: "In which group of the periodic table does oxygen sit?", answer: "Group 16" },
        { prompt: "Which noble gas has only two electrons in its outer shell?", answer: "Helium" },
        { prompt: "How many groups does the modern periodic table have?", answer: "18" },
      ],
      traps: [
        {
          title: "Ending in -on does not make a noble gas",
          body: "Neon, argon, krypton, xenon and radon end in \"-on\", but **boron, carbon and silicon** do too and are solids. **Helium** is a noble gas without the ending.",
        },
        {
          title: "Not every halogen is a gas",
          body: "Only **fluorine and chlorine** are gases at room temperature. **Bromine** is a liquid, and **iodine** and **astatine** are solids.",
        },
        {
          title: "Oxygen is a gas but not a noble gas",
          body: "Oxygen sits in **Group 16** and reacts readily. The noble gases are the **Group 18** elements, from helium to radon.",
        },
        {
          title: "Hydrogen is not an alkali metal",
          body: "Hydrogen is placed at the top of **Group 1**, but it is a **gas** and a **non-metal**. The alkali metals start with **lithium**.",
        },
      ],
    },
  ],
};
