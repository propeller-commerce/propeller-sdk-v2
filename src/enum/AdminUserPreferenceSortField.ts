/**
 * @enum AdminUserPreferenceSortField
 Available fields for sorting admin user preference search results.
 */
export enum AdminUserPreferenceSortField {
  /** Sort by the type of the preference. */
  TYPE = "TYPE",
  /** Sort by the key of the preference. */
  KEY = "KEY",
  /** Sort by the timestamp when the preference was created. */
  CREATED_AT = "CREATED_AT",
  /** Sort by the timestamp when the preference was last modified. */
  LAST_MODIFIED_AT = "LAST_MODIFIED_AT",
}
