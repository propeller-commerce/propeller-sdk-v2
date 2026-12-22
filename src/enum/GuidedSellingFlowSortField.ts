/**
 * @enum GuidedSellingFlowSortField
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Fields a list of flows can be sorted on.
 */
export enum GuidedSellingFlowSortField {
  /** The flow's name. */
  NAME = "NAME",
  /** When the flow was created. */
  CREATED_AT = "CREATED_AT",
  /** When the flow, its key or its published version last changed. */
  LAST_MODIFIED_AT = "LAST_MODIFIED_AT",
}
