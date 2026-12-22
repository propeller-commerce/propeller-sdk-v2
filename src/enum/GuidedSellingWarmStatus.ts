/**
 * @enum GuidedSellingWarmStatus
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

How preparing a version's first screens went: what its branches add up to. The work is queued and shared by every replica, so it survives a restart.
 */
export enum GuidedSellingWarmStatus {
  /** Being prepared now; branches that wait for budget wait in the queue. */
  RUNNING = "RUNNING",
  /** No branch failed. */
  DONE = "DONE",
  /** Some branches failed; warmError says why. */
  PARTIAL = "PARTIAL",
  /** Nothing could be prepared; warmError has the reason, in the model vendor's words when it was the vendor. Customers will likely get the same error. */
  FAILED = "FAILED",
}
