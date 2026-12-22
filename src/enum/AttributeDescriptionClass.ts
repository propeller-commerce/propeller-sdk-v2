/**
 * @enum AttributeDescriptionClass
 Class enumeration for AttributeDescription categorization
 */
export enum AttributeDescriptionClass {
  PRODUCT = "PRODUCT",
  CATEGORY = "CATEGORY",
  CLUSTER = "CLUSTER",
  CUSTOMER = "CUSTOMER",
  CONTACT = "CONTACT",
  COMPANY = "COMPANY",
  /** Order-level attributes for order-specific metadata, processing flags, and custom order properties that extend the base order schema */
  ORDER = "ORDER",
  /** Order line-item attributes for per-line metadata, fulfillment properties, and custom order-item properties that extend the base order-item schema */
  ORDER_ITEM = "ORDER_ITEM",
}