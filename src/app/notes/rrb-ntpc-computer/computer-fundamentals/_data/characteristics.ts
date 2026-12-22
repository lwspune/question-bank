import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_CF_CHARACTERISTICS_NOTE: SubtopicNote = {
  subtopicName: "Characteristics and Applications of Computers",
  title: "Characteristics and Applications of Computers",
  oneLineDefinition:
    "A computer is fast, accurate, tireless, versatile and consistent, but it has no intelligence of its own, and each field of work puts these strengths to its own use.",
  whyItMatters:
    "13 questions in the RRB NTPC Graduate bank, 11 EASY and 2 MODERATE. Eight are about the characteristics, most of them describing what a computer does and asking for the name, and five ask where computers are used, so matching a clue word to its name settles most of the page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbcfch-traits",
      name: "The characteristics of a computer",
      intuition:
        "Each characteristic answers a different question about the machine. How fast is it? How correct? Does it get tired? How many kinds of jobs can it do? Does it give the same answer every time? An RRB stem describes one of these and hides the name, so read the description and ask which question it answers.",
      definition:
        "The names RRB uses and what each one means:\n" +
        "- **Speed:** millions of operations in a second. Small times are measured in microseconds (a millionth of a second), nanoseconds and picoseconds.\n" +
        "- **Accuracy:** the results are free of errors when the data and the instructions are right.\n" +
        "- **Diligence:** it works for hours on the same job without getting tired, bored or careless.\n" +
        "- **Versatility:** it can do many different kinds of work, from sums to pictures to messages.\n" +
        "- **Consistency (reliability):** the same input with the same instructions gives the same output every time.\n" +
        "- **Storage:** it holds a large amount of data and brings any of it back when asked.\n" +
        "- **Automation:** once it has a program, it carries out every step without a person starting each one.\n" +
        "Speed move: find the clue in the stem first (\"in seconds\", \"without tiring\", \"many kinds of tasks\", \"same output\"), then strike out every option that names a different characteristic.",
      table: {
        columns: ["Characteristic", "What it means", "Clue words in a stem"],
        rows: [
          { cells: ["Speed", "Huge numbers of operations in very little time", "fraction of a second, within seconds, millions of calculations"] },
          { cells: ["Accuracy", "Correct results from correct input", "error-free, no mistakes, precise results"] },
          { cells: ["Diligence", "No tiredness, boredom or loss of focus", "works continuously, all day, does not get tired"] },
          { cells: ["Versatility", "Many different kinds of work", "various tasks, calculation and graphics and communication"] },
          { cells: ["Consistency (reliability)", "Same output for the same input every time", "identical input, always the same result"] },
          { cells: ["Storage", "Keeps large data and recalls it", "stores records, retrieves on demand"] },
          { cells: ["Automation", "Runs a stored program step by step on its own", "no human needed at each step"] },
        ],
      },
      pyqExampleId: "9bef687b-f1b2-4de9-b84b-d10ecf3e7185",
      selfCheckExample: {
        prompt:
          "A bank's computer prints 50,000 passbook entries through the night with no drop in quality by morning. Which characteristic does this show? (a) Versatility (b) Diligence (c) Storage (d) Automation",
        steps: [
          "The clue is working through the whole night with no fall in quality: that is freedom from tiredness.",
          "Versatility would need many different kinds of job, and storage is about holding data. Freedom from tiredness is diligence.",
        ],
        answer: "(b) Diligence",
      },
      practiceSet: [
        { prompt: "Which characteristic of a computer is its ability to do many different kinds of work?", answer: "Versatility" },
        { prompt: "A computer gives the same result every time it is given the same data and the same program. Which characteristic is this?", answer: "Consistency (reliability)" },
        { prompt: "Which characteristic is measured in small units of time such as nanoseconds?", answer: "Speed" },
        { prompt: "A computer that keeps working for hours without getting bored shows which characteristic?", answer: "Diligence" },
      ],
      traps: [
        {
          title: "Mixing up diligence and speed",
          body: "Speed is how much work is done in a short time. Diligence is keeping the same pace and care over a long time. A stem about hours of work without tiring wants diligence, not speed.",
        },
        {
          title: "Mixing up versatility and automation",
          body: "Versatility is the range of jobs a computer can do. Automation is doing one job's steps without a person starting each. A list of different kinds of work points to versatility.",
        },
        {
          title: "Choosing accuracy for a same-result-every-time stem",
          body: "Getting the same output from the same input every time is consistency (reliability). Accuracy is about the result being correct. RRB keeps the two apart, so pick the one the stem's words describe.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcfch-limits",
      name: "What a computer cannot do: no intelligence, garbage in, garbage out",
      intuition:
        "A computer is only as good as what it is given. It cannot think for itself, so it will process wrong data just as faithfully as right data. That is why its errors are almost always human errors in the input or the instructions.",
      definition:
        "The limits every book lists:\n" +
        "- **No IQ:** a computer has no intelligence of its own. It cannot decide what to do without instructions.\n" +
        "- **No feelings:** it has no emotions, taste or judgement.\n" +
        "- **GIGO (Garbage In, Garbage Out):** wrong input gives wrong output. The machine does not notice the mistake.\n" +
        "- GIGO is taught under **accuracy**: the computer itself does not make mistakes, so when the output is wrong, the data or the program was wrong.\n" +
        "- None of the strengths (speed, diligence, versatility) can fix bad input.",
      table: {
        columns: ["Limit or term", "What it means", "Linked to"],
        rows: [
          { cells: ["No IQ", "Cannot think or decide without instructions", "Needs a program for every task"] },
          { cells: ["No feelings", "No emotion, taste or judgement", "Cannot judge like a person"] },
          { cells: ["GIGO", "Garbage in, garbage out: wrong input gives wrong output", "Accuracy"] },
          { cells: ["Errors in output", "Come from human input or instructions", "Accuracy"] },
        ],
      },
      pyqExampleId: "2dd3f608-6d37-416a-82e0-dce014b661b0",
      selfCheckExample: {
        prompt:
          "A clerk types a student's marks as 9 instead of 90, and the computer prints a fail grade. What does this show? (a) The computer lacks speed (b) Garbage in, garbage out (c) The computer lacks diligence (d) The computer lacks storage",
        steps: [
          "The machine did its job correctly on the number it was given.",
          "The wrong grade came from the wrong input, which is garbage in, garbage out.",
        ],
        answer: "(b) Garbage in, garbage out",
      },
      practiceSet: [
        { prompt: "What does the abbreviation GIGO stand for?", answer: "Garbage In, Garbage Out" },
        { prompt: "Can a computer decide on its own what task to do without any instructions?", answer: "No: it has no intelligence (no IQ) of its own" },
        { prompt: "When a computer gives a wrong result, where does the error usually come from?", answer: "From the input data or the instructions given by a person" },
      ],
      traps: [
        {
          title: "Thinking diligence or speed can fix bad data",
          body: "A computer that works faster or longer still processes the same wrong data. Only correct input fixes a garbage-in result.",
        },
        {
          title: "Linking GIGO to diligence",
          body: "Diligence is about working without tiring. GIGO is about the correctness of the result, so books teach it under accuracy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbcfch-uses",
      name: "Where computers are used",
      intuition:
        "An application question lists a few jobs and asks which field they belong to. Picture the place where those jobs happen: a shop's office, a school office, a laboratory, a film studio. The place names the field.",
      definition:
        "How to place a list of jobs in its field:\n" +
        "- **Business and commerce:** payroll, inventory (stock) control, online sales and analysis of sales data.\n" +
        "- **Education:** student records, report cards, timetables, question papers and online classes.\n" +
        "- **Scientific research:** simulating experiments, building models of weather or molecules, heavy calculation.\n" +
        "- **Entertainment:** special effects (CGI), animation, video games and music editing.\n" +
        "- **Finance and trading:** reading fast-changing market data and spotting patterns as it arrives (real-time analytics).\n" +
        "- **Medicine:** scans such as CT and MRI, patient records and diagnosis aids.\n" +
        "Speed move: when the options are fields, find the one job in the stem that only one field does (report cards belong to a school, CGI to a film studio) and pick that field.",
      table: {
        columns: ["Field", "Typical uses of computers"],
        rows: [
          { cells: ["Business and commerce", "Payroll, inventory control, online transactions, sales analysis"] },
          { cells: ["Banking", "ATMs, core banking, online and mobile banking"] },
          { cells: ["Finance and trading", "Real-time predictive analytics on market data"] },
          { cells: ["Education", "Student records, report cards, question papers, e-learning"] },
          { cells: ["Scientific research", "Simulation of experiments, modelling, weather forecasting"] },
          { cells: ["Entertainment", "Special effects, animation, games, music"] },
          { cells: ["Medicine", "CT and MRI scans, patient records"] },
          { cells: ["Transport", "Railway and air ticket reservation"] },
          { cells: ["Manufacturing", "Computer-aided design and manufacturing (CAD/CAM), robots"] },
        ],
      },
      pyqExampleId: "4d6e375e-822c-4c0d-b125-953e16bbd1c1",
      selfCheckExample: {
        prompt:
          "A weather office runs a computer model of the monsoon to forecast rain for the next week. Which field of computer use is this? (a) Entertainment (b) Business (c) Scientific research (d) Education administration",
        steps: [
          "Building a model of a natural process and running it forward is simulation.",
          "Simulation and modelling are uses of computers in scientific research.",
        ],
        answer: "(c) Scientific research",
      },
      practiceSet: [
        { prompt: "Payroll processing and inventory control are uses of computers in which field?", answer: "Business and commerce" },
        { prompt: "Keeping student records and preparing timetables are uses of computers in which field?", answer: "Education (administration)" },
        { prompt: "Designing and running a video game is a use of computers in which field?", answer: "Entertainment" },
        { prompt: "CT and MRI scans are uses of computers in which field?", answer: "Medicine" },
      ],
      traps: [
        {
          title: "Calling every use of a computer in a company \"business\"",
          body: "A factory using CAD to design a part is manufacturing, and a lab running a simulation is research. Business and commerce means trade jobs such as sales, payroll and stock.",
        },
        {
          title: "Taking ticket booking for scientific work",
          body: "Railway or air ticket reservation is a commercial and transport use. Scientific research uses computers to simulate and model, not to sell tickets.",
        },
      ],
    },
  ],
};
