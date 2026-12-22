import { Warehouse } from './Warehouse';
/**
 Object class for InventoryResponse
 */
export interface InventoryResponse {
  /** Inventory primary identifier */
  id: string | number;
  /** Inventory product identifier */
  productId: number;
  /** Inventory quantity */
  quantity: number;
  /** Inventory cost price */
  costPrice: number;
  /** Inventory supplier */
  supplier: string;
  /** Inventory supplier code */
  supplierCode: string;
  /** Inventory sku */
  sku: string;
  /** Inventory warehouse identifier */
  warehouseId: number;
  /** Inventory location */
  location: string;
  /** Inventory estimated next delivery date */
  nextDeliveryDate: string;
  /** Inventory note */
  notes: string;
  /** warehouse field */
  warehouse?: Warehouse;
  /** Stock already sold but not yet shipped.

A subset of 'quantity': these units are physically present but promised to orders and must not be sold twice. Synced from the source system (e.g. the tenant's ERP), never derived from orders or quotes. Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing allocated. */
  allocatedQuantity?: number;
  /** Stock purchased from a supplier but not yet received.

Disjoint from 'quantity': these units are not on hand yet, so they are not counted in it. Synced from the source system (e.g. the tenant's ERP). Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing incoming. */
  expectedQuantity?: number;
  /** Read-only. Stock that can still be promised today: 'quantity - allocatedQuantity'.

Null when 'allocatedQuantity' is null, because a missing input is never treated as 0. May be negative, which is a genuine oversell signal. */
  freeQuantity?: number;
  /** Read-only. Stock carrying price risk: 'quantity - allocatedQuantity + expectedQuantity'.

Null when either 'allocatedQuantity' or 'expectedQuantity' is null, so a tenant syncing allocations but not purchase orders gets an honest unknown rather than a number that silently equals 'freeQuantity'. */
  economicQuantity?: number;
}