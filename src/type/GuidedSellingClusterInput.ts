import { GuidedSellingAttributeInput } from './GuidedSellingAttributeInput';
import { GuidedSellingClusterOptionInput } from './GuidedSellingClusterOptionInput';
import { GuidedSellingProductInput } from './GuidedSellingProductInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A configurable product: one of its variants plus a product per option. Advised as a configuration, never as an add-on.
 */
export interface GuidedSellingClusterInput {
  /** Propeller cluster identifier, listed once per catalogue. */
  clusterId: number;
  /** Stock keeping unit, up to 100 characters. Not used to decide. */
  sku?: string;
  /** Cluster name as the flow should know it, 1 to 300 characters. */
  name: string;
  /** What it is for, in buyer terms, up to 2,000 characters. */
  description?: string;
  /** Attributes the whole cluster shares, up to 50. */
  attributes?: GuidedSellingAttributeInput[];
  /** The variants, 1 to 50. An advised configuration names one of them as the product to show and add. */
  variants: GuidedSellingProductInput[];
  /** One of the variants: the one the model advises when nothing points to another. Guidance, not enforced. */
  defaultVariantId?: number;
  /** The options, up to 20. */
  options?: GuidedSellingClusterOptionInput[];
}
