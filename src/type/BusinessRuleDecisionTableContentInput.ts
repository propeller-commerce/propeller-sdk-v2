import { BusinessRuleDecisionTableColumnSaveInput } from './BusinessRuleDecisionTableColumnSaveInput';
import { BusinessRuleDecisionTableRowInput } from './BusinessRuleDecisionTableRowInput';
import { BusinessRuleHitPolicyOption } from '../enum/BusinessRuleHitPolicyOption';
/**
 The complete content of a decision table, in the shape BusinessRuleDecisionTable.content returns it
 */
export interface BusinessRuleDecisionTableContentInput {
  /** The table's hitPolicy. 'first' uses the first matching row, 'collect' uses all matching rows. */
  hitPolicy: BusinessRuleHitPolicyOption;
  /** The input columns, in order */
  inputs: BusinessRuleDecisionTableColumnSaveInput[];
  /** The output columns, in order */
  outputs: BusinessRuleDecisionTableColumnSaveInput[];
  /** The rows, in evaluation order */
  rows: BusinessRuleDecisionTableRowInput[];
}
