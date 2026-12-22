import { DateSearchInput } from './DateSearchInput';
import { GuidedSellingFlowVersionSortInput } from './GuidedSellingFlowVersionSortInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Filters, sorting and paging for the versions of one flow.
 */
export interface GuidedSellingFlowVersionSearchInput {
  /** Page number, starting at 1. */
  page?: number;
  /** The amount of items to show per page, 1 to 100. */
  offset?: number;
  /** Only these version numbers. */
  versions?: number[];
  /** Only versions created in this window. */
  createdAt?: DateSearchInput;
  /** Sort criteria, applied in order. Without any: newest first. */
  sortInputs?: GuidedSellingFlowVersionSortInput[];
}
