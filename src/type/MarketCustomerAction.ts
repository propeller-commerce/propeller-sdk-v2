/**
 What happened to one customer named in an assign or unassign.
 */
export interface MarketCustomerAction {
  /** The customer as it was named: its id, or its source as name:id. */
  key: string;
  /** How the customer was named: "id" or "sourceId". */
  lookupKey: string;
  /** Id of the customer. Empty when it wasn't found. */
  customerId?: number;
  /** Whether the customer ends up as the call asked. */
  success: boolean;
  /** What happened, or why it didn't. */
  message: string;
}
