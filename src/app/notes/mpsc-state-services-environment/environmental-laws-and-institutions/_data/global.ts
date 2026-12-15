import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_EL_GLOBAL_NOTE: SubtopicNote = {
  subtopicName: "International Agreements and Conferences",
  title: "International Agreements and Conferences",
  oneLineDefinition:
    "Stockholm to Rio+20, the Brundtland Report, Agenda 21, and the treaties on biodiversity, hazardous waste, ozone and climate funding.",
  whyItMatters:
    "Ten questions in the bank, most of them asking a year or a place. Learn each meeting and treaty with its year and its city.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscselgl-summits",
      name: "Summits and sustainable development",
      intuition:
        "Sustainable development (शाश्वत विकास) grew through a chain of world meetings, and each one has a year and a city.",
      definition:
        "- **1972, Stockholm**: the first UN conference on the human environment.\n" +
        "- **1980, World Conservation Strategy**: where the term **sustainable development** first came into prominence.\n" +
        "- **1987, Brundtland Report**, titled **Our Common Future**, by the World Commission on Environment and Development.\n" +
        "- **1992, Rio de Janeiro**: the Earth Summit (UN Conference on Environment and Development). Its **Agenda 21** covers poverty and cities, major groups such as women and NGOs, and resources such as forests.\n" +
        "- **1997, Kyoto Protocol**: targets to cut man-made greenhouse gases.\n" +
        "- **2012, Rio+20**: adopted guidelines on **green economy** policies.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Sustainable development first came into prominence in", "The World Conservation Strategy, 1980"], pyqExampleId: "010453c9-49db-452e-ab7f-b1b30a57eb36" },
          { cells: ["Title of the Brundtland Report, 1987", "Our Common Future"], pyqExampleId: "d8871972-bc02-42d7-851d-8222beca7e39" },
          { cells: ["Fields of action promised in Agenda 21", "All three"], pyqExampleId: "616eeacc-145f-454f-8354-b43bf5453107" },
          { cells: ["Correct statement on Rio+20", "It adopted green economy guidelines"], pyqExampleId: "421f335b-cc8b-425e-b1eb-a29b3d0b0d37" },
          { cells: ["Not correct: Rio 1992 held at Montreal; Brundtland tied to Nairobi; Kyoto on climate", "The first two statements"], pyqExampleId: "5af17f84-5bfe-43b1-9cef-3ade4a702ce8" },
        ],
      },
      pyqExampleId: "d8871972-bc02-42d7-851d-8222beca7e39",
      selfCheckExample: {
        prompt: "Which city hosted the first UN conference on the human environment, in 1972?",
        steps: ["It was the first world meeting on the environment.", "It met in the capital of Sweden."],
        answer: "Stockholm.",
      },
      practiceSet: [{ prompt: "In which year was the Rio+20 conference held?", answer: "2012" }],
      traps: [
        {
          title: "1980 comes before 1987",
          body: "The **Brundtland Report** (1987) made sustainable development famous, but the term first came into prominence in the **World Conservation Strategy** of 1980.",
        },
        {
          title: "Rio, not Montreal",
          body: "The 1992 Earth Summit met in **Rio de Janeiro**. Montreal is the 1987 ozone protocol.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscselgl-treaties",
      name: "Treaties, funds and days",
      intuition: "Each treaty has one job: biodiversity, hazardous waste, the ozone layer or money for climate action.",
      definition:
        "- **Convention on Biological Diversity**: opened for signing at Rio in June 1992, in force on **29 December 1993**.\n" +
        "- **Basel Convention** on hazardous waste moving between countries: signed at **Basel, Switzerland**, in **March 1989**.\n" +
        "- **Montreal Protocol** (मॉंट्रीयल करार), 1987: cuts the production and use of **CFCs** to protect the ozone layer.\n" +
        "- **Green Climate Fund**: set up in **2010**, at the Cancun conference.\n" +
        "- **World Ozone Day**, 16 September, was chosen by the UN General Assembly.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Date the Convention on Biological Diversity came into force", "29 December 1993"], pyqExampleId: "a4f9119e-dac7-4e9d-9d0d-b741078bb4c9" },
          { cells: ["When and where the Basel Convention was signed", "March 1989, Switzerland"], pyqExampleId: "acd884be-4987-4e1b-a183-a3a1e07054c9" },
          { cells: ["Statements related to the Montreal Protocol", "Only the CFC statement"], pyqExampleId: "00809efd-4f36-46ee-b878-a37f95a822cc" },
          { cells: ["Day chosen by the UN as World Ozone Day", "16 September"], pyqExampleId: "f7195a8a-a9cd-4f1f-a5dc-87ef977b0933" },
          { cells: ["Year the Green Climate Fund was set up", "2010"], pyqExampleId: "fd725b4f-fd57-43ea-8168-201b3adb1dce" },
        ],
      },
      pyqExampleId: "acd884be-4987-4e1b-a183-a3a1e07054c9",
      selfCheckExample: {
        prompt: "Which treaty controls trade in endangered wild animals and plants?",
        steps: ["It controls the export and import of listed species.", "Its short name is CITES."],
        answer: "CITES, the Convention on International Trade in Endangered Species (1973).",
      },
      practiceSet: [{ prompt: "Which treaty is about the ozone layer: Basel or Montreal?", answer: "Montreal" }],
      traps: [
        {
          title: "Signing is not coming into force",
          body: "June 1992 is when the biodiversity convention opened for signing at Rio. It came **into force** on 29 December 1993.",
        },
        {
          title: "Basel is in Switzerland",
          body: "The city names the treaty: **Basel**, in Switzerland, not Germany.",
        },
      ],
    },
  ],
};
