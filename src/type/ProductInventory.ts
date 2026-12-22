import { Inventory } from './Inventory';
/**
 Object class for ProductInventory
 */
export interface ProductInventory {
  /** Inventory product identifier */
  productId: number;
  /** Total product quantity */
  totalQuantity: number;
  /** Supplier product quantity */
  supplierQuantity: number;
  /** Local product quantity */
  localQuantity: number;
  /** Inventory estimated next delivery date */
  nextDeliveryDate?: string;
  /** Inventory items */
  balance?: Inventory[];
  /** Total allocated quantity across all locations.

    Sum of `allocatedQuantity` over the non company-specific rows that carry a value; rows where it is null are skipped, not treated as 0. Null only when no contributing row has a value. */
  totalAllocatedQuantity?: number;
  /** Allocated quantity in local warehouses.

    The `totalAllocatedQuantity` restricted to locally managed stock. */
  localAllocatedQuantity?: number;
  /** Allocated quantity from external suppliers.

    The `totalAllocatedQuantity` restricted to supplier-managed stock. */
  supplierAllocatedQuantity?: number;
  /** Total expected quantity across all locations.

    Sum of `expectedQuantity` — stock purchased from a supplier but not yet received — over the non company-specific rows that carry a value. Rows where it is null are skipped, not treated as 0. Null only when no contributing row has a value. */
  totalExpectedQuantity?: number;
  /** Expected quantity for local warehouses.

    The `totalExpectedQuantity` restricted to locally managed stock. */
  localExpectedQuantity?: number;
  /** Expected quantity from external suppliers.

    The `totalExpectedQuantity` restricted to supplier-managed stock. */
  supplierExpectedQuantity?: number;
  /** Total quantity that can still be promised.

    Sum of the per-record `freeQuantity` (`quantity - allocatedQuantity`) over the non company-specific rows where it is not null. A row without an `allocatedQuantity` contributes nothing at all — not even its `quantity` — so this does NOT equal `totalQuantity - totalAllocatedQuantity` when only some rows are synced. Null only when no contributing row has a value; may be negative, which is a genuine oversell signal. */
  totalFreeQuantity?: number;
  /** Quantity that can still be promised from local warehouses.

    The `totalFreeQuantity` restricted to locally managed stock. */
  localFreeQuantity?: number;
  /** Quantity that can still be promised from external suppliers.

    The `totalFreeQuantity` restricted to supplier-managed stock. */
  supplierFreeQuantity?: number;
  /** Total quantity carrying price risk.

    Sum of the per-record `economicQuantity` (`quantity - allocatedQuantity + expectedQuantity`) over the non company-specific rows where it is not null. A record contributes only when BOTH `allocatedQuantity` and `expectedQuantity` are known. Null only when no contributing row has a value. */
  totalEconomicQuantity?: number;
  /** Quantity carrying price risk in local warehouses.

    The `totalEconomicQuantity` restricted to locally managed stock. */
  localEconomicQuantity?: number;
  /** Quantity carrying price risk from external suppliers.

    The `totalEconomicQuantity` restricted to supplier-managed stock. */
  supplierEconomicQuantity?: number;
  /** Earliest expected delivery date for stock that is actually incoming.

    The soonest `nextDeliveryDate` among the non company-specific records that report an `expectedQuantity` greater than 0 — the date attached to stock that has been purchased and is on its way. Null when no such record exists. Differs from `nextDeliveryDate` on two counts: that one is the minimum over every dated record regardless of whether anything is incoming, and it includes company-specific records, which this field excludes to stay consistent with `totalExpectedQuantity`. */
  nextExpectedDeliveryDate?: string;
}