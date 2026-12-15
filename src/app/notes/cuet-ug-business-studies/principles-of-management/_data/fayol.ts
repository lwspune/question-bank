import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_PM_FAYOL_NOTE: SubtopicNote = {
  subtopicName: "Principles and Fayol's Fourteen",
  title: "Principles and Fayol's Fourteen",
  oneLineDefinition:
    "What principles of management are, why they matter, and Henri Fayol's fourteen principles of general management.",
  whyItMatters:
    "This page has 8 questions, all EASY, from every year 2023 to 2026. Three are on the nature and significance of principles, and five on Fayol's principles, four of them match-the-list questions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetspm-nature",
      name: "Nature and significance of principles",
      intuition:
        "A principle of management is a broad guideline for decisions and behaviour, built up from managers' experience. It is not a law of nature: it guides, and each manager adapts it.",
      definition:
        "- **Nature:** principles have **universal applicability** (all kinds of organisations); they are **general guidelines**, not ready-made solutions; they are **formed by practice and experimentation**, from the experience and collective wisdom of managers; they are **flexible**, not rigid prescriptions; they are mainly **behavioural**; they establish **cause and effect** relationships; and they are **contingent** on the situation.\n" +
        "- **Significance:** they help in the **optimum use of resources** and effective administration; in taking **scientific decisions**; in **meeting changing environment requirements**; in **fulfilling social responsibility**; and in **management training, education and research**.",
      table: {
        columns: ["Nature", "Meaning"],
        rows: [
          { cells: ["Universal", "Apply to every kind of organisation"] },
          { cells: ["General guidelines", "Guide action but give no ready answer"] },
          { cells: ["Flexible", "Adapted by each manager to the situation"] },
          { cells: ["Cause and effect", "Say what result an action is likely to have"] },
        ],
      },
      selfCheckExample: {
        prompt: "A manager adapts a principle to suit a small family business rather than applying it word for word. Which feature of principles does this show?",
        steps: ["The principle was modified, not followed rigidly."],
        answer: "Principles are flexible",
      },
      practiceSet: [
        { prompt: "Are principles of management rigid rules?", answer: "No, they are flexible guidelines" },
        { prompt: "How are principles of management formed?", answer: "By practice, experimentation and the collective wisdom of managers" },
        { prompt: "Name two points of significance of principles.", answer: "Any two of: optimum use of resources, scientific decisions, meeting changing environment, social responsibility, management training" },
      ],
      pyqExampleId: "23627a8b-de41-4269-9569-959373358c8a",
      traps: [
        {
          title: "Guidelines, not prescriptions",
          body: "Principles do not give a ready answer for every problem; they are general guidelines that need judgement.",
        },
        {
          title: "Not laws of science",
          body: "Principles deal with human behaviour, so they are less exact than the laws of physics or chemistry.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetspm-fayol",
      name: "Fayol's fourteen principles",
      intuition:
        "Henri Fayol, a French mining engineer, looked at management from the top down and set out fourteen principles that apply to the whole organisation. Most questions match a principle to its one-line meaning.",
      definition:
        "- **Division of work:** work is divided into small tasks done by specialists.\n" +
        "- **Authority and responsibility:** authority must match responsibility.\n" +
        "- **Discipline:** obedience to organisational rules and agreements, by workers and managers alike.\n" +
        "- **Unity of command:** each employee has **one boss** only.\n" +
        "- **Unity of direction:** a group of activities with the same objective has **one head and one plan**.\n" +
        "- **Subordination of individual interest to general interest:** the organisation's interest comes first.\n" +
        "- **Remuneration of employees:** pay should be just and equitable.\n" +
        "- **Centralisation and decentralisation:** a balance in the concentration of decision-making authority.\n" +
        "- **Scalar chain:** the formal line of authority and communication from the highest rank to the lowest, with a **gang plank** for quick communication across.\n" +
        "- **Order:** a place for everything and everyone, and everyone in his place.\n" +
        "- **Equity:** kindliness and justice in managers' behaviour towards workers.\n" +
        "- **Stability of personnel:** employee turnover should be kept low.\n" +
        "- **Initiative:** workers are encouraged to make and carry out their own plans.\n" +
        "- **Esprit de corps:** team spirit, unity and harmony among employees.",
      table: {
        columns: ["Principle", "In a few words"],
        rows: [
          { cells: ["Unity of command", "One boss"] },
          { cells: ["Unity of direction", "One head, one plan"] },
          { cells: ["Scalar chain", "Chain of authority, top to bottom"] },
          { cells: ["Order", "Everyone in his place"] },
          { cells: ["Equity", "Kindliness and justice"] },
          { cells: ["Stability of personnel", "Low turnover"] },
          { cells: ["Esprit de corps", "Team spirit"] },
        ],
      },
      selfCheckExample: {
        prompt: "A worker gets conflicting orders from the sales manager and the production manager. Which principle is broken?",
        steps: ["Count how many bosses give the worker orders."],
        answer: "Unity of command",
      },
      practiceSet: [
        { prompt: "Which principle asks for just and equitable pay?", answer: "Remuneration of employees" },
        { prompt: "What is the 'gang plank' part of?", answer: "The scalar chain" },
        { prompt: "Which principle asks that employee turnover be kept low?", answer: "Stability of personnel" },
      ],
      pyqExampleId: "fb01680c-71b3-4a0c-93e0-862780cac649",
      traps: [
        {
          title: "Command is people, direction is plans",
          body: "Unity of command is one boss for each person; unity of direction is one head and one plan for each group of activities.",
        },
        {
          title: "Order is about places",
          body: "Order means everything and everyone in the right place, not obedience to rules, which is discipline.",
        },
        {
          title: "Centralisation is a balance",
          body: "Fayol did not ask for full centralisation or full decentralisation, but for the right balance between the two.",
        },
        {
          title: "Discipline binds managers too",
          body: "Discipline requires good superiors at all levels and fair agreements, not only obedient workers.",
        },
      ],
    },
  ],
};
