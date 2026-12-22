import { ShipmentWarning } from './ShipmentWarning';
import { Source } from './Source';
import { ShipmentStatus } from '../enum/ShipmentStatus';
import { ShipmentItem } from './ShipmentItem';
import { TrackAndTrace } from './TrackAndTrace';
/**
 Object class for Shipment
 */
export interface Shipment {
  /** Unique identifier */
  id: string;
  /** Creation date */
  createdAt: string;
  /** Last modified date */
  lastModifiedAt: string;
  /** Expected delivery date */
  expectedDeliveryAt?: string;
  /** Shipment status */
  status?: ShipmentStatus;
  /** The ID of the Order the shipment belongs to */
  orderId: number;
  /** Shipment items */
  items?: ShipmentItem[];
  /** Track and traces */
  trackAndTraces?: TrackAndTrace[];

  /** List of shipment sources.

Identifies the origin system or channel of this shipment. Useful for matching a shipment to an external record when updating. */
  sources: Source[];
  /** Warnings about this write, such as an order item shipped beyond its ordered quantity.

Filled only on the result of a create or update mutation; null when the shipment is read. A warning never blocks the write. */
  warnings?: ShipmentWarning[];
}