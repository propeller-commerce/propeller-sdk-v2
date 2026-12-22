import { OrderItemClass } from '../enum/OrderItemClass';
/**
 Pagination and filters for the lines of one order (Order.itemsPaginated)
 */
export interface OrderItemOrderSearchInput {
  /** Pagination page number */
  page?: number;
  /** Pagination offset number (page size), at most 10 */
  offset?: number;
  /** Only the order items with these ids (at most 100) */
  ids?: number[];
  /** Only the order items for these product ids (at most 100) */
  productIds?: number[];
  /** Only the order items with these SKUs, exact match (at most 100) */
  skus?: string[];
  /** Only the order items of these classes (product, incentive, surcharge, postage, payment) */
  classes?: OrderItemClass[];
  /** Only the child order items of these parent order item ids (at most 100) */
  parentOrderItemIds?: number[];
}
