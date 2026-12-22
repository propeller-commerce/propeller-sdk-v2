/**
 * @enum ProductDeleteFailureReason
 Why a product in a bulk delete request was not deleted
 */
export enum ProductDeleteFailureReason {
  /** No product matched that key for this tenant. Retrying will not change that. */
  PRODUCT_NOT_FOUND = "PRODUCT_NOT_FOUND",
  /** The key could not be used for the requested lookup at all — an `id` lookup key that is not an integer from -2147483648 to 2147483647, a `uuid` lookup key that is not a uuid, or a `sourceId`/`supplierCode` lookup sent without the `source`/`supplier` it needs. A repeat of the same request fails the same way; fix the request instead. */
  PRODUCT_LOOKUP_INVALID = "PRODUCT_LOOKUP_INVALID",
  /** The product was found but the delete itself did not complete. Its transaction was rolled back, so nothing was half-deleted and the id is safe to retry. */
  PRODUCT_DELETE_FAILED = "PRODUCT_DELETE_FAILED",
}
