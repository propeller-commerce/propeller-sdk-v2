import { AttributeValueType } from './AttributeValueType';
/**
 A bulk attribute operation that references an attribute description by id or name, with an optional typed value.

When no value is provided, the attribute description's default value applies. Output-side counterpart of AttributeBulkCreateInput.
 */
export interface AttributeBulkCreateType {
  /** Unique identifier of the attribute description */
  attributeDescriptionId?: string;
  /** Name of the attribute description */
  attributeDescriptionName?: string;
  /** The value of the attribute for bulk operations */
  value?: AttributeValueType;
}
