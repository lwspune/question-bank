import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_GIE_FARMING_NOTE: SubtopicNote = {
  subtopicName: "Agriculture, Crops, Soils and Land Use",
  title: "Agriculture, Crops, Soils and Land Use",
  oneLineDefinition:
    "Which crop grows in which season and where, how Indian fields get their water, and which farming practices keep the soil healthy or wear it out.",
  whyItMatters:
    "Thirteen questions in the bank, from 11 different shifts, and 11 of them are EASY. Three kinds come back again and again: the season or state of a crop, the right irrigation method for a kind of land, and whether a farming practice helps the soil or harms it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrugiefa-crops",
      name: "Crop seasons and where crops grow",
      intuition:
        "India's farm year follows the monsoon. Crops sown when the rain arrives are kharif, crops sown as the winter begins are rabi, and a short summer gap between them grows zaid crops. Once you know a crop's season and its soil, its state usually follows.",
      definition:
        "The three seasons:\n" +
        "- **Kharif**: sown with the monsoon (June and July), harvested in September and October. Rice, maize, jowar, bajra, cotton, jute, groundnut and soybean.\n" +
        "- **Rabi**: sown in winter (October to December), harvested from April to June. Wheat, barley, gram, peas and mustard.\n" +
        "- **Zaid**: a short summer season between rabi and kharif. Watermelon, muskmelon, cucumber, vegetables and fodder crops.\n" +
        "Two more facts the papers like:\n" +
        "- **Jute** is the **golden fibre**. It needs a hot, wet climate and the fresh silt of the delta, so **West Bengal** grows about three-fourths of India's jute.\n" +
        "- In **West Bengal, Assam and Odisha** paddy is grown **three times** a year: **aus** (autumn), **aman** (winter, the main crop) and **boro** (summer).",
      table: {
        columns: ["Crop", "Season", "Kind of crop", "Main growing area"],
        rows: [
          { cells: ["Wheat", "Rabi", "Food grain", "Punjab, Haryana, Uttar Pradesh"], pyqExampleId: "d73815c6-2869-4cdb-9f1b-65a45644f1b3" },
          { cells: ["Rice", "Kharif (three crops in the east)", "Food grain", "West Bengal, Assam, Odisha grow aus, aman and boro"], pyqExampleId: "483a9be0-601b-419b-9c29-991a9485dd9d" },
          { cells: ["Jute", "Kharif", "Fibre (the golden fibre)", "West Bengal, about three-fourths of India's crop"], pyqExampleId: "166faff6-4ab1-45c6-b2ee-ece096d5a263" },
          { cells: ["Cotton", "Kharif", "Fibre", "Black soil of Gujarat and Maharashtra"] },
          { cells: ["Bajra", "Kharif", "Millet", "Dry lands of Rajasthan"] },
          { cells: ["Gram and mustard", "Rabi", "Pulse and oilseed", "Madhya Pradesh (gram), Rajasthan (mustard)"] },
          { cells: ["Watermelon, cucumber", "Zaid", "Summer fruit and vegetable", "Grown between the rabi harvest and the monsoon"] },
        ],
      },
      pyqExampleId: "483a9be0-601b-419b-9c29-991a9485dd9d",
      selfCheckExample: {
        prompt: "A farmer in Haryana sows gram in November and harvests it in April. A farmer in Assam sows maize in July. Which season does each crop belong to?",
        steps: [
          "Sown at the start of winter and cut in April: that is the rabi pattern.",
          "Sown in July, when the monsoon has arrived: that is the kharif pattern.",
        ],
        answer: "Gram is a rabi crop; maize is a kharif crop.",
      },
      practiceSet: [
        { prompt: "Which crop is called the golden fibre of India?", answer: "Jute" },
        { prompt: "In which season is barley sown in India?", answer: "Rabi (winter)" },
        { prompt: "Which of the three West Bengal rice crops is grown in winter?", answer: "Aman" },
        { prompt: "Name one crop of the zaid season.", answer: "Watermelon, muskmelon or cucumber" },
        { prompt: "Which state grows about three-fourths of India's jute?", answer: "West Bengal" },
      ],
      traps: [
        {
          title: "Cucumber and radish are not fibre crops",
          body: "A **fibre crop** gives thread: **jute**, **cotton**, hemp and mesta. Cucumber, radish and turnip are vegetables, whatever the option list suggests.",
        },
        {
          title: "Rice is kharif; wheat is rabi",
          body: "**Rice**, bajra and cotton are sown with the **monsoon** (kharif). **Wheat** is sown in **winter** (rabi). Do not let a northern state in the stem pull rice into the rabi list.",
        },
        {
          title: "Aus, aman and boro are rice, not jute",
          body: "The three names are the **three paddy crops** of West Bengal, Assam and Odisha. Jute is grown once a year, in the kharif season.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiefa-irrigation",
      name: "Irrigation: sources and methods",
      intuition:
        "Two questions hide inside every irrigation item. Where does the water come from (a canal, a tank or a well)? And how is it put on the field (flooding, spraying or dripping)? Keep the two apart and most options sort themselves.",
      definition:
        "**Sources** (where the water comes from):\n" +
        "- **Canals** need a river that flows all year and flat, soft land that is easy to dig. So they are densest on the **alluvial plains of the snow-fed rivers**: Punjab, Haryana and Uttar Pradesh.\n" +
        "- **Tanks** store rainwater behind small earth walls. They suit the **rocky, uneven Deccan plateau** with seasonal rain, where canals and wells are hard: **Karnataka**, Tamil Nadu, Andhra Pradesh and Telangana.\n" +
        "- **Wells and tube wells** draw groundwater and today irrigate the largest area of all.\n" +
        "**Methods** (how the water reaches the plants):\n" +
        "- **Surface irrigation** (flooding, furrows and basins) is the **most widely used** method in India.\n" +
        "- **Sprinklers** spray water like rain. **Drip** irrigation lets it fall drop by drop at the roots, so it loses the least and is the **most water-efficient**.\n" +
        "**When irrigation goes wrong:** heavy canal water in a **dry** region raises the water table. Water climbs to the surface and evaporates, leaving **salt** behind, and yields fall. The cure is **drainage** and **leaching** the salt out (washing it down with water), not more fertiliser.",
      table: {
        columns: ["Method or source", "How it works", "Where it fits"],
        rows: [
          { cells: ["Canal", "River water led through dug channels", "Flat alluvial plains with year-round rivers"], pyqExampleId: "30aecb79-0f28-42e1-b018-be70a8c6fe12" },
          { cells: ["Tank", "Rainwater held behind an earth wall", "Rocky, uneven Deccan land with seasonal rain"], pyqExampleId: "f5690ac8-7910-43e8-8ee0-acf462626c8c" },
          { cells: ["Well and tube well", "Groundwater pumped up", "The largest irrigated area today"] },
          { cells: ["Surface (flood, furrow)", "Water spread over the field", "The most widely used method"], pyqExampleId: "93959326-172b-4c98-bef7-8f1141e44819" },
          { cells: ["Sprinkler", "Water sprayed like rain", "Uneven land and sandy soil"] },
          { cells: ["Drip", "Water dropped at the roots", "The most water-efficient; orchards and dry areas"], pyqExampleId: "3be48ef5-35fd-4293-b1ff-443a023c2cc5" },
        ],
      },
      pyqExampleId: "f5690ac8-7910-43e8-8ee0-acf462626c8c",
      selfCheckExample: {
        prompt: "In a dry district of Rajasthan, years of heavy canal irrigation have left a white crust on the fields and wheat yields are falling. What has happened, and what fixes it?",
        steps: [
          "Too much canal water has raised the water table.",
          "In the dry heat, water rises to the surface and evaporates, and the salt it carried stays behind.",
          "The salt has to be removed: drain the fields and wash the salt down (leaching).",
        ],
        answer: "Salinisation from a raised water table; the fix is drainage and leaching.",
      },
      practiceSet: [
        { prompt: "Which irrigation method wastes the least water?", answer: "Drip irrigation" },
        { prompt: "Which method of applying water to fields is the most widely used in India?", answer: "Surface irrigation" },
        { prompt: "Which source of irrigation needs a river that flows all year and flat land that is easy to dig?", answer: "Canals" },
        { prompt: "Which source of irrigation waters the largest area in India today?", answer: "Wells and tube wells (groundwater)" },
        { prompt: "What does over-irrigation in a dry region leave on the soil surface?", answer: "Salt" },
      ],
      traps: [
        {
          title: "Most efficient is not most used",
          body: "**Drip** irrigation saves the most water, but **surface** irrigation (flooding and furrows) still covers most of India's irrigated fields. Read whether the stem asks for efficient or widespread.",
        },
        {
          title: "Salty fields need drainage, not fertiliser",
          body: "A falling yield after heavy canal irrigation in a dry area is a **salt** problem from a **raised water table**. More fertiliser or new seeds do not remove salt; **drainage and leaching** do.",
        },
        {
          title: "Tanks belong to the plateau, not the plains",
          body: "Haryana and West Bengal water their fields mostly from **canals and tube wells**. **Tank** irrigation is the plateau method: Karnataka, Tamil Nadu, Andhra Pradesh and Telangana.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrugiefa-land",
      name: "Farming practices and land",
      intuition:
        "Every practice either gives back to the soil or takes from it. Growing different crops in turn, adding compost and leaving out chemicals give back. Cutting forests, growing one crop year after year and heavy chemicals take away. Sort each option into one of the two piles.",
      definition:
        "- **Crop rotation**: different crops in turn on the same land, for example a pulse after a cereal. The pulse adds **nitrogen** and the change breaks the cycle of pests.\n" +
        "- **Organic farming**: no synthetic fertilisers or pesticides; it uses manure, compost and biofertilisers. It is **low-input**, good for the living things in the soil, and does **not** depend on high technology.\n" +
        "- **Monoculture**: one crop on the same land every year. It drains the same nutrients again and again.\n" +
        "- **Shifting cultivation (slash and burn)**: a patch of forest is cut and burnt, crops are grown for a few years, and the farmers move on. In the **North-Eastern hill states** (Assam, Meghalaya, Mizoram, Nagaland) it is called **jhum**; other regions have their own names for it.\n" +
        "- **Wasteland**: land not fit for farming, for **natural** reasons (rock, sand, salt, waterlogging) or **human** ones (mining, overgrazing, cutting forests).",
      table: {
        columns: ["Region", "Local name of slash-and-burn farming"],
        rows: [
          { cells: ["Assam, Meghalaya, Mizoram, Nagaland", "Jhum"], pyqExampleId: "d5493916-01b1-4628-b84d-168db0968481" },
          { cells: ["Manipur", "Pamlou"] },
          { cells: ["Bastar (Chhattisgarh)", "Dipa"] },
          { cells: ["Madhya Pradesh", "Bewar"] },
          { cells: ["Andhra Pradesh", "Podu"] },
        ],
      },
      pyqExampleId: "d5493916-01b1-4628-b84d-168db0968481",
      selfCheckExample: {
        prompt: "A farmer grows maize on the same field every year for ten years, and her neighbour grows maize one year and moong (a pulse) the next. Whose soil stays healthier, and why?",
        steps: [
          "Maize every year is monoculture: it takes the same nutrients out each season.",
          "Maize then moong is crop rotation: the pulse puts nitrogen back and the change breaks the pest cycle.",
        ],
        answer: "The neighbour's, because crop rotation restores the soil.",
      },
      practiceSet: [
        { prompt: "What is slash-and-burn farming called in Madhya Pradesh?", answer: "Bewar" },
        { prompt: "Which nutrient does a pulse crop in a rotation add to the soil?", answer: "Nitrogen" },
        { prompt: "Does organic farming use synthetic pesticides?", answer: "No" },
        { prompt: "What is land called that is unfit for cultivation because of rock, salt or overgrazing?", answer: "Wasteland" },
        { prompt: "What is shifting cultivation called in Manipur?", answer: "Pamlou" },
      ],
      traps: [
        {
          title: "Organic farming is low-tech, not high-tech",
          body: "Organic farming leans on **manure, compost and rotation**. A statement that it relies heavily on high technology or costly inputs is the **false** one.",
        },
        {
          title: "Monoculture does not maintain soil health",
          body: "Growing **one crop** every year wears the soil out. The practice that keeps soil healthy is **crop rotation**.",
        },
        {
          title: "Jhum is a hill practice of the North-East",
          body: "**Jhum** belongs to the **North-Eastern hills**, not the Deccan plateau, the Western Ghats or the Ganga plain.",
        },
      ],
    },
  ],
};
