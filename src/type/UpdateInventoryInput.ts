/**
 Input object for UpdateInventoryInput
 */
export interface UpdateInventoryInput {
  /** Inventory quantity */
  quantity?: number;
  /** Inventory notes */
  notes?: string;
  /** Inventory estimated next delivery date in ISO8601 format */
  nextDeliveryDate?: string;
  /** Inventory cost price */
  costPrice?: number;
  /** Stock already sold but not yet shipped.

A subset of 'quantity': these units are physically present but promised to orders and must not be sold twice. Synced from the source system (e.g. the tenant's ERP), never derived from orders or quotes. Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing allocated. */
  allocatedQuantity?: number;
  /** Stock purchased from a supplier but not yet received.

Disjoint from 'quantity': these units are not on hand yet, so they are not counted in it. Synced from the source system (e.g. the tenant's ERP). Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing incoming. */
  expectedQuantity?: number;
}