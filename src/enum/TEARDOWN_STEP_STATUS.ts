/**
 * @enum TEARDOWN_STEP_STATUS
 Outcome of a single step of a tenant-teardown run.
 */
export enum TEARDOWN_STEP_STATUS {
  /** The step completed. */
  SUCCEEDED = "SUCCEEDED",
  /** The step exhausted its retries. It is red in the Temporal history, and the run continued without it — the data it owns is still there. */
  FAILED = "FAILED",
  /** The run deliberately did not take this step, because doing so would have made the leftovers of a failed step permanent. Re-run the teardown once the failed steps can succeed. */
  SKIPPED = "SKIPPED",
}
