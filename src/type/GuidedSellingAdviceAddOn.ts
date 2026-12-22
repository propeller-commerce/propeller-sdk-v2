/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A product to offer with an advised item, such as software with a system. A suggestion the customer opts into; each is a normal cart line.
 */
export interface GuidedSellingAdviceAddOn {
  /** Propeller product identifier: one of the catalogue's products, never a cluster, and never the item's own product, variant or option products. */
  productId: number;
  /** Per one of the advised item, 1 to 1,000. Multiply it by the number of items the customer adds. */
  quantity: number;
  /** One sentence on why it goes with the item, in the language of the request. */
  reason: string;
}
