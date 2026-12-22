import { GuidedSellingFlowStats } from './GuidedSellingFlowStats';
/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

A guided selling flow, for management. Content lives in versions; the storefront needs only guidedSellingStep and the flow's id.
 */
export interface GuidedSellingFlow {
  /** Unique identifier of the guided selling flow (UUID v7). */
  id: string | number;
  /** Display name of the flow, for management screens, 1 to 255 characters. Customers never see it. */
  name: string;
  /** An inactive flow refuses guidedSellingStep from storefronts (GUIDED_SELLING_FLOW_INACTIVE_ERROR). Users and keys with configuration.EDITOR or OWNER can still run it, to test it. */
  active: boolean;
  /** The published version: the one new conversations start on. Null while none is. Not a step's version pin, nor the version a step result carries. */
  version?: number;
  /** Moment the flow was created. */
  createdAt: string;
  /** Moment the flow, its key or its published version last changed. */
  lastModifiedAt: string;
  /** Unique identifier of the user who created this flow. Null when it was created with an API key. */
  createdBy?: number;
  /** Unique identifier of the user who last changed this flow. Null when that was done with an API key. */
  lastModifiedBy?: number;
  /** This flow's conversion, counted like guidedSellingFlowStats over all versions. Selected on a list of flows, every flow's figures come from one count. */
  stats?: GuidedSellingFlowStats;
}
