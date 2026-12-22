/**
 * @enum InventoryFieldName
 Fields available for Inventory mapping
 */
export enum InventoryFieldName {
  LOOKUP_KEY = "LOOKUP_KEY",
  INVENTORY_TYPE = "INVENTORY_TYPE",
  QUANTITY = "QUANTITY",
  SKU = "SKU",
  SUPPLIER_CODE = "SUPPLIER_CODE",
  SUPPLIER = "SUPPLIER",
  PRODUCT_ID = "PRODUCT_ID",
  SOURCE_ID = "SOURCE_ID",
  SOURCE_NAME = "SOURCE_NAME",
WAREHOUSE_ID = "WAREHOUSE_ID",
  COMPANY_ID = "COMPANY_ID",
  COMPANY_SOURCE_ID = "COMPANY_SOURCE_ID",
  COMPANY_SOURCE_NAME = "COMPANY_SOURCE_NAME",
LOCATION = "LOCATION",
  COST_PRICE = "COST_PRICE",
  NEXT_DELIVERY_DATE = "NEXT_DELIVERY_DATE",
  NOTES = "NOTES",
  /** [Optional][Integer] Stock already sold but not yet shipped.

A subset of 'quantity': these units are physically present but promised to orders and must not be sold twice. Synced from the source system (e.g. the tenant's ERP), never derived from orders or quotes. Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing allocated. */
  ALLOCATED_QUANTITY = "ALLOCATED_QUANTITY",
  /** [Optional][Integer] Stock purchased from a supplier but not yet received.

Disjoint from 'quantity': these units are not on hand yet, so they are not counted in it. Synced from the source system (e.g. the tenant's ERP). Omit the field to leave it unknown; 'null' means the source system has not reported it, '0' means it reported nothing incoming. */
  EXPECTED_QUANTITY = "EXPECTED_QUANTITY",
}