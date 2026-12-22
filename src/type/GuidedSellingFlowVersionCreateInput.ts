import { GuidedSellingFlowVersionContentInput } from './GuidedSellingFlowVersionContentInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A new draft version of a flow.
 */
export interface GuidedSellingFlowVersionCreateInput {
  /** Everything that decides how the new version behaves. A version is immutable once created. */
  content: GuidedSellingFlowVersionContentInput;
}
