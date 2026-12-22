import { GuidedSellingOptionProduct } from './GuidedSellingOptionProduct';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One option of a cluster and the products that fill it.
 */
export interface GuidedSellingClusterOption {
  /** Propeller cluster option identifier. */
  clusterOptionId: number;
  /** Option name as the flow knows it. */
  name: string;
  /** What the option is for. */
  description?: string;
  /** Whether every configuration fills this option. */
  isRequired: boolean;
  /** Fills the option when it is required and the model leaves it out. */
  defaultProductId?: number;
  /** The products that can fill this option. */
  products: GuidedSellingOptionProduct[];
}
