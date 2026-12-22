/**
 * @enum CartValidateAndProcessStatus
 Enumeration for CartValidateAndProcessStatus values
 */
export enum CartValidateAndProcessStatus {
  /** The order was created. `cartOrderId` is set. */
  PROCESSED = "PROCESSED",
  /** No order was created, because recalculating the cart produced something different from what the customer was last shown. `cartOrderId` is null, `changes` says what moved, and `cart` is the refreshed cart to show them. */
  CHANGED = "CHANGED",
}
