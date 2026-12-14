import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_PH_NUCLEAR_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Physics and Radiation",
  title: "Nuclear Physics and Radiation",
  oneLineDefinition:
    "Who discovered radioactivity and its unit, alpha, beta and gamma rays, X-rays and radio waves, nuclear fission, thermal neutrons and India's first reactors.",
  whyItMatters:
    "Fourteen questions in the bank, four of them on gamma rays or alpha particles. Learn what each ray is, its charge and one use, and the questions answer themselves.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgphnu-radioactivity",
      name: "Radioactivity and its rays",
      intuition:
        "An unstable nucleus throws out a helium nucleus, an electron or a burst of light; the two charged ones bend in a magnetic field and the light does not.",
      definition:
        "- Radioactivity (किरणोत्सार) was discovered by **Henri Becquerel** in 1896.\n" +
        "- Its SI unit is the **becquerel**; the older unit is the **curie**.\n" +
        "- **Alpha**: a helium nucleus. Emitting one lowers the **atomic number by 2** and the **mass number by 4**.\n" +
        "- **Beta**: an electron. **Gamma**: a high-energy photon with **no charge**, so a magnetic field does not bend it.\n" +
        "- **Gamma irradiation** stops potatoes and onions from sprouting.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Discovered radioactivity", "Henri Becquerel"], pyqExampleId: "b2beeddb-f5b7-44aa-9d35-f367d3af1f8a" },
          { cells: ["SI unit of radioactivity", "Becquerel"], pyqExampleId: "959bfa57-16ea-4480-8a73-0573cd5d05e8" },
          { cells: ["Alpha, beta, unit, gamma", "Helium nucleus, electron, curie, high-energy photon"], pyqExampleId: "6e014165-fd46-4e07-ac50-c248de6837b9" },
          { cells: ["Alpha emission changes", "Atomic number −2, mass number −4"], pyqExampleId: "8bb6596f-6c8d-4c1d-9ef2-0682dcfd6058" },
          { cells: ["Rays not bent by a magnetic field", "Gamma rays"], pyqExampleId: "d2855615-56fb-4514-a519-fec9465cda6c" },
          { cells: ["Radiation that stops sprouting of potatoes", "Gamma"], pyqExampleId: "27a2e3b8-7f1b-45e6-b7cc-4a18b57b3e93" },
        ],
      },
      pyqExampleId: "8bb6596f-6c8d-4c1d-9ef2-0682dcfd6058",
      selfCheckExample: {
        prompt: "Uranium-238 (atomic number 92) emits one alpha particle. What are the new atomic and mass numbers?",
        steps: ["Alpha takes away 2 protons and 2 neutrons.", "Atomic number \\(92 - 2 = 90\\); mass number \\(238 - 4 = 234\\)."],
        answer: "Atomic number 90, mass number 234.",
      },
      practiceSet: [
        { prompt: "Which ray is an electron?", answer: "Beta" },
        { prompt: "Who discovered radioactivity?", answer: "Henri Becquerel" },
      ],
      traps: [
        {
          title: "Becquerel discovered it, the Curies studied it",
          body: "**Marie Curie** and **Rutherford** worked on radioactivity later. The discoverer is **Becquerel**, and the SI unit carries his name; the curie is the older unit.",
        },
        {
          title: "2 off the atomic number, 4 off the mass",
          body: "An alpha particle has 2 protons and mass 4. Options that swap the numbers, or take 4 off both, are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphnu-xrays",
      name: "X-rays and radio waves",
      intuition:
        "X-rays and radio waves are both electromagnetic waves, the same kind of thing as light, only with very different wavelengths.",
      definition:
        "- **X-rays** (क्ष-किरण) are **electromagnetic waves** of **very short wavelength**.\n" +
        "- They carry **no charge**, so electric and magnetic fields **do not deflect** them.\n" +
        "- Every electromagnetic wave, radio waves included, travels at **the speed of light** in a vacuum.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["X-rays: EM waves, short wavelength, charged, deflected", "True, true, false, false"], pyqExampleId: "c11fc24f-4ea6-4df1-a830-58728916761d" },
          { cells: ["Velocity of radio waves", "Same as the velocity of light"], pyqExampleId: "9a5b0a07-0c65-4fcf-bbb9-518f2bbf3dc1" },
        ],
      },
      pyqExampleId: "c11fc24f-4ea6-4df1-a830-58728916761d",
      selfCheckExample: {
        prompt: "Do microwaves travel faster, slower or at the same speed as light in a vacuum?",
        steps: ["Microwaves are electromagnetic waves.", "All electromagnetic waves travel at the speed of light."],
        answer: "At the same speed.",
      },
      practiceSet: [{ prompt: "Are X-rays bent by a magnetic field?", answer: "No, they carry no charge" }],
      traps: [
        {
          title: "X-rays are not charged",
          body: "Cathode rays are electrons, but **X-rays** are electromagnetic waves with no charge. A statement giving them a negative charge is false.",
        },
        {
          title: "Radio waves are not slower",
          body: "A long wavelength does not mean a lower speed. Radio waves travel **as fast as light**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgphnu-fission",
      name: "Fission and reactors",
      intuition:
        "A neutron splits a heavy nucleus, the split releases energy and more neutrons, and those neutrons split more nuclei.",
      definition:
        "- In **fission** (विखंडन) a heavy nucleus such as **uranium** splits, releasing **a large amount of energy** and neutrons that cause a **chain reaction**.\n" +
        "- The energy of a mass of **1 u is about 931 MeV**.\n" +
        "- A neutron of about **0.025 eV** is a **thermal neutron**.\n" +
        "- **Apsara** (Trombay, 1956) was India's, and Maharashtra's, **first nuclear reactor**. **Apsara, Dhruva and Kamini** are reactors; **Aryabhatta** is India's first satellite.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Four statements on fission", "All four true"], pyqExampleId: "782462aa-39e6-4195-8c4d-6e267100ce08" },
          { cells: ["Energy equivalent of 1 u", "931 MeV"], pyqExampleId: "62dce68e-bb67-4825-af61-93d0dafd8a61" },
          { cells: ["Neutron with energy 0.025 eV", "Thermal neutron"], pyqExampleId: "f7c53fa8-53d6-46de-9874-df836d828310" },
          { cells: ["First nuclear reactor in Maharashtra", "Apsara"], pyqExampleId: "9db3a5ce-760d-4778-8217-f46ce7f430b2" },
          { cells: ["Odd one: Apsara, Aryabhatta, Dhruva, Kamini", "Aryabhatta, a satellite"], pyqExampleId: "2b681b77-4457-4f8d-8e47-b8849bf624ba" },
        ],
      },
      pyqExampleId: "782462aa-39e6-4195-8c4d-6e267100ce08",
      selfCheckExample: {
        prompt: "In a reactor, what keeps fission going after the first nucleus splits?",
        steps: ["Each split releases two or three neutrons.", "Those neutrons split more nuclei."],
        answer: "A chain reaction driven by the released neutrons.",
      },
      practiceSet: [
        { prompt: "Which was the first nuclear reactor at Trombay?", answer: "Apsara" },
        { prompt: "About how much energy is the mass of 1 u?", answer: "931 MeV" },
      ],
      traps: [
        {
          title: "Apsara came first",
          body: "**Cyrus, Dhruva and Purnima** were built at Trombay after **Apsara**. Only Apsara is the first.",
        },
        {
          title: "Thermal, not just slow",
          body: "A 0.025 eV neutron is slow, but its exact name is **thermal**. The option slow neutron is the looser term, and the answer is thermal.",
        },
      ],
    },
  ],
};
