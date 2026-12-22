import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
/**
 Input object for CartChildItemInput
 */
export interface CartChildItemInput {
  /** Item quantity */
  quantity?: number;
  /** Item notes */
  notes?: string;
  /** Product unique identifier */
  productId: number;
  /** Cart item unit price. Defaults to calculated price. Only use for external pricing. */
  price?: number;
  /** Custom attributes for this cart item, captured on the item and forwarded to the order item on processing.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing.

    An EMPTY array depends on the operation. On the update path (cartUpdateItem) it removes every attribute on this item in one call. On the add paths (cartAddItem, cartAddBundle) it is a no-op, so re-adding the same product never wipes the attributes already captured on the line. */
  attributes?: AttributeBulkCreateInput[];
}