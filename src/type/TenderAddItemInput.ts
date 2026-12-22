import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
import { TenderChildItemInput } from './TenderChildItemInput';
/**
 Input object for TenderAddItemInput
 */
export interface TenderAddItemInput {
  /** Item quantity */
  quantity: number;
  /** Item name. Defaults to product name */
  name?: string;
  /** Item price. Defaults to calculated sales price */
  price?: number;
  /** Item supplier. Defaults to product supplier */
  supplier?: string;
  /** Delivery date - ISO 8601 Date string */
  deliveryDate?: string;
  /** Notes, remarks, etc. */
  notes?: string;
  /** Product ID */
  productId: number;
  /** Adds child items to this tender item. This field is used when adding configurable clusters to the Tender.
  Provide an array of children options/ products of the parent item. */
  childItems?: TenderChildItemInput[];
  /** Item-level attribute values to capture for this tender item.

    Additive: attributes you do not mention are always kept. An entry whose description is already stored overwrites its value; a new description is appended. To remove a single attribute, send it with a null value. An omitted array changes nothing.

    An EMPTY array depends on the operation. On the update path (tenderUpdateItem) it removes every attribute on this item in one call. On the add path (tenderAddItems) it is a no-op, so re-adding the same product never wipes the attributes already captured on the line. */
  attributes?: AttributeBulkCreateInput[];
}