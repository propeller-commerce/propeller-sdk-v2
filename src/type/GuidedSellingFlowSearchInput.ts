import { DateSearchInput } from './DateSearchInput';
import { GuidedSellingFlowSortInput } from './GuidedSellingFlowSortInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Filters, sorting and paging for a list of flows.
 */
export interface GuidedSellingFlowSearchInput {
  /** Page number, starting at 1. */
  page?: number;
  /** The amount of items to show per page, 1 to 100. */
  offset?: number;
  /** Only these flows. */
  ids?: (string | number)[];
  /** Only active (true) or inactive (false) flows. */
  active?: boolean;
  /** Only flows created in this window. */
  createdAt?: DateSearchInput;
  /** Only flows last changed in this window. */
  lastModifiedAt?: DateSearchInput;
  /** Sort criteria, applied in order. Without any: most recently changed first. */
  sortInputs?: GuidedSellingFlowSortInput[];
}
