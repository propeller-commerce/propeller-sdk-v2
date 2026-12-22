/**
 Object class for AttributeDescriptionUsageBreakdown
 */
export interface AttributeDescriptionUsageBreakdown {
  /** Attribute values held by attribute-service itself. */
  values: number;
  /** Carts of this tenant still referencing the description. */
  carts: number;
  /** Tenders of this tenant still referencing the description. */
  tenders: number;
}
