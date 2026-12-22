import { AttributeValueInput } from './AttributeValueInput';
/**
 Input object for AttributeCreateInput
 */
export interface AttributeCreateInput {
  /** The ID of the AttributeDescription */
  attributeDescriptionId: string;
  /** The value of the attribute */
  value: AttributeValueInput;
  /** The ID of the customer the attribute belongs to */
  customerId?: number;
  /** The ID of the contact the attribute belongs to */
  contactId?: number;
  /** The ID of the company the attribute belongs to */
  companyId?: number;
  /** The ID of the product the attribute belongs to */
  productId?: number;
  /** The ID of the cluster the attribute belongs to */
  clusterId?: number;
  /** The ID of the category the attribute belongs to */
  categoryId?: number;
  /** Unique identifier of the order this attribute belongs to.

Specify this field when creating an order-specific attribute. Must be a positive integer representing a valid order ID. Only one entity ID should be provided per attribute creation. */
  orderId?: number;
  /** Unique identifier of the order item this attribute belongs to.

Specify this field when creating an order-item-specific attribute. Must be a positive integer representing a valid order item ID. Only one entity ID should be provided per attribute creation. */
  orderItemId?: number;
}