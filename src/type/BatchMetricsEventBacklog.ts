/**
 Object class for BatchMetricsEventBacklog
 */
export interface BatchMetricsEventBacklog {
  /** Event type, e.g. inventory.created */
  eventType: string;
  /** Events of this type delivered to the search service but not yet processed */
  pendingEvents: number;
}
