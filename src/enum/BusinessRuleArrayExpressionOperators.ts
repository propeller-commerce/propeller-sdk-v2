/**
 * @enum BusinessRuleArrayExpressionOperators
 Enumeration for BusinessRuleArrayExpressionOperators values
 */
export enum BusinessRuleArrayExpressionOperators {
  /** Check if the array contains at least one of the given values. Pass the values as a comma-separated list in 'string', or a single value in 'number' */
  containsAny = "containsAny",
  /** Check if the array contains none of the given values. Pass the values as a comma-separated list in 'string', or a single value in 'number' */
  containsNone = "containsNone",
}