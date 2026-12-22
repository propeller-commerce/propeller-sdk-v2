/**
 * @enum ContactDeleteFailureReason
 Why a contact in a bulk delete request was not deleted
 */
export enum ContactDeleteFailureReason {
  /** No contact matched that key for this tenant. Retrying will not change that. */
  CONTACT_NOT_FOUND_ERROR = "CONTACT_NOT_FOUND_ERROR",
  /** The key matched more than one contact, so it does not identify which to delete. Nothing was deleted for it. Narrow a `sourceId` lookup with a `source`. */
  CONTACT_MULTIPLE_FOUND_ERROR = "CONTACT_MULTIPLE_FOUND_ERROR",
  /** The key could not be used for the requested lookup at all — a non-numeric key for an `id` lookup. Fix the request rather than retrying it. */
  CONTACT_LOOKUP_INVALID = "CONTACT_LOOKUP_INVALID",
  /** The contact was found but the delete itself did not complete. The id is safe to retry. The contact's login account, if it has one, is unaffected either way: bulk delete removes contact records, not accounts. */
  CONTACT_DELETE_ERROR = "CONTACT_DELETE_ERROR",
}
