/**
 One order line to price: a product and the quantity it is ordered in.
 */
export interface PriceCalculateBulkLineInput {
  /** Unique identifier of the product to price. */
  productId: number;
  /** Quantity ordered. Selects the applicable volume/bulk tier, so it changes the price. */
  quantity?: number;
}
