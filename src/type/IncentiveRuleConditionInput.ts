import { BusinessRuleExpressionGroupInput } from './BusinessRuleExpressionGroupInput';
/**
 A condition of an incentive rule row on one input field other than order.items
 */
export interface IncentiveRuleConditionInput {
  /** The input field the condition applies to, e.g. order.total. Not order.items */
  field: string;
  /** The column name used when the table gets a new column for this field; ignored when it has one */
  name?: string;
  /** The condition on the field */
  expression: BusinessRuleExpressionGroupInput;
}
