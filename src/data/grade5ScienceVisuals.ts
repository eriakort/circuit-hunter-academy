import type { Language } from '../types';
import { G5_SCIENCE_SPACE_ENERGY_BUILDERS } from './grade5ScienceVisualsSpaceEnergy';
import { G5_SCIENCE_BODY_REVIEW_BUILDERS } from './grade5ScienceVisualsBodyReview';

type Builder = (lang: Language) => string;

export const G5_SCIENCE_BUILDERS: Record<string, Builder> = {
  ...G5_SCIENCE_SPACE_ENERGY_BUILDERS,
  ...G5_SCIENCE_BODY_REVIEW_BUILDERS
};
