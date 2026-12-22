import { AttributeBulkCreateInput } from './AttributeBulkCreateInput';
/**
 Input object for TenderChildItemInput
 */
export interface TenderChildItemInput {
  /** Product ID */
  productId: number;
  /** Item name. Defaults to product name */
  name?: string;
  /** Item price. Defaults to calculated sales price */
  price?: number;
  /** Delivery date - ISO 8601 Date string */
  deliveryDate?: string;
  /** Notes, remarks, etc. */
  notes?: string;
  /** ChildItem quantity, when omitted, the quantity is linked with parent's quantity */
  quantity?: number;
  /** Item-level attribute values to capture for this child item.

    A child line is always newly created, so an entry sent without a value is dropped rather than treated as a removal. */
  attributes?: AttributeBulkCreateInput[];
}