import { GuidedSellingOutcomeEvent } from '../enum/GuidedSellingOutcomeEvent';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

What the customer did with the advice, as the storefront reported it.
 */
export interface GuidedSellingOutcome {
  /** What happened. */
  event: GuidedSellingOutcomeEvent;
  /** The advised product the customer converted; for a configured cluster, the variant. */
  productId: number;
  /** How many the customer took. */
  quantity?: number;
  /** Moment the storefront reported it. */
  createdAt: string;
}
