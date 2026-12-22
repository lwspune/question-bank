import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_AP_COMMERCIAL_NOTE: SubtopicNote = {
  subtopicName: "Some Commercially Important Alcohols",
  title: "Methanol and Ethanol: Wood Spirit, Fermentation and Denatured Alcohol",
  oneLineDefinition:
    "Methanol, once distilled from wood and so called wood spirit, is now made from CO and H₂ over ZnO-Cr₂O₃; ethanol comes from fermenting sugars with yeast, and commercial ethanol is denatured with copper sulphate and pyridine.",
  whyItMatters:
    "1 question, from 2026: a half-mark MCQ asked which compound is wood spirit. The 2025 paper also asked the boiling point of methanol as a blank, a row kept on the Alcohols and Phenols page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcap-two-alcohols",
      name: "Methanol and ethanol side by side",
      intuition:
        "The book gives each of the two alcohols a short life story: where it came from, how it is made now, what it boils at, what it is used for and why it can harm you. A one-mark question picks one line from that story, so learn them as a pair.",
      definition:
        "- **Methanol, CH₃OH:** called **wood spirit** because it was first made by the destructive distillation of wood. Today most of it comes from catalytic hydrogenation of carbon monoxide at high pressure and temperature over a ZnO-Cr₂O₃ catalyst.\n" +
        "- Methanol is a colourless liquid boiling at 337 K, highly poisonous: a small amount drunk can cause blindness and a large amount death. It is a solvent for paints and varnishes and is used chiefly to make formaldehyde.\n" +
        "- **Ethanol, C₂H₅OH:** made by fermentation. The enzyme invertase turns the sugar of molasses, sugarcane or grapes into glucose and fructose; zymase, found in yeast, ferments these to ethanol and CO₂. Zymase stops working once the alcohol passes about 14 percent.\n" +
        "- If air gets into the fermentation mixture, oxygen turns the ethanol into ethanoic acid and spoils the taste.\n" +
        "- Ethanol boils at 351 K and is a solvent in the paint industry. Commercial alcohol is **denatured** (made unfit to drink) by adding copper sulphate for colour and pyridine for a foul smell.\n" +
        "- **Methanol poisoning:** in the body methanol is oxidised to methanal and then methanoic acid. The patient is given dilute ethanol by intravenous infusion, which keeps the enzyme busy while the kidneys pass the methanol out.",
      table: {
        columns: ["Point", "Methanol", "Ethanol"],
        rows: [
          { cells: ["Other name", "Wood spirit", "Ethyl alcohol"] },
          { cells: ["Made today from", "CO and H₂ over ZnO-Cr₂O₃", "Sugars fermented by invertase and zymase"] },
          { cells: ["Boiling point", "337 K", "351 K"] },
          { cells: ["Main use", "Making formaldehyde; solvent for paints", "Solvent in paints; making carbon compounds"] },
          { cells: ["Harm", "Blindness, even death", "Commercial grade denatured to stop drinking"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which boils higher, methanol or ethanol, and by how many kelvin?",
        steps: [
          "Methanol boils at 337 K and ethanol at 351 K.",
          "The larger molecule has stronger van der Waals forces: 351 K minus 337 K is 14 K.",
        ],
        answer: "Ethanol, by 14 K",
      },
      practiceSet: [
        { prompt: "Name the enzyme in yeast that ferments glucose to ethanol.", answer: "Zymase" },
        { prompt: "Which two substances are added to make commercial ethanol unfit to drink?", answer: "Copper sulphate (colour) and pyridine (foul smell)" },
        { prompt: "Why is a patient poisoned with methanol given dilute ethanol?", answer: "Ethanol keeps the oxidising enzyme busy, so the kidneys have time to pass out the methanol" },
        { prompt: "Over which catalyst is carbon monoxide hydrogenated to give methanol today?", answer: "ZnO-Cr₂O₃, at high pressure and temperature" },
      ],
      pyqExampleId: "a83a1d1b-31bb-4d7d-ad18-cce1dfead0fa",
      traps: [
        {
          title: "Wood spirit taken as ethanol or acetone",
          body: "Wood spirit is METHANOL, named for its old source, the destructive distillation of wood. Ethanol comes from fermenting sugars.",
        },
        {
          title: "The two boiling points mixed up",
          body: "Methanol, the smaller molecule, boils lower at 337 K; ethanol boils at 351 K. A blank asking either one wants the number with K.",
        },
      ],
    },
  ],
};
