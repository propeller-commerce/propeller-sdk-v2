import { DateSearchInput } from './DateSearchInput';
import { GuidedSellingConversationSortInput } from './GuidedSellingConversationSortInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Filters, sorting and paging for recorded conversations.
 */
export interface GuidedSellingConversationSearchInput {
  /** Page number, starting at 1. */
  page?: number;
  /** The amount of items to show per page, 1 to 100. */
  offset?: number;
  /** Only these conversations: the conversationIds storefronts sent. */
  ids?: (string | number)[];
  /** Only conversations that started on this flow. */
  flowId?: string | number;
  /** Only conversations that started in this window. */
  createdAt?: DateSearchInput;
  /** Only conversations whose latest step falls in this window. */
  lastModifiedAt?: DateSearchInput;
  /** Sort criteria, applied in order. Without any: latest step first. */
  sortInputs?: GuidedSellingConversationSortInput[];
}
