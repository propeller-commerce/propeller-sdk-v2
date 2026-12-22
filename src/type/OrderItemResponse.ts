import { OrderItem } from './OrderItem';
/**
 One page of the lines of an order, with the total number of matching lines
 */
export interface OrderItemResponse {
  /** List of items of type OrderItem */
  items: OrderItem[];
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
