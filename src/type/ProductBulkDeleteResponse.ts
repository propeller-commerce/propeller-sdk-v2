import { ProductDeleteFailure } from './ProductDeleteFailure';
/**
 Object class for ProductBulkDeleteResponse
 */
export interface ProductBulkDeleteResponse {
  /** List of deleted item ids */
  deletedIds?: string[];
  /** List of failed item ids */
  failedIds?: string[];
  /** One entry per key in `failedIds`, in the same order, saying why that key was not deleted.

Empty when nothing failed. */
  failures: ProductDeleteFailure[];
}
