import { CompanyDeleteFailure } from './CompanyDeleteFailure';
/**
 Object class for CompanyBulkDeleteResponse
 */
export interface CompanyBulkDeleteResponse {
  /** List of deleted item ids */
  deletedIds?: string[];
  /** List of failed item ids */
  failedIds?: string[];
  /** One entry per key in `failedIds`, in the same order, saying why that key was not deleted.

Empty when nothing failed. */
  failures: CompanyDeleteFailure[];
}
