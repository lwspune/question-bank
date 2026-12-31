// The lesson: scenes in order. A line is [key, what the voice says, the caption, picture step].
const LESSON = [
  { id: "hook", title: "Two wheels", pic: "wheels", lines: [
    ["a1", "Hello! In the next ten minutes, we will learn one idea from Rotational Dynamics. It is called the moment of inertia.", "Hello! In the next ten minutes we will learn one idea from Rotational Dynamics: the moment of inertia.", 0],
    ["a2", "Look at these two wheels. They have the same mass, and the same radius.", "Look at these two wheels. They have the same mass and the same radius.", 1],
    ["a3", "In the first wheel, all the mass is in the rim. The second wheel is a solid disc.", "In the first wheel, all the mass is in the rim. The second is a solid disc.", 2],
    ["a4", "I will give both the same push at the rim. Which one is harder to start spinning? Think for a moment, then choose.", "I will give both the same push at the rim. Which one is harder to start spinning?", 3]],
    ask: { predict: true, stem: "Same mass, same radius, same push. Which wheel is harder to start spinning?", options: [
      ["The ring", true, "a5", "Yes, the ring is harder. Good thinking. Let us see why.", "Yes, the ring is harder. Let us see why."],
      ["The disc", false, "a6", "Many students choose the disc, because it looks solid and heavy. But both have the same mass. Let us watch.", "Many students choose the disc because it looks heavy. But both have the same mass. Let us watch."],
      ["Both the same", false, "a7", "The masses are the same, so this looks right. But mass is not the whole story. Let us watch.", "The masses are the same, so this looks right. But mass is not the whole story. Let us watch."]] } },
  { id: "race", title: "Same push", pic: "race", lines: [
    ["b1", "Same push, same time. Watch the marks on the wheels.", "Same push, same time. Watch the marks on the wheels.", 1],
    ["b2", "The disc speeds up twice as fast. The ring is slow to get going.", "The disc speeds up twice as fast. The ring is slow to get going.", 1],
    ["b3", "The mass was the same, so something else must matter. Only one thing is different. Where the mass is.", "The mass was the same, so something else must matter: where the mass is.", 2]] },
  { id: "idea", title: "Distance from the axis", pic: "beads", lines: [
    ["c1", "When you push a box, its mass tells you how hard it is to get moving.", "When you push a box, its mass tells you how hard it is to get moving.", 0],
    ["c2", "In rotation, two things matter. How much mass there is, and how far it sits from the axis.", "In rotation two things matter: how much mass there is, and how far it sits from the axis.", 1],
    ["c3", "The axis is the line about which the body turns.", "The axis is the line about which the body turns.", 1],
    ["c4", "Here are two masses of one kilogram each, on a light rod. Close to the axis, the rod is easy to spin.", "Two masses of 1 kg each, on a light rod. Close to the axis, it is easy to spin.", 2],
    ["c5", "Far from the axis, the same two masses are hard to spin.", "Far from the axis, the same two masses are hard to spin.", 3],
    ["c6", "Now you try. Move the slider, and watch how the spin changes. Press continue when you are ready.", "Now you try. Move the slider and watch how the spin changes.", 4]], play: true },
  { id: "formula", title: "The formula", pic: "formula", lines: [
    ["d1", "This difficulty in turning has a name. Moment of inertia. We write it as capital I.", "This difficulty in turning has a name: moment of inertia. We write it as I.", 1],
    ["d2", "For one small mass, I is equal to m r squared. That is the mass, multiplied by the square of its distance from the axis.", "For one small mass, I = mr²: the mass times the square of its distance from the axis.", 2],
    ["d3", "Take two kilograms, at a distance of one metre. I is two, times one squared. That is two.", "2 kg at 1 metre: I = 2 × 1² = 2.", 3],
    ["d4", "Now move the same mass to three metres. I is two, times three squared. That is eighteen. Nine times more, with the same mass.", "Move the same mass to 3 metres: I = 2 × 3² = 18. Nine times more, with the same mass.", 4],
    ["d5", "For a whole body, do this for every small piece, and add them all up.", "For a whole body, do this for every small piece and add them all up.", 5],
    ["d6", "The unit is kilogram metre squared. The board has asked for the definition, the unit, and the dimensions together. So learn all three.", "The unit is kg m². The board has asked for the definition, unit and dimensions together, so learn all three.", 6]] },
  { id: "double", title: "Quick check", pic: "far", lines: [
    ["e1", "A quick check. A small mass is at a distance r from the axis. You move it to two r. What happens to its moment of inertia?", "A small mass is at distance r from the axis. You move it to 2r. What happens to its moment of inertia?", 1]],
    ask: { stem: "A small mass moves from distance r to distance 2r from the axis. Its moment of inertia becomes", options: [
      ["2 times", false, "e2", "Almost. The distance is doubled, but the formula uses the square of the distance. What is two squared? Try once more.", "Almost. The distance doubles, but the formula uses its square. What is 2²? Try once more."],
      ["4 times", true, "e3", "Correct. The distance is squared, and two squared is four.", "Correct. The distance is squared, and 2² = 4."],
      ["the same", false, "e4", "The mass is the same, but it has moved away from the axis. Look at the distance in the formula, and try once more.", "The mass is the same, but it has moved away from the axis. Look at r in the formula and try once more."]] } },
  { id: "ringdisc", title: "Ring and disc", pic: "rings", lines: [
    ["f1", "Now, the ring. Every bit of its mass is at the same distance from the centre. That distance is R.", "The ring: every bit of its mass is at the same distance from the centre, R.", 1],
    ["f2", "So every piece is multiplied by the same R squared. Add them up, and I is equal to M R squared.", "So every piece is multiplied by the same R². Add them up: I = MR².", 2],
    ["f3", "Now, the disc. Its mass is spread out. Some of it is at the rim, but a lot of it is closer to the centre.", "The disc: its mass is spread out. Some is at the rim, but a lot of it is closer to the centre.", 3],
    ["f4", "Cut the disc into thin rings. Each ring has its own distance from the centre.", "Cut the disc into thin rings. Each ring has its own distance from the centre.", 4],
    ["f5", "When we add all the rings, from the centre to the edge, we get half M R squared. Exactly half of the ring.", "Add all the rings, from the centre to the edge: I = ½MR². Exactly half of the ring.", 5],
    ["f6", "That is why the disc was easier to spin.", "That is why the disc was easier to spin.", 5],
    ["f7", "Be careful about the axis. These results are for the axis through the centre, at right angles to the face. If the disc turns about its diameter, the answer is one fourth M R squared.", "Careful: this is for the axis through the centre, at right angles to the face. About a diameter, a disc has ¼MR².", 6]] },
  { id: "worked", title: "One together", pic: "worked", lines: [
    ["g1", "Let us solve one together. A disc has a mass of four kilograms, and a radius of fifty centimetres. Find its moment of inertia about the central axis.", "A disc has a mass of 4 kg and a radius of 50 cm. Find its moment of inertia about the central axis.", 1],
    ["g2", "Step one. Check the units. Fifty centimetres is zero point five metres. Do this before you square.", "Step 1. Check the units: 50 cm is 0.5 m. Do this before you square.", 2],
    ["g3", "Step two. Choose the formula. It is a disc, about its central axis. So I is half M R squared.", "Step 2. Choose the formula. A disc about its central axis: I = ½MR².", 3],
    ["g4", "Step three. Put in the values. Half, times four, times zero point five squared.", "Step 3. Put in the values: ½ × 4 × 0.5².", 4],
    ["g5", "Zero point five squared is zero point two five. So the answer is zero point five kilogram metre squared.", "0.5² = 0.25, so I = 0.5 kg m².", 5]] },
  { id: "board22", title: "Your turn", pic: "disc10", lines: [
    ["h1", "Now it is your turn. This one is from the March twenty twenty two board paper. Take a pen and work it out first. I will wait.", "Your turn. This is from the March 2022 board paper. Take a pen and work it out first. I will wait.", 1]],
    ask: { source: "HSC board, March 2022 (our options)", stem: "A uniform disc has mass 10 kg and radius 60 cm. Find its moment of inertia about the axis through its centre, perpendicular to its plane.", work: ["R = 60 cm = 0.6 m", "I = ½MR² = ½ × 10 × 0.36", "I = 1.8 kg m²"], options: [
      ["3.6 kg m²", false, "h2", "You used M R squared. That is for a ring. This is a disc, so take half of it. Try once more.", "You used MR². That is for a ring. This is a disc, so take half. Try once more.", "used the ring formula for a disc"],
      ["3 kg m²", false, "h3", "You forgot to square the radius. It is zero point six, times zero point six. Try once more.", "You forgot to square the radius: 0.6 × 0.6. Try once more.", "forgot to square the radius"],
      ["18000 kg m²", false, "h4", "That is a very big number for a small disc. You kept the radius in centimetres. Change it to metres first, and try once more.", "That is very big for a small disc. You kept the radius in centimetres. Change it to metres first and try once more.", "kept the radius in centimetres"],
      ["1.8 kg m²", true, "h5", "Correct. Half, times ten, times zero point three six. That is one point eight. Well done.", "Correct. ½ × 10 × 0.36 = 1.8 kg m². Well done."]] } },
  { id: "gyration", title: "Radius of gyration", pic: "gyration", lines: [
    ["i1", "One last idea. The radius of gyration. It sounds difficult, but it is simple.", "One last idea: the radius of gyration. It sounds difficult, but it is simple.", 1],
    ["i2", "Imagine all the mass of the disc at one single distance from the axis, so that the moment of inertia stays the same. That distance is called K.", "Imagine all the mass of the disc at one single distance from the axis, with the same moment of inertia. That distance is K.", 2],
    ["i3", "So, I is equal to M K squared. And K is the square root of I divided by M.", "So I = MK², and K = √(I ÷ M).", 3],
    ["i4", "For a ring, all the mass is already at R. So K is equal to R.", "For a ring, all the mass is already at R, so K = R.", 4],
    ["i5", "For a disc, K is R divided by root two. That is about seventy percent of R.", "For a disc, K = R ÷ √2, about 70% of R.", 5]] },
  { id: "kdisc", title: "Try K", pic: "disc04", lines: [
    ["j1", "Try this one. A disc has a radius of zero point four metres. What is its radius of gyration about the central axis?", "A disc has a radius of 0.4 m. What is its radius of gyration about the central axis?", 1]],
    ask: { source: "Balbharati textbook exercise (our options)", stem: "A uniform disc has radius 0.4 m. What is its radius of gyration about its central axis?", work: ["½MR² = MK²", "K = R ÷ √2 = 0.4 ÷ 1.414", "K ≈ 0.283 m"], options: [
      ["0.283 m", true, "j2", "Correct. Zero point four, divided by root two. Notice that you did not need the mass.", "Correct. 0.4 ÷ √2. Notice that you did not need the mass."],
      ["0.4 m", false, "j3", "That is the answer for a ring, where all the mass is at the rim. For a disc, K must be smaller than R. Try once more.", "That is for a ring, where all the mass is at the rim. For a disc, K must be smaller than R. Try once more.", "took K as R, which is the ring"],
      ["0.2 m", false, "j4", "You divided by two. But K is squared in the formula, so we take a square root. Divide by root two, and try once more.", "You divided by 2. But K is squared, so we take a square root. Divide by √2 and try once more.", "forgot the square root in K"],
      ["0.566 m", false, "j5", "This is larger than the radius. K for a disc can never be more than its radius. Did you use the diameter? Try once more.", "This is larger than the radius. K for a disc can never be more than R. Did you use the diameter? Try once more.", "used the diameter as the radius"]] } },
  { id: "board18", title: "Last question", pic: "ring05", lines: [
    ["k1", "And the last question, from the March twenty eighteen board paper. Read it carefully. Which body is it this time?", "The last question, from the March 2018 board paper. Read it carefully. Which body is it this time?", 1]],
    ask: { source: "HSC board, March 2018 (our options)", stem: "A thin ring has mass 0.25 kg and radius 0.5 m. Find its moment of inertia about an axis through its centre, perpendicular to its plane.", work: ["I = MR², as it is a ring", "I = 0.25 × 0.5² = 0.25 × 0.25", "I = 0.0625 kg m²"], options: [
      ["0.125 kg m²", false, "k2", "You multiplied by the radius only once. The radius must be squared. Try once more.", "You multiplied by the radius only once. It must be squared. Try once more.", "forgot to square the radius"],
      ["0.0625 kg m²", true, "k3", "Correct. It is a ring, so there is no half. You read the question well.", "Correct. It is a ring, so there is no ½. You read the question well."],
      ["0.03125 kg m²", false, "k4", "You took half, which is for a disc. But this is a ring, and all its mass is at the rim. Try once more.", "You took half, which is for a disc. This is a ring, with all its mass at the rim. Try once more.", "used the disc formula for a ring"],
      ["0.25 kg m²", false, "k5", "It looks like you used the diameter. The radius is zero point five metres. Square that, and try once more.", "It looks like you used the diameter. The radius is 0.5 m. Square that and try once more.", "used the diameter as the radius"]] } },
  { id: "close", title: "Remember", pic: "close", lines: [
    ["l1", "Let us close with three things to remember.", "Three things to remember.", 0],
    ["l2", "One. Moment of inertia depends on the mass, and on how far it sits from the axis. The distance is squared.", "One. It depends on the mass, and on how far it sits from the axis. The distance is squared.", 1],
    ["l3", "Two. About the central axis, a ring is M R squared, and a disc is half of that.", "Two. About the central axis, a ring is MR² and a disc is half of that.", 2],
    ["l4", "Three. Change centimetres to metres before you square.", "Three. Change centimetres to metres before you square.", 3],
    ["l5", "You began with two wheels that looked alike. Now you can explain why one is harder to spin. Well done. See you in the next lesson.", "You began with two wheels that looked alike. Now you can explain why one is harder to spin. Well done!", 4]] },
];
if (typeof module !== "undefined") module.exports = LESSON;
