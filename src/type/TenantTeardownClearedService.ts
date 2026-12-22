import { TEARDOWN_STEP_STATUS } from '../enum/TEARDOWN_STEP_STATUS';
/**
 One service the teardown tried to wipe, as reported by the completed workflow.
A FAILED entry means that service still holds the tenant's data — the run continued past it.
 */
export interface TenantTeardownClearedService {
  /** Service whose data was wiped. */
  service: string;
  /** Clear mutation that was called on it. */
  mutation: string;
  /** Whether the clear succeeded. */
  status: TEARDOWN_STEP_STATUS;
  /** Why the clear failed. Null when it succeeded. */
  reason?: string;
}
