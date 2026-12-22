import { GuidedSellingEffort } from '../enum/GuidedSellingEffort';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Which model answers and how hard it thinks.
 */
export interface GuidedSellingModel {
  /** Model identifier at the vendor. Null means the service default. */
  model?: string;
  /** The effort every turn runs at. */
  effort: GuidedSellingEffort;
}
