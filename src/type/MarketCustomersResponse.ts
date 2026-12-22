import { MarketCustomer } from './MarketCustomer';
/**
 A page of the customers a market is assigned to, by customer id.
 */
export interface MarketCustomersResponse {
  /** List of items of type MarketCustomer */
  items: MarketCustomer[];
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
