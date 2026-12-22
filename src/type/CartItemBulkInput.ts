import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
/**
 Input object for CartItemBulkInput
 */
export interface CartItemBulkInput {
  /** CartItem unique identifier */
  itemId?: string;
  /** Product unique identifier */
  productId?: number;
  /** Cluster ID the item belongs to. Any child items provided must be part of the cluster's configuration as well. */
  clusterId?: number;
  /** Cart item unit price. Defaults to calculated price. Only use for external pricing. */
  price?: number;
  /** Item quantity in cart, defaults to 1. If updated with null value quantity will be set to 1. */
  quantity?: number;
  /** Item notes */
  notes?: string;
  /** Custom attributes for this cart item, captured on the item and forwarded to the order item on processing.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing; an EMPTY array removes every attribute on this item in one call. */
  attributes?: AttributeBulkCreateInput[];
}