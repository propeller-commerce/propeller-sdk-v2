import { PriceLineError } from './PriceLineError';
import { ProductPrice } from './ProductPrice';
/**
 The outcome for one requested line. Exactly one of `price` and `error` is set.

  Every requested (productId, quantity) pair comes back exactly once, priced or explained — a short
  list is never returned. Callers that treat a missing price as zero depend on this.
 */
export interface PriceCalculateBulkLine {
  /** The product this result is for. */
  productId: number;
  /** The quantity this result was calculated for. */
  quantity: number;
  /** The calculated price, or null if it failed. */
  price?: ProductPrice;
  /** Why it failed, or null if it priced. */
  error?: PriceLineError;
}
