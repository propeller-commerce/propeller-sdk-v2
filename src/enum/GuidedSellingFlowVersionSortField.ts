/**
 * @enum GuidedSellingFlowVersionSortField
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Fields a list of versions can be sorted on.
 */
export enum GuidedSellingFlowVersionSortField {
  /** The version number. */
  VERSION = "VERSION",
  /** When the version was created. */
  CREATED_AT = "CREATED_AT",
  /** When the version was published; drafts have none. */
  PUBLISHED_AT = "PUBLISHED_AT",
}
