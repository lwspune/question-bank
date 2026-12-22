import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_CIRCULATION_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "The Heart, Blood Vessels and Blood",
  oneLineDefinition:
    "The four-chambered human heart pumps blood through arteries, capillaries and veins; its right and left sides are kept apart so that oxygenated and deoxygenated blood do not mix, and haemoglobin in red blood corpuscles carries the oxygen.",
  whyItMatters:
    "3 questions. In 2024 the paper gave a scheme of blood circulation and asked the names of two vessels and which one has valves. In 2025 it asked the role of haemoglobin, with how plants get rid of wastes. In 2026 it asked a labelled section of the heart showing the septum and the right atrium.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslp-heart",
      name: "The four chambers and double circulation",
      intuition:
        "Picture a house with two flats, one on the right for stale blood and one on the left for fresh blood. Each flat has a small room upstairs that collects and a strong room downstairs that pushes out. A solid wall, the septum, keeps the two flats apart.",
      definition:
        "- The heart has **four chambers**: two thin-walled upper **atria** and two thick-walled lower **ventricles**. Ventricles pump blood to organs, so their walls are thicker.\n" +
        "- The **septum** is the wall that divides the right side of the heart from the left.\n" +
        "- **Right side:** deoxygenated blood from the body enters the **right atrium**, passes to the **right ventricle**, and is pumped to the **lungs**.\n" +
        "- **Left side:** oxygenated blood from the lungs enters the **left atrium**, passes to the **left ventricle**, and is pumped to the **body**.\n" +
        "- **Valves** stop blood flowing backwards when the atria or ventricles contract.\n" +
        "- Blood passes through the heart **twice** in each cycle: **double circulation**. Keeping the sides apart gives an efficient oxygen supply, which birds and mammals need to keep their body temperature constant.\n" +
        "- Fish have a **two-chambered** heart: blood goes to the gills and then straight to the body, passing the heart only once.\n" +
        "- In a drawing of the heart seen from the front, the right side of the heart is on the left of the page.",
      table: {
        columns: ["Chamber", "Receives blood from", "Sends blood to"],
        rows: [
          { cells: ["Right atrium", "Body (deoxygenated, via vena cava)", "Right ventricle"] },
          { cells: ["Right ventricle", "Right atrium", "Lungs (via pulmonary artery)"] },
          { cells: ["Left atrium", "Lungs (oxygenated, via pulmonary veins)", "Left ventricle"] },
          { cells: ["Left ventricle", "Left atrium", "Body (via aorta)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which chamber of the heart pumps oxygenated blood to the body?", answer: "The left ventricle" },
        { prompt: "Why do ventricles have thicker walls than atria?", answer: "They pump blood out to the lungs and other organs" },
        { prompt: "How many chambers does a fish heart have?", answer: "Two" },
      ],
      pyqExampleId: "d525e297-fae1-472d-89ce-2073b2b5866d",
      traps: [
        {
          title: "Right and left labelled from your own side",
          body: "A heart diagram is drawn as if the person faces you. The right atrium is on the LEFT of your drawing. Labelling it on the right side of the page loses the mark.",
        },
        {
          title: "Pulmonary artery said to carry oxygenated blood",
          body: "The pulmonary artery carries deoxygenated blood from the right ventricle to the lungs. It is an artery because it carries blood away from the heart, not because the blood is rich in oxygen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-vessels",
      name: "Arteries, veins and capillaries",
      intuition:
        "Arteries are the high-pressure pipes leaving the pump, so they are thick and elastic. Veins bring blood back at low pressure, so they are thinner and use valves to stop backflow. Capillaries are the thin taps where exchange happens.",
      definition:
        "- **Arteries** carry blood **away from the heart** to the organs. The blood comes out under high pressure, so arteries have **thick, elastic walls**.\n" +
        "- **Veins** bring blood **back to the heart**. The blood is no longer under pressure, so the walls are thinner, and veins have **valves** that keep blood flowing one way.\n" +
        "- **Capillaries** are the smallest vessels, with walls **one cell thick**. Materials pass between blood and cells across this wall.\n" +
        "- **Blood pressure** is much greater in arteries than in veins. Normal systolic pressure is about 120 mm of Hg and diastolic about 80 mm of Hg, measured with a sphygmomanometer.",
      table: {
        columns: ["Vessel", "Carries blood", "Wall", "Valves"],
        rows: [
          { cells: ["Artery", "Away from the heart", "Thick and elastic", "No"] },
          { cells: ["Vein", "Back to the heart", "Thinner", "Yes"] },
          { cells: ["Capillary", "Between arteries and veins, through tissues", "One cell thick", "No"] },
        ],
      },
      practiceSet: [
        { prompt: "Why do arteries have thick, elastic walls?", answer: "Blood leaves the heart under high pressure" },
        { prompt: "Across which vessels do materials pass between blood and body cells?", answer: "Capillaries" },
        { prompt: "Which instrument measures blood pressure?", answer: "A sphygmomanometer" },
      ],
      pyqExampleId: "aeaf1bac-302e-423c-86d0-3218ceeef7b7",
      traps: [
        {
          title: "Valves given to arteries",
          body: "Valves are in the veins (and in the heart). Arteries do not need them because the pumping pressure keeps blood moving forward.",
        },
        {
          title: "Naming a vessel by the colour of its blood",
          body: "Decide by direction: a vessel taking blood from the heart to the body parts is an artery, one bringing blood back to the heart is a vein.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-haemoglobin",
      name: "Blood, haemoglobin and lymph",
      intuition:
        "In a large body, oxygen would take years to diffuse from the lungs to the toes. Haemoglobin is a fast courier: it grabs oxygen in the lungs and drops it where tissues are short of it.",
      definition:
        "- **Blood** is a fluid connective tissue: a fluid **plasma** with cells suspended in it.\n" +
        "- **Plasma** carries food, carbon dioxide and nitrogenous wastes in dissolved form.\n" +
        "- **Red blood corpuscles** carry oxygen. They contain **haemoglobin**, the respiratory pigment, which has a **very high affinity for oxygen**: it takes oxygen from the air in the lungs and releases it to tissues that lack it.\n" +
        "- Carbon dioxide is more soluble in water than oxygen, so it is mostly carried **dissolved** in the blood.\n" +
        "- **Platelets** help blood clot at a wound, stopping loss of blood and of pressure.\n" +
        "- **Lymph** is a colourless fluid with less protein than plasma. It carries digested and absorbed fat from the intestine and drains extra fluid back into the blood.",
      table: {
        columns: ["Part of blood", "Job"],
        rows: [
          { cells: ["Plasma", "Carries food, carbon dioxide and nitrogenous wastes in dissolved form"] },
          { cells: ["Red blood corpuscles (haemoglobin)", "Carry oxygen from the lungs to the tissues"] },
          { cells: ["Platelets", "Help blood clot at a wound"] },
          { cells: ["Lymph", "Carries absorbed fat; returns extra tissue fluid to the blood"] },
        ],
      },
      practiceSet: [
        { prompt: "In which cells is haemoglobin found?", answer: "Red blood corpuscles" },
        { prompt: "How is most carbon dioxide carried in the blood?", answer: "Dissolved in the blood" },
        { prompt: "Which cells plug a leak in a blood vessel by helping blood to clot?", answer: "Platelets" },
      ],
      pyqExampleId: "5fd9589a-5eae-4d6e-8667-eb380d4a4e38",
      traps: [
        {
          title: "Haemoglobin said to carry all the carbon dioxide",
          body: "Haemoglobin's main job is carrying oxygen. Most carbon dioxide travels dissolved in the blood because it dissolves in water more easily than oxygen.",
        },
        {
          title: "Lymph called the same as plasma",
          body: "Lymph comes from plasma but is colourless and has less protein. It flows in lymph vessels, not in the blood vessels.",
        },
      ],
    },
  ],
};
