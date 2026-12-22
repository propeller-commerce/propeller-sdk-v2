import { GuidedSellingOptionProductInput } from './GuidedSellingOptionProductInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One option of a cluster and the products that fill it.
 */
export interface GuidedSellingClusterOptionInput {
  /** Propeller cluster option identifier, listed once per cluster. */
  clusterOptionId: number;
  /** Option name as the flow should know it, 1 to 300 characters. */
  name: string;
  /** What the option is for, up to 2,000 characters. */
  description?: string;
  /** Whether every configuration fills this option. The customer cannot remove a required option from the cart. */
  isRequired: boolean;
  /** One of this option's products. Fills the option when it is required and the model leaves it out. */
  defaultProductId?: number;
  /** The products that can fill this option, 1 to 50. */
  products: GuidedSellingOptionProductInput[];
}
