import { GuidedSellingFlowVersionContent } from './GuidedSellingFlowVersionContent';
import { GuidedSellingFlowVersionStatus } from '../enum/GuidedSellingFlowVersionStatus';
import { GuidedSellingWarmStatus } from '../enum/GuidedSellingWarmStatus';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One immutable version of a flow's content. Select `content` to read what it holds; listings stay light when it is left out.
 */
export interface GuidedSellingFlowVersion {
  /** Unique identifier of the version (UUID v7). */
  id: string | number;
  /** The flow this version belongs to. */
  flowId: string | number;
  /** Sequential number of the version within its flow, starting at 1. */
  version: number;
  /** Where the version is in its life: draft, published or archived. */
  status: GuidedSellingFlowVersionStatus;
  /** Moment the version was created. */
  createdAt: string;
  /** Moment the version went live. Null for a draft. */
  publishedAt?: string;
  /** Unique identifier of the user who created this version. Null when it was created with an API key. */
  createdBy?: number;
  /** How preparing the first screens went after the last publish (or after a runtime change). Null when it never ran. RUNNING; DONE: no branch failed; PARTIAL: some failed; FAILED: all failed, and customers will get the error in warmError too. */
  warmStatus?: GuidedSellingWarmStatus;
  /** The model vendor's first complaint while preparing, in its own words, e.g. "LLM_AUTH_FAILED: The model vendor refused the guide's key: invalid x-api-key" or "LLM_MODEL_NOT_FOUND: ...". */
  warmError?: string;
  /** Moment preparing finished. */
  warmedAt?: string;
  /** What the version holds: the instruction, the catalogue and the settings, as they were supplied. Send it back, changed, to guidedSellingFlowVersionCreate to make the next version. */
  content: GuidedSellingFlowVersionContent;
}
