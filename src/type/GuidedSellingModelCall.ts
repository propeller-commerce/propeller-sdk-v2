import { GuidedSellingEffort } from '../enum/GuidedSellingEffort';
import { GuidedSellingModelCallOutcome } from '../enum/GuidedSellingModelCallOutcome';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One model request made for a turn, whether a customer waited for it or not.
 */
export interface GuidedSellingModelCall {
  /** Identifier of the call. A call shows under every turn that was served the step it produced, so count each id once to total what a flow cost. */
  id: string | number;
  /** Moment the call finished. */
  createdAt: string;
  /** True for pre-generation and warming: nobody was waiting. */
  speculative: boolean;
  /** Identifier of the model that answered, as the vendor names it. */
  model: string;
  /** Effort level the call ran at. */
  effort: GuidedSellingEffort;
  /** 1 for the first attempt, 2 for the retry after a rejected output. */
  attempt: number;
  /** What the call led to. */
  outcome: GuidedSellingModelCallOutcome;
  /** Input tokens billed at the full rate. */
  inputTokens?: number;
  /** Output tokens, thinking included. */
  outputTokens?: number;
  /** Input tokens read from the vendor's prompt cache: the instruction and catalogue, at a fraction of the price. */
  cacheReadInputTokens?: number;
  /** Input tokens written to the vendor's prompt cache: on the first call of a version, and again after about five minutes without calls, at a little more than the normal input rate. */
  cacheCreationInputTokens?: number;
  /** Duration of the vendor call in milliseconds. */
  latencyMs?: number;
}
