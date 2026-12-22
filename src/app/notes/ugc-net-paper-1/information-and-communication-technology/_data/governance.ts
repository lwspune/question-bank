import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_IC_GOVERNANCE_NOTE: SubtopicNote = {
  subtopicName: "ICT and governance",
  title: "ICT and governance",
  oneLineDefinition:
    "ICT in public life: what e-commerce gives a consumer and what it risks, and the basic terms of cybersecurity, from incident response and CERT-In to Tor and the VPN.",
  whyItMatters:
    "2 questions, from two shifts. One asks which statements are real advantages of e-commerce for consumers (4 September 2024, Shift 1); the other asks which of four statements on cybersecurity are true, covering incident response, CERT-In, Tor and the VPN (27 August 2024, Shift 2).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnicgo-safety",
      name: "E-commerce and cyber safety",
      intuition:
        "Online buying saves time and distance but carries the risk of stolen card details; cybersecurity is the work of shutting that risk down, before and after an attack.",
      definition:
        "- **E-commerce** lets a consumer **save time** (a website instead of a trip to the shop), **choose goods from any vendor in the world**, and **shop at any time, from anywhere**.\n" +
        "- It does **not** remove risk: interception of card numbers and online fraud are among its main **dangers**.\n" +
        "- **Vulnerability management** finds weaknesses and patches them **before** an attack. **Incident response** acts **after** an attack or breach: detect it, contain it, recover from it.\n" +
        "- **CERT-In** (Indian Computer Emergency Response Team) is India's national agency for cyber incidents. It issues early warnings and alerts on threats.\n" +
        "- **Tor** stands for **The Onion Router**. The Tor Browser lets people browse anonymously by sending traffic through several encrypted relays.\n" +
        "- A **VPN** is a **Virtual Private Network**. It protects data by encrypting the traffic sent over a network.",
      table: {
        columns: ["Term", "What it is"],
        rows: [
          { cells: ["E-commerce for consumers", "Saves time; any vendor, any time, any place"] },
          { cells: ["Card interception and fraud", "A risk of e-commerce, not an advantage"] },
          { cells: ["Vulnerability management", "Finding and patching weaknesses before an attack"] },
          {
            cells: ["Incident response", "Detecting, containing and recovering after an attack"],
            pyqExampleId: "a5c5b76f-41d6-4c97-9dff-78f09665c039",
            noteAmber: "27 August 2024, Shift 2: the statement giving incident response the job of patching before an attack is false.",
          },
          { cells: ["CERT-In", "India's national early-warning agency for cyber threats"] },
          { cells: ["Tor (The Onion Router)", "Anonymous browsing through encrypted relays"] },
          { cells: ["VPN (Virtual Private Network)", "Encrypts the traffic sent over a network"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A college's server is found infected one morning. The IT team cuts it off from the network, removes the malware and restores the data from a backup. Is this vulnerability management or incident response?",
        steps: [
          "The attack has already happened.",
          "Containing it and recovering from it after the event is incident response; vulnerability management works before an attack.",
        ],
        answer: "Incident response",
      },
      practiceSet: [
        { prompt: "What does Tor stand for?", answer: "The Onion Router." },
        { prompt: "Which Indian agency issues early warnings about cyber threats?", answer: "CERT-In." },
        { prompt: "What does the P in VPN stand for?", answer: "Private (Virtual Private Network)." },
        { prompt: "Finding and patching weaknesses before an attack is called what?", answer: "Vulnerability management." },
      ],
      pyqExampleId: "5e49ccf9-e120-45a7-b048-f26c001a18cb",
      traps: [
        {
          title: "Little risk is not an advantage",
          body: "'Little risk of having their credit card number intercepted' is the false advantage: interception is one of e-commerce's main risks.",
        },
        {
          title: "Personal is not Private",
          body: "A 'Virtual Personal Network' is a planted misnaming. The term is Virtual Private Network.",
        },
      ],
    },
  ],
};
