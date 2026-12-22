import { Market } from './Market';
import { MarketCustomerActions } from './MarketCustomerActions';
/**
 The market of an assign or unassign, and what happened to each customer.
 */
export interface MarketCustomerActionsResponse {
  /** The market. */
  market?: Market;
  /** What happened to each customer. */
  actions: MarketCustomerActions;
}
