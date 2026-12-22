import { GuidedSellingConversationSortField } from '../enum/GuidedSellingConversationSortField';
import { SortOrder } from '../enum/SortOrder';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One sort criterion for a list of conversations.
 */
export interface GuidedSellingConversationSortInput {
  /** The field to sort on. */
  field: GuidedSellingConversationSortField;
  /** Ascending or descending. */
  order?: SortOrder;
}
