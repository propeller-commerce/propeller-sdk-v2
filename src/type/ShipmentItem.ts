import { ShipmentWarning } from './ShipmentWarning';
import { OrderItem } from './OrderItem';
/**
 Object class for ShipmentItem
 */
export interface ShipmentItem {
  /** Unique identifier */
  id: string;
  /** Creation date */
  createdAt: string;
  /** Last modified date */
  lastModifiedAt: string;
  /** Shipment item name */
  name?: string;
  /** Product SKU */
  sku?: string;
  /** Shipment item quantity */
  quantity?: number;
  /** Shipment unique identifier */
  shipmentId: string;
  /** Order item id */
  orderItemId?: number;
  /** orderItem field */
  orderItem: OrderItem;
  /** Warnings about this write, such as its order item being shipped beyond its ordered quantity.

Filled only on the result of a create or update mutation; null when the shipment item is read. A warning never blocks the write. */
  warnings?: ShipmentWarning[];
}