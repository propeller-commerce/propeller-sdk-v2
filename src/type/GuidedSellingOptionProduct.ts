import { GuidedSellingAttribute } from './GuidedSellingAttribute';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A product one option of a cluster offers.
 */
export interface GuidedSellingOptionProduct {
  /** Propeller product identifier. Returned as-is in the advice. */
  productId: number;
  /** Stock keeping unit, for the people reading the instruction and the history. */
  sku?: string;
  /** Product name as the flow knows it. */
  name: string;
  /** What it is for, in buyer terms. */
  description?: string;
  /** The attributes that discriminate between candidates. */
  attributes: GuidedSellingAttribute[];
  /** Per configured unit: the quantity the model starts from. */
  defaultQuantity: number;
  /** Null: the quantity is fixed at defaultQuantity. Set: the model picks 1 to maxQuantity. */
  maxQuantity?: number;
}
