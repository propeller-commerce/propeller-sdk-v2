import { GuidedSellingFlowSortField } from '../enum/GuidedSellingFlowSortField';
import { SortOrder } from '../enum/SortOrder';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One sort criterion for a list of flows.
 */
export interface GuidedSellingFlowSortInput {
  /** The field to sort on. */
  field: GuidedSellingFlowSortField;
  /** Ascending or descending. */
  order?: SortOrder;
}
