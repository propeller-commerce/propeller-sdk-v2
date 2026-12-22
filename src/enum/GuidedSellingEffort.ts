/**
 * @enum GuidedSellingEffort
 BETA: guided selling can still change in ways that break existing integrations. Backwards compatibility is not guaranteed while it is in beta.

How hard the model thinks on a turn. Higher is slower and costs more.
 */
export enum GuidedSellingEffort {
  /** Fastest and cheapest. */
  LOW = "LOW",
  /** Balanced; the default. */
  MEDIUM = "MEDIUM",
  /** Most thorough; slower and more costly. */
  HIGH = "HIGH",
}
