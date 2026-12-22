import { GuidedSellingAttribute } from './GuidedSellingAttribute';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A product the flow may advise or offer as an add-on, with only what it needs in order to decide.
 */
export interface GuidedSellingProduct {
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
}
