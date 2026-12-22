/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One discriminating attribute value, as text.
 */
export interface GuidedSellingAttribute {
  /** Attribute name, e.g. POWER_SOURCE. */
  name: string;
  /** Attribute value as text. */
  value: string;
}
