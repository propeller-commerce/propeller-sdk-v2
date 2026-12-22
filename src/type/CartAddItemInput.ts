import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
import { CartChildItemInput } from './CartChildItemInput';
/**
 Input object for CartAddItemInput
 */
export interface CartAddItemInput {
  /** Item quantity */
  quantity?: number;
  /** Item notes */
  notes?: string;
  /** Product unique identifier */
  productId: number;
  /** Cluster ID the item belongs to. Any child items provided must be part of the cluster's configuration as well. */
  clusterId?: number;
  /** Cart item unit price. Defaults to calculated price. Only use for external pricing. */
  price?: number;
  /** Adds child items to this cart item, this field is used when adding configurable clusters to the Cart. */
  childItems?: CartChildItemInput[];
  /** Custom attributes for this cart item, captured on the item and forwarded to the order item on processing.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing.

    An EMPTY array depends on the operation. On the update path (cartUpdateItem) it removes every attribute on this item in one call. On the add paths (cartAddItem, cartAddBundle) it is a no-op, so re-adding the same product never wipes the attributes already captured on the line. */
  attributes?: AttributeBulkCreateInput[];
}