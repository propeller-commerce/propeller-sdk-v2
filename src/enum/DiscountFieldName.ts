/**
 * @enum DiscountFieldName
 Fields available for Discount mapping
 */
export enum DiscountFieldName {
  PRICESHEET_ID = "PRICESHEET_ID",
  PRODUCT_ID = "PRODUCT_ID",
  CATEGORY_ID = "CATEGORY_ID",
  PRICE_GROUP = "PRICE_GROUP",
  VALUE = "VALUE",
  DISCOUNT_TYPE = "DISCOUNT_TYPE",
  QUANTITY_FROM = "QUANTITY_FROM",
  VALID_FROM = "VALID_FROM",
  VALID_TO = "VALID_TO",
  /** [Optional][Float] Custom cost price. Required for customcostpriceplus, not allowed for any other discount type. */
  COST_PRICE = "COST_PRICE",
}