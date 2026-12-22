/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Paging for the steps of a conversation, in the order the customer lived them.
 */
export interface GuidedSellingConversationTurnSearchInput {
  /** Page number, starting at 1. */
  page?: number;
  /** The amount of items to show per page, 1 to 100. */
  offset?: number;
}
