/**
 * @enum ShipmentWarningCode
 Why a shipment write was accepted with a warning
 */
export enum ShipmentWarningCode {
  /** The order item's dispatched quantity, summed over all of its dispatched shipments, exceeds its ordered quantity */
  OVER_SHIPPED = "OVER_SHIPPED",
}
