import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
/**
 Input object for CartChildItemBulkInput
 Input for child items in bulk cart operations.
 Represents component items that belong to a main item in configurable products or bundles.
 */
export interface CartChildItemBulkInput {
  /** Unique identifier of an existing cart item to update or remove */
  itemId?: string;
  /** Product identifier for adding new items to the cart */
  productId?: number;
  /** Override price per unit for this cart item */
  price?: number;
  /** Number of units to add, update, or maintain in the cart */
  quantity?: number;
  /** Additional notes or special instructions for this item (max 255 characters) */
  notes?: string;
  /** Preferred delivery date for this specific item (ISO 8601 date format) */
  requestDate?: string;
  /** Custom attributes for this cart item, captured on the item and forwarded to the order item on processing.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing; an EMPTY array removes every attribute on this item in one call. */
  attributes?: AttributeBulkCreateInput[];
}
