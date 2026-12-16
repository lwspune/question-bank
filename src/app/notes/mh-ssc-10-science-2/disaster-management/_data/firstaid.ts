import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_DM_FIRSTAID_NOTE: SubtopicNote = {
  subtopicName: "First Aid",
  title: "First Aid",
  oneLineDefinition:
    "First aid is the primary help given to a disaster victim before actual medical treatment: it aims to save life, relieve pain and stop the condition getting worse, and it needs a first aid kit and the right way to carry the victim.",
  whyItMatters:
    "6 questions, four of them from board papers: the materials in a first aid box (2024 and 2026), and the precautions or first aid for a disaster shown in a picture, such as an earthquake, a fire or a snake bite (2024 and 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2dm-firstaid",
      name: "First aid and emergency action",
      intuition:
        "In the first minutes after an accident there is no doctor, only the people around. What they do in those minutes can decide whether the victim lives.",
      definition:
        "- Victims of a disaster need some **primary help before actual medical treatment**: that is **first aid**.\n" +
        "- We face major or minor disasters in **daily life**: accidents, stampede, injuries in fighting, electric shock, burns, heat shock, snake bite, dog bite, fire due to electric short circuit, epidemic of any disease.\n" +
        "- Knowing first aid lets you help classmates or people around you who are injured. **Helping each other in a disaster is our ethical responsibility.**\n" +
        "- In an emergency the victim is carried by the **cradle method**, **carrying on back** or **carrying on two hands**; the method **depends upon the condition of the victim**.",
      table: {
        columns: ["Objective of first aid", "What it means"],
        rows: [
          { cells: ["Saving lives", "Keep the victim alive until a doctor takes over"] },
          { cells: ["Relieving the pains", "Make the victim more comfortable"] },
          { cells: ["Preventing deterioration of the condition of victims", "Stop the injury or illness getting worse"] },
          {
            cells: ["Attempt to improve the condition", "Help the victim recover"],
            pyqExampleId: "2f0e2843-c6e2-481a-a2d2-a9614c9a61dc",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name three methods of carrying a victim in an emergency, and say what decides which one is used.",
        steps: [
          "The book names the cradle method, carrying on back and carrying on two hands.",
          "The method depends upon the condition of the victim.",
        ],
        answer: "Cradle method, carrying on back, carrying on two hands; the victim's condition decides",
      },
      practiceSet: [
        { prompt: "What is first aid?", answer: "Primary help given to a victim before actual medical treatment" },
        { prompt: "Name two disasters of daily life given in the book.", answer: "Any two of accidents, stampede, injuries in fighting, electric shock, burns, heat shock, snake bite, dog bite, short-circuit fire, epidemic" },
        { prompt: "Write any two objectives of first aid.", answer: "Any two of saving lives, relieving the pains, preventing deterioration of the condition, attempt to improve the condition" },
      ],
      pyqExampleId: "68afbc0e-5dad-4aaf-afb4-01c0fc55a4b2",
      traps: [
        {
          title: "First aid as the full treatment",
          body: "First aid comes before actual medical treatment; the victim must still be taken to a doctor or hospital.",
        },
        {
          title: "One way to carry every victim",
          body: "The carrying method depends on the victim's condition; name the three methods and say so.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-kit",
      name: "The first aid kit",
      intuition:
        "First aid needs a few things at hand: something to clean a wound, something to cover it, and simple tools. A kit keeps them ready in one place.",
      definition:
        "- It is essential to have the material for first aid with us, kept in a **first aid kit**. You can also prepare a kit yourself.\n" +
        "- It is also important to **use whatever material is available** in the given condition.\n" +
        "- For a list question, write the **book's items** by name: bandages and gauze, cotton, antiseptic, and the tools.",
      table: {
        columns: ["Group", "Material in the first aid box"],
        rows: [
          {
            cells: ["To cover wounds", "Bandage strips of different size, wound gauze, triangular and circular bandage, band aid"],
            pyqExampleId: "6f53a5f6-98e9-49a4-bac1-cedc27eb1c9f",
            noteAmber: "Board 2024 and board 2026 both asked six materials.",
          },
          { cells: ["To clean and protect", "Medicated cotton, antiseptic (Dettol, Savlon), soap, clean and dry cloth pieces, hand gloves, petroleum jelly"] },
          { cells: ["Tools", "Scissor, blade, needle, safety pins, small pins, thermometer, torch"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which two antiseptics does the book name for the first aid box, and which two kinds of bandage besides strips?",
        steps: [
          "Antiseptics: Dettol and Savlon.",
          "Bandages: triangular and circular bandage.",
        ],
        answer: "Dettol, Savlon; triangular and circular bandage",
      },
      practiceSet: [
        { prompt: "Name a tool in the first aid box used to measure body temperature.", answer: "Thermometer" },
        { prompt: "Name two things in the first aid box used to cover a wound.", answer: "Any two of bandage strips, wound gauze, triangular or circular bandage, band aid" },
        { prompt: "If the first aid box is not at hand, what should you do?", answer: "Use whatever material is available in the given condition" },
      ],
      pyqExampleId: "d2a1234e-3b11-4302-bc66-ce976820ea26",
      traps: [
        {
          title: "Medicines in the box",
          body: "Write the book's materials (bandages, gauze, cotton, antiseptic, scissor, thermometer), not tablets or syrups.",
        },
        {
          title: "Writing fewer than asked",
          body: "The board asks a fixed number of materials; each correct name carries a part of the mark, so write the full count.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2dm-precautions",
      name: "Precautions and first aid in common disasters",
      intuition:
        "Each disaster has its own first moves. Knowing them in advance turns panic into a plan.",
      definition:
        "- The board shows pictures of disasters and asks what precautions you would take **during** them, or what first aid you would give.\n" +
        "- Name the disaster, then write **two or three clear actions** for it, and end with **calling help**: Fire fighting force 101, Ambulance 102, Disaster Control Unit 108.\n" +
        "- The book's rules for daily life also count: do not push each other on the staircase, do not touch any unclaimed object, do not spread rumours, do not make chaos at crowded places.",
      table: {
        columns: ["Disaster", "What to do"],
        rows: [
          { cells: ["Earthquake", "Take shelter under a strong table or bed, keep away from glass windows and heavy objects; outdoors, move to open ground away from buildings, trees and electric poles; do not use a lift"] },
          { cells: ["Fire", "Leave the place quickly, cover the nose and mouth with a wet cloth, keep low below the smoke, call the fire fighting force (101)"] },
          {
            cells: ["Snake bite", "Keep the victim calm and still, keep the bitten limb still and below the heart, do not cut or suck the wound, take the victim to hospital at once"],
            pyqExampleId: "c4050ad7-0c7b-4bd9-a95b-a9875da15a94",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which help-line would you call for (a) a fire in a building (b) a theft (c) a person who must reach hospital?",
        steps: [
          "The fire fighting force is 101.",
          "A theft is reported to the police on 100.",
          "An ambulance is called on 102.",
        ],
        answer: "(a) 101 (b) 100 (c) 102",
      },
      practiceSet: [
        { prompt: "Why should a lift not be used during an earthquake?", answer: "It can stop or fall, trapping people inside" },
        { prompt: "Why cover the nose and mouth with a wet cloth during a fire?", answer: "To avoid breathing the smoke" },
        { prompt: "Name one rule from the book for crowded places.", answer: "Do not make chaos at crowded places (or do not spread rumours)" },
      ],
      pyqExampleId: "c0fe7a1c-6710-4a46-a56e-fe1979cc7145",
      traps: [
        {
          title: "Precautions after the disaster",
          body: "When asked for precautions during a disaster, write what you do while it happens, not relief work days later.",
        },
        {
          title: "Cutting or sucking a snake bite",
          body: "Do not cut or suck the wound; keep the victim still and take the victim to hospital.",
        },
      ],
    },
  ],
};
