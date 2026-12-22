/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Why a step failed, as far as a flow manager needs to know.
 */
export interface GuidedSellingTurnError {
  /** The error code the storefront received, e.g. GUIDED_SELLING_MODEL_UNAVAILABLE_ERROR. */
  code: string;
  /** The reason behind it: the model vendor's own words for a model failure ("LLM_AUTH_FAILED: ... invalid x-api-key"), or the problems of an output that failed validation twice. */
  reason?: string;
  /** True when the same step may succeed on a retry. */
  retryable?: boolean;
}
