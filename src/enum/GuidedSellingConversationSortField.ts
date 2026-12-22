/**
 * @enum GuidedSellingConversationSortField
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Fields a list of conversations can be sorted on.
 */
export enum GuidedSellingConversationSortField {
  /** The conversation's first step. */
  CREATED_AT = "CREATED_AT",
  /** The conversation's latest step. */
  LAST_MODIFIED_AT = "LAST_MODIFIED_AT",
  /** How many steps were served. */
  TURN_COUNT = "TURN_COUNT",
}
