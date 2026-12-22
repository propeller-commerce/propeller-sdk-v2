import { GuidedSellingQuestion } from './GuidedSellingQuestion';
import { GuidedSellingAdvice } from './GuidedSellingAdvice';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Either the next question or the advice.
 */
export type GuidedSellingStepResult = GuidedSellingQuestion | GuidedSellingAdvice;
