/**
 * @enum GuidedSellingOutcomeEvent
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

What a customer did with an advice, as the storefront reports it.
 */
export enum GuidedSellingOutcomeEvent {
  /** The customer took an advised product into a buying step: the cart, a quote request or another way the storefront captures purchase intent. productId is that product, quantity how many. */
  CONVERTED = "CONVERTED",
}
