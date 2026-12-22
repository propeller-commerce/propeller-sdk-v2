/**
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

One answer the customer can choose.
 */
export interface GuidedSellingOption {
  /** Identifier to send back in answers when the customer picks this option. */
  optionId: string | number;
  /** In the language of the request. */
  label: string;
}
