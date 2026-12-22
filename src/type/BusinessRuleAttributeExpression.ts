import { BusinessRuleAttributeExpressionOperators } from '../enum/BusinessRuleAttributeExpressionOperators';
import { BusinessRuleExpressionTypes } from '../enum/BusinessRuleExpressionTypes';
/**
 Condition on an attribute, matched by attribute name and value.

The value is compared against whichever value the attribute stores, so the rule does not have to say whether the attribute is text, enum, integer or decimal:
- 'string' is compared against text values (only those in 'language' when it is given) and enum values
- 'number' is compared against integer and decimal values

The "has at least one attribute" and "has at least one value" steps of an equivalent complex expression are part of this expression.
 */
export interface BusinessRuleAttributeExpression {
  /** Unique identifier for this expression within the business rule system */
  id: string | number;
  /** Data type classification of the expression determining available operators and validation rules */
  type: BusinessRuleExpressionTypes;
  /** Name of the attribute to match, for example 'LOAD_INDEX' */
  attributeName: string;
  /** Language of the text values to compare, for example 'NL'. Only used with 'string' */
  language?: string;
  /** How the attribute's values are compared with 'string' or 'number' */
  operator: BusinessRuleAttributeExpressionOperators;
  /** Text value to compare against text and enum values. For 'existsInArray', a comma-separated list of values */
  string?: string;
  /** Numeric value to compare against integer and decimal values */
  number?: number;
  /** Attribute collection compared: '#.attributes.items' (inside the order items condition), 'order.user.attributes.items' or 'order.company.attributes.items'.
Not set when the expression uses the column's value. */
  path?: string;
}
