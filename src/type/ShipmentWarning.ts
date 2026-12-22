import { ShipmentWarningCode } from '../enum/ShipmentWarningCode';
/**
 A warning about an accepted shipment write, such as an order item shipped beyond its ordered quantity
 */
export interface ShipmentWarning {
  /** What the warning is about. */
  code: ShipmentWarningCode;
  /** The order item the warning is about. */
  orderItemId: number;
  /** The quantity ordered on the order item. */
  orderedQuantity: number;
  /** The order item's quantity summed over all of its dispatched shipments -- those with no status, or a status that means the parcel has left -- after this write. */
  shippedQuantity: number;
}
