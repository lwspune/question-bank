import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_IA_PAINTING_NOTE: SubtopicNote = {
  subtopicName: "Painting, Sculpture and Heritage",
  title: "Painting, Sculpture and Heritage",
  oneLineDefinition:
    "India's cave and folk painting, its court painters, its schools of sculpture and the monuments each dynasty left, as UCEED shows them in pictures.",
  whyItMatters:
    "This page has 9 questions, from 2015 to 2026, 5 of them MODERATE and 2 HARD. Most show pictures and ask where they come from, so learn what each tradition looks like, not just its name.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uceia-wall-painting",
      name: "Cave, rock and folk painting",
      intuition:
        "Each painting tradition has a look you can spot in a second: its colours, how it draws people, and what surface it is on. A question shows the picture and expects you to name the tradition or the place.",
      definition:
        "- **Bhimbetka** (Madhya Pradesh): prehistoric **rock shelters**; simple outlines of animals, hunters and dancers in red and white.\n" +
        "- **Ajanta** (Maharashtra): Buddhist cave murals of the Jataka tales; graceful figures with fine jewellery, flowing outlines, earth colours; ceilings with lotus rosettes, animals and birds among scrolls.\n" +
        "- **Ellora** (Maharashtra): caves of three faiths, Hindu, Buddhist and Jain; paintings of Hindu gods in red and brown, alongside great rock-cut sculpture such as the **Kailasa** temple.\n" +
        "- **Sittanavasal** (Tamil Nadu): a Jain cave whose ceiling shows a lotus pond with people, fish and birds.\n" +
        "- **Folk and tribal traditions:** **Madhubani** (Bihar), dense line work filling every space; **Gond** (Madhya Pradesh), animals filled with dots and dashes; **Pattachitra** (Odisha), cloth scrolls with bold borders; **Kalighat** (Bengal), sweeping brush lines; **Phad** (Rajasthan), long scroll narratives.",
      table: {
        columns: ["Tradition", "Where", "How to recognise it"],
        rows: [
          { cells: ["Bhimbetka", "Madhya Pradesh", "Prehistoric red outlines of animals on rock"] },
          { cells: ["Ajanta", "Maharashtra", "Buddhist murals, graceful jewelled figures"] },
          { cells: ["Sittanavasal", "Tamil Nadu", "Jain lotus pond on a cave ceiling"] },
          { cells: ["Madhubani", "Bihar", "Line work filling every space"] },
          { cells: ["Gond", "Madhya Pradesh", "Animals filled with dots and dashes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A picture shows simple red outlines of deer and men with bows, painted directly on the rough face of a rock. Which site is it most likely from?",
        steps: ["Plain red outlines of animals and hunters on bare rock are prehistoric rock art."],
        answer: "Bhimbetka",
      },
      practiceSet: [
        { prompt: "Which cave site has caves of three faiths, Hindu, Buddhist and Jain?", answer: "Ellora" },
        { prompt: "Which state is Madhubani painting from?", answer: "Bihar" },
        { prompt: "The Jain cave painting of a lotus pond on a ceiling is at which site?", answer: "Sittanavasal, Tamil Nadu" },
      ],
      pyqExampleId: "b448f733-ead6-466e-b63b-95e21b46214a",
      traps: [
        {
          title: "Ajanta is Buddhist only",
          body: "Ajanta's caves are Buddhist. Ellora mixes Hindu, Buddhist and Jain caves, so a dancing Shiva cannot be from Ajanta.",
        },
        {
          title: "Rock art is not a mural",
          body: "Bhimbetka's prehistoric figures are bare outlines on rock; Ajanta's murals are finished paintings on plastered walls with shading and jewellery.",
        },
        {
          title: "Sittanavasal is Jain",
          body: "The lotus pond ceiling at Sittanavasal is Jain work in Tamil Nadu, not part of Ajanta or Ellora in Maharashtra.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-painters",
      name: "Court painters and Raja Ravi Varma",
      intuition:
        "Mughal and Pahari painting is known by its painters, each with a speciality. Raja Ravi Varma, much later, brought European oil painting to Indian stories.",
      definition:
        "- **Mughal painters:** under **Akbar**, **Basawan** and **Daswanth**; under **Jahangir**, **Ustad Mansur**, famous for studies of birds, animals and plants, and **Abu'l Hasan**; **Govardhan** worked under Akbar, Jahangir and Shah Jahan; **Manohar** painted court scenes for Jahangir's memoirs.\n" +
        "- **Pahari painting:** **Nainsukh** of Guler worked for the Pahari rulers of Jasrota, far from the Mughal court.\n" +
        "- **Raja Ravi Varma** (Kerala, 19th century): realistic **oil paintings** of women and scenes from the epics and Puranas, made popular across India as printed lithographs from his own press.",
      table: {
        columns: ["Painter", "Known for"],
        rows: [
          { cells: ["Ustad Mansur", "Jahangir's painter of birds, animals and flowers"] },
          { cells: ["Basawan, Daswanth", "Leading painters of Akbar's workshop"] },
          { cells: ["Govardhan", "Served Akbar, Jahangir and Shah Jahan"] },
          { cells: ["Nainsukh", "Pahari painter of Guler, for the rulers of Jasrota"] },
          { cells: ["Raja Ravi Varma", "Oil paintings of epic heroines, printed as lithographs"] },
        ],
      },
      selfCheckExample: {
        prompt: "A detailed painting of a zebra with its owner's seal is credited to Jahangir's court. Which painter is best known for such studies of animals?",
        steps: ["Jahangir's painter known for birds, animals and flowers is Ustad Mansur."],
        answer: "Ustad Mansur",
      },
      practiceSet: [
        { prompt: "In what medium did Raja Ravi Varma paint?", answer: "Oil on canvas" },
        { prompt: "Which Mughal emperor's court did Ustad Mansur serve?", answer: "Jahangir's" },
        { prompt: "Was Nainsukh a Mughal court painter?", answer: "No, he was a Pahari painter of Guler" },
      ],
      pyqExampleId: "351f6792-4e2f-419a-9fc3-bc8a947ecb0d",
      traps: [
        {
          title: "Nainsukh is Pahari",
          body: "Nainsukh worked in the Pahari hills, not at Aurangzeb's or any Mughal court. A statement placing him there is false.",
        },
        {
          title: "Govardhan spans three reigns",
          body: "Govardhan worked under Akbar, Jahangir and Shah Jahan, so a statement tying him to all three is true, not a mix-up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uceia-sculpture-monuments",
      name: "Sculpture schools and monuments by dynasty",
      intuition:
        "Indian sculpture and architecture can be dated by style and stone: who built it and in what century usually shows in the material and the way faces and hair are carved.",
      definition:
        "- **Gandhara** (north-west, about 1st to 5th century): Greco-Roman influence, wavy hair, realistic faces and folded robes, carved in **grey schist** or stucco.\n" +
        "- **Mathura** (Kushan period): **red sandstone**, snail-shell curls, a full, solid body.\n" +
        "- **Gupta Sarnath**: smooth, calm features and thin clinging robes in buff sandstone, often with a richly carved halo.\n" +
        "- **Ellora and Elephanta** (Maharashtra): Ellora's 34 caves are Hindu, Buddhist and Jain; Elephanta is Shaivite, with the great three-headed **Maheshmurti** (Trimurti).\n" +
        "- **Monuments by dynasty:** the **Sanchi** stupa was begun under the **Mauryan** Ashoka; the **Brihadeeswara** temple at Thanjavur was built by the **Chola** Rajaraja I; **Hampi** and its stone chariot belong to **Vijayanagara**; the **Red Fort** in Delhi was built by the **Mughal** Shah Jahan; the Shore Temple at Mahabalipuram is **Pallava**.",
      table: {
        columns: ["Monument", "Built by"],
        rows: [
          { cells: ["Great Stupa, Sanchi", "Mauryan (Ashoka)"] },
          { cells: ["Shore Temple, Mahabalipuram", "Pallava"] },
          { cells: ["Brihadeeswara temple, Thanjavur", "Chola (Rajaraja I)"] },
          { cells: ["Vittala temple and stone chariot, Hampi", "Vijayanagara"] },
          { cells: ["Red Fort, Delhi", "Mughal (Shah Jahan)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A Buddha head in red sandstone has tight snail-shell curls and a full round face. Which school of sculpture is it?",
        steps: ["Red sandstone and snail-shell curls are the marks of Mathura."],
        answer: "Mathura",
      },
      practiceSet: [
        { prompt: "In what stone are Gandhara sculptures usually carved?", answer: "Grey schist (or stucco)" },
        { prompt: "Which dynasty built the Brihadeeswara temple at Thanjavur?", answer: "The Chola dynasty" },
        { prompt: "Are Elephanta's sculptures Shaivite or Vaishnavite?", answer: "Shaivite" },
      ],
      pyqExampleId: "b0a16242-65e2-4a9b-918c-27c31c208050",
      traps: [
        {
          title: "Only means only",
          body: "Ellora has Shaivite sculpture, but a statement saying it has only Shaivite caves is false: it also has Buddhist and Jain caves.",
        },
        {
          title: "Chola, not Pallava",
          body: "The Thanjavur temple is Chola. Pallava work is at Mahabalipuram and Kanchipuram, further north.",
        },
        {
          title: "Hampi is not Bahmani",
          body: "The Bahmani Sultanate was Vijayanagara's rival to the north; Hampi's temples are Vijayanagara's own.",
        },
        {
          title: "Stone tells the school",
          body: "Grey stone with wavy hair points to Gandhara, red sandstone with curls to Mathura. Check the stone before the pose.",
        },
      ],
    },
  ],
};
