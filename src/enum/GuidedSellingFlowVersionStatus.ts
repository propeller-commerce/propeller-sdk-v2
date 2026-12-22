/**
 * @enum GuidedSellingFlowVersionStatus
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Lifecycle of one version of a guided selling flow.
 */
export enum GuidedSellingFlowVersionStatus {
  /** Created but not published. Only a flow manager reaches it, by pinning input.version on a step. */
  DRAFT = "DRAFT",
  /** The version new conversations start on. Exactly one per flow. */
  PUBLISHED = "PUBLISHED",
  /** Superseded by a later publish. Serves the conversations that started on it for 24 hours after it was archived. */
  ARCHIVED = "ARCHIVED",
}
