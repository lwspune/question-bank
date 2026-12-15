import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_ES_AD_ARTISTS_NOTE: SubtopicNote = {
  subtopicName: "Artists and Art Movements",
  title: "Artists and Art Movements",
  oneLineDefinition:
    "The European masters, the modern art movements and the Indian modern painters and cartoonists UCEED shows in pictures and asks you to name.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2026, 6 of them MODERATE and 3 HARD. Most show paintings and ask whose they are or which movement they belong to, so learn each artist's look, not just a list of titles.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ucead-old-masters",
      name: "Renaissance and Dutch masters",
      intuition:
        "A handful of European painters turn up again and again, usually through their most famous works, sometimes parodied or redrawn. Know two or three works for each and the way each one paints.",
      definition:
        "- **Leonardo da Vinci** (Italy, about 1500): soft, smoky shading called **sfumato**, calm faces, misty landscapes; also notebooks of drawings such as the **Vitruvian Man** (a man in a circle and a square) and the wall painting **The Last Supper**.\n" +
        "- **Michelangelo**: sculptor first, so his painted bodies are muscular and twisting; the **Sistine Chapel** ceiling with **The Creation of Adam** (two fingers almost touching), and the marble **David**.\n" +
        "- **Raphael**: balanced, gentle Madonnas and **The School of Athens**.\n" +
        "- **Rembrandt** (Dutch, 17th century): deep shadows with one strong light, many self-portraits, **The Night Watch**.\n" +
        "- **Vermeer** (Dutch): quiet rooms lit from a side window; **Girl with a Pearl Earring**.\n" +
        "- **Van Gogh** (19th century): thick swirling brush strokes; **The Starry Night**, sunflowers, self-portraits.",
      table: {
        columns: ["Artist", "Signature work", "How to recognise"],
        rows: [
          { cells: ["Leonardo da Vinci", "The Last Supper, Vitruvian Man", "Smoky soft shading, misty backgrounds"] },
          { cells: ["Michelangelo", "Sistine Chapel ceiling, David", "Muscular, sculptural bodies"] },
          { cells: ["Raphael", "The School of Athens", "Calm, balanced groups"] },
          { cells: ["Rembrandt", "The Night Watch, self-portraits", "Deep shadow, one strong light"] },
          { cells: ["Vermeer", "Girl with a Pearl Earring", "Quiet room, light from a side window"] },
          { cells: ["Van Gogh", "The Starry Night", "Thick swirling brush strokes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cartoon redraws a famous ceiling painting: an old bearded figure and a reclining man reach towards each other, fingers almost touching. Which artist made the original?",
        steps: ["Two fingers almost touching is The Creation of Adam on the Sistine Chapel ceiling.", "That ceiling was painted by Michelangelo."],
        answer: "Michelangelo",
      },
      practiceSet: [
        { prompt: "Which painter is known for Girl with a Pearl Earring?", answer: "Vermeer" },
        { prompt: "Which artist drew the Vitruvian Man?", answer: "Leonardo da Vinci" },
        { prompt: "Whose paintings have deep shadows and one strong light, with many self-portraits?", answer: "Rembrandt" },
      ],
      pyqExampleId: "55594e02-525f-4b82-9593-1438aacf4afa",
      traps: [
        {
          title: "Vermeer is not Rembrandt",
          body: "Both are Dutch. Vermeer paints quiet rooms lit by a window; Rembrandt paints dark scenes and portraits with one pool of light.",
        },
        {
          title: "Michelangelo also drew",
          body: "A red chalk study of a muscular back is likely Michelangelo, preparing a figure for the Sistine ceiling, not Leonardo.",
        },
        {
          title: "Raphael's Madonnas",
          body: "A gentle Madonna and Child with a plain dark background is often Raphael. Do not credit every Renaissance Madonna to Leonardo.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-modern-movements",
      name: "Modern art movements and their painters",
      intuition:
        "From the 1860s on, art split into movements, each with a look you can name from one picture. Match the look to the movement, then the movement to its best-known painter.",
      definition:
        "- **Realism** (Courbet): ordinary people painted as they are, dark and lifelike.\n" +
        "- **Impressionism** (Monet): quick dabs of light and colour, outdoor scenes. **Pointillism** (Seurat): pictures built from tiny dots of pure colour.\n" +
        "- **Expressionism** (Munch, *The Scream*): distorted shapes and wild colour to show feeling.\n" +
        "- **Cubism** (Picasso, Braque): objects broken into flat geometric facets seen from several sides at once.\n" +
        "- **Dada** (Duchamp): anti-art that mocks art itself, such as a urinal signed and shown as *Fountain*.\n" +
        "- **Surrealism** (Dali, Magritte): dreamlike scenes, melting or impossible objects.\n" +
        "- **Pop Art** (Warhol, Lichtenstein): comics and adverts, soup cans and Ben-Day dots. **Op Art** (Bridget Riley): lines and patterns that seem to move.\n" +
        "- **Picasso's periods:** a realistic start as a teenager, the **Blue Period** (1901-04), the **Rose Period**, then **Cubism** from 1907; he worked until his death in 1973.\n" +
        "- **Paul Klee** (Swiss-German, taught at the Bauhaus): small, childlike signs, arrows and lines over soft fields of colour.\n" +
        "- **Ukiyo-e**: Japanese woodblock prints of the Edo period; **Hokusai's** *The Great Wave off Kanagawa*.\n" +
        "- **Thinkers designers meet:** Saussure (Swiss linguist, a founder of semiotics), Levi-Strauss (structural anthropology), Lacan (French psychoanalyst), Sartre (*Being and Nothingness*), Foucault (power and knowledge).",
      table: {
        columns: ["Movement", "Look", "Name to know"],
        rows: [
          { cells: ["Realism", "Ordinary life, dark and lifelike", "Courbet"] },
          { cells: ["Pointillism", "Tiny dots of pure colour", "Seurat"] },
          { cells: ["Expressionism", "Distorted shapes, wild colour", "Munch"] },
          { cells: ["Cubism", "Flat facets, many viewpoints", "Picasso, Braque"] },
          { cells: ["Dada", "Anti-art, mocking art", "Duchamp"] },
          { cells: ["Surrealism", "Dreamlike, impossible objects", "Dali, Magritte"] },
          { cells: ["Pop Art", "Comics, adverts, Ben-Day dots", "Warhol, Lichtenstein"] },
          { cells: ["Op Art", "Patterns that seem to move", "Bridget Riley"] },
        ],
      },
      selfCheckExample: {
        prompt: "A painting of a guitar is broken into flat, angular pieces, showing its front and side at the same time. Which movement is this?",
        steps: ["Objects split into flat geometric facets, seen from several sides at once, are the mark of Cubism."],
        answer: "Cubism",
      },
      practiceSet: [
        { prompt: "Which movement builds a picture from tiny dots of pure colour?", answer: "Pointillism (Seurat)" },
        { prompt: "Who wrote Being and Nothingness?", answer: "Jean-Paul Sartre" },
        { prompt: "Which country's art tradition does ukiyo-e belong to?", answer: "Japan" },
      ],
      pyqExampleId: "163e0bbb-984f-4967-9a11-66f4704cd050",
      traps: [
        {
          title: "Op Art is not Pop Art",
          body: "Pop Art borrows comics and adverts. Op Art uses black and white lines that seem to ripple. One letter apart, two different movements.",
        },
        {
          title: "Dada mocks, Surrealism dreams",
          body: "Defacing a famous painting as a joke is Dada. Melting clocks and dream scenes are Surrealism.",
        },
        {
          title: "Blue comes before Cubism",
          body: "Picasso's Blue Period (1901) came before his Cubist work (from 1907). His realistic portraits came first of all, as a teenager.",
        },
        {
          title: "Sartre, not Foucault",
          body: "Being and Nothingness is Sartre's. A statement giving it to Foucault is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ucead-indian-modern",
      name: "Indian modern painters and cartoonists",
      intuition:
        "UCEED shows four paintings and asks which are by one Indian artist. Learn each painter's subjects and colours so you can sort a set of pictures.",
      definition:
        "- **Amrita Sher-Gil** (1913-41): Indian women in flat, earthy colours, quiet and sad; *Three Girls*, *The Bride's Toilet*.\n" +
        "- **M. F. Husain**: bold, broken shapes and strong colour; galloping **horses**, scenes from the **Mahabharata**, and symbols of many faiths in one picture.\n" +
        "- **S. H. Raza**: the **bindu**, a black circle at the centre of geometric colour. **Tyeb Mehta**: figures cut by a diagonal line. **Jamini Roy**: Bengali folk style with bold outlines.\n" +
        "- Other names: **Anjolie Ela Menon**, **V. S. Gaitonde**, **F. N. Souza**, **Abanindranath Tagore** (Bengal School).\n" +
        "- **Cartoonists:** **R. K. Laxman** (*You Said It*, the Common Man, Times of India); **Mario Miranda** (crowded Goan and street scenes full of characters); **Sudhir Tailang** (political cartoons); **Keshav** (The Hindu, loose line sketches).",
      table: {
        columns: ["Artist", "Known for"],
        rows: [
          { cells: ["Amrita Sher-Gil", "Indian women in flat, earthy colours"] },
          { cells: ["M. F. Husain", "Horses, Mahabharata, bold broken shapes"] },
          { cells: ["S. H. Raza", "The bindu, geometric colour"] },
          { cells: ["Jamini Roy", "Bengali folk style, bold outlines"] },
          { cells: ["R. K. Laxman", "The Common Man, You Said It"] },
          { cells: ["Mario Miranda", "Crowded street scenes full of characters"] },
        ],
      },
      selfCheckExample: {
        prompt: "A painting shows a black circle at its centre, surrounded by bands of red, yellow and blue. Which Indian painter's work does it resemble?",
        steps: ["A central black circle, the bindu, in geometric colour is S. H. Raza's signature."],
        answer: "S. H. Raza",
      },
      practiceSet: [
        { prompt: "Which cartoonist created the Common Man?", answer: "R. K. Laxman" },
        { prompt: "Which painter is famous for galloping horses and Mahabharata scenes?", answer: "M. F. Husain" },
        { prompt: "Who painted Three Girls?", answer: "Amrita Sher-Gil" },
      ],
      pyqExampleId: "1f423bde-9437-4da6-abec-60c24b801fc2",
      traps: [
        {
          title: "One odd picture",
          body: "A set of four may hide one painting by a different artist with a similar subject. Check colour and line on each, not only the subject.",
        },
        {
          title: "Sher-Gil is flat and earthy",
          body: "Amrita Sher-Gil died in 1941 and painted in flat, earthy colour. A painting she is named for will not look like Husain's bold broken shapes.",
        },
        {
          title: "Laxman draws, Miranda crowds",
          body: "R. K. Laxman's cartoons are pen drawings built around the Common Man; Mario Miranda fills a whole page with tiny busy characters.",
        },
      ],
    },
  ],
};
