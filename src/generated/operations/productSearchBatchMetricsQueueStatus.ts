/* Auto-generated. Do not edit. */
export const document: string = `fragment BatchMetricsQueueStatusResponseFields on BatchMetricsQueueStatusResponse {
  intake {
    ...BatchMetricsQueueSummaryFields
  }
  processor {
    ...BatchMetricsQueueSummaryFields
  }
  retry {
    ...BatchMetricsQueueSummaryFields
  }
  categoryFanout {
    ...BatchMetricsQueueSummaryFields
  }
  deferred {
    ...BatchMetricsQueueSummaryFields
  }
  bufferedIds
  eventBacklog {
    ...BatchMetricsEventBacklogFields
  }
}

fragment BatchMetricsQueueSummaryFields on BatchMetricsQueueSummary {
  total
  active
  waiting
  delayed
  failed
}

fragment BatchMetricsEventBacklogFields on BatchMetricsEventBacklog {
  eventType
  pendingEvents
}

query productSearchBatchMetricsQueueStatus {
  productSearchBatchMetricsQueueStatus {
    ...BatchMetricsQueueStatusResponseFields
  }
}`;
