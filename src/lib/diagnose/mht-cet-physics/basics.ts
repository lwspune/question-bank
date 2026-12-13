/**
 * Learn skills the MHT-CET Physics maps name outside each map's own chapter, named once so every
 * map uses the same titles (the seed and smoke scripts compare them with the DB). Titles are the
 * live Learn titles.
 *
 * MHT-CET's Learn course is the Maharashtra HSC and Class 11 lessons, so HSC Physics' cross links
 * (learn_concept_cross_prereqs is shared) apply here once a map names both chapters; a map never
 * declares one of those links again.
 */
import { learnChapter } from "../pilot";

const mm = learnChapter("mathematical-methods");
const lom = learnChapter("laws-of-motion");
const tp = learnChapter("thermal-properties");
const magnetism = learnChapter("magnetism");
const sound = learnChapter("sound");

export const VECTOR_PRODUCT = mm("C05", "The vector (cross) product");
export const CENTRE_OF_MASS = lom("C06", "Centre of mass");
export const ABSOLUTE_TEMPERATURE = tp("C02", "Absolute temperature and the ideal gas equation");
export const BAR_MAGNET = magnetism("C01", "The bar magnet");
export const DOPPLER = sound("C05", "The Doppler effect");

const ec = learnChapter("electric-current");
export const CELLS = ec("C06", "EMF and combinations of cells");
