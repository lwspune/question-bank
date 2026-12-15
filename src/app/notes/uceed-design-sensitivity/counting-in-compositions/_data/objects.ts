import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_OD_CC_OBJECTS_NOTE: SubtopicNote = {
  subtopicName: "Counting Objects in a Picture",
  title: "Counting Objects in a Picture",
  oneLineDefinition:
    "Counting people, animals, instruments, letters or marks in a busy picture, where things overlap, hide or turn.",
  whyItMatters:
    "This page has 14 questions, from 2015 to 2026, 10 of them HARD. The picture is designed to make you lose your place, so the method (strips, regions, a tally) matters more than sharp eyes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucocc-crowd-scenes",
      name: "Counting in a crowd or busy scene",
      intuition:
        "A crowd picture is built to make you count someone twice or skip someone small. Break the picture into regions, count each region on its own, write the numbers down, and add at the end.",
      definition:
        "- **Divide the picture:** into horizontal strips, rows of people, or natural regions (a balcony, a foreground, a stage). Count one region completely before moving on.\n" +
        "- **Keep a tally:** write each region's count, then add. Do not hold a running count in your head across regions.\n" +
        "- **Decide the rule first:** what counts as a moustache, as spectacles (sunglasses too?), as a trunk (count where it meets the ground). Apply it the same way everywhere.\n" +
        "- **Look for the hard cases:** people seen from the back, half hidden behind a pillar, tiny faces in the distance, overlapping see-through shapes (count heads or ears, not bodies).\n" +
        "- **Sort by family:** for objects of many kinds (instruments, tools), count each family separately and add.",
      table: {
        columns: ["Problem", "Fix"],
        rows: [
          { cells: ["Losing your place", "Count in strips or regions, tally each"] },
          { cells: ["Overlapping shapes", "Count one distinctive part, such as heads"] },
          { cells: ["Objects of many kinds", "Count family by family"] },
          { cells: ["Borderline cases", "Fix the rule before counting"] },
        ],
      },
      selfCheckExample: {
        prompt: "Several see-through bird silhouettes overlap so their bodies merge into one blob. What should you count to get the number of birds?",
        steps: ["Bodies merge, so they cannot be counted reliably.", "Each bird has exactly one beak (or head), which stays distinct."],
        answer: "The beaks or heads, one per bird",
      },
      practiceSet: [
        { prompt: "Why write down each region's count instead of keeping a running total?", answer: "So you can check and add without losing your place" },
        { prompt: "Where should you count a tree trunk that is crossed by branches?", answer: "Once, where it meets the ground" },
        { prompt: "How do you count a mixed set of instruments?", answer: "Family by family, then add" },
      ],
      pyqExampleId: "92276e2d-4443-4dc8-9b4f-a1c13f9039e1",
      traps: [
        {
          title: "People from the back",
          body: "A figure seen from behind, or half hidden by a pillar, is still a person. These are the ones most often missed.",
        },
        {
          title: "Fix the rule first",
          body: "Decide whether a beard with a moustache counts, or sunglasses count as spectacles, before you start. Changing midway gives a wrong total.",
        },
        {
          title: "Head, not body",
          body: "With overlapping silhouettes, bodies merge but heads and ears stay separate. Count the part each figure has exactly one of.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucocc-marks-patterns",
      name: "Counting letters, marks and patterns",
      intuition:
        "Some counts need you to recognise a shape in any orientation (a T on its side), to ignore look-alikes (a wavy line that is not a circle), or to imagine what the picture becomes (a fan spinning).",
      definition:
        "- **A letter in any orientation:** define it by structure. A **T** is two strokes where the **end of one meets the middle of the other**; an **L** joins two strokes at their ends; E, F and H use three or four strokes.\n" +
        "- **Circles and look-alikes:** only true circles count; a wavy closed line or an open arc does not. Count colour by colour.\n" +
        "- **Shapes in a pattern:** count shapes lying on their side as well as upright ones; leave out halves cut off at the edge unless told otherwise.\n" +
        "- **Spinning objects:** each mark on a rotating blade sweeps a ring at its distance from the centre; marks at the **same distance** on different blades make **one** ring.\n" +
        "- **Open and closed objects:** an open container shows its inside walls or rim; a closed box shows a lid.",
      table: {
        columns: ["Thing to count", "Rule"],
        rows: [
          { cells: ["T in any orientation", "End of one stroke meets middle of other"] },
          { cells: ["Circles", "Only closed, true circles"] },
          { cells: ["Rings on a spinning fan", "One ring per distinct distance from centre"] },
          { cells: ["Open containers", "Inside walls or rim visible"] },
        ],
      },
      selfCheckExample: {
        prompt: "A fan has three blades. Blade 1 has dots at 2 cm and 5 cm from the centre, blade 2 at 2 cm and 7 cm, blade 3 at 5 cm. How many rings appear when it spins?",
        steps: ["Distances present: 2, 5, 7 cm.", "Dots at the same distance merge into one ring."],
        answer: "3 rings",
      },
      practiceSet: [
        { prompt: "Two strokes meet end to end at a right angle. Which letter?", answer: "L" },
        { prompt: "Does an open arc count as a circle?", answer: "No" },
        { prompt: "Do half shapes cut off at the edge of a pattern count?", answer: "Not unless the question says so" },
      ],
      pyqExampleId: "11b50920-b8b7-41ea-bbcf-d505d0050a98",
      traps: [
        {
          title: "Sideways still counts",
          body: "A T lying on its side or upside down is still a T. Recognise letters by how their strokes meet, not by which way up they are.",
        },
        {
          title: "Same distance, one ring",
          body: "Two marks on different blades at the same distance from the centre draw the same ring when the fan spins.",
        },
        {
          title: "Near-circles are not circles",
          body: "A wavy closed line or an oval may be placed to tempt you. Count only true circles.",
        },
      ],
    },
  ],
};
