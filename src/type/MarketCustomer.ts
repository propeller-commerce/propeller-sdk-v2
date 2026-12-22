import { Customer } from './Customer';
/**
 A customer a market is assigned to.
 */
export interface MarketCustomer {
  /** Whether this market is the customer's default market. */
  isDefault: boolean;
  /** The customer. */
  customer?: Customer;
}
