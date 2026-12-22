import { GuidedSellingEffort } from '../enum/GuidedSellingEffort';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Which model and how hard it thinks. The vendor and the key live on the flow.
 */
export interface GuidedSellingModelInput {
  /** Model identifier at the vendor, up to 100 characters. Omit for the service default. Every call bills to the flow's key, so the model sets what the flow costs. */
  model?: string;
  /** One effort for every turn. Questions and advice share it on purpose: a different effort per turn type would stop them sharing the provider's prompt cache. */
  effort?: GuidedSellingEffort;
}
