import { MachineAssignmentsBulkItemInput } from './MachineAssignmentsBulkItemInput';
/**
 The changes of machineAssignmentsBulkUpdate: at least one item, at most 500.
 */
export interface MachineAssignmentsBulkUpdateInput {
  /** The items, applied in this order. At most 500. */
  items: MachineAssignmentsBulkItemInput[];
}
