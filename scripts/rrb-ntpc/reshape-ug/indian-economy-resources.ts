/**
 * Reshape plan: RRB NTPC Undergraduate Geography "Indian Geography — Economy, Resources and Transport"
 * (52 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 52 stems and solutions (2026-12-22) and checked every key; all agree and no row opens with a
 * Note. The ingest filed the rows under ten subtopics, six of them with 1 to 6 rows. Cut here into four
 * pages, from the land to the people who live on it: farming (crops, irrigation and land practices);
 * minerals and energy (the Mining, Minerals and Energy and Energy and Industries rows together); industries
 * with transport and ports (four industry rows are too few for a page of their own); and population, the
 * Census and the language families (the two Population subtopics together).
 * Never featured: f77e1143 (a cement capacity figure for one year, a moving number) and 40b63ff2 (the key is
 * the best option, but Bhandara is better known for manganese; see the prep report).
 * PRIVATE rows: the 32 Undergraduate transcripts file exactly 52 rows under this chapter, the same as the
 * dump, so the chapter has none.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  farming: "Agriculture, Crops, Soils and Land Use",
  resources: "Minerals and Energy",
  industry: "Industries, Transport and Ports",
  people: "Population, Census and Languages",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Geography",
  chapter: "Indian Geography — Economy, Resources and Transport",
  order: [T.farming, T.resources, T.industry, T.people],
  byPrefix: {
    [T.farming]: [
      "166faff6", "2adff9f2", "483a9be0", "d73815c6", "30aecb79", "3be48ef5", "93959326", "f5690ac8",
      "02d68200", "5aca0cc2", "85f9da63", "d5493916", "b69aee0d",
    ],
    [T.resources]: [
      "0b207bb3", "1b0fb459", "7c8f02ba", "40b63ff2", "c913817d", "b615725b", "7d84953f", "5660fb53",
      "b75e8370", "de7d49d1",
    ],
    [T.industry]: [
      "3d2aec1a", "bf906e1d", "ed7a9ce2", "f77e1143", "6545cbdf", "b2705eae", "e6c4e0b0", "e7222d09",
      "ea55eba9", "f3da762b",
    ],
    [T.people]: [
      "03a16ee7", "174ae782", "17d9ae40", "2aa4fa13", "6765dad6", "64822939", "8e8c04d4", "88ca856d",
      "929fd457", "93e2bcd0", "c9fa0243", "2ec83045", "dddf600b", "7cbac94b", "f0a4ccb3", "070a3455",
      "6242a57c", "16a5188a", "9d516404",
    ],
  },
  expected: {
    [T.farming]: 13,
    [T.resources]: 10,
    [T.industry]: 10,
    [T.people]: 19,
  },
  total: 52,
};

export default plan;
