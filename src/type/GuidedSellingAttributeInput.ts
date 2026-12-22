/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One discriminating attribute value, as text.
 */
export interface GuidedSellingAttributeInput {
  /** Attribute name, e.g. POWER_SOURCE, 1 to 100 characters. A repeated name: the last one wins. */
  name: string;
  /** Attribute value as text, up to 500 characters. For a multi-valued attribute, join the values in one string. */
  value: string;
}
