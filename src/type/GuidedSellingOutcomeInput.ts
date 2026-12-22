import { GuidedSellingOutcomeEvent } from '../enum/GuidedSellingOutcomeEvent';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One thing a customer did with an advice.
 */
export interface GuidedSellingOutcomeInput {
  /** The conversationId the storefront sent with the steps of this conversation, 1 to 128 characters. */
  conversationId: string | number;
  /** What happened. */
  event: GuidedSellingOutcomeEvent;
  /** The advised product the customer converted (for a configured cluster, the variant), not one of its add-ons. */
  productId: number;
  /** How many, 1 to 1,000, for the conversation history only; the stats count each advised product once. Defaults to 1. */
  quantity?: number;
}
