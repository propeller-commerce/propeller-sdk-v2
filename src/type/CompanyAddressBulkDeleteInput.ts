/**
 Input object for CompanyAddressBulkDeleteInput
 */
export interface CompanyAddressBulkDeleteInput {
  /** Ids of the addresses to delete, all belonging to this company. */
  ids: number[];
  /** Company unique identifier */
  companyId: number;
}
