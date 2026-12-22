import { BusinessRuleAttributeExpressionOperators } from '../enum/BusinessRuleAttributeExpressionOperators';
/**
 Input for a condition on an attribute, matched by attribute name and value.

Send 'string' for text and enum attributes and 'number' for integer and decimal attributes. The value is compared against whichever value the attribute stores, so no value type has to be chosen.
 */
export interface BusinessRuleAttributeExpressionInput {
  /** Name of the attribute to match, for example 'LOAD_INDEX'. A name holding both a double quote and a single quote cannot also contain a backtick or '${' */
  attributeName: string;
  /** Language of the text values to compare, for example 'NL'. Only allowed with 'string'; omit it to compare text values in every language */
  language?: string;
  /** How the attribute's values are compared. contains and existsInArray need 'string'; lowerThan, greaterThan, lowerThanOrEqualTo and greaterThanOrEqualTo need 'number'; equals and notEquals take either */
  operator: BusinessRuleAttributeExpressionOperators;
  /** Text value to compare against text and enum values. For 'existsInArray', a comma-separated list of values. Must not be empty, and a value holding both a double quote and a single quote cannot also contain a backtick or '${' */
  string?: string;
  /** Numeric value to compare against integer and decimal values */
  number?: number;
  /** Attribute collection to compare: '#.attributes.items' (the order item's product attributes, inside the order items condition), 'order.user.attributes.items' or 'order.company.attributes.items'.
Leave it out (or send '' or '$') to use the column's value, which only a user or company attributes column has.
At the top level of a cell it cannot be '#.attributes.items': # is only bound inside a complex expression. */
  path?: string;
}
