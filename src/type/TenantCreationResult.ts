/**
 Handle for an async tenant-creation workflow.
The mutation returns immediately; poll `tenantCreationStatus` with the workflowId for progress and the final tenant id.
 */
export interface TenantCreationResult {
  /** Workflow id for the creation run. */
  workflowId: string;
  /** Current workflow status (e.g. RUNNING, COMPLETED, FAILED). */
  status: string;
  /** The created tenant id, available once the workflow has completed. */
  tenantId?: string;
}
