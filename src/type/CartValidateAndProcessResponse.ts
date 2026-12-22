import { Cart } from './Cart';
import { CartChange } from './CartChange';
import { CartDroppedAttribute } from './CartDroppedAttribute';
import { CartValidateAndProcessStatus } from '../enum/CartValidateAndProcessStatus';
import { Order } from './Order';
/**
 Response from validating a cart and, if nothing changed, processing it into an order.

  Unlike cartProcess, this recalculates the whole cart first and refuses to place the order if the result differs from what the customer was last shown. Required for carts whose recalculationMode is CHANGED_ITEMS_ONLY, and usable for any cart.
 */
export interface CartValidateAndProcessResponse {
  /** Unique identifier of the created order, or null when the status is CHANGED and no order was created. */
  cartOrderId?: number;
  /** Whether the order was created (PROCESSED) or refused because the cart changed (CHANGED). */
  status: CartValidateAndProcessStatus;
  /** The cart as it is after recalculating. Returned on both outcomes: on CHANGED it is what the customer should now be shown. */
  cart: Cart;
  /** Every difference between what the customer was last shown and the recalculated cart. Empty when the status is PROCESSED. */
  changes: CartChange[];
  /** Attributes discarded instead of written onto the order, because their attribute description could not be resolved. Empty when nothing was dropped. */
  droppedAttributes: CartDroppedAttribute[];
  /** The order created from the cart. Null when the cart was not processed, i.e. when the status is CHANGED. */
  order?: Order;
}
