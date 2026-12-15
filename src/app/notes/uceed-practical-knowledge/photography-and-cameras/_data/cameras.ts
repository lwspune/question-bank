import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_PH_CAMERAS_NOTE: SubtopicNote = {
  subtopicName: "Cameras, Lenses and Composition",
  title: "Cameras, Lenses and Composition",
  oneLineDefinition:
    "How cameras and lenses form images, the marks and accessories on a camera, which lens straightens a building, and where to place the subject and the camera.",
  whyItMatters:
    "This page has 10 questions, from 2015 to 2026, 3 of them EASY and 1 HARD. They mix plain facts about equipment with judgement about framing a shot.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckph-camera-basics",
      name: "How a camera forms an image",
      intuition:
        "Every camera, from a box with a pinhole to a cinema camera, does one thing: lets light from the scene land on film or a sensor to form a picture. Light travels in straight lines, so the picture comes out upside down and swapped left to right.",
      definition:
        "- **Image:** a real, inverted image forms on the sensor. It is turned upside down **and** reversed left to right, the same as a half turn.\n" +
        "- **Lens:** a convex (converging) lens forms that image; concave lenses spread light and cannot.\n" +
        "- **Pinhole camera:** no lens; each point of the scene sends one thin ray through the hole, giving a dim but sharp inverted image.\n" +
        "- **Focal plane mark:** the circle with a line through it on the camera body shows where the sensor sits.\n" +
        "- **Tilt-shift lens:** shifts the lens upward while the back stays upright, so tall buildings are photographed with parallel, not leaning, verticals.\n" +
        "- **Glare:** cut it by changing the camera angle, a lens hood, or a polarizing filter.\n" +
        "- **Cinema camera makers:** RED, ARRI, Canon (Cinema EOS), Sony, Blackmagic.",
      table: {
        columns: ["Item", "What it does"],
        rows: [
          { cells: ["Convex lens", "Forms a real inverted image"] },
          { cells: ["Focal plane mark", "Shows where the sensor is"] },
          { cells: ["Tilt-shift lens", "Keeps building verticals parallel"] },
          { cells: ["Lens hood", "Shades the lens from stray light"] },
          { cells: ["Polarizing filter", "Cuts reflected glare"] },
        ],
      },
      selfCheckExample: {
        prompt: "The letter F stands in front of a pinhole camera. Describe its image on the back wall.",
        steps: ["The image is inverted top to bottom.", "It is also reversed left to right.", "Together that is a half turn."],
        answer: "F turned through 180 degrees: upside down with the bars pointing left",
      },
      practiceSet: [
        { prompt: "Which lens forms the image in a camera?", answer: "A convex (converging) lens" },
        { prompt: "Which lens straightens the leaning columns of a tall building?", answer: "A tilt-shift lens" },
        { prompt: "Name one way to cut glare on a sunny day.", answer: "A lens hood, a polarizing filter or a new angle" },
      ],
      pyqExampleId: "44625174-45e4-4a7d-986f-ef91550c18b7",
      traps: [
        {
          title: "Inverted means both ways",
          body: "An image that is only upside down, or only reversed, is wrong. A camera does both, which equals a half turn.",
        },
        {
          title: "Concave is not a camera lens",
          body: "Concave and plano-concave lenses diverge light. A camera needs a converging lens.",
        },
        {
          title: "Brand traps",
          body: "Option lists mix cinema camera makers with makers of other creative tools, such as graphics tablets. Know which builds cameras.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckph-composition",
      name: "Composition and camera placement",
      intuition:
        "Composition is where things sit in the frame; placement is where the camera stands. Both decide what the viewer notices first and how they feel about it.",
      definition:
        "- **Rule of thirds:** divide the frame with two vertical and two horizontal lines; put the subject on a line or where two lines cross, and the horizon on a third line, not the middle.\n" +
        "- **Establishing shot:** the widest view, showing the whole setting; it opens (and often closes) a sequence.\n" +
        "- **Two-shot:** frames both people together; a **close-up** fills the frame with one face.\n" +
        "- **High angle:** camera above the subject, looking down; it makes the subject look small. **Low angle** looks up and makes it look powerful.\n" +
        "- **Point of view shot:** shows what a character sees, from their position, at their angle.",
      table: {
        columns: ["Shot", "Use"],
        rows: [
          { cells: ["Establishing (wide)", "Show the whole setting"] },
          { cells: ["Two-shot", "Two people together"] },
          { cells: ["Close-up", "One face or detail"] },
          { cells: ["High angle", "Subject looks small"] },
          { cells: ["Point of view", "What a character sees"] },
        ],
      },
      selfCheckExample: {
        prompt: "A photo of a sunset puts the horizon exactly across the middle of the frame. Does it follow the rule of thirds?",
        steps: ["The rule puts the horizon on the upper or lower third line.", "The middle line is not one of them."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Where does the rule of thirds put the subject?", answer: "On a third line or where two lines cross" },
        { prompt: "Which shot opens a scene by showing the whole place?", answer: "An establishing (wide) shot" },
        { prompt: "How does a low camera angle make a subject look?", answer: "Larger and more powerful" },
      ],
      pyqExampleId: "156f6390-1497-43e3-a095-3092c8c4c8ba",
      traps: [
        {
          title: "Centred is not thirds",
          body: "A subject in the middle of the frame does not follow the rule of thirds, however pleasing it looks.",
        },
        {
          title: "Whose point of view",
          body: "A point of view shot is taken from the character's own position and angle. A creature hanging above someone sees them from above, and possibly upside down.",
        },
        {
          title: "Shot order",
          body: "The wide shot sets the scene first; close-ups come once the viewer knows where they are.",
        },
      ],
    },
  ],
};
