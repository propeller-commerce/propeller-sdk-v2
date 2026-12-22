import { AttributeDescription } from './AttributeDescription';
import { AttributeValue } from './AttributeValue';
/**
 Order item-specific attribute containing custom properties and metadata for individual order items.

Extends the base order item interface with attribute functionality. Used to store additional order item information such as specifications, features, and custom properties that are not part of the standard order item schema.
 */
export interface OrderItemAttribute {
  /** Unique identifier for this attribute instance.

Auto-generated UUID that serves as the primary key for this specific attribute. Used to reference and manage individual attribute instances. */
  id: string;
  /** The actual value data stored in this attribute.

Contains the attribute value in the appropriate format based on the attribute description's type definition. The value structure varies depending on the attribute type (text, enum, color, etc.). */
  value: AttributeValue;
  /** Timestamp when this attribute was originally created.

Records the exact date and time when this attribute instance was first created in the system. Used for audit trails and data lifecycle management. */
  createdAt: string;
  /** Timestamp when this attribute was last modified.

Records the most recent date and time when any changes were made to this attribute's value or configuration. Updated automatically on each modification. */
  lastModifiedAt: string;
  /** Identifier of the user who created this attribute.

References the user account that originally created this attribute instance. May be 0 for system-generated attributes or when user information is not available. */
  createdBy?: number;
  /** Identifier of the user who last modified this attribute.

References the user account that made the most recent changes to this attribute. May be 0 for system modifications or when user information is not available. */
  lastModifiedBy?: number;
  /** Retrieve the attribute description that defines this attribute's schema and behavior.

Returns the complete attribute description containing metadata, type definitions, display configuration, and localization settings. This description serves as the template that defines how this attribute should behave and be presented.

Essential for understanding attribute constraints, available operations, and presentation requirements. Used by client applications for form generation, validation, and display formatting. */
  attributeDescription?: AttributeDescription;
  /** Unique identifier of the order item that owns this attribute.

References the specific order item in the order catalog that this attribute value is associated with. Used to establish the relationship between attributes and their parent order items for order item-specific configuration and management. */
  orderItemId: number;
}
