import { CartChangeReason } from '../enum/CartChangeReason';
/**
 One difference between what the customer was last shown and the recalculated cart.
 */
export interface CartChange {
  /** reason field */
  reason: CartChangeReason;
  /** The cart item this is about. Absent for cart-level changes. */
  itemId?: string;
  /** What the customer was shown. */
  was?: string;
  /** What it would actually be. */
  now?: string;
}
