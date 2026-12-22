/**
 Paging for the companies a market is assigned to.
 */
export interface MarketCompaniesSearchInput {
  /** Page number for pagination (default: 1) */
  page?: number;
  /** Number of items per page (default: 12, max: 100) */
  offset?: number;
}
