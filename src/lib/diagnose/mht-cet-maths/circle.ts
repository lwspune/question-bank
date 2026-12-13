/**
 * MHT-CET Maths Circle: each /notes concept -> the Learn skills a question tagged with it needs.
 * Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";
import { DISTANCE, LOCUS } from "./straight-line";

const cir = learnChapter("circle");
const CENTRE_RADIUS = cir("C01", "Centre–radius form");
const DIAMETER = cir("C02", "Diameter form");
const GENERAL = cir("C03", "The general equation");
const FROM_CONDITIONS = cir("C04", "Finding a circle from conditions");
const PARAMETRIC = cir("C05", "Parametric form");
const TANGENT_AT_POINT = cir("C06", "Tangent at a point");
const TANGENCY = cir("C07", "Condition of tangency");
const TANGENTS_FROM_POINT = cir("C08", "Tangents from a point; director circle");
const TWO_CIRCLES = cir("C09", "Two circles and their common tangents");

export const CIRCLE: ChapterMap = {
  bankChapter: "Circle",
  notes: "circle",
  skills: {
    "cetcir-centre-radius-and-general-form": [CENTRE_RADIUS, GENERAL],
    "cetcir-diameter-form": [DIAMETER],
    "cetcir-parametric-form": [PARAMETRIC],
    "cetcir-points-on-a-circle-as-roots": [GENERAL, FROM_CONDITIONS],
    "cetcir-concentric-circles": [GENERAL, FROM_CONDITIONS],
    "cetcir-touching-a-line-or-an-axis": [TANGENCY, DISTANCE],
    "cetcir-tangent-at-a-point": [TANGENT_AT_POINT],
    "cetcir-tangent-with-a-given-slope": [TANGENCY],
    "cetcir-tangents-from-an-external-point": [TANGENTS_FROM_POINT],
    "cetcir-tangent-length-loci-and-the-diameter-tangent-result": [TANGENTS_FROM_POINT, LOCUS],
    "cetcir-greatest-and-least-distance": [GENERAL, DISTANCE],
    "cetcir-line-cutting-the-circle": [TANGENCY, DISTANCE],
    "cetcir-segment-area-and-circumcircle-facts": [CENTRE_RADIUS, FROM_CONDITIONS],
    "cetcir-relative-position-and-common-tangents": [TWO_CIRCLES],
    "cetcir-touching-conditions": [TWO_CIRCLES],
  },
  cross: [],
};
