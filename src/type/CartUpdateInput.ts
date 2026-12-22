import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
import { CartRecalculationMode } from '../enum/CartRecalculationMode';
import { CartSharedAccess } from '../enum/CartSharedAccess';
import { CartPaymentDataInput } from './CartPaymentDataInput';
import { CartPostageDataInput } from './CartPostageDataInput';
/**
 Input object for CartUpdateInput
 */
export interface CartUpdateInput {
  /** Payment data for this cart. */
  paymentData?: CartPaymentDataInput;
  /** Postage data for this cart. */
  postageData?: CartPostageDataInput;
  /** Cart notes */
  notes?: string;
  /** Cart reference */
  reference?: string;
  /** Additional information field that can be stored with a cart and order. */
  extra3?: string;
  /** Additional information field that can be stored with a cart and order. */
  extra4?: string;
  /** Shared access level for the cart.

    Controls whether other contacts of the same company can access this cart, and what they may do with it. Changing this value requires OWNABLE access (owner-only unless the cart is already OWNABLE). */
  shared?: CartSharedAccess;
  /** How much of the cart is recalculated when one of its items changes.

    Switching a cart to CHANGED_ITEMS_ONLY takes effect from the next item mutation. Switching it back to FULL does not by itself refresh anything, but this update — like every non-item mutation — recalculates the whole cart anyway. */
  recalculationMode?: CartRecalculationMode;
  /** Custom attributes for the order, merged into the set captured at cart start.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing; an EMPTY array removes every order-level attribute in one call.

    Either identifier addresses the same attribute: an entry sent with attributeDescriptionName is resolved to its description before it is stored, so it updates or removes the entry a previous attributeDescriptionId write created, and vice versa. Both identifiers come back on every read regardless of which one you sent.

    Caveat: resolving the identifier you did not send is best-effort, and is briefly unavailable during an attribute-description outage. The write still succeeds, but such an entry is stored carrying only the identifier you sent; until a later write resolves it, a differently-addressed write cannot reach it and removals for it are not synced when the order is processed. An empty array carries no identifiers and is therefore always safe to clear with. */
  attributes?: AttributeBulkCreateInput[];
}