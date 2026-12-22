import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_CC_SENSORY_NOTE: SubtopicNote = {
  subtopicName: "Sensory Receptors",
  title: "Sensory Receptors: Receptor Types, the Eye and the Ear",
  oneLineDefinition:
    "Exteroceptors against interoceptors, the layers and regions of the eyeball with the path of light, and the parts of the ear with the mechanisms of hearing and balance.",
  whyItMatters:
    "16 questions: two from 2025 and fourteen from 2026. Seven are on the eye (the fovea, blind spot, choroid, lens and the path of light), six on the ear (the organ of Corti, the otolithic membrane, the order of sound transmission, how hair cells fire), and three ask how receptors are grouped. Most are two-statement or match-the-column items built straight from the book's chart of receptors and its eye and ear text.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbcc-receptor-types",
      name: "Types of receptors",
      intuition:
        "Sort receptors by where the news comes from. Exteroceptors are the body's reporters on the outside world: light, sound, balance, heat, touch, taste, smell. Interoceptors report from inside: an empty stomach, a stretched muscle, the pressure in an artery.",
      definition:
        "**I. Exteroceptors** receive **external** stimuli:\n" +
        "- **Phonoreceptors:** organ of Corti in the inner ear, for **sound**.\n" +
        "- **Statoreceptors:** in the inner ear (semicircular canals), for **balance and equilibrium**.\n" +
        "- **Photoreceptors:** retina, for **vision**.\n" +
        "- **Thermoreceptors:** skin, for heat and cold.\n" +
        "- **Mechanoreceptors:** skin, for touch, pain and pressure.\n" +
        "- **Chemoreceptors:** **gustatoreceptors** (taste buds: sweet, salt, sour, bitter, umami) and **olfactory receptors** (nose, about 10,000 smells).\n\n" +
        "**II. Interoceptors** receive stimuli from **within** the body:\n" +
        "- **Enteroceptors:** internal organs (hunger, thirst, pain, osmotic change).\n" +
        "- **Proprioceptors:** joints, muscles and tendons (movement, tension, vibration).\n" +
        "- **Baroreceptors:** walls of the atria, venae cavae, aortic arch and carotid sinus; sense **blood pressure**. They are also treated as **mechanoreceptors that receive signals from internal organs**.",
      table: {
        columns: ["Receptor", "Group", "Location", "Senses"],
        rows: [
          {
            cells: ["Phonoreceptor", "Exteroceptor", "Organ of Corti, inner ear", "Sound"],
            noteAmber: "26 April 2026 Shift I: the organ of Corti was a phonoreceptor, against statoreceptor and mechanoreceptor.",
            pyqExampleId: "25622994-e671-4e5e-a56d-5b5f419a6045",
          },
          { cells: ["Statoreceptor", "Exteroceptor", "Semicircular canals, inner ear", "Balance and equilibrium"] },
          { cells: ["Photoreceptor", "Exteroceptor", "Retina", "Light"] },
          { cells: ["Proprioceptor", "Interoceptor", "Joints, muscles, tendons", "Movement and tension"] },
          {
            cells: ["Baroreceptor", "Interoceptor", "Atria, venae cavae, aortic arch, carotid sinus", "Blood pressure"],
            noteAmber: "22 April 2026 Shift I: the receptor like a mechanoreceptor but taking stimuli from internal organs was the baroreceptor.",
            pyqExampleId: "4729e9b8-7575-4031-940b-0b6f633748ff",
          },
        ],
      },
      pyqExampleId: "239ecfbe-f93c-4882-9d60-542904e56e47",
      selfCheckExample: {
        prompt: "After a long run a girl feels exactly how bent her knee is with her eyes shut. Which receptors tell her, and are they exteroceptors or interoceptors?",
        steps: [
          "The position of a joint is sensed in the joint, muscles and tendons.",
          "Those receptors take stimuli from inside the body.",
        ],
        answer: "Proprioceptors, which are interoceptors.",
      },
      practiceSet: [
        { prompt: "Which receptors in the tongue sense umami?", answer: "Gustatoreceptors of the taste buds" },
        { prompt: "What do enteroceptors respond to?", answer: "Stimuli from internal organs such as hunger, thirst and osmotic change" },
        { prompt: "Name two places where baroreceptors are found.", answer: "Any two of: walls of the atria, venae cavae, aortic arch, carotid sinus" },
        { prompt: "Into which group, exteroceptors or interoceptors, do thermoreceptors of the skin fall?", answer: "Exteroceptors" },
      ],
      traps: [
        {
          title: "Statoreceptors count as exteroceptors",
          body: "Balance sounds like an inside job, so students drop **statoreceptors** from the exteroceptor list. The book places them with the **exteroceptors**; the odd one out is the **baroreceptor**, an interoceptor.",
        },
        {
          title: "Organ of Corti hears, it does not balance",
          body: "The organ of Corti is the **phonoreceptor**. Balance is the work of the **semicircular canals** and the **maculae** of the vestibule.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-eye",
      name: "The eye: layers, regions and the path of light",
      intuition:
        "The eyeball is a camera with three coats. The tough white coat holds its shape and becomes the clear window (cornea) at the front. The dark middle coat feeds the film and makes the adjustable shutter (iris). The film itself, the retina, has a sharpest spot (fovea) and a blank spot where the cable leaves (blind spot).",
      definition:
        "Three layers of the eyeball wall:\n" +
        "- **Sclera:** outermost, **dense connective tissue**; its transparent front part is the **cornea**.\n" +
        "- **Choroid (uvea):** middle, **vascular and pigmented**. The **choroid proper** prevents internal reflection and its blood vessels **supply nutrition and oxygen to the retina**. The **ciliary body** secretes aqueous humor and holds the lens by suspensory ligaments. The **iris** is the coloured part that **regulates the size of the pupil**.\n" +
        "- **Retina:** innermost, light sensitive. **Cones**: daylight and colour vision, three kinds for **red, green and blue**; **white** is sensed when **all three are stimulated equally at the same time**. **Rods**: dim light, with **rhodopsin** (a vitamin A derivative).\n\n" +
        "Regions of the retina:\n" +
        "- **Blind spot:** where the **optic nerve and blood vessels leave**; **no rods or cones**.\n" +
        "- **Macula lutea (yellow spot):** lateral to and above the blind spot. At its centre the **fovea centralis**, with the **maximum density of cones** (only cones), is the place of **sharpest vision**.\n\n" +
        "- The **lens and suspensory ligaments** divide the cavity into the **aqueous chamber** (front) and the **vitreous chamber** (back).\n" +
        "- **Accommodation:** the ability of the lens to focus light from near and far objects on the retina.\n" +
        "- **Path of light:** conjunctiva, **cornea, pupil, lens, retina**.",
      table: {
        columns: ["Part", "Key fact"],
        rows: [
          { cells: ["Sclera", "Outer layer of dense connective tissue; cornea at the front"] },
          {
            cells: ["Choroid proper", "Blood vessels feed the retina; pigment stops reflection"],
            noteAmber: "23 April 2026 Shift II: the main function of the choroid was to supply nutrition and oxygen to the retina.",
            pyqExampleId: "71a062a0-f22c-4f24-86c3-5fd752cf78f9",
          },
          { cells: ["Iris", "Coloured part that regulates the pupil"] },
          {
            cells: ["Fovea centralis", "Only cones, sharpest vision"],
            noteAmber: "23 April 2026 Shift I: the fovea has only cones.",
            pyqExampleId: "c3ba67e7-2b86-482e-a574-7190aa747ff5",
          },
          {
            cells: ["Blind spot", "Optic nerve leaves; no rods or cones"],
            noteAmber: "9 April 2025 Shift I: the wrong statement about the macula lutea gave it the exit of the optic nerve.",
            pyqExampleId: "5e331499-5c3b-4211-8ea0-cecb324babdf",
          },
        ],
      },
      pyqExampleId: "08cc1b0c-363e-49f9-9d7b-0388ea0af1ae",
      selfCheckExample: {
        prompt: "A person loses the rods of his retina but keeps all his cones. In which light will he see poorly, and which pigment has he lost?",
        steps: [
          "Rods work in dim light; cones work in daylight.",
          "The pigment of the rods is rhodopsin.",
        ],
        answer: "He sees poorly in dim light, having lost rhodopsin.",
      },
      practiceSet: [
        { prompt: "Which part of the eye secretes the aqueous humor?", answer: "The epithelium of the ciliary body" },
        { prompt: "What jelly fills the posterior chamber of the eye?", answer: "The vitreous humor" },
        { prompt: "What is the transparent front part of the sclera called?", answer: "The cornea" },
        { prompt: "Rods use a pigment derived from which vitamin?", answer: "Vitamin A" },
      ],
      traps: [
        {
          title: "Lens, not lens and cornea",
          body: "The eyeball cavity is divided into two chambers by the **lens and suspensory ligaments**. A statement crediting the **cornea** with this is false.",
        },
        {
          title: "Blind spot and fovea are opposites",
          body: "The **blind spot** has **no** photoreceptors and is where the optic nerve leaves. The **fovea** has the **most cones** and gives the sharpest image. Options give one the other's feature.",
        },
        {
          title: "White light needs all three cones",
          body: "White is not 'no cone firing' or two cones together: it is **all three kinds of cones stimulated equally at once**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbcc-ear",
      name: "The ear: hearing and balance",
      intuition:
        "Sound reaches the inner ear as a relay race: air shakes the eardrum, three tiny bones pass the shake on, fluid in the cochlea ripples, and the floor under the hair cells lifts them against a jelly roof. That press is what fires the nerve.",
      definition:
        "- **External ear:** **pinna** (elastic cartilage), auditory canal and **tympanic membrane**, which passes sound waves on to the ossicles.\n" +
        "- **Middle ear:** **malleus, incus and stapes** (the stapes is the smallest bone) amplify the vibrations; the **Eustachian tube** connects the middle ear to the **pharynx**.\n" +
        "- **Inner ear:** a bony labyrinth with **perilymph** around a membranous labyrinth with **endolymph**, in three parts: **vestibule, semicircular ducts and cochlea**.\n" +
        "- **Cochlea:** three chambers separated by **Reissner's membrane** and the **basilar membrane**. The **organ of Corti** sits on the **basilar membrane**; its hair cells carry stereocilia under the jelly-like **tectorial membrane**.\n" +
        "- **Hearing:** pinna, eardrum, ossicles, **oval window**, cochlea. Waves in the endolymph ripple the basilar membrane; its **upward movement presses the hair cells against the tectorial membrane**, which starts impulses in the **auditory nerve**.\n" +
        "- **Balance:** the **vestibule** has the **utriculus and sacculus**, each with a **macula** of hair cells and supporting cells; the hair tips sit in the **otolithic membrane** holding **otoliths** (CaCO₃ and protein). The three **semicircular canals** lie at right angles, each with a crista in its **ampulla**. **Cristae: dynamic balance**; **maculae: static balance**.",
      table: {
        columns: ["Part", "What it is or does"],
        rows: [
          {
            cells: ["Organ of Corti", "Sensory epithelium on the basilar membrane; hearing"],
            noteAmber: "23 April 2026 Shift I: the statement that the organ of Corti maintains equilibrium was the false one.",
            pyqExampleId: "72aafd5f-4832-473d-8d5b-21a6ba4c704b",
          },
          {
            cells: ["Semicircular canals", "Dynamic balance and posture"],
            noteAmber: "9 April 2025 Shift II: matched with dynamic balance, while the Eustachian tube joined the middle ear to the pharynx.",
            pyqExampleId: "eea05ed2-43a1-4bcc-a138-1fc22c7d6046",
          },
          {
            cells: ["Otolithic membrane", "Gelatinous sheet over the maculae, with otoliths"],
            pyqExampleId: "4bf0f776-e952-4b53-b920-ef38c6377cbb",
          },
          { cells: ["Tectorial membrane", "Jelly roof that the hair cells press against"] },
          { cells: ["Eustachian tube", "Connects the middle ear to the pharynx"] },
        ],
      },
      pyqExampleId: "ccde42d6-8d67-49a2-999e-d653e91708aa",
      selfCheckExample: {
        prompt: "Put these in the order a sound passes them: stapes, pinna, cochlea, eardrum, auditory canal.",
        steps: [
          "Sound is collected by the pinna and runs down the auditory canal to the eardrum.",
          "The eardrum shakes the ossicles, the last of which is the stapes, and the stapes passes it to the cochlea.",
        ],
        answer: "Pinna, auditory canal, eardrum, stapes, cochlea.",
      },
      practiceSet: [
        { prompt: "Which fluid fills the membranous labyrinth?", answer: "Endolymph" },
        { prompt: "Of what are otoliths made?", answer: "Calcium carbonate and protein" },
        { prompt: "Which receptors sense static balance: the cristae or the maculae?", answer: "The maculae of the utriculus and sacculus" },
        { prompt: "Which is the smallest bone of the body?", answer: "The stapes" },
      ],
      traps: [
        {
          title: "Basilar moves up, tectorial stays",
          body: "Impulses start when the **basilar membrane moves up** and the hair cells press against the **tectorial membrane**. Options that move **Reissner's membrane** or the **otolithic membrane**, or the basilar membrane **downward**, are wrong.",
        },
        {
          title: "Otolithic for balance, tectorial for hearing",
          body: "Hair tips of the **maculae** sit in the **otolithic** membrane; hair cells of the **organ of Corti** meet the **tectorial** membrane. A fill-in on the macula is never 'tectorial'.",
        },
        {
          title: "True, but not the reason",
          body: "In an assertion and reason on the vestibule, both lines can be true while the macula does **not explain** why the vestibule has two sacs. Check the link, not just each line.",
        },
      ],
    },
  ],
};
