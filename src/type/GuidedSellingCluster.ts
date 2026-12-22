import { GuidedSellingAttribute } from './GuidedSellingAttribute';
import { GuidedSellingClusterOption } from './GuidedSellingClusterOption';
import { GuidedSellingProduct } from './GuidedSellingProduct';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A configurable product the flow may advise as a configuration.
 */
export interface GuidedSellingCluster {
  /** Propeller cluster identifier. */
  clusterId: number;
  /** Stock keeping unit. */
  sku?: string;
  /** Cluster name as the flow knows it. */
  name: string;
  /** What it is for, in buyer terms. */
  description?: string;
  /** Attributes the whole cluster shares. */
  attributes: GuidedSellingAttribute[];
  /** The variants. */
  variants: GuidedSellingProduct[];
  /** The variant the model advises when nothing points to another. */
  defaultVariantId?: number;
  /** The options. */
  options: GuidedSellingClusterOption[];
}
