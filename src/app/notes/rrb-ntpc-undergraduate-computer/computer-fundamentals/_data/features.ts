import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CF_FEATURES_NOTE: SubtopicNote = {
  subtopicName: "Characteristics and Applications of Computers",
  title: "Characteristics and Applications of Computers",
  oneLineDefinition:
    "The named strengths of a computer (speed, accuracy, diligence and the rest), the two limits it always has, and which field uses which kind of computer system.",
  whyItMatters:
    "9 questions in the RRB NTPC Undergraduate bank, all EASY. Five describe a computer's behaviour and ask for the characteristic, or ask you to judge a statement about one; four name a job and ask for the field or the software. The options are close words, so the clue word in the stem decides the answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucffe-traits",
      name: "The characteristics of a computer",
      intuition:
        "Each characteristic answers one question about the machine: how fast, how correct, how tireless, how many kinds of job, how dependable, how independent, how much it remembers. The stem always hides one clue word that points to exactly one of them.",
      definition:
        "Key facts:\n" +
        "- **Speed**: millions of operations a second, timed in microseconds, nanoseconds and picoseconds.\n" +
        "- **Accuracy**: correct results, as long as the input and the instructions are correct.\n" +
        "- **Diligence**: no tiredness and no loss of concentration over long hours.\n" +
        "- **Versatility**: very different kinds of work on the same machine.\n" +
        "- **Reliability**: the same correct result every time, with rare failures.\n" +
        "- **Automation**: once a program is started, it runs to the end with no person guiding each step.\n" +
        "- **Storage**: large amounts of data kept and recalled when needed.\n" +
        "- **Multitasking**: several tasks or users handled at the same time.",
      table: {
        columns: ["Characteristic", "What it means", "Clue words in a question"],
        rows: [
          { cells: ["Speed", "Works in millionths of a second", "fast, in a fraction of a second"] },
          { cells: ["Accuracy", "Correct output from correct input", "error-free, precise"] },
          { cells: ["Diligence", "Does not tire or lose focus", "tirelessly, for hours, without fatigue"] },
          { cells: ["Versatility", "Does many different kinds of jobs", "many kinds of tasks, from billing to games"] },
          { cells: ["Reliability", "Same result every time, rarely fails", "dependable, consistent, trusted"] },
          { cells: ["Automation", "Runs a stored program by itself", "without human intervention, on its own"] },
          { cells: ["Storage", "Keeps data and recalls it", "memory, store and retrieve"] },
          { cells: ["Multitasking", "Handles several jobs or users at once", "at the same time, many users together"] },
        ],
      },
      pyqExampleId: "42e09670-ddc8-467a-9b6a-8a822516352a",
      selfCheckExample: {
        prompt: "A school computer prints report cards in the morning, runs a video class at noon and plays a quiz game in the evening. Which characteristic does this show?",
        steps: ["The clue is three very different kinds of work on one machine.", "Different kinds of work is the Versatility row."],
        answer: "Versatility",
      },
      practiceSet: [
        { prompt: "A computer adds a billion numbers in one second. Which characteristic does this show?", answer: "Speed" },
        { prompt: "Which characteristic means a computer keeps years of records and recalls any one of them when asked?", answer: "Storage" },
        { prompt: "Which characteristic means a computer gives the same correct result on every run and rarely breaks down?", answer: "Reliability" },
        { prompt: "Which characteristic lets one computer serve many users at the same moment?", answer: "Multitasking" },
      ],
      tricks: [
        {
          title: "Hunt the clue word first",
          body: "Read the stem for one word from the clue column (tirelessly, on its own, at the same time) before you look at the options. Then pick the only option that matches it.",
        },
      ],
      traps: [
        {
          title: "Diligence is not reliability",
          body: "Diligence is about not getting tired over long hours. Reliability is about giving the same correct result and not failing. A stem about working for hours with the same care wants diligence.",
        },
        {
          title: "Versatility is not multitasking",
          body: "Versatility is the range of different jobs a computer can do. Multitasking is doing several jobs at the same moment. Serving many users at once is multitasking.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrucffe-limits",
      name: "A computer's limits and true or false statements",
      intuition:
        "A computer is fast and careful but not wise. It has no intelligence and no feelings of its own, so it does only what it is told, and it is only as correct as what it is given.",
      definition:
        "Key facts:\n" +
        "- **No IQ**: a computer cannot think or decide for itself; every task needs instructions from a user or a programmer.\n" +
        "- **No feelings**: it has no emotions, taste or judgement from experience, which is also why it never gets bored.\n" +
        "- **GIGO (Garbage In, Garbage Out)**: wrong input data or wrong instructions give wrong output, however fast the machine.\n" +
        "\n" +
        "To judge a pair of statements:\n" +
        "1. Find the characteristic each statement names.\n" +
        "2. Check the claim against its meaning. Words like guarantees, always or even with wrong input usually make a claim false.\n" +
        "3. Mark each statement True or False on its own, then pick the option with that pattern.",
      authoredExample: {
        prompt:
          "Which statement is True or False?\n(i) Because of diligence, a computer checks the ten-thousandth form with the same care as the first.\n(ii) A computer can decide by itself which job matters most, without any program.",
        steps: [
          "(i) names diligence: no tiredness, the same care throughout. True.",
          "(ii) claims the computer decides without a program. A computer has no IQ, so it needs instructions. False.",
          "The pattern is (i) True, (ii) False.",
        ],
        answer: "(i) True, (ii) False",
      },
      selfCheckExample: {
        prompt:
          "Which statement is True or False?\n(i) Wrong data typed into a working computer still gives the correct answer.\n(ii) A computer has no feelings, so repeated work does not bore it.",
        steps: [
          "(i) goes against GIGO: wrong input gives wrong output. False.",
          "(ii) matches no feelings. True.",
        ],
        answer: "(i) False, (ii) True",
      },
      practiceSet: [
        { prompt: "What does GIGO stand for?", answer: "Garbage In, Garbage Out" },
        { prompt: "Can a computer correct a wrong instruction from its programmer on its own?", answer: "No. It has no IQ and follows the instruction as given." },
        { prompt: "True or false: a faster processor makes the output correct even when the input data is wrong.", answer: "False. Wrong input gives wrong output (GIGO)." },
      ],
      pyqExampleId: "c2987c75-6f71-4aa7-b7ea-0a4f0600a5ad",
      traps: [
        {
          title: "Accurate does not mean always right",
          body: "A computer is accurate only on correct data and correct instructions. A statement that accuracy guarantees correct output even from flawed input is false.",
        },
        {
          title: "No IQ is a limit, not a strength",
          body: "No IQ means a computer cannot act without instructions. It is listed with no feelings as a limitation, never with speed and diligence as a strength.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucffe-uses",
      name: "Where computers are used",
      intuition:
        "Ask what the field produces: forecasts, designs, goods, services or moved stock. Each one has a named kind of computer system, and the question usually describes the job and wants that name.",
      definition:
        "Key facts:\n" +
        "- **Space and meteorology** run weather forecasts, simulations and research on supercomputers.\n" +
        "- **CAD (Computer-Aided Design)** draws and models cars, buildings and machines before they are made. **CAM (Computer-Aided Manufacturing)** then controls the machines that make them.\n" +
        "- The **service industry** sells a service, not a product: rail, air and cinema ticket booking, banking and ATMs.\n" +
        "- **RFID (Radio Frequency Identification)** tags are read by radio without being seen, so supply chains track stock in real time. A barcode must be in view of its scanner.",
      table: {
        columns: ["Field", "What computers do there", "Name to know"],
        rows: [
          { cells: ["Space and meteorology", "Weather forecasting, simulation, research", "Supercomputer"] },
          { cells: ["Design and engineering", "Model a car, building or machine before it is built", "CAD"] },
          { cells: ["Manufacturing", "Control machines and robots on an assembly line", "CAM, robotics"] },
          { cells: ["Service industry", "Ticket booking, banking, cash machines", "Reservation system, ATM"] },
          { cells: ["Supply chain and retail", "Track stock in real time", "RFID, barcode"] },
          { cells: ["Medicine", "Monitor patients, make body scans", "CT and MRI scanners"] },
          { cells: ["Education", "Online classes and computer-based tests", "E-learning"] },
        ],
      },
      pyqExampleId: "e5deec52-ec75-486c-af25-95061e85af5e",
      selfCheckExample: {
        prompt: "Robots that weld car bodies on an assembly line show computers in which field?",
        steps: ["The robots make a product, so the field is manufacturing.", "The Manufacturing row names CAM and robotics."],
        answer: "Manufacturing (CAM and robotics)",
      },
      practiceSet: [
        { prompt: "What does RFID stand for?", answer: "Radio Frequency Identification" },
        { prompt: "What does CAM stand for?", answer: "Computer-Aided Manufacturing" },
        { prompt: "Cash machines and online banking show computers in which sector?", answer: "The service industry (banking)" },
        { prompt: "Which type of computer runs the models that forecast a cyclone's path?", answer: "A supercomputer" },
      ],
      traps: [
        {
          title: "Service is not manufacturing",
          body: "Booking a ticket or opening an account sells a service, so it is the service industry. Making cars or machines is manufacturing, even when a computer controls the line.",
        },
        {
          title: "CAD designs, CAM makes, simulation tests",
          body: "CAD is for drawing and modelling the object, CAM for making it, and simulation software for testing how it would behave. A question about designing before building wants CAD.",
        },
      ],
    },
  ],
};
