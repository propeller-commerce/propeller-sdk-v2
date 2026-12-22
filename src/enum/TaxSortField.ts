/**
 * @enum TaxSortField
 Fields available for sorting Tax records
 */
export enum TaxSortField {
  ID = "ID",
  /**
   * @deprecated Shop is deprecated and will be removed in the future.
   */
  SHOP_ID = "SHOP_ID",
  CODE = "CODE",
  ZONE = "ZONE",
  PERCENTAGE = "PERCENTAGE",
  EXPORT_CODE = "EXPORT_CODE",
  CREATED_AT = "CREATED_AT",
  LAST_MODIFIED_AT = "LAST_MODIFIED_AT",
}