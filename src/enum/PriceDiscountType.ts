/**
 * @enum PriceDiscountType
 Type enumeration for PriceDiscount classification
 */
export enum PriceDiscountType {
  COST_PRICE_PLUS = "COST_PRICE_PLUS",
  LIST_PRICE_MIN = "LIST_PRICE_MIN",
  NET_PRICE = "NET_PRICE",
  /** Custom cost price set on the pricesheet discount plus a percentage. Product discounts only */
  CUSTOM_COST_PRICE_PLUS = "CUSTOM_COST_PRICE_PLUS",
}