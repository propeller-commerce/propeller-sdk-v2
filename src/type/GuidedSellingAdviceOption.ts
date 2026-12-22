/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One configured option of an advised cluster: the product chosen for it and how many.
 */
export interface GuidedSellingAdviceOption {
  /** The cluster option this product fills. */
  clusterOptionId: number;
  /** Propeller product identifier of the option product. */
  productId: number;
  /** Per configured unit. In the cart, childItems.quantity is the total: this quantity times the units added. */
  quantity: number;
  /** True for a required option: the customer cannot remove it. Set by the service from the catalogue, never by the model. */
  isRequired: boolean;
}
