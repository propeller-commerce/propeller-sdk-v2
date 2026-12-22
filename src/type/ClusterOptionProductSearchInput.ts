/**
 Input object for ClusterOptionProductSearchInput
 */
export interface ClusterOptionProductSearchInput {
  /** Is product hidden? */
  hidden?: boolean;
  /** Company whose exclusive grants decide which exclusive products are returned, e.g. the company of a cart. Must be one of the caller's companies; defaults to the caller's own company. */
  companyId?: number;
}