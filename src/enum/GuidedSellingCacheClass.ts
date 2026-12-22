/**
 * @enum GuidedSellingCacheClass
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

How a step was produced, which is what decides how long the customer waited for it.
 */
export enum GuidedSellingCacheClass {
  /** The authored opener. No model call, no lookup. */
  STATIC = "STATIC",
  /** Served from a stored result, usually one that was pre-generated. */
  HIT = "HIT",
  /** Joined a computation that was already running for the same state. */
  INFLIGHT = "INFLIGHT",
  /** Computed for this request with a model call. Failed steps are recorded as COLD too. */
  COLD = "COLD",
}
