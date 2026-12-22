import { BatchMetricsEventBacklog } from './BatchMetricsEventBacklog';
import { BatchMetricsQueueSummary } from './BatchMetricsQueueSummary';
/**
 Object class for BatchMetricsQueueStatusResponse
 */
export interface BatchMetricsQueueStatusResponse {
  /**
   * intake field
   * @deprecated Nothing is queued here: events go straight to the id buffers (see bufferedIds). Always zero.
   */
  intake: BatchMetricsQueueSummary;
  /** processor field */
  processor: BatchMetricsQueueSummary;
  /** retry field */
  retry: BatchMetricsQueueSummary;
  /** categoryFanout field */
  categoryFanout: BatchMetricsQueueSummary;
  /** Work retried later after it failed while handling an event (a bulk lookup, a delete, a tenant's stock changes). Its failed jobs failed all their attempts. */
  deferred: BatchMetricsQueueSummary;
  /** Ids buffered for all tenants, not yet turned into processor jobs (includes ids held back by a tenant's job cap) */
  bufferedIds: number;
  /** Incoming events not yet processed, per event type, largest first. Changes waiting here are not visible in any queue yet. Null when the backlog cannot be read. */
  eventBacklog?: BatchMetricsEventBacklog[];
}
