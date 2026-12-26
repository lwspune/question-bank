import type { ComponentType } from "react";
import type { FeatureId } from "@/lib/featurePreview/catalog";
import AskBoxClip from "./AskBoxClip";
import FixMistakesClip from "./FixMistakesClip";
import HintClip from "./HintClip";
import LearnClip from "./LearnClip";
import PhotoQuestionClip from "./PhotoQuestionClip";
import StepByStepClip from "./StepByStepClip";

/**
 * Each feature's clip, shared by the popup (FeaturePreview) and the /features
 * page. A catalog entry without a clip fails to compile here. Clips are plain
 * markup and CSS (no hooks), so a server page can render them. On /features all
 * six share one page, so each clip's classes and keyframes carry their own
 * prefix (fph-, fps-, fpf-, fpp-, fpl-, fpa-); only clipBase's fpc- rules are
 * shared, and those are identical in every copy.
 */
export const FEATURE_CLIPS: Record<FeatureId, ComponentType> = {
  ask_box: AskBoxClip,
  hint: HintClip,
  step_by_step: StepByStepClip,
  fix_mistakes: FixMistakesClip,
  photo_question: PhotoQuestionClip,
  learn: LearnClip,
};
