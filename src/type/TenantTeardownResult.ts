import { TenantTeardownClearedService } from './TenantTeardownClearedService';
import { TenantTeardownFinalizeStep } from './TenantTeardownFinalizeStep';
import { TenantTeardownOrphanedExternal } from './TenantTeardownOrphanedExternal';
/**
 Handle for an async tenant-teardown workflow.
The mutation returns immediately; poll `tenantTeardownStatus` with the workflowId for progress and the per-service outcome.
 */
export interface TenantTeardownResult {
  /** Workflow id for the teardown run. */
  workflowId: string;
  /** Current workflow status (e.g. RUNNING, COMPLETED, FAILED). */
  status: string;
  /** The tenant this run is tearing down. */
  tenantId: string;
  /** Every service the clear fan-out attempted, with its outcome. Populated once the workflow has completed. */
  cleared?: TenantTeardownClearedService[];
  /** Every finalize step, with its outcome. Populated once the workflow has completed. */
  finalizeSteps?: TenantTeardownFinalizeStep[];
  /** API keys revoked by the finalize step. Populated once the workflow has completed. */
  apiKeysRevoked?: number;
  /** APISIX consumers and Keycloak clients the teardown could not remove, and why.
Empty on a clean run; anything listed here has to be cleaned up by hand, because the API key it belonged to is already gone. */
  orphanedExternals?: TenantTeardownOrphanedExternal[];
  /** Whether every finalize step landed. False when one failed, and also when a failed clear caused the tenant record and its secret config to be deliberately kept for a re-run — check `finalizeSteps` for which. Populated once the workflow has completed. */
  finalized?: boolean;
  /** How many steps failed across the whole run — clears and finalize steps together.
Zero means the tenant is fully gone; anything higher means a re-run is needed, since every step is idempotent. */
  failedSteps?: number;
}
