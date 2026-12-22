import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
import { CartRecalculationMode } from '../enum/CartRecalculationMode';
import { CartSharedAccess } from '../enum/CartSharedAccess';
/**
 Input object for CartStartInput
 */
export interface CartStartInput {
/** Cart contact identifier. Goes in combination with companyId */
  contactId?: number;
  /** Cart customer identifier */
  customerId?: number;
  /** A company that contact belongs to. Goes in combination with contactId */
  companyId?: number;
  /** Language of the order that will be created from this cart. Order confirmation email will be sent in that language. */
  language?: string;
  /** Shared access level for the new cart.

    Controls whether other contacts of the same company can access this cart, and what they may do with it. Defaults to NO (owner-private). */
  shared?: CartSharedAccess;
  /** How much of the cart is recalculated when one of its items changes.

    Defaults to FULL, which is the behaviour of every cart today. CHANGED_ITEMS_ONLY is for large, long-lived carts and trades freshness of untouched lines for the cost of an item mutation; such carts must be processed with cartValidateAndProcess. */
  recalculationMode?: CartRecalculationMode;
  /** Custom attributes for the order, captured on the cart and forwarded to the order on processing. */
  attributes?: AttributeBulkCreateInput[];
}