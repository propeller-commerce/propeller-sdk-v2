import { BusinessRuleDecisionTableContentInput } from './BusinessRuleDecisionTableContentInput';
/**
 Input for replacing the whole content of a decision table in one write
 */
export interface BusinessRuleDecisionTableSaveInput {
  /** The ID of the BusinessRule that contains the table */
  ruleId: string | number;
  /** The ID of the DecisionTable inside the BusinessRule to replace */
  tableId: string | number;
  /** The table's complete new content */
  content: BusinessRuleDecisionTableContentInput;
}
