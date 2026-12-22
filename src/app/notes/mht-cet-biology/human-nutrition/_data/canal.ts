import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_CANAL_NOTE: SubtopicNote = {
  subtopicName: "Human Digestive System",
  title: "The alimentary canal and the teeth",
  oneLineDefinition:
    "The parts of the alimentary canal from mouth to anus in order, the sphincters and openings between them, the three kinds of tooth condition, the layers of a tooth and the dental formula.",
  whyItMatters:
    "13 questions, one from the 2025 papers and twelve from 2026. Teeth gave six of them: the words thecodont, diphyodont and heterodont, enamel as the hardest substance, what fills the pulp, dentine as a calcified tissue, and a count of molars from the dental formula. The rest ask which part opens into which (ileum into caecum, oropharynx into the gullet), which sphincter guards the stomach, the three parts of the stomach and the length of the canal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhnca-parts",
      name: "Parts of the alimentary canal in order",
      intuition:
        "Food travels down one long tube, about 8 to 10 metres from mouth to anus. Each part has its own name and its own job, and rings of muscle called sphincters act as gates between some of them. Most CET questions ask which part comes next, which opening leads where, or which gate sits at which junction.",
      definition:
        "The order:\n" +
        "- **Mouth and buccal cavity:** teeth, tongue and the openings of the salivary glands.\n" +
        "- **Pharynx:** a common passage for food and air, in three parts: nasopharynx, oropharynx and laryngopharynx. The **gullet** is the opening of the oropharynx into the oesophagus. The **glottis** is the opening into the larynx (windpipe), and a flap called the **epiglottis** covers it when we swallow.\n" +
        "- **Oesophagus:** a thin muscular tube about 25 cm long that passes through the diaphragm and opens into the stomach.\n" +
        "- **Stomach:** a J-shaped bag in three parts: the upper **cardiac** part, the central **body** (with the dome-shaped fundus) and the lower **pylorus**. Its mucosa forms folds called **rugae**.\n" +
        "- **Small intestine:** the longest part, about 6 metres, in three parts: the C-shaped **duodenum**, the **jejunum** and the **ileum**.\n" +
        "- **Large intestine:** the **caecum** (a blind sac that carries the finger-like **vermiform appendix**), the **colon** and the **rectum**, which opens out through the **anus**.\n\n" +
        "The gates:\n" +
        "- **Cardiac sphincter:** oesophagus into stomach.\n" +
        "- **Pyloric sphincter:** stomach into duodenum.\n" +
        "- **Sphincter of Oddi:** the common duct of liver and pancreas into the duodenum.\n" +
        "- **Ileocaecal valve:** ileum into caecum, so the ileum is the part that opens into the large intestine.\n" +
        "- **Anal sphincters:** at the anus.",
      table: {
        columns: ["Junction", "Gate or opening", "What a hurried student mixes it with"],
        rows: [
          { cells: ["Oropharynx to oesophagus", "Gullet", "Glottis, the opening into the larynx"] },
          {
            cells: ["Oesophagus to stomach", "Cardiac sphincter", "Pyloric sphincter, at the far end of the stomach"],
            pyqExampleId: "91d7a23b-68f7-4a6f-a228-36ae0816a525",
            noteAmber: "21 April 2026, Shift I: the gate between oesophagus and stomach is the cardiac sphincter.",
          },
          { cells: ["Stomach to duodenum", "Pyloric sphincter", "Cardiac sphincter"] },
          { cells: ["Liver and pancreas duct to duodenum", "Sphincter of Oddi", "Pyloric sphincter"] },
          {
            cells: ["Ileum to caecum", "Ileocaecal valve", "A junction of duodenum and jejunum, or jejunum and ileum"],
            pyqExampleId: "3f63e0ed-240e-474b-9ce3-d9086b6dda52",
            noteAmber: "9 April 2025, Shift I: the small intestine opens into the large intestine where the ileum meets the caecum.",
          },
        ],
      },
      pyqExampleId: "91d7a23b-68f7-4a6f-a228-36ae0816a525",
      selfCheckExample: {
        prompt: "A swallowed capsule leaves the stomach and enters the small intestine. Which gate does it pass, and which part of the small intestine does it reach first?",
        steps: [
          "The stomach empties through its lower part, the pylorus.",
          "The gate there is the pyloric sphincter.",
          "The first part of the small intestine is the C-shaped duodenum.",
        ],
        answer: "It passes the pyloric sphincter and enters the duodenum.",
      },
      practiceSet: [
        { prompt: "Name the three parts of the small intestine in order.", answer: "Duodenum, jejunum, ileum" },
        { prompt: "From which part of the large intestine does the vermiform appendix arise?", answer: "The caecum" },
        { prompt: "Which flap covers the glottis during swallowing?", answer: "The epiglottis" },
        { prompt: "What are the folds of the stomach's inner lining called?", answer: "Rugae" },
      ],
      traps: [
        {
          title: "Gullet and glottis are two different openings",
          body: "The **gullet** leads food into the oesophagus. The **glottis** leads air into the larynx. An option that calls the opening into the oesophagus the glottis or the epiglottis is wrong.",
        },
        {
          title: "Cardiac is the top of the stomach, pylorus the bottom",
          body: "The **cardiac** sphincter is where food enters the stomach; the **pyloric** sphincter is where it leaves. An option that puts the pylorus at the top, or calls the lower part the fundus, is the swap the papers set.",
        },
        {
          title: "The appendix hangs from the caecum",
          body: "The vermiform appendix arises from the **caecum** of the large intestine, not from the duodenum or the ileum. And it is the **ileum** that opens into the large intestine.",
        },
        {
          title: "The canal is metres long, not centimetres",
          body: "The whole alimentary canal is about **8 to 10 metres** long. Options in millimetres, centimetres or feet use the same numbers to catch a careless reader.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbhnca-teeth",
      name: "Kinds of teeth and the parts of a tooth",
      intuition:
        "Human teeth are described by three words, each answering one question. How are they fixed? In sockets (thecodont). How many sets in a lifetime? Two (diphyodont). Are they all alike? No, four kinds (heterodont). A tooth itself is built in layers, from the hard enamel outside to the soft pulp inside.",
      definition:
        "Three conditions of human teeth:\n" +
        "- **Thecodont:** each tooth is fixed in a socket of the jaw bone.\n" +
        "- **Diphyodont:** two sets in a lifetime, the temporary milk (deciduous) teeth and the permanent teeth.\n" +
        "- **Heterodont:** teeth of different types: incisors, canines, premolars and molars.\n\n" +
        "Parts of a tooth:\n" +
        "- The **crown** shows above the gum, the **root** sits in the socket and the **neck** joins them.\n" +
        "- **Enamel** covers the crown. It is the **hardest substance in the body**.\n" +
        "- **Dentine** gives the tooth its basic shape. It is a **calcified connective tissue**.\n" +
        "- The **pulp cavity** in the centre holds soft connective tissue with **blood vessels and nerve fibres**.\n" +
        "- **Cementum** covers the root and helps fix it in the socket.",
      table: {
        columns: ["Term", "What it means"],
        rows: [
          {
            cells: ["Thecodont", "Each tooth is set in a socket of the jaw bone"],
            pyqExampleId: "1705ad09-15a4-48aa-97c7-ca5d7c93bddd",
            noteAmber: "10 May 2026, Shift I: thecodont means the tooth is fixed in a socket of the jaw bone, not two sets or four types.",
          },
          { cells: ["Diphyodont", "Two sets of teeth: milk teeth, then permanent teeth"] },
          { cells: ["Heterodont", "Teeth of four different types"] },
          {
            cells: ["Enamel", "Covers the crown; the hardest substance in the body"],
            pyqExampleId: "c0838c06-9a19-42a9-8097-8d68706ce2af",
          },
          {
            cells: ["Dentine", "Calcified connective tissue that gives the tooth its shape"],
            pyqExampleId: "625677eb-db0b-4ef0-a814-74ad6a8d946d",
          },
          {
            cells: ["Pulp", "Soft tissue in the centre with blood vessels and nerve fibres"],
            pyqExampleId: "5e9796b8-ce12-47da-9387-c9673e468b57",
          },
          { cells: ["Cementum", "Covers the root and holds it in the socket"] },
        ],
      },
      pyqExampleId: "bb075cfb-f1f9-4a67-8fcb-ce6d084af1f2",
      selfCheckExample: {
        prompt: "A tooth is cut across through its middle. Name the layers you meet going from the outside of the crown to the centre.",
        steps: [
          "The outer cap of the crown is enamel.",
          "Under it lies the dentine, which forms the bulk of the tooth.",
          "The centre is the pulp cavity, with blood vessels and nerves.",
        ],
        answer: "Enamel, then dentine, then the pulp.",
      },
      practiceSet: [
        { prompt: "Which word describes teeth of different types in one mouth?", answer: "Heterodont" },
        { prompt: "Which part of a tooth holds blood vessels and nerve fibres?", answer: "The pulp cavity" },
        { prompt: "Which layer covers the root of a tooth?", answer: "Cementum" },
        { prompt: "What kind of tissue is dentine?", answer: "Calcified connective tissue" },
      ],
      traps: [
        {
          title: "Match each word to its own question",
          body: "**Thecodont** is about the socket, **diphyodont** about two sets, **heterodont** about different types. In a three-blank question the order of the blanks decides the answer, so read which feature comes first.",
        },
        {
          title: "Enamel is harder than dentine",
          body: "**Enamel** is the hardest substance of the body. Dentine is hard too, but it is the calcified connective tissue under the enamel, not the hardest.",
        },
        {
          title: "The pulp is soft, not calcified",
          body: "Calcium salts are in the enamel and dentine. The **pulp** holds blood vessels and nerve fibres, which is why a decayed tooth that reaches it hurts.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbhnca-dental-formula",
      name: "Counting teeth with the dental formula",
      intuition:
        "The dental formula lists the teeth in one half of the upper jaw above a line and one half of the lower jaw below it, in the order incisors, canines, premolars, molars. The mouth has four such halves, so you multiply to get a jaw or the whole set.",
      definition:
        "- Adult (permanent set): in each half jaw **2 incisors, 1 canine, 2 premolars and 3 molars**, written 2123 over 2123.\n" +
        "- One half jaw has 8 teeth; one whole jaw has 16; the mouth has **32**.\n" +
        "- Milk (deciduous) set: **2102 over 2102**, so **no premolars**, 2 molars per half jaw and **20** teeth in all.\n" +
        "- The third molars are the wisdom teeth, the last to come.\n" +
        "- For a count in one jaw, double the half jaw figure; for the whole mouth, multiply by four.",
      formula: {
        label: "Adult human dental formula",
        latex: "\\text{I}\\,\\tfrac{2}{2}\\;\\text{C}\\,\\tfrac{1}{1}\\;\\text{PM}\\,\\tfrac{2}{2}\\;\\text{M}\\,\\tfrac{3}{3} = \\tfrac{2123}{2123} \\times 2 = 32",
        symbols: [
          { symbol: "\\(\\text{I}\\)", meaning: "incisors" },
          { symbol: "\\(\\text{C}\\)", meaning: "canines" },
          { symbol: "\\(\\text{PM}\\)", meaning: "premolars" },
          { symbol: "\\(\\text{M}\\)", meaning: "molars" },
        ],
      },
      authoredExample: {
        prompt: "How many teeth does a child's milk set have, and how many of them are molars?",
        steps: [
          "The milk set formula is 2102 over 2102.",
          "One half jaw: \\(2 + 1 + 0 + 2 = 5\\) teeth.",
          "Four half jaws: \\(5 \\times 4 = 20\\) teeth.",
          "Molars: 2 in each half jaw, so \\(2 \\times 4 = 8\\).",
        ],
        answer: "20 milk teeth, of which 8 are molars.",
      },
      pyqExampleId: "ee8a0714-390c-4f5b-a421-42091ceb89f6",
      selfCheckExample: {
        prompt: "How many premolars does an adult have in the whole mouth?",
        steps: [
          "Each half jaw has 2 premolars.",
          "There are four half jaws.",
          "\\(2 \\times 4 = 8\\).",
        ],
        answer: "8 premolars.",
      },
      practiceSet: [
        { prompt: "How many canines does an adult have in the whole mouth?", answer: "4", method: "1 per half jaw, times 4" },
        { prompt: "How many teeth are in one half of an adult's upper jaw?", answer: "8", method: "2 + 1 + 2 + 3" },
        { prompt: "How many incisors are in an adult's upper jaw?", answer: "4", method: "2 per half jaw, times 2" },
        { prompt: "Which kind of tooth is missing from the milk set?", answer: "Premolars", method: "The milk formula has 0 in the premolar place" },
      ],
      traps: [
        {
          title: "Half jaw, one jaw or the whole mouth",
          body: "The formula gives **one half of one jaw**. A question on one jaw needs it doubled; a question on the whole mouth needs it times four. Answering 2 for the incisors of a whole jaw stops one step short.",
        },
        {
          title: "Milk teeth have no premolars",
          body: "The milk set is **2102**, so it has 20 teeth and no premolars. The permanent premolars come in where the milk molars were.",
        },
      ],
    },
  ],
};
