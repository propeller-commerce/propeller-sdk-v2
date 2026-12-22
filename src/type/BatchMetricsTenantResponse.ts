import { BatchMetricsQueueSummary } from './BatchMetricsQueueSummary';
/**
 Object class for BatchMetricsTenantResponse
 */
export interface BatchMetricsTenantResponse {
  /** tenantId field */
  tenantId: string;
  /** batchCount field */
  batchCount: number;
  /** totalDocuments field */
  totalDocuments: number;
  /** lastBatchTime field */
  lastBatchTime?: string;
  /** lastBatchSize field */
  lastBatchSize: number;
  /** averageBatchSize field */
  averageBatchSize: number;
  /** pendingIds field */
  pendingIds: number;
  /** pendingBatches field */
  pendingBatches: BatchMetricsQueueSummary;
  /** categoryFanout field */
  categoryFanout: BatchMetricsQueueSummary;
  /** Documents indexed by jobs that completed without failures (last 24h) */
  indexedDocuments: number;
  /** When the last job completed without failures */
  lastIndexedTime?: string;
  /** Jobs that failed or completed with failures (last 24h) */
  failedBatchCount: number;
  /** Of pendingIds, those from single-entity changes (high priority) */
  pendingPriorityIds: number;
}
