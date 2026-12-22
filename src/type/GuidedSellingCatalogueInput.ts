import { GuidedSellingClusterInput } from './GuidedSellingClusterInput';
import { GuidedSellingProductInput } from './GuidedSellingProductInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Only what the flow needs in order to decide. No prices, stock or media: the storefront fetches those by identifier. At least one product or cluster; up to 2,000 distinct products, variants and option products together.
 */
export interface GuidedSellingCatalogueInput {
  /** Products the flow may advise, and the only products it may offer as add-ons. */
  products?: GuidedSellingProductInput[];
  /** Clusters the flow may advise as configurations. */
  clusters?: GuidedSellingClusterInput[];
}
