import { MarketCustomerAction } from './MarketCustomerAction';
/**
 The result for each customer named in an assign or unassign.
 */
export interface MarketCustomerActions {
  /** One result per customer, in the order they were sent. */
  data: MarketCustomerAction[];
  /** Messages about the call as a whole. */
  messages: string[];
}
