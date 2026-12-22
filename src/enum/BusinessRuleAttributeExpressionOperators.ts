/**
 * @enum BusinessRuleAttributeExpressionOperators
 Operators for attribute expressions.

Textual operators (contains, existsInArray) take 'string' and compare against text and enum values.
Numeric operators (lowerThan, greaterThan, lowerThanOrEqualTo, greaterThanOrEqualTo) take 'number' and compare against integer and decimal values.
equals and notEquals take either 'string' or 'number'.
 */
export enum BusinessRuleAttributeExpressionOperators {
  /** The attribute has a value equal to the given string or number */
  equals = "equals",
  /** The attribute does not have a value equal to the given string or number. Also true when the attribute is not present at all */
  notEquals = "notEquals",
  /** The attribute has a text or enum value containing the given string */
  contains = "contains",
  /** The attribute has a text or enum value equal to one of the values in 'string', given as a comma-separated list */
  existsInArray = "existsInArray",
  /** The attribute has an integer or decimal value lower than the given number */
  lowerThan = "lowerThan",
  /** The attribute has an integer or decimal value greater than the given number */
  greaterThan = "greaterThan",
  /** The attribute has an integer or decimal value lower than or equal to the given number */
  lowerThanOrEqualTo = "lowerThanOrEqualTo",
  /** The attribute has an integer or decimal value greater than or equal to the given number */
  greaterThanOrEqualTo = "greaterThanOrEqualTo",
}
