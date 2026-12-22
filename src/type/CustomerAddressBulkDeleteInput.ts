/**
 Input object for CustomerAddressBulkDeleteInput
 */
export interface CustomerAddressBulkDeleteInput {
  /** Ids of the addresses to delete, all belonging to this customer. */
  ids: number[];
  /** Address customer primary identifier */
  customerId: number;
}
