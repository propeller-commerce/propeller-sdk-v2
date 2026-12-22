import { GuidedSellingFlowVersionContentInput } from './GuidedSellingFlowVersionContentInput';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A new flow: its name, the model key it bills to, and version 1 as a draft.
 */
export interface GuidedSellingFlowCreateInput {
  /** Display name of the flow, for management screens, 1 to 255 characters. Customers never see it. */
  name: string;
  /** An inactive flow refuses guidedSellingStep from storefronts (GUIDED_SELLING_FLOW_INACTIVE_ERROR). Users and keys with configuration.EDITOR or OWNER can still run it, to test it. */
  active?: boolean;
  /** The model vendor key this flow bills to, 8 to 512 characters. Write only: stored encrypted, never returned by any query. */
  modelApiKey: string;
  /** Version 1, created as a draft. */
  content: GuidedSellingFlowVersionContentInput;
}
