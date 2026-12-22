import { AddressDeleteFailure } from './AddressDeleteFailure';
/**
 Object class for AddressBulkDeleteResponse
 */
export interface AddressBulkDeleteResponse {
  /** List of deleted item ids */
  deletedIds?: string[];
  /** List of failed item ids */
  failedIds?: string[];
  /** One entry per id in `failedIds`, in the same order, saying why that address was not deleted.

Empty when nothing failed. */
  failures: AddressDeleteFailure[];
}
