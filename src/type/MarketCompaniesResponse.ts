import { MarketCompany } from './MarketCompany';
/**
 A page of the companies a market is assigned to, by company id.
 */
export interface MarketCompaniesResponse {
  /** List of items of type MarketCompany */
  items: MarketCompany[];
  /** Total number of items found */
  itemsFound: number;
  /** The amount of items to show per page */
  offset: number;
  /** The current page */
  page: number;
  /** Total amount of pages */
  pages: number;
  /** Start position of the current page */
  start: number;
  /** End position of the current page */
  end: number;
}
