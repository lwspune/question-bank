import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_FLO_LIGHT_NOTE: SubtopicNote = {
  subtopicName: "Mirrors, Lenses and Refraction",
  title: "Mirrors, Lenses and How Light Bends",
  oneLineDefinition:
    "The images a plane, concave or convex mirror makes, what a convex or concave lens does to light, why light bends and splits into colours, and the three wave effects: interference, diffraction and polarisation.",
  whyItMatters:
    "Eight questions in the bank, two on each of four ideas: mirrors, lenses, refraction with dispersion, and the wave effects of light. Seven are marked easy and every one is a single fact, so four short tables are enough to win them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbfloli-mirrors",
      name: "Plane, concave and convex mirrors",
      intuition:
        "A mirror sends light back. A flat mirror sends it back unchanged, so you see yourself at the same size. A mirror curved inwards like a cave (concave) can gather light to a point, and a mirror bulging outwards (convex) spreads it, which squeezes a wide scene into a small picture.",
      definition:
        "- **Plane mirror**: the image is **virtual, erect and the same size**, as far behind the mirror as the object is in front, and **laterally inverted** (left and right swap).\n" +
        "- **Concave mirror** (converging): the image depends on where the object stands. Every position gives a **real, inverted** image except one: an object between the **focus F and the pole P** gives a **virtual, erect, enlarged** image behind the mirror.\n" +
        "- **Convex mirror** (diverging): the image is **always virtual, erect and diminished**, behind the mirror between P and F, and it shows a wide field of view.\n" +
        "- **Mirror formula**: \\(\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}\\), with focal length \\(f = \\frac{R}{2}\\) (half the radius of curvature).\n" +
        "- **Everyday mirrors**: a polished spoon is a curved mirror, concave on its hollow side and convex on its back.\n" +
        "- **Speed move**: an image that is real is always inverted, and an image that is virtual is always erect. So an option pairing real with upright, or virtual with inverted, is wrong before you think about the mirror.",
      table: {
        columns: ["Mirror or object position", "Image", "Used in"],
        rows: [
          { cells: ["Plane mirror", "Virtual, erect, same size, laterally inverted", "Dressing mirror, periscope"] },
          { cells: ["Concave, object beyond C", "Real, inverted, diminished, between F and C", "Reflecting telescope"] },
          { cells: ["Concave, object at C", "Real, inverted, same size, at C", "Lab demonstration"] },
          { cells: ["Concave, object at F", "Real, inverted, at infinity (parallel rays)", "Torch and headlight reflectors"] },
          { cells: ["Concave, object between F and P", "Virtual, erect, enlarged, behind the mirror", "Shaving, make-up and dentist's mirrors"] },
          { cells: ["Convex, any position", "Virtual, erect, diminished, behind the mirror", "Rear-view mirrors of vehicles"] },
          { cells: ["Shining spoon", "Hollow side acts as concave, back as convex", "A curved mirror in the kitchen"], pyqExampleId: "cf702fa9-2630-41f3-a53a-f4c30065475a" },
        ],
      },
      pyqExampleId: "de9800c3-5687-4b50-ba1f-c372c07ce356",
      selfCheckExample: {
        prompt: "The mirror on the side of a bus shows the whole road behind it, but the cars in it look smaller than they are. Which kind of mirror is it, and what kind of image does it make?",
        steps: [
          "A wide view with small images is the mark of a diverging mirror, one that bulges outwards.",
          "That is a convex mirror, and a convex mirror always gives a virtual, erect, diminished image.",
        ],
        answer: "A convex mirror; the image is virtual, erect and diminished.",
      },
      practiceSet: [
        { prompt: "A boy stands 2 m in front of a plane mirror. How far is his image from him?", answer: "4 m (the image is 2 m behind the mirror)" },
        { prompt: "A concave mirror has a radius of curvature of 30 cm. What is its focal length?", answer: "15 cm" },
        { prompt: "Which mirror is fitted as the rear-view mirror of a motorcycle?", answer: "A convex mirror" },
        { prompt: "Where must an object be placed in front of a concave mirror to get a real, inverted image of the same size?", answer: "At the centre of curvature C" },
        { prompt: "Which kind of mirror is used in a car headlight to send the light out as a parallel beam?", answer: "A concave mirror, with the bulb at its focus" },
      ],
      traps: [
        {
          title: "Real and upright never go together",
          body: "A real image is always **inverted** and a virtual image is always **erect**. Options such as real and upright, or virtual and inverted, describe no image any mirror makes.",
        },
        {
          title: "A concave mirror can make a virtual image",
          body: "Most positions give a real image, but an object between the **focus and the pole** gives a **virtual, erect, enlarged** image. That is the shaving mirror case.",
        },
        {
          title: "The convex mirror never enlarges",
          body: "Wherever the object is, a **convex** mirror gives a **diminished** image. Only a **concave** mirror can enlarge.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbfloli-lenses",
      name: "Convex and concave lenses and their uses",
      intuition:
        "A lens bends light as it passes through. A lens thicker in the middle (convex) bends the rays inwards so they meet: it gathers light. A lens thinner in the middle (concave) bends them outwards so they spread: it scatters light.",
      definition:
        "- **Convex lens** (converging): thicker at the centre. Rays parallel to its axis meet at its **principal focus**. A biconvex lens bulges on both sides.\n" +
        "- **Concave lens** (diverging): thinner at the centre. Parallel rays spread out as if they came from a focus in front of the lens. It always gives a **virtual, erect, diminished** image.\n" +
        "- **Simple microscope** (magnifying glass): one **convex lens of short focal length**. An object kept **within its focal length** gives a **virtual, erect, enlarged** image.\n" +
        "- **Power** of a lens: \\(P = \\frac{1}{f}\\), with \\(f\\) in metres; the unit is the **dioptre** (D). A convex lens has positive power and a concave lens negative power.\n" +
        "- **Lens formula**: \\(\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}\\).\n" +
        "- **Spectacle lenses**: concave for short sight (myopia), convex for long sight (hypermetropia), bifocal (two powers in one lens) for presbyopia, cylindrical for astigmatism.\n" +
        "- **Speed move**: if the question says focus, magnify, burn paper in sunlight or a microscope, the answer is convex. If it says spread or diverge, it is concave.",
      table: {
        columns: ["Lens", "What it does", "Used in"],
        rows: [
          { cells: ["Convex (biconvex)", "Converges parallel rays to a focus", "Simple microscope, camera, projector, eye lens"], pyqExampleId: "6b600bcc-2695-4c94-9021-12a1b7e7d45a" },
          { cells: ["Concave (biconcave)", "Diverges parallel rays", "Spectacles for short sight, door peephole"] },
          { cells: ["Plano-convex", "Converges, flat on one side", "Condenser lenses"] },
          { cells: ["Cylindrical", "Focuses light to a line, not a point", "Spectacles for astigmatism"] },
          { cells: ["Bifocal", "Two powers in one lens: far view above, near view below", "Spectacles for presbyopia"] },
        ],
      },
      pyqExampleId: "cfe48c97-55ae-43ca-8bde-e294ace6adf8",
      selfCheckExample: {
        prompt: "An optician writes a power of +2.5 D for one lens and −2 D for another. Find the focal length of each, and say which one is a convex lens.",
        steps: [
          "Power is the reciprocal of focal length in metres, so focal length is 1 divided by the power.",
          "For +2.5 D: 1 ÷ 2.5 = 0.4 m, which is 40 cm. For −2 D: 1 ÷ 2 = 0.5 m, which is 50 cm, on the diverging side.",
          "Positive power belongs to a converging lens, so the +2.5 D lens is convex and the −2 D lens is concave.",
        ],
        answer: "+2.5 D: 40 cm, convex. −2 D: 50 cm, concave.",
      },
      practiceSet: [
        { prompt: "What is the unit of the power of a lens?", answer: "The dioptre" },
        { prompt: "Which lens is used in spectacles to correct short sight (myopia)?", answer: "A concave lens" },
        { prompt: "What is the power of a convex lens of focal length 20 cm?", answer: "+5 D" },
        { prompt: "Which lens corrects astigmatism of the eye?", answer: "A cylindrical lens" },
        { prompt: "Where must an object be kept from a convex lens to see a virtual, erect, enlarged image of it?", answer: "Within the focal length, between the focus and the lens" },
      ],
      traps: [
        {
          title: "A magnifier is convex, not concave",
          body: "A simple microscope is a **convex** lens of short focal length. A **concave** lens only ever gives a smaller image, so it cannot magnify.",
        },
        {
          title: "Focal length goes in metres for power",
          body: "\\(P = \\frac{1}{f}\\) needs \\(f\\) in **metres**. A 25 cm lens has power 1 ÷ 0.25 = 4 D, not 1 ÷ 25.",
        },
        {
          title: "Bifocal is a spectacle lens, not a focusing type",
          body: "A **bifocal** lens holds two powers for a person with presbyopia. The lens that brings parallel rays to one focus is the **convex** lens.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbfloli-refraction",
      name: "Refraction, total internal reflection and dispersion",
      intuition:
        "Light travels at different speeds in different materials: fastest in vacuum, slower in water and slower still in glass. When it crosses from one into another at a slant, the change of speed turns it, the way a cart turns when one wheel runs onto sand first.",
      definition:
        "- **Refraction**: the bending of light as it passes from one transparent medium into another, because its **speed changes**. Going into a denser medium (air to glass) it bends **towards the normal**; coming out, it bends **away**.\n" +
        "- **Speed of light** in vacuum is about \\(3 \\times 10^8\\) m/s. **Refractive index** \\(n = \\frac{c}{v}\\): for glass about 1.5, for water about 1.33.\n" +
        "- **Total internal reflection**: when light goes from a **denser to a rarer** medium at an angle **greater than the critical angle**, none of it comes out; it all reflects back. It explains the sparkle of a diamond, optical fibres and the mirage.\n" +
        "- **Dispersion**: a glass prism splits white light into its seven colours (VIBGYOR), because glass refracts each colour by a different amount. **Violet bends most, red least**. The band of colours is the **spectrum**. A rainbow is dispersion in raindrops, with refraction and internal reflection.\n" +
        "- **Scattering** is different: tiny particles of air send light off in all directions, blue far more than red. It makes the sky blue and the rising and setting sun red.\n" +
        "- **Speed move**: ask what the light did. Bent at a boundary: refraction. Split into colours: dispersion. Sent off by particles: scattering. Bounced back from a surface: reflection.",
      table: {
        columns: ["Effect", "What the light does", "Everyday example"],
        rows: [
          { cells: ["Refraction", "Bends on passing into another medium", "A pencil looks bent in a glass of water; a pool looks shallower"] },
          { cells: ["Atmospheric refraction", "Bends through air layers of changing density", "Stars twinkle; the sun is seen about 2 minutes before it rises"] },
          { cells: ["Total internal reflection", "Reflects wholly inside a denser medium", "Diamond sparkle, optical fibres, mirage"] },
          { cells: ["Dispersion", "Splits into colours because each bends differently", "Spectrum from a prism, rainbow"], pyqExampleId: "6fcf8947-c574-4635-b911-466876dc2e0e" },
          { cells: ["Scattering", "Sent off in all directions by tiny particles", "Blue sky, red sunset, red danger signals"] },
          { cells: ["Reflection", "Bounces back from a surface", "Image in a mirror or still water"] },
        ],
      },
      pyqExampleId: "bc42f4d9-6561-4aa7-a001-cb53ed8fe01e",
      selfCheckExample: {
        prompt: "Water has a refractive index of 1.33 and diamond 2.42. In which of the two does light travel faster, and roughly how fast is it in water?",
        steps: [
          "Refractive index is c divided by the speed in the medium, so a larger index means a slower speed.",
          "Water's index is smaller, so light is faster in water than in diamond.",
          "In water: \\(\\frac{3 \\times 10^8}{1.33} \\approx 2.26 \\times 10^8\\) m/s.",
        ],
        answer: "Faster in water, at about \\(2.26 \\times 10^8\\) m/s.",
      },
      practiceSet: [
        { prompt: "Which colour of white light is bent the most by a glass prism?", answer: "Violet" },
        { prompt: "Which effect makes the stars twinkle?", answer: "Atmospheric refraction" },
        { prompt: "Which effect explains the sparkle of a cut diamond?", answer: "Total internal reflection" },
        { prompt: "What is the speed of light in glass of refractive index 1.5?", answer: "\\(2 \\times 10^8\\) m/s" },
        { prompt: "Which effect makes the clear sky look blue?", answer: "Scattering of light" },
      ],
      traps: [
        {
          title: "The spectrum is dispersion, though refraction causes it",
          body: "A prism makes a spectrum because it refracts each colour differently, and that **splitting** has its own name: **dispersion**. Answer dispersion when asked what forms the spectrum.",
        },
        {
          title: "Total internal reflection needs denser to rarer",
          body: "It happens only when light travels from a **denser** medium into a **rarer** one, at an angle above the **critical angle**. Light going from air into glass is never totally reflected.",
        },
        {
          title: "The blue sky is scattering, not dispersion",
          body: "The sky is blue because air particles **scatter** blue light most. Dispersion is the splitting of white light by a prism or raindrops.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbfloli-waves",
      name: "Interference, diffraction and polarisation",
      intuition:
        "Some things light does can only be explained if light is a wave. Two waves meeting can add up or cancel out. A wave can creep round an edge. And a wave that shakes sideways can be filtered so that only one direction of shaking gets through.",
      definition:
        "- **Interference**: two light waves from coherent sources overlap. Where crest meets crest they add (**bright fringe**, constructive); where crest meets trough they cancel (**dark fringe**, destructive). Young's double slit experiment showed it. The colours of a **soap bubble** or an **oil film** on water come from interference.\n" +
        "- **Diffraction**: light **bends round the edge** of an obstacle or spreads out after passing through a narrow opening. It is strong when the opening is about the size of the wavelength.\n" +
        "- In both, **energy is conserved**: it is only **redistributed**, more at the bright places and less at the dark ones.\n" +
        "- **Polarisation**: ordinary light vibrates in every direction across its path. A **polaroid** lets through only the vibrations in one plane, so unpolarised light comes out **polarised with half its intensity**. Polaroid sunglasses and camera filters use this to cut **glare**.\n" +
        "- Only a **transverse** wave can be polarised, so polarisation proves light is **transverse**. Sound, a longitudinal wave, cannot be polarised.",
      table: {
        columns: ["Effect", "What happens", "Shows or explains"],
        rows: [
          { cells: ["Interference", "Two waves add or cancel, making bright and dark fringes", "Colours of soap bubbles and oil films"] },
          { cells: ["Diffraction", "Light bends round edges and spreads through narrow gaps", "Light is a wave; colours seen on a CD's surface"] },
          { cells: ["Polarisation", "Only one plane of vibration passes a polaroid", "Light is transverse"] },
          { cells: ["Polaroid filter", "Halves the intensity of unpolarised light", "Cuts glare in sunglasses and cameras"], pyqExampleId: "e6da5b93-71ab-4ce3-8fe2-0f78b930b52a" },
        ],
      },
      pyqExampleId: "78ecbb2e-eee5-4d32-a465-9a9cafa18aba",
      selfCheckExample: {
        prompt: "A thin layer of oil spilt on a wet road shows bands of bright colour in sunlight. Which wave effect causes the colours, and what happens to the energy of the light there?",
        steps: [
          "Light reflects from the top and the bottom of the thin oil layer, and the two reflected waves overlap.",
          "Overlapping waves adding and cancelling is interference. Different colours are strengthened at different thicknesses, so bands of colour appear.",
          "No energy is made or lost: it is moved from the dark places to the bright ones.",
        ],
        answer: "Interference; the light energy is only redistributed.",
      },
      practiceSet: [
        { prompt: "Which property of light proves that light is a transverse wave?", answer: "Polarisation" },
        { prompt: "What is the bending of light round the edge of an obstacle called?", answer: "Diffraction" },
        { prompt: "Unpolarised light of intensity 80 units passes through one polaroid. What intensity comes out?", answer: "40 units, half of it" },
        { prompt: "Which wave effect gives a soap bubble its colours?", answer: "Interference" },
        { prompt: "Can sound waves be polarised? Give the reason.", answer: "No, because sound is a longitudinal wave" },
      ],
      traps: [
        {
          title: "Dark fringes do not destroy energy",
          body: "In interference and diffraction the total energy stays the same. It is **redistributed**: what the dark fringes lose, the bright fringes gain.",
        },
        {
          title: "A polaroid halves the light, it does not sharpen the picture",
          body: "A polaroid filter passes one plane of vibration and **halves** the intensity of unpolarised light, which cuts glare. It does not change a camera's resolution or focus.",
        },
        {
          title: "Polarisation is the proof of a transverse wave",
          body: "Interference and diffraction show light is a **wave**, but sound shows them too. Only **polarisation** shows the wave is **transverse**.",
        },
      ],
    },
  ],
};
