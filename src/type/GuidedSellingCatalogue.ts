import { GuidedSellingCluster } from './GuidedSellingCluster';
import { GuidedSellingProduct } from './GuidedSellingProduct';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

What the flow may advise.
 */
export interface GuidedSellingCatalogue {
  /** Products the flow may advise, and the only products it may offer as add-ons. */
  products: GuidedSellingProduct[];
  /** Clusters the flow may advise as configurations. */
  clusters: GuidedSellingCluster[];
}
