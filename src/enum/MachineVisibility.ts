/**
 * @enum MachineVisibility
 Who a top-level machine, and every machine below it, is meant for. Set on the top-level machine only; the machines below it answer its value.

Independent of the assignments: assigning a company or customer never hides a machine, and unassigning never makes one public. The machine reads do not filter on visibility yet.
 */
export enum MachineVisibility {
  /** For everyone. Every machine created without a visibility is public, as every machine was before. */
  PUBLIC = "PUBLIC",
  /** Only for the companies and customers the machine is assigned to, and for the back office. */
  HIDDEN = "HIDDEN",
}
