import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_CE_THERAPEUTIC_NOTE: SubtopicNote = {
  subtopicName: "Therapeutic Action of Different Classes of Drugs",
  title: "Classes of Drugs: Antacids, Antipyretics, Tranquilizers, Antiseptics",
  oneLineDefinition:
    "Antacids such as Mg(OH)₂ neutralise stomach acid; antipyretics lower fever and analgesics relieve pain; tranquilizers such as luminal calm the mind; antiseptics (on living tissue) and disinfectants (on objects) kill microbes; isoniazid treats tuberculosis.",
  whyItMatters:
    "5 questions, all MCQs: one from 2023, two from 2024, one from 2025 and one from 2026. They ask the antacid (2023), what chloramine-T is and the hydrazine drug's disease (2024), the medicines that lower fever (2025), and the tranquilizer (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcce-drug-classes",
      name: "Antacids, antipyretics and tranquilizers",
      intuition:
        "Each class is named by the problem it fixes: anti-acid against excess acid, anti-pyretic against fever (pyr means fire), tranquilizer to make calm.",
      definition:
        "- **Antacids:** weak bases that neutralise excess stomach acid: **Mg(OH)₂**, Al(OH)₃, NaHCO₃. Ranitidine and cimetidine stop acid being made.\n" +
        "- **Antipyretics:** lower body temperature in fever: paracetamol, aspirin.\n" +
        "- **Analgesics:** relieve pain: aspirin (non-narcotic), morphine (narcotic).\n" +
        "- **Tranquilizers:** treat stress and anxiety; barbiturates such as veronal, amytal, nembutal, **luminal** and seconal; equanil; antidepressants such as iproniazid.\n" +
        "- **Antihistamines:** block allergy (brompheniramine, terfenadine).",
      table: {
        columns: ["Class", "Does what", "Example"],
        rows: [
          { cells: ["Antacid", "Neutralises stomach acid", "Mg(OH)₂"] },
          { cells: ["Antipyretic", "Lowers fever", "Paracetamol"] },
          { cells: ["Analgesic", "Relieves pain", "Aspirin, morphine"] },
          { cells: ["Tranquilizer", "Calms, induces sleep", "Luminal, equanil"] },
          { cells: ["Antihistamine", "Stops allergy", "Terfenadine"] },
        ],
      },
      practiceSet: [
        { prompt: "Which drug is both an analgesic and an antipyretic?", answer: "Aspirin" },
        { prompt: "Why is NaHCO₃ used as an antacid?", answer: "It is a weak base that neutralises excess acid" },
        { prompt: "Name a narcotic analgesic.", answer: "Morphine" },
      ],
      pyqExampleId: "f2f8276c-dcfc-44ee-8db0-1f95599f1dcf",
      traps: [
        {
          title: "Analgesic for a fever reducer",
          body: "Analgesics relieve PAIN; medicines that lower FEVER are antipyretics.",
        },
        {
          title: "Sulphadiazine as a tranquilizer",
          body: "Sulphadiazine is an antibacterial sulpha drug. Luminal, a barbiturate, is the tranquilizer.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcce-antimicrobials",
      name: "Antiseptics, disinfectants and antimicrobials",
      intuition:
        "Antiseptics and disinfectants both kill germs; the difference is where. An antiseptic is gentle enough for skin; a disinfectant is too harsh and is used on floors and instruments. Often the same chemical is either, depending on strength.",
      definition:
        "- **Antiseptics:** applied to living tissue (wounds, skin): dettol (chloroxylenol + terpineol), iodoform, boric acid, **chloramine-T**, tincture of iodine.\n" +
        "- **Disinfectants:** applied to non-living objects: phenol (1%), chlorine (0.2 to 0.4 ppm in water), SO₂.\n" +
        "- 0.2% phenol is an antiseptic, 1% a disinfectant.\n" +
        "- **Antibiotics:** penicillin, chloramphenicol. **Sulpha drugs:** sulphanilamide, sulphadiazine.\n" +
        "- **Tuberculosis:** isoniazid (isonicotinic acid **hydrazide**), streptomycin.",
      table: {
        columns: ["Substance", "Class"],
        rows: [
          { cells: ["Dettol, chloramine-T", "Antiseptic"] },
          { cells: ["1% phenol", "Disinfectant"] },
          { cells: ["Penicillin", "Antibiotic"] },
          { cells: ["Isoniazid", "Anti-tuberculosis drug"] },
        ],
      },
      practiceSet: [
        { prompt: "What strength of phenol is used as a disinfectant?", answer: "1%" },
        { prompt: "What are the two components of dettol?", answer: "Chloroxylenol and terpineol" },
        { prompt: "Which antibiotic was the first to be discovered?", answer: "Penicillin" },
      ],
      pyqExampleId: "0ab94563-604b-4b0e-9fc6-99c8cb8ed70b",
      traps: [
        {
          title: "Antiseptic and disinfectant as the same use",
          body: "Antiseptics are for LIVING tissue, disinfectants for objects. Phenol is an antiseptic at 0.2% but a disinfectant at 1%.",
        },
        {
          title: "Isoniazid for malaria",
          body: "The hydrazide drug isoniazid treats TUBERCULOSIS. Malaria is treated with quinine or chloroquine.",
        },
      ],
    },
  ],
};
