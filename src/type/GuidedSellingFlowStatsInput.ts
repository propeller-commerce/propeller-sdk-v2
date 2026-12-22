import { DateSearchInput } from './DateSearchInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Which conversations of a flow to count.
 */
export interface GuidedSellingFlowStatsInput {
  /** Only conversations that started on this version. */
  version?: number;
  /** Only conversations whose first step falls in this window. */
  createdAt?: DateSearchInput;
}
