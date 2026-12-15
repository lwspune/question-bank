import type { ReshapePlan } from "../../../reshape";

/**
 * UCEED Environment and Society, Civic and General Awareness (30 q, 2015-2026), three /notes
 * pages: Indian geography and maps; environment, health and economy; history, civics and everyday
 * awareness. The UNESCO Creative Cities row moves by id out of "Cities and heritage". Every key
 * read against its stem and figure 2026-12-16: all agree with IIT Bombay's final key (4 grace rows
 * keep their notices and are never featured).
 */
const plan: ReshapePlan = {
  subject: "Environment and Society",
  chapter: "Civic and General Awareness",
  order: ["Indian Geography and Maps", "Environment, Health and Economy", "History, Civics and Everyday Awareness"],
  bySubtopic: {
    "Indian Geography and Maps": [
      "Geography",
      "Indian geography",
      "Geography of India",
      "National parks",
      "Birds of India",
      "Ratio and proportion",
      "Geography and climate",
      "Cities and heritage",
    ],
    "Environment, Health and Economy": [
      "Environment and population",
      "Environment",
      "Environment and climate",
      "Health and nutrition",
      "Population and demography",
      "Economy",
    ],
    "History, Civics and Everyday Awareness": [
      "Sports idioms",
      "Indian history",
      "World history",
      "Technology and the web",
      "Text and image",
      "Signs and road rules",
      "Artists and artworks",
    ],
  },
  byPrefix: {
    "History, Civics and Everyday Awareness": ["315d440d"],
  },
  expected: {
    "Indian Geography and Maps": 10,
    "Environment, Health and Economy": 9,
    "History, Civics and Everyday Awareness": 11,
  },
  total: 30,
};
export default plan;
