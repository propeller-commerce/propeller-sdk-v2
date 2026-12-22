import { GuidedSellingFlowVersionSortField } from '../enum/GuidedSellingFlowVersionSortField';
import { SortOrder } from '../enum/SortOrder';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One sort criterion for a list of versions.
 */
export interface GuidedSellingFlowVersionSortInput {
  /** The field to sort on. */
  field: GuidedSellingFlowVersionSortField;
  /** Ascending or descending. */
  order?: SortOrder;
}
