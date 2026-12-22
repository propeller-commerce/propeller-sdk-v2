/**
 * @enum GuidedSellingModelCallOutcome
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

What one model request led to.
 */
export enum GuidedSellingModelCallOutcome {
  /** A valid next question. */
  QUESTION = "QUESTION",
  /** A valid advice. */
  ADVICE = "ADVICE",
  /** Output that failed validation against the catalogue; followed by one retry. */
  REJECTED = "REJECTED",
  /** The vendor call failed or timed out. */
  ERROR = "ERROR",
}
