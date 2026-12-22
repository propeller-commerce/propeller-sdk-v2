/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

Only provided fields change.
 */
export interface GuidedSellingFlowUpdateInput {
  /** Display name of the flow, for management screens, 1 to 255 characters. Customers never see it. */
  name?: string;
  /** An inactive flow refuses guidedSellingStep from storefronts (GUIDED_SELLING_FLOW_INACTIVE_ERROR). Users and keys with configuration.EDITOR or OWNER can still run it, to test it. */
  active?: boolean;
  /** Replaces the model key, 8 to 512 characters. Takes effect on the next turn; no new version needed. */
  modelApiKey?: string;
}
