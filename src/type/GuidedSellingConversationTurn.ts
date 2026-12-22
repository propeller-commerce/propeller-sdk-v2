import { GuidedSellingAdvice } from './GuidedSellingAdvice';
import { GuidedSellingCacheClass } from '../enum/GuidedSellingCacheClass';
import { GuidedSellingConversationAnswer } from './GuidedSellingConversationAnswer';
import { GuidedSellingModelCall } from './GuidedSellingModelCall';
import { GuidedSellingQuestion } from './GuidedSellingQuestion';
import { GuidedSellingTurnError } from './GuidedSellingTurnError';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

What the customer saw on one step.
 */
export interface GuidedSellingConversationTurn {
  /** 1-based position in the conversation. */
  index: number;
  /** Moment the step was served. */
  createdAt: string;
  /** How the step was produced. */
  cacheClass: GuidedSellingCacheClass;
  /** Every answer so far, oldest first: the question, and the option picked or the text typed. */
  answers: GuidedSellingConversationAnswer[];
  /** The question served, when the step was a question. */
  question?: GuidedSellingQuestion;
  /** The advice served, when the step was the advice. */
  advice?: GuidedSellingAdvice;
  /** Set when the step failed instead of producing a question or an advice. */
  error?: GuidedSellingTurnError;
  /** The model calls that produced the step this turn served: for a COLD or INFLIGHT turn the calls made for it, for a HIT turn the calls that computed the stored step (serving it cost nothing, and the calls may have been made in advance or for another conversation), none for the opener. A call shows under every turn it served; count each id once. */
  modelCalls: GuidedSellingModelCall[];
}
