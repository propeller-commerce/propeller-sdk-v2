import { TEARDOWN_STEP_STATUS } from '../enum/TEARDOWN_STEP_STATUS';
/**
 One finalize step of the teardown (API keys, Mongo database, GCIP tenant, tenant row, secret config).
 */
export interface TenantTeardownFinalizeStep {
  /** Activity that ran the step, e.g. `deleteTenantRecord`. */
  step: string;
  /** Whether the step succeeded. */
  status: TEARDOWN_STEP_STATUS;
  /** Why the step failed. Null when it succeeded. */
  reason?: string;
}
