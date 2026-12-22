import { GuidedSellingConversationTurn } from './GuidedSellingConversationTurn';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A page of the steps of one conversation, in the order the customer lived them.
 */
export interface GuidedSellingConversationTurnResponse {
  /** List of items of type GuidedSellingConversationTurn */
  items: GuidedSellingConversationTurn[];
  /** Total number of items found */
  itemsFound: number;
  /** The amount of items to show per page */
  offset: number;
  /** The current page */
  page: number;
  /** Total amount of pages */
  pages: number;
  /** Start position of the current page */
  start: number;
  /** End position of the current page */
  end: number;
}
