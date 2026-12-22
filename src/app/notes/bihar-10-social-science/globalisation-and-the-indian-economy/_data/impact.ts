import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GL_IMPACT_NOTE: SubtopicNote = {
  subtopicName: "Impact of Globalisation in India",
  title: "Impact of Globalisation in India",
  oneLineDefinition:
    "Globalisation gave well-off consumers more choice and helped big companies grow, while many small producers and workers lost out; Special Economic Zones were set up to draw foreign companies.",
  whyItMatters:
    "1 question: a 2024 MCQ asked which special economic zone lies in West Bengal. The same facts also serve a written answer on how globalisation has affected India.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgl-sez",
      name: "Special Economic Zones",
      intuition:
        "To bring a big company to town, the government builds a ready campus with power, water and roads, and lets the company skip taxes for some years. That campus is a Special Economic Zone.",
      definition:
        "- The central and state governments take special steps to bring foreign companies to invest in India. One step is industrial zones called **Special Economic Zones (SEZs)**.\n" +
        "- An SEZ has **world class facilities**: electricity, water, roads, transport, storage, and places for recreation and education.\n" +
        "- Companies that set up units in an SEZ **pay no taxes for the first five years**.\n" +
        "- Learn the state of each well-known zone, because the MCQ gives four names.",
      table: {
        columns: ["Zone", "State"],
        rows: [
          {
            cells: ["Falta", "West Bengal, near Kolkata"],
            noteAmber: "Board 2024 asked which zone is in West Bengal: Falta.",
          },
          { cells: ["Kandla", "Gujarat"] },
          { cells: ["Surat", "Gujarat"] },
          { cells: ["Santa Cruz", "Maharashtra, in Mumbai"] },
          { cells: ["Noida", "Uttar Pradesh"] },
          { cells: ["Cochin", "Kerala"] },
        ],
      },
      practiceSet: [
        { prompt: "Name two facilities an SEZ must have.", answer: "Any two of electricity, water, roads, transport, storage, recreation and education" },
        { prompt: "For how many years do companies in an SEZ pay no taxes at first?", answer: "Five years" },
        { prompt: "In which state are both Kandla and Surat?", answer: "Gujarat" },
      ],
      pyqExampleId: "7c8e2dae-728c-4f6e-afb2-05d43d82b348",
      traps: [
        {
          title: "Santa Cruz taken as a state",
          body: "Santa Cruz is a zone in Mumbai, Maharashtra, not a state and not in West Bengal.",
        },
        {
          title: "Two Gujarat zones",
          body: "Kandla and Surat are both in Gujarat. When asked for the West Bengal zone, strike both out at once.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btxgl-gains-and-losses",
      name: "Writing who gained and who lost",
      intuition:
        "Globalisation is like a new highway past a village. Those with a car reach the city faster, but the small roadside shop may lose its buyers. A good answer shows both sides.",
      definition:
        "- **Consumers:** well-off people in cities got **more choice**, better quality and lower prices.\n" +
        "- **MNCs:** they invested more in India, in cell phones, cars, electronics, soft drinks, fast food and services such as banking.\n" +
        "- **Big Indian companies:** they used new technology and some became **MNCs themselves**: Tata Motors (cars), Infosys (IT), Ranbaxy (medicines), Asian Paints (paints) and Sundaram Fasteners (nuts and bolts).\n" +
        "- **New jobs:** these industries and services created new jobs, and local firms supplying them prospered.\n" +
        "- **Small producers:** many were hit hard by competition, in batteries, capacitors, plastics, toys, tyres, dairy products and vegetable oil. Many units shut and workers lost jobs.\n" +
        "- **Workers:** employers now hire workers **flexibly**, for short periods, so jobs are less secure.",
      authoredExample: {
        prompt: "Write two good and two bad effects of globalisation on India.",
        steps: [
          "Good 1: consumers, mainly the well-off in cities, have more choice and better quality goods at lower prices.",
          "Good 2: some Indian companies, such as Tata Motors and Infosys, have grown into multinationals.",
          "Bad 1: small producers of goods such as toys and tyres could not face the competition, and many units closed.",
          "Bad 2: workers are hired flexibly for short periods, so their jobs are no longer secure.",
        ],
        answer: "Two gains (choice for consumers, growth of big Indian companies) and two losses (small producers shut, insecure jobs).",
      },
      practiceSet: [
        { prompt: "Name an Indian company in medicines that became a multinational.", answer: "Ranbaxy" },
        { prompt: "Which consumers gained most from globalisation?", answer: "The well-off sections in urban areas" },
        { prompt: "What does hiring workers flexibly mean?", answer: "Hiring them for short periods when work is heavy, so their jobs are not secure" },
      ],
      traps: [
        {
          title: "Only the good side",
          body: "An impact answer that lists only gains is half done. Add the losses for small producers and workers.",
        },
        {
          title: "Saying everyone gained",
          body: "The gain went mostly to well-off consumers and to producers with skill, education and wealth, not to all people.",
        },
      ],
    },
  ],
};
