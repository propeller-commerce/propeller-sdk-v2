import { ProductDeleteFailureReason } from '../enum/ProductDeleteFailureReason';
/**
 Object class for ProductDeleteFailure
 */
export interface ProductDeleteFailure {
  /** The key from the request that was not deleted, exactly as it was sent. */
  key: string;
  /** Numeric id of the product, when it could be established. Null for a key that resolved to no product and was not itself an id. */
  productId?: number;
  /** Why it was not deleted. */
  reason: ProductDeleteFailureReason;
}
