/**
 * @enum CategoryDeleteFailureReason
 Why a category in a bulk delete request was not deleted
 */
export enum CategoryDeleteFailureReason {
  /** No category matched that key for this tenant. Retrying will not change that. */
  CATEGORY_NOT_FOUND = "CATEGORY_NOT_FOUND",
  /** The category still has child categories, or products and clusters assigned to it.

Ids are deleted in the order they are given, so a parent sent before its children is refused for children the same request goes on to delete. Send children first, or repeat the request. */
  CATEGORY_NOT_EMPTY = "CATEGORY_NOT_EMPTY",
  /** The key could not be used for the requested lookup at all — an `id` lookup key that is not made of digits or is above 2147483647, or a `sourceId` lookup sent without the `source` it needs. Fix the request rather than retrying it. */
  CATEGORY_LOOKUP_INVALID = "CATEGORY_LOOKUP_INVALID",
  /** The category was found and its emptiness check passed, but the delete did not complete.

A category configured as a channel's catalogue root also reports this; this surface does not tell the two apart (`categoryDelete` answers `CATEGORY_CHANNEL_ROOT`). */
  CATEGORY_DELETE_FAILED = "CATEGORY_DELETE_FAILED",
}
