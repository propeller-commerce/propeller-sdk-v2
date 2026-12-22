/**
 Object class for BatchMetricsHourlyBucket
 */
export interface BatchMetricsHourlyBucket {
  /** hour field */
  hour: string;
  /** batchCount field */
  batchCount: number;
  /** totalDocuments field */
  totalDocuments: number;
  /** Documents indexed by jobs that completed without failures in this hour */
  indexedDocuments: number;
  /** Jobs that failed or completed with failures in this hour */
  failedBatchCount: number;
}
