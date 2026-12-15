import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DM_CARE_NOTE: SubtopicNote = {
  subtopicName: "Caring for the Vulnerable",
  title: "Caring for the Vulnerable",
  oneLineDefinition:
    "Situations about the poor, children, women, patients, sanitation workers and farm labourers, where you hold the power to help or to look away.",
  whyItMatters:
    "MPSC rewards the option that helps the person now and also changes the system, so that the same harm does not happen again.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsdmca-system",
      name: "Help now, then fix the system",
      intuition:
        "One harmed person is a sign that a rule or a practice is wrong. The full-marks option fixes it for everyone, not only for this case.",
      definition:
        "- **Full marks:** an order or a campaign that covers **all** cases, such as ordering every hospital to treat emergencies without a deposit.\n" +
        "- **Part marks:** action against this one hospital or doctor only.\n" +
        "- **Zero:** an extreme step that hurts everyone (closing the hospital) or telling people your hands are tied.\n" +
        "- Do what the government has ordered, **and** ask for what it has not yet allowed.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A woman in labour is denied admission for want of a deposit and dies", "Order all hospitals to give emergency treatment without a deposit, with legal action if they disobey", "Order the hospital to close"], pyqExampleId: "44c7bc0b-b8d9-4358-b0d0-1051cd7b0efc" },
          { cells: ["Bogus families are on the BPL list and genuine ones are left out; the government allows only deletions", "Delete the bogus names and ask the government to add at least as many genuine families", "Tell the genuine poor that your hands are tied"], pyqExampleId: "06f940b5-6863-4a59-8d96-f8810774fcd6" },
          { cells: ["An employee says the hospital neglects his throat illness because of his caste and low post", "Call a meeting of colleagues and staff on the illness and the charges", "Ask him not to take it seriously and promise to look into it later"], pyqExampleId: "8e0f32a5-5cc8-4939-bf6e-ac481e9fa20d" },
        ],
      },
      pyqExampleId: "44c7bc0b-b8d9-4358-b0d0-1051cd7b0efc",
      selfCheckExample: {
        prompt: "A ration shop turns away an old woman because her fingerprint does not scan. As the supply officer, which step earns full marks?",
        steps: ["Helping this woman alone is part marks.", "The same machine fails other old people too."],
        answer: "Make sure she gets her ration, and order all shops in the area to give a manual option when the scanner fails.",
      },
      practiceSet: [
        { prompt: "Ordering one hospital to close after a death earns what?", answer: "Zero: it punishes every patient" },
        { prompt: "What do you do with a government order that only half solves a problem?", answer: "Carry it out, and ask for the missing half" },
      ],
      traps: [
        {
          title: "The harshest punishment",
          body: "Closing a hospital or cancelling a school looks strong. MPSC gives it zero when the people you meant to protect lose their service.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmca-include",
      name: "Keep them in, change the people around them",
      intuition:
        "When children or women are treated badly, do not move them out. Work with the people around them, through counselling (समुपदेशन) or workshops.",
      definition:
        "- **Full marks:** workshops for teachers and parents with an NGO, so that everyone respects each other; counselling for the couple.\n" +
        "- **Part marks:** punishing the bullies, or a complaint to another department.\n" +
        "- **Zero:** sending the children to another school, or shaming the husband on social media.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Children admitted under the RTE Act are bullied and refuse to go to school", "Organise workshops for teachers and parents with NGOs on the RTE Act and mutual respect", "Ask the parents to move them to a government school"], pyqExampleId: "cf636c49-69dd-4b2f-9a70-c9a6d4d42c18" },
          { cells: ["A woman complains that her husband's family harasses her for having two daughters", "Arrange counselling sessions for the couple", "Ask her to expose her husband on social media"], pyqExampleId: "4e05b2e2-03ca-4485-b2c2-f3c38b2011d9" },
        ],
      },
      pyqExampleId: "cf636c49-69dd-4b2f-9a70-c9a6d4d42c18",
      selfCheckExample: {
        prompt: "A girl in a village is teased for playing cricket with boys, and her parents want to stop her. What earns full marks?",
        steps: ["Stopping her moves the victim out: zero.", "The change is needed in the people around her."],
        answer: "Talk to the parents and the village elders together, perhaps with the school, so that she keeps playing.",
      },
      practiceSet: [
        { prompt: "Why is 'move the bullied children to another school' zero?", answer: "It punishes the victims and leaves the bullying in place" },
      ],
      traps: [
        {
          title: "Public shaming",
          body: "Making someone's bad behaviour public on social media can look like justice. MPSC gives it zero.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmca-safe",
      name: "Make the work itself safer",
      intuition:
        "Sanitation workers and farm labourers suffer because of how the work is done. The best option changes the work, not only the worker's habits.",
      definition:
        "- **Full marks:** research or expert advice to find safer tools, safer disposal or safer chemicals, even if they cost more.\n" +
        "- **Part marks:** counselling, funds or safety kits alone.\n" +
        "- **Zero:** doing nothing until more research comes, or giving up on the workers.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["Sanitation workers take to tobacco and alcohol to bear the smell and stress of their work", "Form a group of people and organisations to research disposal and recycling of all dirt", "Stop trying to make them give up addiction"], pyqExampleId: "6c31b669-84d9-4e18-bbfa-365d52c54b94" },
          { cells: ["Studies link insecticides your labourers spray with depression and suicide", "Consult experts or reliable sources to find safe insecticides, even if costly", "Wait for more research and keep using the same ones"], pyqExampleId: "94824e83-dce6-4dfd-a24b-b64a668abe39" },
        ],
      },
      pyqExampleId: "6c31b669-84d9-4e18-bbfa-365d52c54b94",
      selfCheckExample: {
        prompt: "Workers at a brick kiln cough all the time from dust. Which is the full-marks step: (a) give them cough syrup, (b) find a safer, low-dust method with experts, (c) wait for a government study?",
        steps: ["(a) treats the symptom: part marks at best.", "(c) waits while they suffer: zero."],
        answer: "(b).",
      },
      practiceSet: [
        { prompt: "Waiting 'for further research' while people are harmed earns what?", answer: "Zero" },
      ],
      traps: [
        {
          title: "Safety kit alone",
          body: "Giving masks and gloves is good, but MPSC ranks it below finding a safer way to do the work.",
        },
      ],
    },
  ],
};
