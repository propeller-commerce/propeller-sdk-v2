import { LocalizedStringArray } from './LocalizedStringArray';
/**
 Typed attribute value output mirroring AttributeValueInput on the GraphQL Object (output) side.

Only the field matching the attribute description's type is populated; all others remain null. Supports TEXT, ENUM, INT, DECIMAL, DATETIME and COLOR attribute types.
 */
export interface AttributeValueType {
  /** Localized text values for TEXT type attributes */
  textValues?: LocalizedStringArray[];
  /** Selected values from predefined options for ENUM type attributes */
  enumValues?: string[];
  /** Integer value for INT type attributes */
  intValue?: number;
  /** Decimal value for DECIMAL type attributes */
  decimalValue?: number;
  /** Date and time value for DATETIME type attributes (ISO 8601) */
  dateTimeValue?: string;
  /** Hexadecimal color value for COLOR type attributes */
  colorValue?: string;
}
