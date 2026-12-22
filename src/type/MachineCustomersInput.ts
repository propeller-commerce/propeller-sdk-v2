/**
 A top-level machine and the customers to assign to it, or to unassign from it. Everything below the machine follows it.
 */
export interface MachineCustomersInput {
  /** Unique identifier of the top-level machine. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  id?: string;
  /** The external system that holds the machine's key, given together with sourceId. Leading and trailing whitespace is removed. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  source?: string;
  /** The machine's id in that external system, given together with source. Leading and trailing whitespace is removed. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  sourceId?: string;
  /** user-management customerId values (B2C) to assign or unassign. Unique, at most 800. */
  customerIds: number[];
}
