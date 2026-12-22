import { AttributeDescriptionDeleteFailure } from './AttributeDescriptionDeleteFailure';
/**
 Object class for AttributeDescriptionBulkDeleteResponse
 */
export interface AttributeDescriptionBulkDeleteResponse {
  /** List of deleted item ids */
  deletedIds?: string[];
  /** List of failed item ids */
  failedIds?: string[];
  /** One entry per id in `failedIds`, in the same order, saying why that id was not deleted.

Empty when nothing failed. */
  failures: AttributeDescriptionDeleteFailure[];
}
