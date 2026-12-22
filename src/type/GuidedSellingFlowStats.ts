/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Conversion numbers of one flow. Each count is a number of conversations, except productsConverted.
 */
export interface GuidedSellingFlowStats {
  /** The flow counted. */
  flowId: string | number;
  /** The version filter, when one was given. Never set on a flow's stats field. */
  version?: number;
  /** Conversations that started. */
  conversations: number;
  /** Conversations that reached advice. An advice that guidedSellingStep served counts as seen; nothing is reported for showing it. */
  adviceReached: number;
  /** Conversations that reached advice in which an advised product was converted: added to the cart, a quote requested, its documents downloaded, whatever the storefront reports as a conversion. */
  converted: number;
  /** Advised products converted: each advised product once per conversation, however often or in what quantity it was reported. */
  productsConverted: number;
}
