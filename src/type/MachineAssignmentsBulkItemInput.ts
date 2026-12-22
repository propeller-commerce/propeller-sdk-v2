/**
 One item of machineAssignmentsBulkUpdate: a top-level machine and the changes to its assignments, at least one of the four lists. Unassignments are applied before assignments, so an id in both lists ends up assigned.
 */
export interface MachineAssignmentsBulkItemInput {
  /** Unique identifier of the top-level machine. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  id?: string;
  /** The external system that holds the machine's key, given together with sourceId. Leading and trailing whitespace is removed. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  source?: string;
  /** The machine's id in that external system, given together with source. Leading and trailing whitespace is removed. Name the top-level machine either by id, or by source and sourceId together (its key in an external system), not both. Both, or only one of source and sourceId, fails input validation (BAD_REQUEST); naming none is SPARE_PARTS_MACHINE_REFERENCE_ERROR. */
  sourceId?: string;
  /** user-management companyId values (B2B) to assign. Unique, at most 800. */
  assignCompanies?: number[];
  /** user-management companyId values (B2B) to unassign. Unique, at most 800. */
  unassignCompanies?: number[];
  /** user-management customerId values (B2C) to assign. Unique, at most 800. */
  assignCustomers?: number[];
  /** user-management customerId values (B2C) to unassign. Unique, at most 800. */
  unassignCustomers?: number[];
}
