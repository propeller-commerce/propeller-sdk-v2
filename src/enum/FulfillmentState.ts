/**
 * @enum FulfillmentState
 How much of an order has been shipped, counting product lines and dispatched shipments only
 */
export enum FulfillmentState {
  /** Nothing has been shipped yet */
  NONE = "NONE",
  /** Some quantities have been shipped, but not every product line is fully covered */
  PARTIAL = "PARTIAL",
  /** Every product line is fully covered by dispatched shipments */
  FULL = "FULL",
}
